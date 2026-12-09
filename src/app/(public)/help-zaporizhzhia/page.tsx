import Image from "next/image";
import Link from "next/link";
import { HelpContactBox } from "@/components/help-zaporizhzhia";
import { PageShell } from "@/components/page-shell";
import {
  HELP_BASE_PATH,
  helpContacts,
  helpFacts,
  helpFaq,
  helpFund,
  helpGuides
} from "@/lib/help-zaporizhzhia";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";

const title = "Help Zaporizhzhia: Support Displaced Families, Children and People with Disabilities";
const description =
  "How to help people in Zaporizhzhia, Ukraine: displaced families, children and people with disabilities in a frontline city. Practical guides and a direct contact.";

export const metadata = buildMetadata({
  title: "Help Zaporizhzhia: Support Displaced Families and Children",
  description,
  path: HELP_BASE_PATH,
  keywords: [
    "help Zaporizhzhia",
    "Zaporizhzhia charity",
    "donate Zaporizhzhia",
    "help displaced people Ukraine",
    "help Ukrainian children",
    "help people with disabilities Ukraine"
  ],
  imagePath: "/help/help-zaporizhzhia-hero.png",
  imageAlt: "Illustration of Zaporizhzhia at dusk with a heart above the city"
});

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": absoluteUrl(`${HELP_BASE_PATH}#fund`),
    name: helpFund.name,
    alternateName: helpFund.localName,
    description: helpFund.description,
    url: absoluteUrl(HELP_BASE_PATH),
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
    mainEntity: helpFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer }
    }))
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: siteConfig.name, item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Help Zaporizhzhia", item: absoluteUrl(HELP_BASE_PATH) }
    ]
  }
];

export default function HelpZaporizhzhiaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageShell eyebrow="Help Zaporizhzhia" title={title} description={description}>
        <div className="flex flex-wrap gap-3">
          <a
            href="#contact"
            className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand/90"
          >
            I want to help
          </a>
          <a
            href="#guides"
            className="rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-mist"
          >
            Read the guides
          </a>
        </div>
      </PageShell>

      <div className="container-shell space-y-8 pb-12 sm:space-y-10 sm:pb-16">
        <figure className="overflow-hidden rounded-3xl border border-line">
          <Image
            src="/help/help-zaporizhzhia-hero.svg"
            alt="Illustration of Zaporizhzhia at dusk with the river and the dam, a heart above the city"
            width={1200}
            height={675}
            priority
            unoptimized
            className="h-auto w-full"
          />
        </figure>

        <section className="grid gap-4 sm:grid-cols-3" aria-label="Zaporizhzhia in numbers">
          {helpFacts.map((fact) => (
            <div key={fact.label} className="panel p-5">
              <p className="text-3xl font-semibold tracking-tight text-ink">{fact.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{fact.label}</p>
              <a href={fact.source.url} rel="noopener" className="mt-3 inline-block text-xs text-slate-500 underline">
                Source
              </a>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="panel p-5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">Who we are</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {helpFund.name} ({helpFund.localName})
            </h2>
            <div className="reading-copy mt-5 space-y-4">
              <p>
                We are a charitable foundation in Zaporizhzhia, a city of about 700,000 people roughly 20 kilometres from
                the front line. Around 200,000 of its residents are people who fled occupied and frontline towns.
              </p>
              <p>We help three groups that the war hits hardest:</p>
              <ul>
                <li>
                  <Link href={`${HELP_BASE_PATH}/help-internally-displaced-people-ukraine`}>Internally displaced families</Link>{" "}
                  who arrived with almost nothing;
                </li>
                <li>
                  <Link href={`${HELP_BASE_PATH}/help-children-ukraine-war`}>Children</Link> growing up with sirens, shelters
                  and blackouts;
                </li>
                <li>
                  <Link href={`${HELP_BASE_PATH}/help-people-with-disabilities-ukraine`}>People with disabilities</Link> for
                  whom every alert and blackout is harder.
                </li>
              </ul>
              <p>
                You can help with money, supplies, equipment or your skills, from anywhere in the world. Write to us and we
                will tell you what is needed this week.
              </p>
            </div>
          </article>
          <HelpContactBox />
        </section>

        <section id="guides" className="scroll-mt-24">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">Guides</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">How you can help</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {helpGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`${HELP_BASE_PATH}/${guide.slug}`}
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
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">Questions</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-5 divide-y divide-line">
            {helpFaq.map((item) => (
              <details key={item.question} className="group py-4">
                <summary className="cursor-pointer list-none text-base font-semibold text-ink">
                  {item.question}
                </summary>
                <p className="mt-2 text-[15px] leading-7 text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <p className="text-sm leading-6 text-slate-500">
          New Ukraine Daily is the newsroom; the {helpFund.name} is a separate charitable foundation in the same city.
          Donations to the newsroom on the <Link href="/donate" className="underline">Support page</Link> pay for running
          this website and do not go to the foundation.
        </p>
      </div>
    </>
  );
}
