import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { FacilityGallery } from "@/components/site/facility-gallery";
import { TimelineSection } from "@/components/site/timeline-section";
import { VisionMission } from "@/components/site/vision-mission";
import { ValuesGrid } from "@/components/site/values-grid";
import { CtaSection } from "@/components/site/cta-section";
import { historyParagraphs, departments, stats } from "@/lib/content";
import { Icon } from "@/lib/icon-map";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา",
  description: "ประวัติความเป็นมา วิสัยทัศน์ พันธกิจ และค่านิยมองค์กรของบริษัท สดชื่น2528 จำกัด",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-surface-muted/60 py-16 lg:py-20">
        <div className="container-page">
          <Breadcrumb items={[{ label: "หน้าแรก", href: "/" }, { label: "เกี่ยวกับเรา" }]} />
          <Reveal>
            <h1 className="mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
              เรื่องราวของสดชื่น2528
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 max-w-xl text-balance text-lg leading-relaxed text-ink-500">
              จากห้างหุ้นส่วนเล็ก ๆ สู่บริษัทที่เติบโตด้วยความซื่อสัตย์ คุณภาพ และหัวใจบริการแบบครอบครัว
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-page py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading eyebrow="ประวัติความเป็นมา" title="เส้นทางสู่การเป็นบริษัทชั้นนำด้านธุรกิจออนไลน์" />
            <div className="mt-8 space-y-5">
              {historyParagraphs.map((p, i) => (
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
                  alt="ตราสัญลักษณ์บริษัท สดชื่น2528 จำกัด"
                  width={120}
                  height={120}
                  className="h-24 w-24 object-contain"
                />
              </div>
              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-ink-400">ภาพรวมธุรกิจ</h3>
              <dl className="mt-6 grid grid-cols-2 gap-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="text-xs text-ink-400">{s.label}</dt>
                    <dd className="mt-1 text-2xl font-semibold text-ink-900">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 border-t border-border pt-6">
                <h4 className="text-sm font-semibold text-ink-900">ฝ่ายงานหลัก</h4>
                <ul className="mt-3 space-y-2">
                  {departments.map((d) => (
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
          eyebrow="พาชมองค์กร"
          title="สำนักงาน คลังสินค้า และทีมงานของเรา"
          description="เบื้องหลังทุกคำสั่งซื้อ คือทีมงานและระบบที่พร้อมดูแลคุณในทุกขั้นตอน"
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
