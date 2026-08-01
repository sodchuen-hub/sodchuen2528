"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { ArrowRight, CalendarDays, MapPin, Users, Wallet } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/lib/icon-map";
import { LocalizedJob, formatJobDate } from "@/lib/jobs";
import { cn } from "@/lib/utils";
import { format, t } from "@/lib/ui";
import { Reveal } from "./reveal";

export function JobList({ jobs }: { jobs: LocalizedJob[] }) {
  const locale = useLocale();
  const [department, setDepartment] = React.useState<string>("all");

  const departments = React.useMemo(() => {
    const seen = new Map<string, string>();
    jobs.forEach((job) => seen.set(job.department, job.departmentLabel));
    return Array.from(seen, ([value, label]) => ({ value, label }));
  }, [jobs]);

  const filtered = department === "all" ? jobs : jobs.filter((job) => job.department === department);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t(locale, "careersPage", "filterLabel")}>
        {[{ value: "all", label: t(locale, "careersPage", "filterAll") }, ...departments].map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setDepartment(option.value)}
            aria-pressed={department === option.value}
            className={cn(
              "focus-ring rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              department === option.value
                ? "border-ink-900 bg-ink-900 text-white"
                : "border-border-strong text-ink-600 hover:border-ink-400 hover:text-ink-900"
            )}
          >
            {option.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-border-strong px-6 py-14 text-center text-sm text-ink-500">
          {t(locale, "careersPage", "noResults")}
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filtered.map((job, i) => (
            <Reveal key={job.slug} delay={Math.min(i, 5) * 0.05}>
              <Link
                href={`/careers/${job.slug}`}
                className="focus-ring group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all hover:border-brand-600 hover:shadow-soft"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon name={job.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="muted">{job.departmentLabel}</Badge>
                      <Badge variant="outline">{job.typeLabel}</Badge>
                      {job.featured && <Badge variant="brand">{t(locale, "careersPage", "featuredBadge")}</Badge>}
                    </div>
                    <h3 className="mt-2.5 text-base font-semibold leading-snug text-ink-900 group-hover:text-brand-700">
                      {job.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-ink-500">{job.summary}</p>

                <dl className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-ink-600 sm:grid-cols-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-ink-400" />
                    <dd className="truncate">{job.location}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wallet className="h-4 w-4 shrink-0 text-ink-400" />
                    <dd className="truncate">{job.salary}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 shrink-0 text-ink-400" />
                    <dd>{format(t(locale, "careersPage", "seatsOpen"), { count: job.openings })}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 shrink-0 text-ink-400" />
                    <dd>
                      {t(locale, "careersPage", "postedOn")} {formatJobDate(job.postedAt, locale)}
                    </dd>
                  </div>
                </dl>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-900">
                  {t(locale, "careersPage", "viewDetail")}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
