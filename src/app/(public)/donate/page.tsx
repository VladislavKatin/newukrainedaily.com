import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "@/components/external-link";
import { PageShell } from "@/components/page-shell";
import { buildMetadata } from "@/lib/seo";

const PAYPAL_EMAIL = "vladkatintam@gmail.com";
const PAYPAL_DONATE_URL = `https://www.paypal.com/donate/?business=${encodeURIComponent(PAYPAL_EMAIL)}&no_recurring=0&item_name=${encodeURIComponent("Support New Ukraine Daily")}&currency_code=EUR`;

export const metadata = buildMetadata({
  title: "Support New Ukraine Daily",
  description:
    "New Ukraine Daily is an independent newsroom based in Zaporizhzhia, Ukraine. Reader support via PayPal keeps daily Ukraine coverage free.",
  path: "/donate",
  keywords: ["support New Ukraine Daily", "independent Ukrainian news", "donate news Ukraine", "Zaporizhzhia newsroom"],
  imagePath: "/donate-support-hero.svg",
  imageAlt: "Support independent Ukraine news"
});

const fundingUses = [
  "AI and translation costs for daily articles and the German edition.",
  "Tools and services that keep the site fast, secure and free to read.",
  "Editor time for checking stories and writing original reports from Zaporizhzhia."
];

export default function DonatePage() {
  return (
    <>
      <PageShell
        eyebrow="Support"
        title="Support New Ukraine Daily"
        description="An independent English-language newsroom based in Zaporizhzhia, Ukraine. Free to read, funded by readers."
      />
      <section className="container-shell pb-12 sm:pb-16">
        <article className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
          <div className="panel p-5 sm:p-8 lg:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">Why support us</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Daily Ukraine news, edited close to the frontline, with no paywall.
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              New Ukraine Daily is run by a small independent team in Zaporizhzhia. We publish news, analysis and a German
              edition every day and keep everything free to read. There is no investor or political sponsor behind the site:
              reader support is what keeps it going.
            </p>
            <h3 className="mt-8 text-lg font-semibold text-ink">What your support pays for</h3>
            <ul className="mt-4 space-y-3">
              {fundingUses.map((item) => (
                <li key={item} className="rounded-2xl border border-line bg-mist px-4 py-4 text-sm leading-6 text-slate-700">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl border border-line bg-white p-4 text-sm leading-6 text-slate-600">
              Please note: New Ukraine Daily is a newsroom, not a charity. Contributions support the website and its editorial
              work; they are not passed on as humanitarian aid and are not tax-deductible. If you want to fund humanitarian aid
              directly, please give to a registered charity.
            </p>
          </div>

          <div className="panel p-5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">PayPal</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Support with PayPal</h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              One-off or monthly, any amount helps. Payments go to the editor&apos;s PayPal account.
            </p>
            <div className="mt-5 max-w-md overflow-hidden rounded-2xl border border-line bg-white p-3">
              <Image
                src="/paypal-badge.svg"
                alt="PayPal"
                width={520}
                height={180}
                sizes="(max-width: 768px) 100vw, 520px"
                className="h-auto w-full object-contain"
              />
            </div>
            <ExternalLink
              href={PAYPAL_DONATE_URL}
              rel="sponsored"
              className="mt-6 inline-flex rounded-full bg-brand px-6 py-3 text-base font-semibold text-white transition hover:bg-brand/90"
            >
              Support via PayPal
            </ExternalLink>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              PayPal email: <span className="font-semibold text-ink">{PAYPAL_EMAIL}</span>
            </p>
            <p className="mt-6 text-sm leading-7 text-slate-600">
              Questions about support? <Link href="/contact" className="font-semibold text-brand hover:underline">Contact the newsroom</Link>.
            </p>
          </div>
        </article>
      </section>
    </>
  );
}
