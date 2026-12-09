import type { MetadataRoute } from "next";
import { helpAlternates, helpLocales } from "@/lib/help-locales";
import { absoluteUrl } from "@/lib/site";

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
export const dynamic = "force-static";

const staticRoutes = [
  "/",
  "/news",
  "/world",
  "/blog",
  "/donate",
  "/about",
  "/privacy-policy",
  "/terms",
  "/accessibility",
  "/editorial-policy",
  "/contact",
  "/newsroom",
  "/corrections"
];

// The Help Zaporizhzhia section in every language, each page linked to its translation.
function buildHelpEntries(): MetadataRoute.Sitemap {
  return Object.values(helpLocales).flatMap((copy) =>
    [undefined, ...copy.guides.map((guide) => guide.slug)].map((slug) => {
      const paths = helpAlternates(copy, slug);
      return {
        url: absoluteUrl(slug ? `${copy.basePath}/${slug}` : copy.basePath),
        changeFrequency: "monthly" as ChangeFrequency,
        priority: 0.7,
        alternates: { languages: { en: absoluteUrl(paths.en), de: absoluteUrl(paths.de) } }
      };
    })
  );
}

// Only the pages that change with every new article get a lastmod (the newest
// article's date). A build-time "now" on every page tells Google that all pages
// changed every hour, so it stops trusting lastmod.
function buildStaticEntries(latestContentDate?: Date): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: absoluteUrl(route),
    ...(latestContentDate && ["/", "/news", "/world", "/blog"].includes(route)
      ? { lastModified: latestContentDate }
      : {}),
    changeFrequency: (route === "/" || route === "/news" ? "hourly" : route === "/world" || route === "/blog" ? "daily" : "monthly") as ChangeFrequency,
    priority: route === "/" ? 1 : route === "/news" ? 0.9 : 0.6
  }));

  return [...entries, ...buildHelpEntries()];
}

function hasDynamicSitemapData() {
  return Boolean(process.env.DATABASE_URL || process.env.SUPABASE_DATABASE_URL);
}

function safeDate(value: string | null | undefined) {
  if (!value) {
    return new Date();
  }

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!hasDynamicSitemapData()) {
    return buildStaticEntries();
  }

  try {
    const [
      { listBlog, listIndexableTopics, listNews },
      { topicSlugFromLabel },
      { listWorldDigestDatesForSitemap },
      { listNewsTranslations }
    ] = await Promise.all([
      import("@/lib/postgres-repository"),
      import("@/lib/topic-taxonomy"),
      import("@/lib/world-repository"),
      import("@/lib/translations")
    ]);

    const [newsEntries, blogEntries, topics, worldDates] = await Promise.all([
      listNews(10000, "published"),
      listBlog(5000, "published"),
      listIndexableTopics(5000),
      listWorldDigestDatesForSitemap(365)
    ]);
    const germanNews = await listNewsTranslations("de");
    const germanSlugByNews = new Map(germanNews.map((item) => [item.newsSlug, item.slug]));

    let latestContentDate: Date | undefined;

    for (const entry of newsEntries) {
      const date = safeDate(entry.publishedAt || entry.createdAt);

      if (!latestContentDate || date > latestContentDate) {
        latestContentDate = date;
      }
    }
    const staticEntries = buildStaticEntries(latestContentDate);

    const newsSitemapEntries = newsEntries.map((entry) => {
      const germanSlug = germanSlugByNews.get(entry.slug);
      return {
        url: absoluteUrl(`/news/${entry.slug}`),
        lastModified: safeDate(entry.updatedAt || entry.publishedAt || entry.createdAt),
        changeFrequency: "weekly" as ChangeFrequency,
        priority: 0.8,
        ...(germanSlug
          ? {
              alternates: {
                languages: {
                  en: absoluteUrl(`/news/${entry.slug}`),
                  de: absoluteUrl(`/de/news/${germanSlug}`)
                }
              }
            }
          : {})
      };
    });

    // German versions of articles (/de/news/...) and the German front page.
    const germanEntries = [
      {
        url: absoluteUrl("/de"),
        ...(germanNews[0] ? { lastModified: safeDate(germanNews[0].createdAt) } : {}),
        changeFrequency: "daily" as ChangeFrequency,
        priority: 0.8,
        alternates: { languages: { en: absoluteUrl("/"), de: absoluteUrl("/de") } }
      },
      ...germanNews.map((item) => ({
        url: absoluteUrl(`/de/news/${item.slug}`),
        lastModified: safeDate(item.updatedAt),
        changeFrequency: "weekly" as ChangeFrequency,
        priority: 0.7,
        alternates: {
          languages: {
            en: absoluteUrl(`/news/${item.newsSlug}`),
            de: absoluteUrl(`/de/news/${item.slug}`)
          }
        }
      }))
    ];

    const blogSitemapEntries = blogEntries.map((entry) => ({
      url: absoluteUrl(`/blog/${entry.slug}`),
      lastModified: safeDate(entry.updatedAt || entry.publishedAt || entry.createdAt),
      changeFrequency: "weekly" as ChangeFrequency,
      priority: 0.8
    }));

    // Tags like "Energy" and "energy" share one page: list each topic URL once.
    const seenTopicSlugs = new Set<string>();
    const topicEntries = topics.flatMap((topic) => {
      const slug = topicSlugFromLabel(topic.tag);
      if (seenTopicSlugs.has(slug)) {
        return [];
      }
      seenTopicSlugs.add(slug);
      return [
        {
          url: absoluteUrl(`/topic/${slug}`),
          lastModified: safeDate(topic.updatedAt),
          changeFrequency: "daily" as ChangeFrequency,
          priority: 0.75
        }
      ];
    });

    const worldEntries = worldDates.map((date) => ({
      url: absoluteUrl(`/world/${date}`),
      lastModified: safeDate(`${date}T00:00:00.000Z`),
      changeFrequency: "daily" as ChangeFrequency,
      priority: 0.72
    }));

    return [
      ...staticEntries,
      ...newsSitemapEntries,
      ...blogSitemapEntries,
      ...topicEntries,
      ...worldEntries,
      ...germanEntries
    ];
  } catch (error) {
    console.error("[sitemap] failed to build dynamic sitemap", error);
    // Never publish a sitemap without the 2,500+ articles: fail the build instead.
    throw error;
  }
}
