import { getLocale } from "next-intl/server";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { timeline, timelineEn } from "@/lib/content";
import { t } from "@/lib/ui";

export async function TimelineSection() {
  const locale = await getLocale();
  const items = locale === "en" ? timelineEn : timeline;
  return (
    <section className="container-page py-20 lg:py-28">
      <SectionHeading
        eyebrow={t(locale, "timeline", "eyebrow")}
        title={t(locale, "timeline", "title")}
        align="center"
        className="mx-auto"
      />
      <div className="relative mx-auto mt-16 max-w-3xl">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-border sm:left-1/2" />
        <div className="space-y-10">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div
                className={`relative flex flex-col gap-2 pl-12 sm:w-1/2 sm:pl-0 sm:pr-10 ${
                  i % 2 === 1 ? "sm:ml-auto sm:pl-10 sm:pr-0 sm:text-left" : "sm:text-right"
                }`}
              >
                <span className="absolute left-[9px] top-1.5 h-3 w-3 rounded-full border-2 border-brand-600 bg-surface sm:left-auto sm:right-[-6.5px] sm:top-1.5" />
                <span className={`hidden sm:block ${i % 2 === 1 ? "" : "sm:hidden"}`} />
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">{item.date}</p>
                <h3 className="text-lg font-semibold text-ink-900">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-500">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
