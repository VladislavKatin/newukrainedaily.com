import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HelpContactBox, HelpInline } from "@/components/help-zaporizhzhia";
import {
  HELP_BASE_PATH,
  getHelpGuide,
  helpFund,
  helpGuides,
  helpShareImage,
  helpUpdated
} from "@/lib/help-zaporizhzhia";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return helpGuides.map((guide) => ({ slug: guide.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const guide = getHelpGuide(slug);

  if (!guide) {
    return {};
  }

  return buildMetadata({
    title: guide.metaTitle,
    description: guide.description,
    path: `${HELP_BASE_PATH}/${guide.slug}`,
    keywords: guide.keywords,
    imagePath: helpShareImage(guide.image),
    imageAlt: guide.imageAlt
  });
}

export default async function HelpGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getHelpGuide(slug);

  if (!guide) {
    notFound();
  }

  const url = absoluteUrl(`${HELP_BASE_PATH}/${guide.slug}`);
  const others = helpGuides.filter((item) => item.slug !== guide.slug).slice(0, 4);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      image: absoluteUrl(helpShareImage(guide.image)),
      datePublished: helpUpdated,
      dateModified: helpUpdated,
      inLanguage: "en",
      mainEntityOfPage: url,
      author: { "@type": "Person", name: "Vladyslav Kot", url: absoluteUrl("/newsroom#editor") },
      publisher: { "@type": "NewsMediaOrganization", name: siteConfig.name, url: absoluteUrl("/") },
      about: { "@id": absoluteUrl(`${HELP_BASE_PATH}#fund`) },
      keywords: guide.keywords.join(", ")
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: siteConfig.name, item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Help Zaporizhzhia", item: absoluteUrl(HELP_BASE_PATH) },
        { "@type": "ListItem", position: 3, name: guide.title, item: url }
      ]
    }
  ];

  return (
    <section className="container-shell py-8 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="panel p-5 sm:p-10">
          <nav className="text-xs font-semibold uppercase tracking-[0.2em] text-brand" aria-label="Breadcrumb">
            <Link href={HELP_BASE_PATH}>Help Zaporizhzhia</Link>
          </nav>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{guide.title}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-700">{guide.lead}</p>
          <p className="mt-3 text-xs text-slate-500">
            By Vladyslav Kot, Zaporizhzhia · Updated{" "}
            <time dateTime={helpUpdated}>
              {new Date(helpUpdated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </time>
          </p>
          <figure className="mt-6 overflow-hidden rounded-3xl border border-line">
            <Image src={guide.image} alt={guide.imageAlt} width={1200} height={675} priority unoptimized className="h-auto w-full" />
          </figure>

          <div className="reading-copy mt-8 space-y-8">
            {guide.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight text-ink">{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>
                    <HelpInline text={paragraph} />
                  </p>
                ))}
                {section.bullets ? (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>
                        <HelpInline text={bullet} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-10">
            <HelpContactBox />
          </div>

          {guide.sources.length ? (
            <div className="mt-8 rounded-2xl border border-line bg-mist/70 p-4 text-sm leading-6 text-slate-600">
              <p className="font-semibold text-ink">Sources</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {guide.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} rel="noopener" className="underline underline-offset-2">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <aside className="grid gap-6 lg:sticky lg:top-24">
          <div className="panel p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">{helpFund.name}</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">{helpFund.description}</p>
            <Link href={`${HELP_BASE_PATH}#contact`} className="mt-4 inline-block text-sm font-semibold text-brand">
              Contact us →
            </Link>
          </div>
          <div className="panel p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">More guides</p>
            <ul className="mt-4 space-y-3 text-sm leading-6">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link href={`${HELP_BASE_PATH}/${item.slug}`} className="text-ink hover:text-brand">
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={HELP_BASE_PATH} className="font-semibold text-brand">
                  All ways to help →
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </article>
    </section>
  );
}
