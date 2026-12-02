import "server-only";
import { query } from "@/lib/db";

// Read side of localized news (German for now). The static build reads every
// translation once per worker; there are only a few per day, so a full list is cheap.

export const TRANSLATION_LANGS = ["de"] as const;
export type TranslationLang = (typeof TRANSLATION_LANGS)[number];

export type NewsTranslation = {
  lang: TranslationLang;
  slug: string;
  newsSlug: string;
  title: string;
  description: string;
  lead: string;
  body: string[];
  keyPoints: string[];
  whyItMatters: string;
  imageAlt: string;
  imageUrl: string;
  createdAt: string;
  updatedAt: string;
};

type TranslationRow = {
  lang: string;
  slug: string;
  news_slug: string;
  title: string;
  description: string;
  lead: string | null;
  body: string;
  key_points: unknown;
  why_it_matters: string | null;
  image_alt: string | null;
  image_url: string | null;
  created_at: string | Date;
  updated_at: string | Date;
};

function toIso(value: string | Date) {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
}

function toStringList(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string" && item.trim() !== "") : [];
}

function mapRow(row: TranslationRow): NewsTranslation {
  return {
    lang: row.lang as TranslationLang,
    slug: row.slug,
    newsSlug: row.news_slug,
    title: row.title,
    description: row.description,
    lead: row.lead || "",
    body: row.body
      .split(/\n{2,}/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean),
    keyPoints: toStringList(row.key_points),
    whyItMatters: row.why_it_matters || "",
    imageAlt: row.image_alt || "",
    imageUrl: row.image_url || "",
    createdAt: toIso(row.created_at),
    updatedAt: toIso(row.updated_at)
  };
}

async function loadNewsTranslations(lang: TranslationLang) {
  try {
    const { rows } = await query<TranslationRow>(
      `select t.lang, t.slug, n.slug as news_slug, t.title, t.description, t.lead, t.body, t.key_points,
              t.why_it_matters, t.image_alt, coalesce(n.generated_image_url, n.preview_image_url) as image_url,
              t.created_at, t.updated_at
         from news_translations t
         join news_items n on n.id = t.news_item_id
        where t.lang = $1 and n.status = 'published'
        order by t.created_at desc`,
      [lang]
    );
    return rows.map(mapRow);
  } catch (error) {
    // The table appears with the first automation run after this feature ships.
    if ((error as { code?: string })?.code === "42P01") {
      return [];
    }
    throw error;
  }
}

const cache = new Map<TranslationLang, Promise<NewsTranslation[]>>();

export function listNewsTranslations(lang: TranslationLang) {
  let pending = cache.get(lang);

  if (!pending) {
    pending = loadNewsTranslations(lang);
    cache.set(lang, pending);
    pending.catch(() => cache.delete(lang));
  }

  return pending;
}

export async function getNewsTranslation(lang: TranslationLang, slug: string) {
  const translations = await listNewsTranslations(lang);
  return translations.find((translation) => translation.slug === slug) ?? null;
}

export async function getTranslationSlugForNews(newsSlug: string, lang: TranslationLang) {
  const translations = await listNewsTranslations(lang);
  return translations.find((translation) => translation.newsSlug === newsSlug)?.slug ?? null;
}
