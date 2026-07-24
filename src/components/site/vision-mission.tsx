import { getLocale } from "next-intl/server";
import { Target, Compass } from "lucide-react";
import { Reveal } from "./reveal";
import { vision, visionEn, missions, missionsEn } from "@/lib/content";
import { t } from "@/lib/ui";

export async function VisionMission() {
  const locale = await getLocale();
  const v = locale === "en" ? visionEn : vision;
  const m = locale === "en" ? missionsEn : missions;
  return (
    <section className="bg-surface-muted py-20 lg:py-28">
      <div className="container-page grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="rounded-2xl bg-surface p-8 shadow-soft lg:sticky lg:top-28">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Compass className="h-6 w-6" />
            </div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">{v.heading}</p>
            <p className="mt-3 text-balance text-2xl font-medium leading-snug text-ink-900">
              “{v.statement}”
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-500">{v.note}</p>
          </div>
        </Reveal>

        <div>
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-900 text-white">
              <Target className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-semibold text-ink-900">{t(locale, "visionMission", "missionsHeading")}</h3>
          </div>
          <div className="space-y-4">
            {m.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <div className="flex gap-4 rounded-xl border border-border bg-surface p-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-semibold text-brand-700">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="font-medium text-ink-900">{item.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-ink-500">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
