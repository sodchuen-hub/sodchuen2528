import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { FacilityGallery } from "@/components/site/facility-gallery";
import { TimelineSection } from "@/components/site/timeline-section";
import { VisionMission } from "@/components/site/vision-mission";
import { ValuesGrid } from "@/components/site/values-grid";
import { CtaSection } from "@/components/site/cta-section";
import { historyParagraphs, historyParagraphsEn, departments, departmentsEn, stats, statsEn } from "@/lib/content";
import { Icon } from "@/lib/icon-map";
import { t } from "@/lib/ui";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา",
  description: "ประวัติความเป็นมา วิสัยทัศน์ พันธกิจ และค่านิยมองค์กรของบริษัท สดชื่น2528 จำกัด",
};

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const paragraphs = locale === "en" ? historyParagraphsEn : historyParagraphs;
  const depts = locale === "en" ? departmentsEn : departments;
  const statItems = locale === "en" ? statsEn : stats;

  return (
    <>
      <section className="border-b border-border bg-surface-muted/60 py-16 lg:py-20">
        <div className="container-page">
          <Breadcrumb items={[{ label: t(locale, "common", "home"), href: "/" }, { label: t(locale, "common", "about") }]} />
          <Reveal>
            <h1 className="mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
              {t(locale, "about", "heroTitle")}
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 max-w-xl text-balance text-lg leading-relaxed text-ink-500">
              {t(locale, "about", "heroSubtitle")}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading eyebrow={t(locale, "about", "historyEyebrow")} title={t(locale, "about", "historyTitle")} />
            <div className="mt-8 space-y-5">
              {paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p className="text-balance leading-relaxed text-ink-600">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.15}>
            <div className="rounded-2xl border border-border bg-surface p-8 shadow-soft lg:sticky lg:top-28">
              <div className="flex justify-center">
                <Image
                  src="/brand/logo-full.png"
                  alt={t(locale, "about", "logoAlt")}
                  width={120}
                  height={120}
                  className="h-24 w-24 object-contain"
                />
              </div>
              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-ink-400">{t(locale, "about", "overviewLabel")}</h3>
              <dl className="mt-6 grid grid-cols-2 gap-6">
                {statItems.map((s) => (
                  <div key={s.label}>
                    <dt className="text-xs text-ink-400">{s.label}</dt>
                    <dd className="mt-1 text-2xl font-semibold text-ink-900">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 border-t border-border pt-6">
                <h4 className="text-sm font-semibold text-ink-900">{t(locale, "about", "departmentsLabel")}</h4>
                <ul className="mt-3 space-y-2">
                  {depts.map((d) => (
                    <li key={d} className="flex items-center gap-2.5 text-sm text-ink-600">
                      <Icon name="CircleCheck" className="h-4 w-4 shrink-0 text-brand-600" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <TimelineSection />
      <VisionMission />
      <ValuesGrid />

      <section className="container-page py-20 lg:py-28">
        <SectionHeading
          eyebrow={t(locale, "about", "facilityEyebrow")}
          title={t(locale, "about", "facilityTitle")}
          description={t(locale, "about", "facilityDescription")}
          align="center"
          className="mx-auto"
        />
        <div className="mt-14">
          <FacilityGallery />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
