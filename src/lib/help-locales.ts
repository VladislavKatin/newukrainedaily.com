import { helpEn, type HelpCopy, type HelpLang } from "@/lib/help-zaporizhzhia";
import { helpDe } from "@/lib/help-zaporizhzhia-de";

export const helpLocales: Record<HelpLang, HelpCopy> = { en: helpEn, de: helpDe };

if (helpEn.guides.length !== helpDe.guides.length) {
  throw new Error("Help Zaporizhzhia: English and German guide lists must have the same length and order");
}

export function findHelpGuide(copy: HelpCopy, slug: string) {
  return copy.guides.find((guide) => guide.slug === slug) ?? null;
}

// Paths of the same page in every language, for hreflang and language links.
export function helpAlternates(copy: HelpCopy, slug?: string): Record<HelpLang, string> {
  const index = slug ? copy.guides.findIndex((guide) => guide.slug === slug) : -1;
  const pathFor = (target: HelpCopy) =>
    index >= 0 ? `${target.basePath}/${target.guides[index].slug}` : target.basePath;

  return { en: pathFor(helpEn), de: pathFor(helpDe) };
}

export function otherHelpLocale(copy: HelpCopy) {
  return copy.lang === "en" ? helpDe : helpEn;
}
