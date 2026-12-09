import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArticleJsonLd } from "@/components/article-json-ld";
import { ArticleBody } from "@/components/article-body";
import { ArticleOverview } from "@/components/article-overview";
import { ArticleKeyFacts } from "@/components/article-key-facts";
import { ArticleShareBar } from "@/components/article-share-bar";
import { ArticleStatusBanner } from "@/components/article-status-banner";
import { NewsletterCta } from "@/components/newsletter-cta";
import { RelatedEntries } from "@/components/related-entries";
import { HelpZaporizhzhiaCallout } from "@/components/help-zaporizhzhia";
import { helpEn } from "@/lib/help-zaporizhzhia";
import { getEntry, getEntrySlugsByType, getRelatedEntries } from "@/lib/content";
import { shouldBypassImageOptimization } from "@/lib/image";
import { buildArticleMetadata } from "@/lib/seo";
import { SUPPORTED_TOPICS, topicSlugFromLabel } from "@/lib/topic-taxonomy";
import { absoluteUrl } from "@/lib/site";
import { getStoryFormatConfig } from "@/lib/story-format";
import { getNewsRedirectSlug } from "@/lib/news-redirects";
import { getTranslationSlugForNews } from "@/lib/translations";

type Props = {
  params: Promise<{ slug: string }>;
};


