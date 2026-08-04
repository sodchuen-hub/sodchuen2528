import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import "@fontsource/prompt/300.css";
import "@fontsource/prompt/400.css";
import "@fontsource/prompt/500.css";
import "@fontsource/prompt/600.css";
import "@fontsource/prompt/700.css";
import "@/app/globals.css";
import { CartProvider } from "@/context/cart-context";
import { WishlistProvider } from "@/context/wishlist-context";
import { ToastProvider } from "@/context/toast-context";
import { WebAnalytics } from "@/components/site/web-analytics";
import { company } from "@/lib/content";
import { routing } from "@/i18n/routing";

/**
 * Root layout ของฝั่งลูกค้า — /admin มี root layout ของตัวเองที่ (admin)/layout.tsx
 * (Next.js อนุญาตให้มีหลาย root layout เมื่อแยกด้วย route group)
 *
 * ทุกหน้าใต้ต้นไม้นี้ต้องเรียก setRequestLocale(locale) เพื่อให้ prerender เป็น static ได้
 * ถ้าไม่เรียก next-intl จะอ่าน locale จาก request แล้วทั้งหน้าจะกลายเป็น dynamic
 * ซึ่งบน Cloudflare Workers แผนฟรีจะกิน CPU เกินโควตา 10 ms
 */
export const metadata: Metadata = {
  metadataBase: new URL("https://www.sodchuen2528shop.com"),
  title: {
    default: `${company.legalNameTh} | ${company.tagline}`,
    template: `%s | ${company.shortName}`,
  },
  description:
    "สดชื่น2528 ผู้คัดสรรของใช้ในบ้านและเครื่องมือช่างคุณภาพ ราคาคุ้มค่า บริการจริงใจ จัดส่งรวดเร็วทั่วประเทศ",
  keywords: ["สดชื่น2528", "ของใช้ในบ้าน", "เครื่องมือช่าง", "ช้อปออนไลน์", "SODCHUEN"],
  openGraph: {
    title: company.legalNameTh,
    description: company.tagline,
    url: "https://www.sodchuen2528shop.com",
    siteName: company.legalNameTh,
    locale: "th_TH",
    type: "website",
    // ประกาศตรง ๆ แทนการใช้ไฟล์ opengraph-image.png ใน route segment
    // เพราะ segment นี้เป็น [locale] แบบ dynamic ทำให้ Next สร้าง URL เป็น /-/... ซึ่งไม่ใช่ URL จริง
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: company.legalNameTh }],
  },
  robots: { index: true, follow: true },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={locale} className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-surface text-ink-900">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-200 focus:rounded-full focus:bg-ink-900 focus:px-5 focus:py-2.5 focus:text-sm focus:text-white">ข้ามไปยังเนื้อหาหลัก</a>
        <NextIntlClientProvider locale={locale}>
          <ToastProvider>
            <WishlistProvider>
              <CartProvider>{children}</CartProvider>
            </WishlistProvider>
          </ToastProvider>
        </NextIntlClientProvider>
        <WebAnalytics />
      </body>
    </html>
  );
}
