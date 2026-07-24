import { getLocale } from "next-intl/server";
import { Reveal } from "./reveal";
import { stats, statsEn } from "@/lib/content";

export async function StatsStrip() {
  const locale = await getLocale();
  const items = locale === "en" ? statsEn : stats;
  return (
    <section className="container-page -mt-1 py-16">
      <div className="grid grid-cols-2 gap-4 rounded-2xl border border-border bg-surface p-8 shadow-soft sm:grid-cols-4 sm:p-10">
        {items.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.07} className="text-center sm:text-left">
            <p className="text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">{s.value}</p>
            <p className="mt-1.5 text-xs font-medium uppercase tracking-wide text-ink-400 sm:text-sm sm:normal-case sm:tracking-normal">
              {s.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
