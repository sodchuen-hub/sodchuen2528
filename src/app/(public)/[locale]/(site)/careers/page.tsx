import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArrowRight, Mail } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";
import { JobList } from "@/components/site/job-list";
import { Icon } from "@/lib/icon-map";
import { company } from "@/lib/content";
import { countOpenings, fetchJobs, localizeJob } from "@/lib/jobs";
import { t } from "@/lib/ui";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: t(locale, "careersPage", "metaTitle"),
    description: t(locale, "careersPage", "metaDescription"),
  };
}

export default async function CareersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const jobs = await fetchJobs();
  const localized = jobs.map((job) => localizeJob(job, locale));

  const stats = [
    { value: String(jobs.length), label: t(locale, "careersPage", "statOpenings"), unit: "" },
    { value: String(countOpenings(jobs)), label: t(locale, "careersPage", "statSeats"), unit: t(locale, "careersPage", "seatsUnit") },
    { value: "80+", label: t(locale, "careersPage", "statTeam"), unit: t(locale, "careersPage", "peopleUnit") },
  ];

  const perks = [
    { icon: "TrendingUp", title: t(locale, "careersPage", "perk1Title"), body: t(locale, "careersPage", "perk1Body") },
    { icon: "HeartHandshake", title: t(locale, "careersPage", "perk2Title"), body: t(locale, "careersPage", "perk2Body") },
    { icon: "GraduationCap", title: t(locale, "careersPage", "perk3Title"), body: t(locale, "careersPage", "perk3Body") },
    { icon: "Sparkles", title: t(locale, "careersPage", "perk4Title"), body: t(locale, "careersPage", "perk4Body") },
  ];

  const steps = [
    { title: t(locale, "careersPage", "step1Title"), body: t(locale, "careersPage", "step1Body") },
    { title: t(locale, "careersPage", "step2Title"), body: t(locale, "careersPage", "step2Body") },
    { title: t(locale, "careersPage", "step3Title"), body: t(locale, "careersPage", "step3Body") },
    { title: t(locale, "careersPage", "step4Title"), body: t(locale, "careersPage", "step4Body") },
  ];

  return (
    <>
      <section className="container-page py-12 lg:py-16">
        <Breadcrumb items={[{ label: t(locale, "common", "home"), href: "/" }, { label: t(locale, "common", "careers") }]} />
        <div className="mt-5 max-w-2xl">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
              {t(locale, "careersPage", "eyebrow")}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="whitespace-pre-line text-balance text-3xl font-semibold leading-[1.15] tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
              {t(locale, "careersPage", "title")}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-base leading-relaxed text-ink-500">{t(locale, "careersPage", "subtitle")}</p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <div className="rounded-2xl border border-border bg-surface p-6">
                <p className="text-3xl font-semibold tracking-tight text-ink-900">
                  {stat.value}
                  {stat.unit && <span className="ml-1.5 text-sm font-medium text-ink-500">{stat.unit}</span>}
                </p>
                <p className="mt-1 text-sm text-ink-500">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6">
          <a
            href="#openings"
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-white hover:bg-ink-800"
          >
            {t(locale, "careersPage", "openingsTitle")}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <section className="border-t border-border bg-surface-muted py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow={t(locale, "careersPage", "whyEyebrow")}
            title={t(locale, "careersPage", "whyTitle")}
            align="center"
            className="mx-auto"
          />
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {perks.map((perk, i) => (
              <Reveal key={perk.title} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-border bg-surface p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon name={perk.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-ink-900">{perk.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{perk.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="openings" className="scroll-mt-24 py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow={t(locale, "careersPage", "openingsEyebrow")}
            title={t(locale, "careersPage", "openingsTitle")}
            description={t(locale, "careersPage", "openingsSubtitle")}
          />
          <div className="mt-10">
            <JobList jobs={localized} />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-muted py-20 lg:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow={t(locale, "careersPage", "processEyebrow")}
            title={t(locale, "careersPage", "processTitle")}
            align="center"
            className="mx-auto"
          />
          <ol className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.06}>
                <li className="h-full rounded-2xl border border-border bg-surface p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-900 text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-ink-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col items-start gap-6 rounded-3xl bg-ink-950 px-8 py-12 text-white sm:px-12 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  {t(locale, "careersPage", "ctaTitle")}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-300">{t(locale, "careersPage", "ctaBody")}</p>
              </div>
              <a
                href={`mailto:${company.email}`}
                className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-ink-900 hover:bg-ink-100"
              >
                <Mail className="h-4 w-4" />
                {t(locale, "careersPage", "ctaButton")}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
