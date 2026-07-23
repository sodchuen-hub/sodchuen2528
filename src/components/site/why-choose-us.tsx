import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
import { Icon } from "@/lib/icon-map";
import { whyChooseUs } from "@/lib/content";

export function WhyChooseUs() {
  return (
    <section className="container-page py-20 lg:py-28">
      <SectionHeading
        eyebrow="ทำไมต้องสดชื่น2528"
        title="ช้อปสบายใจ มั่นใจได้ทุกออเดอร์"
        description="เราให้ความสำคัญกับคุณภาพสินค้าและความรู้สึกของลูกค้าในทุกขั้นตอน ตั้งแต่คัดสรรสินค้าจนถึงส่งถึงมือคุณ"
      />
      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {whyChooseUs.map((item, i) => (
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
