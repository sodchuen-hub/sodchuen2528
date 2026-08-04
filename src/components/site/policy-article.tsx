import { Check, ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Reveal } from "@/components/site/reveal";
import { Icon } from "@/lib/icon-map";
import { Link } from "@/i18n/navigation";
import { policies, localizePolicy, type Policy } from "@/lib/policies";
import { formatJobDate } from "@/lib/jobs";
import { t, format } from "@/lib/ui";

export function PolicyArticle({ policy, locale }: { policy: Policy; locale: string }) {
  const p = localizePolicy(policy, locale);
  const others = policies
    .filter((other) => other.slug !== policy.slug)
    .map((other) => localizePolicy(other, locale));

  return (
    <>
      <section className="border-b border-border bg-surface-muted/40">
        <div className="container-page py-12 lg:py-16">
          <Breadcrumb
            items={[
              { label: t(locale, "common", "home"), href: "/" },
              { label: t(locale, "policyPage", "breadcrumb") },
            ]}
          />
          <div className="mt-6 flex items-start gap-4">
            <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 sm:flex">
              <Icon name={p.icon} className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
                {t(locale, "policyPage", "eyebrow")}
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">{p.title}</h1>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink-500">{p.summary}</p>
              <p className="mt-4 text-sm text-ink-400">
                {format(t(locale, "policyPage", "effectiveFrom"), {
                  date: formatJobDate(p.effectiveDate, locale),
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="max-w-3xl space-y-10">
            {p.sections.map((section, i) => (
              <Reveal key={section.heading} delay={Math.min(i, 4) * 0.05}>
                <article id={`section-${i + 1}`} className="scroll-mt-24">
                  <h2 className="text-lg font-semibold text-ink-900">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3 leading-relaxed text-ink-600">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-ink-600">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-brand-600" />
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            ))}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
            <nav className="rounded-2xl border border-border bg-surface p-5" aria-label={t(locale, "policyPage", "tocTitle")}>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                {t(locale, "policyPage", "tocTitle")}
              </p>
              <ul className="mt-3 space-y-2">
                {p.sections.map((section, i) => (
                  <li key={section.heading}>
                    <a
                      href={`#section-${i + 1}`}
                      className="focus-ring block rounded-lg text-sm leading-relaxed text-ink-500 transition-colors hover:text-brand-700"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                {t(locale, "policyPage", "relatedTitle")}
              </p>
              <ul className="mt-3 space-y-2">
                {others.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/${other.slug}`}
                      className="focus-ring flex items-center gap-2 rounded-lg text-sm text-ink-600 transition-colors hover:text-brand-700"
                    >
                      <Icon name={other.icon} className="h-4 w-4 shrink-0 text-ink-400" />
                      {other.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-ink-950 p-5 text-white">
              <p className="text-sm font-semibold">{t(locale, "policyPage", "helpTitle")}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-400">{t(locale, "policyPage", "helpBody")}</p>
              <Link
                href="/contact"
                className="focus-ring mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-400 hover:text-brand-300"
              >
                {t(locale, "policyPage", "helpCta")} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
