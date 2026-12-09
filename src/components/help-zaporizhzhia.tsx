import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { findHelpGuide, helpAlternates, otherHelpLocale } from "@/lib/help-locales";
import { helpContacts, helpShareImage, helpUpdated, type HelpCopy } from "@/lib/help-zaporizhzhia";
import { absoluteUrl, siteConfig } from "@/lib/site";

// Turns "[label](/path)" inside guide text into links; everything else stays plain text.
export function HelpInline({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text))) {
    if (match.index > last) {
      parts.push(text.slice(last, match.index));
    }
    const [, label, href] = match;
    parts.push(
      href.startsWith("/") ? (
        <Link key={match.index} href={href} className="font-medium text-brand underline underline-offset-4">
          {label}
        </Link>
      ) : (
        <a key={match.index} href={href} rel="noopener" className="font-medium text-brand underline underline-offset-4">
          {label}
        </a>
      )
    );
    last = match.index + match[0].length;
  }

  if (last < text.length) {
    parts.push(text.slice(last));
  }

  return <>{parts}</>;
}

export function HelpContactBox({ copy }: { copy: HelpCopy }) {
  const { contact } = copy;

  return (
    <aside id="contact" className="scroll-mt-24 rounded-3xl border border-brand/20 bg-[#f3f8fe] p-5 sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">{copy.fund.name}</p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">{contact.heading}</h2>
      <p className="mt-3 text-[15px] leading-7 text-slate-600">{contact.text}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={helpContacts.telegramUrl}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2 rounded-full bg-[#229ED9] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1c8cc2]"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
            <path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5L18 6.2c.4-.4-.1-.6-.6-.2L6.2 13.1l-4.8-1.5c-1-.3-1-1 .2-1.5L20.5 2.9c.9-.3 1.6.2 1.4 1.4Z" />
          </svg>
          {contact.telegram}
        </a>
        <a
          href={`mailto:${helpContacts.email}?subject=${encodeURIComponent(contact.emailSubject)}`}
          className="inline-flex items-center rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-mist"
        >
          {contact.email}
        </a>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-500">
        {contact.telegramPrefix}: {helpContacts.telegramLabel} · {contact.emailPrefix}: {helpContacts.email}
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-500">{contact.bankNote}</p>
    </aside>
  );
}

// Short banner shown under news articles about Zaporizhzhia.
export function HelpZaporizhzhiaCallout({ copy }: { copy: HelpCopy }) {
  return (
    <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#FFD500]/60 bg-[#fffbe6] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <p className="text-sm leading-6 text-slate-700">
        <strong className="text-ink">{copy.callout.strong}</strong> {copy.callout.text}
      </p>
      <Link
        href={copy.basePath}
        className="shrink-0 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink/90"
      >
        {copy.callout.button}
      </Link>
    </div>
  );
}

function breadcrumb(copy: HelpCopy, last?: { name: string; url: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: siteConfig.name, item: absoluteUrl(copy.homePath) },
      { "@type": "ListItem", position: 2, name: copy.sectionName, item: absoluteUrl(copy.basePath) },
      ...(last ? [{ "@type": "ListItem", position: 3, name: last.name, item: last.url }] : [])
    ]
  };
}

