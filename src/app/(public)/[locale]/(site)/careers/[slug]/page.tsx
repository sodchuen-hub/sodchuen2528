import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, CalendarDays, Check, Gift, MapPin, Users, Wallet } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/site/reveal";
import { JobApplicationForm } from "@/components/site/job-application-form";
import { Icon } from "@/lib/icon-map";
import { company } from "@/lib/content";
import { fetchJobs, formatJobDate, getJob, localizeJob } from "@/lib/jobs";
import { format, t } from "@/lib/ui";

type Params = Promise<{ slug: string; locale: string }>;

export async function generateStaticParams() {
  return (await fetchJobs()).map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug, locale } = await params;
  const job = await getJob(slug);
  if (!job) return {};
  const localized = localizeJob(job, locale);
  return {
    title: localized.title,
    description: localized.summary,
    openGraph: { title: localized.title, description: localized.summary },
  };
}

export default async function JobDetailPage({ params }: { params: Params }) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const all = await fetchJobs();
  const found = all.find((job) => job.slug === slug);
  if (!found) notFound();

  const job = localizeJob(found, locale);
  const others = all
    .filter((other) => other.slug !== slug)
    .slice(0, 3)
    .map((other) => localizeJob(other, locale));

  const facts = [
    { icon: MapPin, label: t(locale, "jobDetail", "locationLabel"), value: job.location },
    { icon: Wallet, label: t(locale, "jobDetail", "salaryLabel"), value: job.salary },
    { icon: Users, label: t(locale, "jobDetail", "openingsLabel"), value: format(t(locale, "careersPage", "seatsOpen"), { count: job.openings }) },
    { icon: CalendarDays, label: t(locale, "jobDetail", "postedLabel"), value: formatJobDate(job.postedAt, locale) },
  ];

  const sections = [
    { title: t(locale, "jobDetail", "responsibilitiesTitle"), items: job.responsibilities, icon: Check },
    { title: t(locale, "jobDetail", "qualificationsTitle"), items: job.qualifications, icon: Check },
    { title: t(locale, "jobDetail", "benefitsTitle"), items: job.benefits, icon: Gift },
  ];

  return (
    <div className="container-page py-10 lg:py-14">
      <Breadcrumb
        items={[
          { label: t(locale, "common", "home"), href: "/" },
          { label: t(locale, "common", "careers"), href: "/careers" },
          { label: job.title },
        ]}
      />

      <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
              <Icon name={job.icon} className="h-6 w-6" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="muted">{job.departmentLabel}</Badge>
                <Badge variant="outline">{job.typeLabel}</Badge>
                {job.featured && <Badge variant="brand">{t(locale, "careersPage", "featuredBadge")}</Badge>}
              </div>
              <h1 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-3xl">
                {job.title}
              </h1>
            </div>
          </div>

          <p className="mt-6 text-base leading-relaxed text-ink-500">{job.summary}</p>

          <dl className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-border bg-surface p-6 sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-start gap-3">
                <fact.icon className="mt-0.5 h-4 w-4 shrink-0 text-ink-400" />
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-ink-400">{fact.label}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-ink-900">{fact.value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#apply"
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-white hover:bg-ink-800"
            >
              {t(locale, "jobDetail", "applyNow")}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${company.email}?subject=${encodeURIComponent(job.title)}`}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3 text-sm font-medium text-ink-900 hover:bg-surface-muted"
            >
              {t(locale, "jobDetail", "contactHr")}
            </a>
          </div>

          <div className="mt-12 space-y-10">
            {sections.map((section) => (
              <Reveal key={section.title}>
                <section>
                  <h2 className="text-lg font-semibold text-ink-900">{section.title}</h2>
                  <ul className="mt-4 space-y-3">
                    {section.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-600">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                          <section.icon className="h-3 w-3" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <Link
              href="/careers"
              className="focus-ring inline-flex items-center gap-2 text-sm font-medium text-ink-600 hover:text-ink-900"
            >
              <ArrowLeft className="h-4 w-4" />
              {t(locale, "jobDetail", "backToList")}
            </Link>
          </div>
        </div>

        <div>
          <div className="lg:sticky lg:top-24">
            <div id="apply" className="scroll-mt-24 rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-ink-900">{t(locale, "jobDetail", "applyTitle")}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{t(locale, "jobDetail", "applySubtitle")}</p>
              <div className="mt-6">
                <JobApplicationForm
                  defaultJobSlug={job.slug}
                  positions={all.map((item) => ({
                    slug: item.slug,
                    title: item.title,
                    titleEn: item.titleEn,
                  }))}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {others.length > 0 && (
        <section className="mt-20 border-t border-border pt-12">
          <h2 className="text-lg font-semibold text-ink-900">{t(locale, "jobDetail", "otherOpenings")}</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/careers/${other.slug}`}
                className="focus-ring group rounded-2xl border border-border bg-surface p-5 transition-all hover:border-brand-600 hover:shadow-soft"
              >
                <Badge variant="muted">{other.departmentLabel}</Badge>
                <h3 className="mt-3 text-sm font-semibold leading-snug text-ink-900 group-hover:text-brand-700">
                  {other.title}
                </h3>
                <p className="mt-1.5 text-xs text-ink-500">{other.location}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
