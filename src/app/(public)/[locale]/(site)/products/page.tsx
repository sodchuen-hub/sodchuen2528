import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProductsExplorer } from "@/components/site/products-explorer";
import { t } from "@/lib/ui";

export const metadata: Metadata = {
  title: "สินค้าทั้งหมด",
  description: "เลือกซื้อของใช้ในบ้านและเครื่องมือช่างคุณภาพจากสดชื่น2528 ค้นหา กรอง และเรียงลำดับสินค้าได้ตามต้องการ",
};

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <section className="container-page py-12 lg:py-16">
      <Breadcrumb items={[{ label: t(locale, "common", "home"), href: "/" }, { label: t(locale, "common", "products") }]} />
      <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">{t(locale, "productsPage", "title")}</h1>
      <p className="mt-3 max-w-xl text-ink-500">{t(locale, "productsPage", "subtitle")}</p>
      <div className="mt-10">
        <Suspense fallback={<div className="py-24 text-center text-ink-400">{t(locale, "productsPage", "loadingProducts")}</div>}>
          <ProductsExplorer />
        </Suspense>
      </div>
    </section>
  );
}
