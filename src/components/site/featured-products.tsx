import { getLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import { SectionHeading } from "./section-heading";
import { ProductGrid } from "./product-grid";
import { Link } from "@/i18n/navigation";
import { t } from "@/lib/ui";

export async function FeaturedProducts() {
  const locale = await getLocale();
  const featured = products.filter((p) => p.badges?.includes("best-seller")).slice(0, 8);
  return (
    <section className="container-page py-20 lg:py-28">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow={t(locale, "featured", "eyebrow")}
          title={t(locale, "featured", "title")}
          description={t(locale, "featured", "description")}
        />
        <Link
          href="/products"
          className="focus-ring group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-ink-900 hover:text-brand-700"
        >
          {t(locale, "featured", "viewAll")}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <div className="mt-14">
        <ProductGrid products={featured} />
      </div>
    </section>
  );
}