export async function generateStaticParams() {
  const slugs = await getEntrySlugsByType("news", 100000);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const redirectSlug = getNewsRedirectSlug(slug);
  const entry = await getEntry("news", redirectSlug || slug);

  if (!entry) {
    return {};
  }

  const metadata = buildArticleMetadata(entry);
  const germanSlug = await getTranslationSlugForNews(entry.slug, "de");

  if (germanSlug) {
    metadata.alternates = {
      ...metadata.alternates,
      languages: {
        en: `/news/${entry.slug}`,
        de: `/de/news/${germanSlug}`,
        "x-default": `/news/${entry.slug}`
      }
    };
  }

  return metadata;
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const redirectSlug = getNewsRedirectSlug(slug);

  if (redirectSlug) {
    redirect(`/news/${redirectSlug}`);
  }

  const entry = await getEntry("news", slug);

  if (!entry) {
    notFound();
  }

  const related = await getRelatedEntries("news", entry.slug, 3);
  const mentionsZaporizhzhia = /zaporizh/i.test([entry.title, entry.lead, ...entry.body].join(" "));
  const germanSlug = await getTranslationSlugForNews(entry.slug, "de");
  // New articles have no source photo: their AI illustration becomes the main image.
  const heroImageUrl = entry.previewImageUrl || entry.generatedImageUrl;
  const heroImageAlt = entry.previewImageUrl ? entry.previewImageAlt : entry.generatedImageAlt;
  const heroImageCaption = entry.previewImageUrl ? entry.previewImageCaption : entry.generatedImageCaption;
  const unoptimizedPreview = shouldBypassImageOptimization(heroImageUrl);
  const unoptimizedGenerated = shouldBypassImageOptimization(entry.generatedImageUrl);
  const formatConfig = getStoryFormatConfig(entry);
  const shareUrl = absoluteUrl(`/news/${entry.slug}`);
  const sourceLabel = entry.sourceAttribution || (entry.author ? `Source: ${entry.author}` : null);
  const linkedTopics = new Set(SUPPORTED_TOPICS.map((topic) => topic.toLowerCase()));
  const visibleTopicTags = entry.tags.filter((tag) => linkedTopics.has(tag.toLowerCase())).slice(0, 4);

  return (
    <section className="container-shell py-8 sm:py-16">
      <ArticleJsonLd entry={entry} />
      <article className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="panel p-5 sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
            {formatConfig.sectionEyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:mt-4 sm:text-4xl">
            {entry.title}
          </h1>
          <p className="lede-copy mt-4 sm:mt-5">{entry.lead || entry.description}</p>
          <div className="meta-row mt-5 sm:mt-6">
            <span>{entry.author}</span>
            {entry.storyFormat ? <span>{entry.storyFormat}</span> : null}
            {entry.readingTimeMinutes ? <span>{entry.readingTimeMinutes} min read</span> : null}
            <time dateTime={entry.publishedAt}>{new Date(entry.publishedAt).toLocaleDateString("en-US")}</time>
            {entry.updatedAt ? <span>Updated {new Date(entry.updatedAt).toLocaleDateString("en-US")}</span> : null}
          </div>
          {germanSlug ? (
            <p className="mt-3 text-sm">
              <Link href={`/de/news/${germanSlug}`} hrefLang="de" lang="de" className="font-semibold text-brand hover:underline">
                Auf Deutsch lesen →
              </Link>
            </p>
          ) : null}
          <ArticleShareBar title={entry.title} url={shareUrl} />
          {visibleTopicTags.length ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {visibleTopicTags.map((tag) => (
                <Link
                  key={tag}
                  href={`/topic/${topicSlugFromLabel(tag)}`}
                  className="rounded-full bg-sky px-3 py-1 text-xs font-medium text-slate-700 transition hover:bg-sky/70"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          ) : null}
          <ArticleStatusBanner entry={entry} />
          {heroImageUrl ? (
            <div className="mt-6 overflow-hidden rounded-3xl border border-line sm:mt-8">
              <Image
                src={heroImageUrl}
                alt={heroImageAlt || entry.title}
                width={1200}
                height={675}
                unoptimized={unoptimizedPreview}
                sizes="(max-width: 768px) 100vw, 768px"
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          ) : null}
          {heroImageCaption ? (
            <p className="mt-3 text-xs text-slate-500">{heroImageCaption}</p>
          ) : null}
          <ArticleOverview
            keyPoints={entry.keyPoints}
            whyItMatters={entry.whyItMatters}
            sourceUrl={entry.sourceUrl}
          />
          <ArticleBody
            paragraphs={entry.body}
            showGeneratedImageAfterIndex={0}
            generatedImage={
              entry.generatedImageUrl &&
              entry.generatedImageUrl !== heroImageUrl ? (
                <figure className="overflow-hidden rounded-3xl border border-line">
                  <Image
                    src={entry.generatedImageUrl}
                    alt={entry.generatedImageAlt || entry.title}
                    width={1200}
                    height={675}
                    unoptimized={unoptimizedGenerated}
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="h-auto w-full object-cover"
                  />
                  {entry.generatedImageCaption ? (
                    <figcaption className="border-t border-line bg-mist px-4 py-3 text-xs leading-5 text-slate-600">
                      {entry.generatedImageCaption}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null
            }
          />
          {sourceLabel ? (
            <div className="mt-8 rounded-2xl border border-line bg-mist/70 p-4 text-sm leading-6 text-slate-600">
              <p className="font-semibold text-ink">{sourceLabel}</p>
              <p className="mt-2">
                This report is maintained as a live newsroom article. Headlines and top paragraphs may be tightened when fresh reporting changes the clearest angle.
              </p>
            </div>
          ) : null}
          {mentionsZaporizhzhia ? <HelpZaporizhzhiaCallout copy={helpEn} /> : null}
          <div className="mt-8">
            <NewsletterCta
              compact
              sourcePage={`/news/${entry.slug}`}
              title={formatConfig.newsletterTitle}
              description={formatConfig.newsletterDescription}
            />
          </div>
          <RelatedEntries title="Related News" entries={related} />
        </div>
        <div className="grid gap-6 lg:sticky lg:top-24">
          <ArticleKeyFacts lead={entry.lead} body={entry.body} tags={entry.tags} keyPoints={entry.keyPoints} whyItMatters={entry.whyItMatters} />
          <div className="panel p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">{formatConfig.sidebarTitle}</p>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
              {formatConfig.sidebarPoints.map((point) => (
                <p key={point}>{point}</p>
              ))}
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
