import "server-only";
import { getContentRepository } from "@/lib/content-source";
import type { ContentEntry } from "@/lib/content-types";
import { query } from "@/lib/db";
import { getEnv } from "@/lib/env";
import type { TranslationLang } from "@/lib/translations";

// Write side of localized news: picks freshly published English articles and stores
// a localized version (not a word-for-word translation) for /de/news/<slug>.

const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";
const DEFAULT_MODEL = "gpt-4o-mini";

const LANGUAGE_GUIDES: Record<TranslationLang, { name: string; guide: string }> = {
  de: {
    name: "German",
    guide: [
      "Write natural German news prose in the style of Tagesschau or Spiegel Online, not a word-for-word translation.",
      "Use the spellings German media use: Selenskyj, Kiew, Charkiw, Saporischschja, Odessa, Dnipro, Cherson, Lwiw, Donezk, Luhansk.",
      "Use German number and date formats (3,5 Millionen; 2. Dezember 2026).",
      "The headline must use the words German readers would type into Google (e.g. Ukraine, Krieg, Selenskyj, Russland)."
    ].join("\n")
  }
};

type TranslationOutput = {
  title: string;
  description: string;
  lead: string;
  body: string[];
  keyPoints: string[];
  whyItMatters: string;
  imageAlt: string;
};

function clean(value: unknown) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
}

function cleanList(value: unknown) {
  return Array.isArray(value) ? value.map(clean).filter(Boolean) : [];
}

