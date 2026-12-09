import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article-body";
import { HelpZaporizhzhiaCallout } from "@/components/help-zaporizhzhia";
import { getEntry } from "@/lib/content";
import type { ContentEntry } from "@/lib/content-types";
import { shouldBypassImageOptimization } from "@/lib/image";
import { buildArticleJsonLd, clampDescription, toIsoDate } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { helpDe } from "@/lib/help-zaporizhzhia-de";
import { getNewsTranslation, listNewsTranslations } from "@/lib/translations";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const translations = await listNewsTranslations("de");
  // A static export needs at least one path; the placeholder renders as "not found".
  return translations.length > 0 ? translations.map(({ slug }) => ({ slug })) : [{ slug: "keine-artikel" }];
}

async function loadArticle(slug: string) {
  const translation = await getNewsTranslation("de", slug);

  if (!translation) {
    return null;
  }

  const entry = await getEntry("news", translation.newsSlug);
  return entry ? { translation, entry } : null;
}

function heroImage(entry: ContentEntry) {
  return entry.previewImageUrl || entry.generatedImageUrl || entry.imageUrl || "";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await loadArticle(slug);

  if (!article) {
    return {};
  }

  const { translation, entry } = article;
  const path = `/de/news/${translation.slug}`;
  const englishPath = `/news/${entry.slug}`;
  const description = clampDescription(translation.description);
  const imageUrl = heroImage(entry) || absoluteUrl(siteConfig.defaultOgImage);

  return {
    title: translation.title,
    description,
    alternates: {
      canonical: path,
      languages: {
        en: englishPath,
        de: path,
        "x-default": englishPath
      }
    },
    openGraph: {
      title: translation.title,
      description,
      url: absoluteUrl(path),
      type: "article",
      siteName: siteConfig.name,
      locale: "de_DE",
      publishedTime: toIsoDate(translation.createdAt),
      modifiedTime: toIsoDate(translation.updatedAt),
      authors: [siteConfig.publisherName],
      images: [{ url: imageUrl, alt: translation.imageAlt || translation.title }]
    },
    twitter: {
      card: "summary_large_image",
      title: translation.title,
      description,
      images: [imageUrl]
    }
  };
}

export default async function GermanNewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await loadArticle(slug);

  if (!article) {
    notFound();
  }

  const { translation, entry } = article;
  const path = `/de/news/${translation.slug}`;
  const englishPath = `/news/${entry.slug}`;
  const imageUrl = heroImage(entry);
  const imageCaption = entry.previewImageUrl
    ? entry.previewImageCaption
    : "Illustration zu diesem Bericht, von der Redaktion mit KI erstellt.";
  const sourceName = (entry.sourceAttribution || entry.author || "").replace(/^Source:\s*/i, "").trim();
  const localizedEntry: ContentEntry = {
    ...entry,
    slug: translation.slug,
    title: translation.title,
    description: translation.description,
    lead: translation.lead,
    body: translation.body,
    keyPoints: translation.keyPoints,
    whyItMatters: translation.whyItMatters,
    generatedImageAlt: translation.imageAlt || entry.generatedImageAlt,
    previewImageAlt: translation.imageAlt || entry.previewImageAlt,
    publishedAt: translation.createdAt,
    updatedAt: translation.updatedAt
  };
  const jsonLd = [
    {
      ...buildArticleJsonLd(localizedEntry),
      inLanguage: "de",
      mainEntityOfPage: absoluteUrl(path),
      translationOfWork: {
        "@type": "NewsArticle",
        url: absoluteUrl(englishPath),
        inLanguage: "en"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: absoluteUrl("/de") },
        { "@type": "ListItem", position: 2, name: translation.title, item: absoluteUrl(path) }
      ]
    }
  ];
  const related = (await listNewsTranslations("de")).filter((item) => item.slug !== translation.slug).slice(0, 4);

  return (
    <section lang="de" className="container-shell py-8 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="mx-auto max-w-3xl">
        <div className="panel p-5 sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
            <Link href="/de" className="hover:underline">
              Ukraine-Nachrichten auf Deutsch
            </Link>
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:mt-4 sm:text-4xl">{translation.title}</h1>
          {translation.lead ? <p className="lede-copy mt-4 sm:mt-5">{translation.lead}</p> : null}
          <div className="meta-row mt-5 sm:mt-6">
            <span>Redaktion {siteConfig.name}</span>
            <time dateTime={translation.createdAt}>
              {new Date(translation.createdAt).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" })}
            </time>
            <Link href={englishPath} hrefLang="en" className="font-semibold text-brand hover:underline">
              English version
            </Link>
          </div>
          {imageUrl ? (
            <div className="mt-6 overflow-hidden rounded-3xl border border-line sm:mt-8">
              <Image
                src={imageUrl}
                alt={translation.imageAlt || translation.title}
                width={1200}
                height={675}
                unoptimized={shouldBypassImageOptimization(imageUrl)}
                sizes="(max-width: 768px) 100vw, 768px"
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          ) : null}
          {imageCaption ? <p className="mt-3 text-xs text-slate-500">{imageCaption}</p> : null}
          {translation.keyPoints.length > 0 ? (
            <div className="mt-8 rounded-2xl border border-line bg-mist/70 p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">Das Wichtigste in Kürze</h2>
              <ul className="article-list mt-3">
                {translation.keyPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <ArticleBody paragraphs={translation.body} />
          {translation.whyItMatters ? (
            <div className="mt-8 rounded-2xl border border-line bg-sky/40 p-5">
              <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">Warum das wichtig ist</h2>
              <p className="mt-3 leading-7 text-slate-700">{translation.whyItMatters}</p>
            </div>
          ) : null}
          {/saporischschja|zaporizh/i.test([translation.title, translation.lead, ...translation.body].join(" ")) ? (
            <HelpZaporizhzhiaCallout copy={helpDe} />
          ) : null}
          <div className="mt-8 rounded-2xl border border-line bg-mist/70 p-4 text-sm leading-6 text-slate-600">
            {sourceName ? <p className="font-semibold text-ink">Quelle: {sourceName}</p> : null}
            <p className="mt-2">
              Dieser Artikel wurde von der Redaktion aus dem Englischen übersetzt.{" "}
              <Link href={englishPath} hrefLang="en" className="font-semibold text-brand hover:underline">
                Zum englischen Original
              </Link>
            </p>
          </div>
          {related.length > 0 ? (
            <div className="mt-10">
              <h2 className="text-xl font-semibold text-ink">Weitere Nachrichten auf Deutsch</h2>
              <ul className="mt-4 space-y-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/de/news/${item.slug}`} className="font-medium text-ink transition hover:text-brand">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </article>
    </section>
  );
}
