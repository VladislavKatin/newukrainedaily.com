import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { shouldBypassImageOptimization } from "@/lib/image";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { listNewsTranslations } from "@/lib/translations";

const TITLE = "Ukraine-Nachrichten auf Deutsch – aktuelle Meldungen";
const DESCRIPTION =
  "Aktuelle Nachrichten aus der Ukraine auf Deutsch: Krieg, Diplomatie, Wirtschaft und Wiederaufbau – täglich von der Redaktion von New Ukraine Daily.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/de",
    languages: {
      en: "/",
      de: "/de",
      "x-default": "/"
    }
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl("/de"),
    type: "website",
    siteName: siteConfig.name,
    locale: "de_DE",
    images: [{ url: absoluteUrl(siteConfig.defaultOgImage), width: 1200, height: 630, alt: TITLE }]
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [absoluteUrl(siteConfig.defaultOgImage)]
  }
};

export default async function GermanHomePage() {
  const translations = (await listNewsTranslations("de")).slice(0, 200);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl("/de"),
    inLanguage: "de",
    isPartOf: { "@type": "WebSite", name: siteConfig.name, url: absoluteUrl("/") },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: translations.slice(0, 20).map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/de/news/${item.slug}`),
        name: item.title
      }))
    }
  };

  return (
    <section lang="de" className="container-shell py-8 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">{siteConfig.name} auf Deutsch</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Ukraine-Nachrichten auf Deutsch</h1>
        <p className="lede-copy mt-4">
          Ausgewählte Meldungen unserer Redaktion aus Saporischschja – zum Krieg in der Ukraine, zur Diplomatie, zur
          Wirtschaft und zum Wiederaufbau. Jeden Tag neu.{" "}
          <Link href="/" hrefLang="en" className="font-semibold text-brand hover:underline">
            English edition
          </Link>
        </p>
        <p className="mt-4 rounded-2xl border border-[#FFD500]/60 bg-[#fffbe6] p-4 text-sm leading-6 text-slate-700">
          <strong className="text-ink">Hilfe für Saporischschja:</strong> So unterstützen Sie vertriebene Familien, Kinder
          und Menschen mit Behinderung in unserer Stadt.{" "}
          <Link href="/de/hilfe-saporischschja" className="font-semibold text-brand hover:underline">
            Zu den Ratgebern →
          </Link>
        </p>
        {translations.length === 0 ? (
          <p className="mt-10 text-slate-600">Die ersten deutschen Artikel erscheinen in Kürze.</p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {translations.map((item) => (
              <article key={item.slug} className="panel overflow-hidden">
                {item.imageUrl ? (
                  <Link href={`/de/news/${item.slug}`}>
                    <Image
                      src={item.imageUrl}
                      alt={item.imageAlt || item.title}
                      width={800}
                      height={450}
                      unoptimized={shouldBypassImageOptimization(item.imageUrl)}
                      sizes="(max-width: 640px) 100vw, 480px"
                      className="h-auto w-full object-cover"
                    />
                  </Link>
                ) : null}
                <div className="p-5">
                  <time dateTime={item.createdAt} className="text-xs text-slate-500">
                    {new Date(item.createdAt).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" })}
                  </time>
                  <h2 className="mt-2 text-lg font-semibold leading-snug text-ink">
                    <Link href={`/de/news/${item.slug}`} className="transition hover:text-brand">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
