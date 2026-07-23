import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { coreValues } from "@/lib/content";

export function ValuesGrid() {
  return (
    <section className="bg-ink-950 py-20 text-white lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="ค่านิยมองค์กร"
          title="SODCHUEN — 8 ตัวอักษร 8 หลักการทำงาน"
          description="ค่านิยมที่หล่อหลอมทีมงานสดชื่น2528 ทุกคน ให้ส่งมอบสินค้าและบริการที่ดีที่สุดในทุกวัน"
          className="[&_h2]:text-white [&_p]:text-ink-400"
        />
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {coreValues.map((v, i) => (
            <Reveal key={v.letter} delay={i * 0.05}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-brand-500/50 hover:bg-white/[0.06]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 text-lg font-bold">
                  {v.letter}
                </span>
                <h3 className="mt-4 text-sm font-semibold text-white">{v.en}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-400">{v.th}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
