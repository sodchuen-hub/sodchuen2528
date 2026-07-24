import { getLocale } from "next-intl/server";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { Icon } from "@/lib/icon-map";
import { whyChooseUs, whyChooseUsEn } from "@/lib/content";
import { t } from "@/lib/ui";

export async function WhyChooseUs() {
  const locale = await getLocale();
  const items = locale === "en" ? whyChooseUsEn : whyChooseUs;
  return (
    <section className="container-page py-20 lg:py-28">
      <SectionHeading
        eyebrow={t(locale, "whyChooseUs", "eyebrow")}
        title={t(locale, "whyChooseUs", "title")}
        description={t(locale, "whyChooseUs", "description")}
      />
      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08}>
            <div className="group h-full rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                <Icon name={item.icon} className="h-6 w-6" strokeWidth={1.6} />
              </div>
              <h3 className="mt-5 text-base font-semibold text-ink-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
