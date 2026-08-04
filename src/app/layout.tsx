import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource/prompt/300.css";
import "@fontsource/prompt/400.css";
import "@fontsource/prompt/500.css";
import "@fontsource/prompt/600.css";
import "@fontsource/prompt/700.css";
import "./globals.css";
import { CartProvider } from "@/context/cart-context";
import { WishlistProvider } from "@/context/wishlist-context";
import { ToastProvider } from "@/context/toast-context";
import { company } from "@/lib/content";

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
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale} className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-surface text-ink-900">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-200 focus:rounded-full focus:bg-ink-900 focus:px-5 focus:py-2.5 focus:text-sm focus:text-white">ข้ามไปยังเนื้อหาหลัก</a>
        <ToastProvider>
          <WishlistProvider>
            <CartProvider>{children}</CartProvider>
          </WishlistProvider>
        </ToastProvider>
        <Analytics />
      </body>
    </html>
  );
}
