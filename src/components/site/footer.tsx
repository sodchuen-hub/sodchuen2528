import { getLocale } from "next-intl/server";
import NextLink from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, TiktokIcon, LineIcon } from "./social-icons";
import { Logo } from "./logo";
import { Link } from "@/i18n/navigation";
import { company, companyTaglineEn } from "@/lib/content";
import { t, pickText } from "@/lib/ui";

export async function Footer() {
  const locale = await getLocale();
  const tagline = pickText(locale, company.tagline, companyTaglineEn);

  const columns = [
    {
      title: t(locale, "footer", "companyCol"),
      links: [
        { label: t(locale, "footer", "aboutUs"), href: "/about" },
        { label: t(locale, "footer", "allProducts"), href: "/products" },
        { label: t(locale, "common", "careers"), href: "/careers" },
        { label: t(locale, "common", "contact"), href: "/contact" },
      ],
    },
    {
      title: t(locale, "footer", "helpCol"),
      links: [
        { label: t(locale, "footer", "faq"), href: "/contact#faq" },
        { label: t(locale, "footer", "trackOrder"), href: "/cart" },
        { label: t(locale, "footer", "shippingPolicy"), href: "/shipping" },
        { label: t(locale, "footer", "returns"), href: "/returns" },
        { label: t(locale, "footer", "privacy"), href: "/privacy" },
      ],
    },
    {
      title: t(locale, "footer", "categoryCol"),
      links: [
        { label: t(locale, "footer", "homeLiving"), href: "/products?category=home-living" },
        { label: t(locale, "footer", "kitchen"), href: "/products?category=kitchen" },
        { label: t(locale, "footer", "tools"), href: "/products?category=tools" },
        { label: t(locale, "footer", "cleaning"), href: "/products?category=cleaning" },
      ],
    },
  ];

  return (
    <footer className="mt-auto border-t border-border bg-ink-950 text-ink-300">
      <div className="container-page grid grid-cols-1 gap-12 py-16 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo dark href={`/${locale}`} />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-400">
            {tagline} {t(locale, "footer", "taglineSuffix")}
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[FacebookIcon, TiktokIcon, InstagramIcon, LineIcon].map((SocialIcon, i) => (
              <a
                key={i}
                href="#"
                aria-label={t(locale, "footer", "socialAria")}
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-ink-300 transition-colors hover:bg-brand-600 hover:text-white"
              >
                <SocialIcon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col, i) => (
          <div key={col.title}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">{col.title}</p>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="focus-ring text-sm text-ink-300 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
              {i === 0 && (
                <li>
                  {/* /admin lives outside the localized route tree, so it uses a plain (non-locale-prefixed) link. */}
                  <NextLink href="/admin" className="focus-ring text-sm text-ink-300 transition-colors hover:text-white">
                    {t(locale, "footer", "adminDashboard")}
                  </NextLink>
                </li>
              )}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-ink-500 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {company.addressLine1}</span>
            <span className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" /> {company.phone}</span>
            <span className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5" /> {company.email}</span>
          </div>
          <p>© {new Date().getFullYear() + 543} {company.legalNameTh} {t(locale, "footer", "rights")}</p>
        </div>
      </div>
    </footer>
  );
}