function clampAtWord(text: string, max: number) {
  if (text.length <= max) {
    return text;
  }
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.\-–—]+$/, "")}…`;
}

export function localizedSlug(title: string) {
  const slug = title
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (slug.length <= 90) {
    return slug || "artikel";
  }

  return slug.slice(0, 90).replace(/-[^-]*$/, "") || slug.slice(0, 90);
}

function buildPrompt(entry: ContentEntry, lang: TranslationLang) {
  const { name, guide } = LANGUAGE_GUIDES[lang];
  const source = {
    title: entry.title,
    description: entry.description,
    lead: entry.lead || entry.excerpt || "",
    body: entry.body,
    keyPoints: entry.keyPoints || [],
    whyItMatters: entry.whyItMatters || "",
    imageAlt: entry.generatedImageAlt || entry.previewImageAlt || entry.imageAlt || ""
  };

  return [
    `Translate and localize this English news article into ${name} for readers in ${name === "German" ? "Germany, Austria and Switzerland" : "that language"}.`,
    "",
    "Rules:",
    "- Keep every fact, number, date, name and quote exactly as in the original. Do not add, remove or guess any fact.",
    "- Keep the publication year and all dates as they are written in the original.",
    guide,
    "- title: news headline, at most 90 characters.",
    "- description: search result snippet, 120-155 characters.",
    "- lead: the opening summary paragraph.",
    "- body: the full article as an array of paragraphs in the same order. Keep section headings as separate items starting with \"## \", translated.",
    "- keyPoints, whyItMatters, imageAlt: translated.",
    "",
    'Return JSON only: {"title": string, "description": string, "lead": string, "body": string[], "keyPoints": string[], "whyItMatters": string, "imageAlt": string}',
    "",
    "Article (JSON):",
    JSON.stringify(source)
  ].join("\n");
}

async function requestTranslation(entry: ContentEntry, lang: TranslationLang, model: string) {
  const apiKey = getEnv().AI_API_KEY;

  if (!apiKey) {
    throw new Error("AI_API_KEY is required for translations.");
  }

  const response = await fetch(OPENAI_API_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `You are a senior editor of a ${LANGUAGE_GUIDES[lang].name}-language news website. You localize English news articles accurately. Output valid JSON only.`
        },
        { role: "user", content: buildPrompt(entry, lang) }
      ]
    }),
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`OpenAI translation failed: ${response.status} ${(await response.text()).slice(0, 300)}`);
  }

  const payload = (await response.json()) as { choices?: Array<{ message?: { content?: string | null } }> };
  const parsed = JSON.parse(payload.choices?.[0]?.message?.content || "{}") as Record<string, unknown>;

  return {
    title: clampAtWord(clean(parsed.title), 110),
    description: clampAtWord(clean(parsed.description), 158),
    lead: clean(parsed.lead),
    body: cleanList(parsed.body),
    keyPoints: cleanList(parsed.keyPoints),
    whyItMatters: clean(parsed.whyItMatters),
    imageAlt: clean(parsed.imageAlt)
  } satisfies TranslationOutput;
}

// A usable translation has a headline, a snippet and about as much text as the original.
function validate(output: TranslationOutput, entry: ContentEntry) {
  const sourceLength = entry.body.join(" ").length;
  const outputLength = output.body.join(" ").length;

  if (!output.title || !output.description || output.body.length === 0) {
    return "missing title, description or body";
  }
  if (outputLength < sourceLength * 0.7) {
    return `body too short (${outputLength} vs ${sourceLength} characters)`;
  }
  if (output.body.length < Math.ceil(entry.body.length * 0.6)) {
    return `too few paragraphs (${output.body.length} vs ${entry.body.length})`;
  }
  return null;
}

async function uniqueSlug(lang: TranslationLang, base: string) {
  for (let attempt = 1; attempt < 50; attempt += 1) {
    const candidate = attempt === 1 ? base : `${base}-${attempt}`;
    const { rows } = await query(`select 1 from news_translations where lang = $1 and slug = $2`, [lang, candidate]);
    if (rows.length === 0) {
      return candidate;
    }
  }
  return `${base}-${Date.now()}`;
}

export async function translateLatestNews(options: { lang: TranslationLang; dailyLimit: number; perRun: number }) {
  const { lang, dailyLimit, perRun } = options;

  if (!LANGUAGE_GUIDES[lang]) {
    throw new Error(`Unsupported translation language: ${lang}`);
  }

  // Daily quota counts translations made since midnight Kyiv time.
  const { rows: countRows } = await query<{ n: number }>(
    `select count(*)::int as n from news_translations
      where lang = $1 and created_at >= (date_trunc('day', now() at time zone 'Europe/Kyiv') at time zone 'Europe/Kyiv')`,
    [lang]
  );
  const doneToday = Number(countRows[0]?.n ?? 0);
  const remaining = Math.max(0, dailyLimit - doneToday);

  if (remaining === 0) {
    return { lang, doneToday, dailyLimit, translated: [], skipped: "daily limit reached" };
  }

  const { rows: candidates } = await query<{ id: string; slug: string }>(
    `select n.id, n.slug from news_items n
      where n.status = 'published'
        and n.published_at >= now() - interval '36 hours'
        and not exists (select 1 from news_translations t where t.news_item_id = n.id and t.lang = $1)
      order by n.published_at desc
      limit $2`,
    [lang, Math.min(remaining, perRun)]
  );

  const repository = await getContentRepository();
  const model = process.env.TRANSLATION_MODEL || DEFAULT_MODEL;
  const translated: string[] = [];
  const failed: Array<{ slug: string; reason: string }> = [];

  for (const candidate of candidates) {
    try {
      const entry = await repository.getEntry("news", candidate.slug);

      if (!entry) {
        failed.push({ slug: candidate.slug, reason: "article not found" });
        continue;
      }

      let output = await requestTranslation(entry, lang, model);
      let problem = validate(output, entry);

      if (problem) {
        output = await requestTranslation(entry, lang, model);
        problem = validate(output, entry);
      }

      if (problem) {
        failed.push({ slug: candidate.slug, reason: problem });
        continue;
      }

      const slug = await uniqueSlug(lang, localizedSlug(output.title));

      await query(
        `insert into news_translations
           (news_item_id, lang, slug, title, description, lead, body, key_points, why_it_matters, image_alt, model)
         values ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, $10, $11)
         on conflict (news_item_id, lang) do nothing`,
        [
          candidate.id,
          lang,
          slug,
          output.title,
          output.description,
          output.lead || null,
          output.body.join("\n\n"),
          JSON.stringify(output.keyPoints),
          output.whyItMatters || null,
          output.imageAlt || null,
          model
        ]
      );
      translated.push(`/${lang}/news/${slug}`);
    } catch (error) {
      failed.push({ slug: candidate.slug, reason: error instanceof Error ? error.message : String(error) });
    }
  }

  if (candidates.length > 0 && translated.length === 0) {
    throw new Error(`Translation failed: ${JSON.stringify(failed)}`);
  }

  return { lang, doneToday: doneToday + translated.length, dailyLimit, translated, failed };
}
