import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ContactForm } from "@/components/site/contact-form";
import { Accordion } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";
import { Icon } from "@/lib/icon-map";
import { company, faqs, faqsEn } from "@/lib/content";
import { FacebookIcon, InstagramIcon, LineIcon, TiktokIcon } from "@/components/site/social-icons";
import { t } from "@/lib/ui";

export const metadata: Metadata = {
  title: "ติดต่อเรา",
  description: "ช่องทางติดต่อสดชื่น2528 โทร อีเมล แผนที่บริษัท และแบบฟอร์มติดต่อทีมงาน",
};

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const faqItems = locale === "en" ? faqsEn : faqs;

  const infoCards = [
    { icon: "Phone", label: t(locale, "contactPage", "phoneLabel"), value: company.phone, sub: company.mobile },
    { icon: "Mail", label: t(locale, "contactPage", "emailLabel"), value: company.email, sub: t(locale, "contactPage", "emailSub") },
    { icon: "MapPin", label: t(locale, "contactPage", "addressLabel"), value: company.addressLine1, sub: company.addressLine2 },
    { icon: "Clock", label: t(locale, "contactPage", "hoursLabel"), value: t(locale, "contactPage", "hoursValue"), sub: t(locale, "contactPage", "hoursSub") },
  ];

  const socials = [
    { icon: FacebookIcon, label: "Facebook", href: company.socials.facebook },
    { icon: TiktokIcon, label: "TikTok", href: company.socials.tiktok },
    { icon: InstagramIcon, label: "Instagram", href: company.socials.instagram },
    { icon: LineIcon, label: "Line OA", href: company.socials.line },
  ];

  return (
    <>
      <section className="container-page py-12 lg:py-16">
        <Breadcrumb items={[{ label: t(locale, "common", "home"), href: "/" }, { label: t(locale, "common", "contact") }]} />
        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">{t(locale, "contactPage", "title")}</h1>
        <p className="mt-3 max-w-xl text-ink-500">{t(locale, "contactPage", "subtitle")}</p>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {infoCards.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-border bg-surface p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon name={c.icon} className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-medium uppercase tracking-wide text-ink-400">{c.label}</p>
                <p className="mt-1 text-sm font-medium text-ink-900">{c.value}</p>
                <p className="mt-0.5 text-xs text-ink-500">{c.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <div className="h-full">
              <h2 className="text-lg font-semibold text-ink-900">{t(locale, "contactPage", "messageTitle")}</h2>
              <div className="mt-5">
                <ContactForm />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col gap-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface-muted">
                <div
                  className="absolute inset-0 opacity-[0.35]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(23,25,26,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(23,25,26,0.08) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ink-900 text-white shadow-elevated">
                    <Icon name="MapPin" className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-medium text-ink-900">{t(locale, "contactPage", "mapPlaceholder")}</p>
                  <p className="max-w-[220px] text-xs text-ink-500">{company.addressLine1} {company.addressLine2}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="text-sm font-semibold text-ink-900">{t(locale, "contactPage", "socialTitle")}</h3>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="focus-ring flex items-center gap-2.5 rounded-xl border border-border px-4 py-3 text-sm text-ink-700 transition-colors hover:border-brand-600 hover:text-brand-700"
                    >
                      <s.icon className="h-4 w-4" /> {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="faq" className="border-t border-border bg-surface-muted py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading eyebrow={t(locale, "contactPage", "faqEyebrow")} title={t(locale, "contactPage", "faqTitle")} align="center" className="mx-auto" />
          <div className="mx-auto mt-12 max-w-2xl">
            <Accordion items={faqItems.map((f) => ({ q: f.q, a: f.a }))} />
          </div>
        </div>
      </section>
    </>
  );
}
