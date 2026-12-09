import Link from "next/link";
import { HELP_BASE_PATH, helpContacts, helpFund } from "@/lib/help-zaporizhzhia";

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

export function HelpContactBox({ heading = "Want to help? Write to us" }: { heading?: string }) {
  return (
    <aside id="contact" className="rounded-3xl border border-brand/20 bg-[#f3f8fe] p-5 sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand">{helpFund.name}</p>
      <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">{heading}</h2>
      <p className="mt-3 text-[15px] leading-7 text-slate-600">
        Tell us how you would like to help: money, supplies, equipment or your skills. We will reply with what is needed
        right now in Zaporizhzhia and how to send it. We answer in English, Ukrainian and Russian.
      </p>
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
          Message us on Telegram
        </a>
        <a
          href={`mailto:${helpContacts.email}?subject=${encodeURIComponent("Help for Zaporizhzhia")}`}
          className="inline-flex items-center rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-mist"
        >
          Email us
        </a>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-500">
        Telegram: {helpContacts.telegramLabel} · Email: {helpContacts.email}
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        The foundation&apos;s bank details will be published here soon. Until then, write to us and we will send official
        details directly.
      </p>
    </aside>
  );
}

// Short banner shown under news articles about Zaporizhzhia.
export function HelpZaporizhzhiaCallout() {
  return (
    <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#FFD500]/60 bg-[#fffbe6] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <p className="text-sm leading-6 text-slate-700">
        <strong className="text-ink">Want to help people in Zaporizhzhia?</strong> Displaced families, children and people
        with disabilities here need support.
      </p>
      <Link
        href={HELP_BASE_PATH}
        className="shrink-0 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink/90"
      >
        See how to help →
      </Link>
    </div>
  );
}