export function HelpHubView({ copy }: { copy: HelpCopy }) {
  const { hub } = copy;
  const other = otherHelpLocale(copy);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "NGO",
      // One organisation for both languages, so Google links the pages together.
      "@id": absoluteUrl("/help-zaporizhzhia#fund"),
      name: copy.fund.name,
      alternateName: copy.fund.localName,
      description: copy.fund.description,
      url: absoluteUrl(copy.basePath),
      email: helpContacts.email,
      sameAs: [helpContacts.telegramUrl],
      areaServed: { "@type": "City", name: "Zaporizhzhia", containedInPlace: { "@type": "Country", name: "Ukraine" } },
      address: { "@type": "PostalAddress", addressLocality: "Zaporizhzhia", addressCountry: "UA" },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "donations and volunteering",
        email: helpContacts.email,
        url: helpContacts.telegramUrl,
        availableLanguage: ["English", "Ukrainian", "Russian"]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: copy.lang,
      mainEntity: copy.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer }
      }))
    },
    breadcrumb(copy)
  ];

  return (
    <div lang={copy.lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageShell eyebrow={hub.eyebrow} title={hub.title} description={hub.description}>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand/90"
          >
            {hub.ctaHelp}
          </a>
          <a
            href="#guides"
            className="rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-mist"
          >
            {hub.ctaGuides}
          </a>
          <Link href={other.basePath} hrefLang={other.lang} lang={other.lang} className="text-sm font-semibold text-brand hover:underline">
            {hub.otherLanguage}
          </Link>
        </div>
      </PageShell>

      <div className="container-shell space-y-8 pb-12 sm:space-y-10 sm:pb-16">
        <figure className="overflow-hidden rounded-3xl border border-line">
          <Image
            src="/help/help-zaporizhzhia-hero.svg"
            alt={hub.heroAlt}
            width={1200}
            height={675}
            priority
            unoptimized
            className="h-auto w-full"
          />
        </figure>

        <section className="grid gap-4 sm:grid-cols-3" aria-label={hub.factsLabel}>
          {copy.facts.map((fact) => (
            <div key={fact.label} className="panel p-5">
              <p className="text-3xl font-semibold tracking-tight text-ink">{fact.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{fact.label}</p>
              <a href={fact.source.url} rel="noopener" className="mt-3 inline-block text-xs text-slate-500 underline">
                {hub.sourceLabel}
              </a>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="panel p-5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">{hub.whoLabel}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {copy.fund.name} ({copy.fund.localName})
            </h2>
            <div className="reading-copy mt-5 space-y-4">
              {hub.whoParagraphs.map((paragraph) => (
                <p key={paragraph}>
                  <HelpInline text={paragraph} />
                </p>
              ))}
              <ul>
                {hub.whoBullets.map((bullet) => (
                  <li key={bullet}>
                    <HelpInline text={bullet} />
                  </li>
                ))}
              </ul>
              <p>{hub.whoOutro}</p>
            </div>
          </article>
          <HelpContactBox copy={copy} />
        </section>

        <section id="guides" className="scroll-mt-24">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">{hub.guidesLabel}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{hub.guidesHeading}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {copy.guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`${copy.basePath}/${guide.slug}`}
                className="panel group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Image
                  src={guide.image}
                  alt={guide.imageAlt}
                  width={1200}
                  height={675}
                  unoptimized
                  className="h-auto w-full border-b border-line"
                />
                <div className="p-5">
                  <h3 className="text-lg font-semibold leading-snug text-ink group-hover:text-brand">{guide.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{guide.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="panel p-5 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">{hub.faqLabel}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{hub.faqHeading}</h2>
          <div className="mt-5 divide-y divide-line">
            {copy.faq.map((item) => (
              <details key={item.question} className="group py-4">
                <summary className="cursor-pointer list-none text-base font-semibold text-ink">{item.question}</summary>
                <p className="mt-2 text-[15px] leading-7 text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <p className="text-sm leading-6 text-slate-500">
          <HelpInline text={hub.separateNote} />
        </p>
      </div>
    </div>
  );
}

export function HelpGuideView({ copy, slug }: { copy: HelpCopy; slug: string }) {
  const guide = findHelpGuide(copy, slug);

  if (!guide) {
    notFound();
  }

  const url = absoluteUrl(`${copy.basePath}/${guide.slug}`);
  const otherPath = helpAlternates(copy, guide.slug)[copy.lang === "en" ? "de" : "en"];
  const other = otherHelpLocale(copy);
  const index = copy.guides.indexOf(guide);
  // The next four guides in the list, wrapping around, so every guide gets links.
  const others = [1, 2, 3, 4].map((step) => copy.guides[(index + step) % copy.guides.length]);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      image: absoluteUrl(helpShareImage(guide.image)),
      datePublished: helpUpdated,
      dateModified: helpUpdated,
      inLanguage: copy.lang,
      mainEntityOfPage: url,
      author: { "@type": "Person", name: "Vladyslav Kot", url: absoluteUrl("/newsroom#editor") },
      publisher: { "@type": "NewsMediaOrganization", name: siteConfig.name, url: absoluteUrl("/") },
      about: { "@id": absoluteUrl("/help-zaporizhzhia#fund") },
      keywords: guide.keywords.join(", ")
    },
    breadcrumb(copy, { name: guide.title, url })
  ];

  return (
    <section lang={copy.lang} className="container-shell py-8 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="panel p-5 sm:p-10">
          <nav className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand" aria-label="Breadcrumb">
            <Link href={copy.basePath}>{copy.sectionName}</Link>
            <Link href={otherPath} hrefLang={other.lang} lang={other.lang} className="normal-case tracking-normal hover:underline">
              {copy.guide.otherLanguage}
            </Link>
          </nav>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{guide.title}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-700">{guide.lead}</p>
          <p className="mt-3 text-xs text-slate-500">
            {copy.guide.byline} · {copy.guide.updated}{" "}
            <time dateTime={helpUpdated}>
              {new Date(helpUpdated).toLocaleDateString(copy.dateLocale, { day: "numeric", month: "long", year: "numeric" })}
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
            <HelpContactBox copy={copy} />
          </div>

          {guide.sources.length ? (
            <div className="mt-8 rounded-2xl border border-line bg-mist/70 p-4 text-sm leading-6 text-slate-600">
              <p className="font-semibold text-ink">{copy.guide.sources}</p>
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
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">{copy.fund.name}</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">{copy.fund.description}</p>
            <Link href={`${copy.basePath}#contact`} className="mt-4 inline-block text-sm font-semibold text-brand">
              {copy.guide.contactUs}
            </Link>
          </div>
          <div className="panel p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">{copy.guide.moreGuides}</p>
            <ul className="mt-4 space-y-3 text-sm leading-6">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link href={`${copy.basePath}/${item.slug}`} className="text-ink hover:text-brand">
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={copy.basePath} className="font-semibold text-brand">
                  {copy.guide.allWays}
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </article>
    </section>
  );
}
