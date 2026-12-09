import type { Metadata } from "next";
import { findHelpGuide, helpAlternates } from "@/lib/help-locales";
import { helpShareImage, type HelpCopy } from "@/lib/help-zaporizhzhia";
import { buildMetadata } from "@/lib/seo";

function withLanguages(metadata: Metadata, copy: HelpCopy, slug?: string): Metadata {
  const alternates = helpAlternates(copy, slug);

  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      languages: { en: alternates.en, de: alternates.de, "x-default": alternates.en }
    },
    openGraph: { ...metadata.openGraph, locale: copy.ogLocale }
  };
}

export function buildHelpHubMetadata(copy: HelpCopy): Metadata {
  return withLanguages(
    buildMetadata({
      title: copy.hub.metaTitle,
      description: copy.hub.description,
      path: copy.basePath,
      keywords: copy.hub.keywords,
      imagePath: "/help/help-zaporizhzhia-hero.png",
      imageAlt: copy.hub.shareAlt
    }),
    copy
  );
}

export function buildHelpGuideMetadata(copy: HelpCopy, slug: string): Metadata {
  const guide = findHelpGuide(copy, slug);

  if (!guide) {
    return {};
  }

  return withLanguages(
    buildMetadata({
      title: guide.metaTitle,
      description: guide.description,
      path: `${copy.basePath}/${guide.slug}`,
      keywords: guide.keywords,
      imagePath: helpShareImage(guide.image),
      imageAlt: guide.imageAlt
    }),
    copy,
    guide.slug
  );
}
