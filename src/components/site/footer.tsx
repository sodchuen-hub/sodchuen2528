import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, TiktokIcon, LineIcon } from "./social-icons";
import { Logo } from "./logo";
import { company } from "@/lib/content";

const columns = [
  {
    title: "บริษัท",
    links: [
      { label: "เกี่ยวกับเรา", href: "/about" },
      { label: "สินค้าทั้งหมด", href: "/products" },
      { label: "ติดต่อเรา", href: "/contact" },
      { label: "Admin Dashboard", href: "/admin" },
    ],
  },
  {
    title: "ช่วยเหลือ",
    links: [
      { label: "คำถามที่พบบ่อย", href: "/contact#faq" },
      { label: "ติดตามคำสั่งซื้อ", href: "/cart" },
      { label: "นโยบายการจัดส่ง", href: "/contact" },
      { label: "การคืนสินค้า", href: "/contact" },
    ],
  },
  {
    title: "หมวดหมู่สินค้า",
    links: [
      { label: "ของใช้ในบ้าน", href: "/products?category=home-living" },
      { label: "ครัวเรือน", href: "/products?category=kitchen" },
      { label: "เครื่องมือช่าง", href: "/products?category=tools" },
      { label: "ทำความสะอาด", href: "/products?category=cleaning" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-ink-950 text-ink-300">
      <div className="container-page grid grid-cols-1 gap-12 py-16 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-400">
            {company.tagline} — ผู้คัดสรรของใช้ในบ้านและเครื่องมือช่างคุณภาพ ส่งตรงถึงหน้าบ้านคุณด้วยความจริงใจแบบครอบครัว
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[FacebookIcon, TiktokIcon, InstagramIcon, LineIcon].map((SocialIcon, i) => (
              <a
                key={i}
                href="#"
                aria-label="ช่องทางโซเชียลมีเดีย"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-ink-300 transition-colors hover:bg-brand-600 hover:text-white"
              >
                <SocialIcon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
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
          <p>© {new Date().getFullYear() + 543} {company.legalNameTh} สงวนลิขสิทธิ์</p>
        </div>
      </div>
    </footer>
  );
}
