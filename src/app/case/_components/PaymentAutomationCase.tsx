import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "../../_lib/utils";
import PaymentFlow from "./PaymentFlow";
import {
  CaseLocale,
  paymentAutomationCase,
  paymentAutomationPaths,
} from "@/data/cases";

const CONTACT_EMAIL = "contact@adrianaito.com";

const sectionTitle =
  "text-sm font-bold uppercase tracking-widest text-link-hover mb-4";

const locales: { code: CaseLocale; label: string }[] = [
  { code: "pt", label: "PT" },
  { code: "en", label: "EN" },
];

export default function PaymentAutomationCase({
  locale,
}: {
  locale: CaseLocale;
}) {
  const c = paymentAutomationCase[locale];

  return (
    <main
      lang={c.htmlLang}
      className="min-h-screen w-full pt-16 lg:pt-0 lg:pl-28 font-common"
    >
      <article className="mx-auto max-w-2xl px-6 py-12 md:px-12 md:py-20 lg:py-24">
        <nav
          aria-label={c.languageLabel}
          className="mb-8 flex justify-end gap-2 text-sm font-bold tracking-widest"
        >
          {locales.map(({ code, label }, i) => (
            <span key={code} className="flex gap-2">
              {i > 0 && (
                <span aria-hidden="true" className="text-content-1">
                  |
                </span>
              )}
              {code === locale ? (
                <span aria-current="page" className="text-link-hover">
                  {label}
                </span>
              ) : (
                <Link
                  href={paymentAutomationPaths[code]}
                  hrefLang={code === "pt" ? "pt-BR" : "en"}
                  className="text-content-1 hover:text-link-hover hover:underline"
                >
                  {label}
                </Link>
              )}
            </span>
          ))}
        </nav>

        <header className="mb-12 md:mb-16">
          <p className="mb-4 font-ms-dos text-lg uppercase tracking-wide text-content-2">
            {c.eyebrow}
          </p>
          <h1 className="mb-6 font-main-title text-3xl font-bold leading-tight text-main-title md:text-4xl">
            {c.title}
          </h1>
          <p className="text-lg leading-relaxed text-content-2">
            {c.description}
          </p>
        </header>

        <section className="mb-12 md:mb-16" aria-labelledby="delivered">
          <h2 id="delivered" className={sectionTitle}>
            {c.deliveredTitle}
          </h2>
          <p className="mb-4 leading-relaxed text-content-2">
            {c.deliveredIntro}
          </p>
          <ul className="space-y-2 border-l-2 border-border/40 pl-5 leading-relaxed text-content-2">
            {c.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <PaymentFlow flow={c.flow} />

        <section className="mb-12 md:mb-16" aria-labelledby="start">
          <h2 id="start" className={sectionTitle}>
            {c.startTitle}
          </h2>
          {c.startParagraphs.map((paragraph, i) => (
            <p
              key={i}
              className={cn("leading-relaxed text-content-2", {
                "mb-4": i < c.startParagraphs.length - 1,
              })}
            >
              {paragraph}
            </p>
          ))}
        </section>

        <footer className="border-t border-border/30 pt-10">
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
              c.emailSubject
            )}`}
            className={cn(
              "inline-flex w-full items-center justify-center gap-2 sm:w-auto",
              "rounded border-2 border-link-hover px-6 py-3",
              "text-xs font-bold uppercase tracking-wider text-link-hover sm:text-sm sm:tracking-widest",
              "transition-colors hover:bg-link-hover hover:text-background",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link-hover"
            )}
          >
            {c.cta}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <p className="mt-4 text-sm text-content-1">
            {c.emailPrefix}{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline hover:text-link-hover"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
          <p className="mt-10 text-xs text-content-1">{c.anonymizedNote}</p>
        </footer>
      </article>
    </main>
  );
}
