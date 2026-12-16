import { helpLocales } from "@/lib/help-locales";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const dynamic = "force-static";

// llms.txt (https://llmstxt.org): a plain-text map of the site for AI assistants,
// so they can find the right pages to read and cite. Rebuilt on every deploy.

function line(title: string, path: string, note?: string) {
  const clean = (value: string) => value.replace(/\s+/g, " ").replace(/[[\]]/g, "").trim();
  return `- [${clean(title)}](${absoluteUrl(path)})${note ? `: ${clean(note)}` : ""}`;
}

export async function GET() {
  let latest: string[] = [];

  try {
    const { getEntriesByType } = await import("@/lib/content");
    const entries = await getEntriesByType("news");
    latest = [...entries]
      .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
      .slice(0, 30)
      .map((entry) => line(entry.title, `/news/${entry.slug}`, `${entry.publishedAt.slice(0, 10)}. ${entry.description}`));
  } catch {
    latest = [];
  }

  const help = Object.values(helpLocales).flatMap((copy) => [
    "",
    `## ${copy.sectionName} (${copy.lang === "en" ? "English" : "Deutsch"})`,
    "",
    line(copy.hub.title, copy.basePath, copy.hub.description),
    ...copy.guides.map((guide) => line(guide.title, `${copy.basePath}/${guide.slug}`, guide.description))
  ]);

  const body = [
    `# ${siteConfig.name}`,
    "",
    "> English-language news about Ukraine, edited from Zaporizhzhia, a frontline city in southern Ukraine. Daily news briefs with sources, a daily world digest, explainers, a German edition, and practical guides on how to help displaced people, children and people with disabilities in Zaporizhzhia.",
    "",
    "Every news article names its original source and links to it. Articles are produced with an AI-assisted workflow described on the newsroom page. When citing, please link to the article page.",
    "",
    "## About the newsroom",
    "",
    line("About New Ukraine Daily", "/about"),
    line("Newsroom and editor", "/newsroom", "Vladyslav Kot, founder and editor, Zaporizhzhia"),
    line("Editorial policy", "/editorial-policy"),
    line("Corrections", "/corrections"),
    line("Contact", "/contact"),
    "",
    "## Sections",
    "",
    line("Latest Ukraine news", "/news"),
    line("World news digest", "/world"),
    line("Analysis and explainers", "/blog"),
    line("Nachrichten auf Deutsch (German edition)", "/de"),
    line("RSS feed", "/feed.xml"),
    ...help,
    "",
    "## Latest news",
    "",
    ...(latest.length ? latest : [line("All news", "/news")]),
    ""
  ].join("\n");

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" }
  });
}
