import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProductDetailView } from "@/components/site/product-detail-view";
import { ProductGrid } from "@/components/site/product-grid";
import { SectionHeading } from "@/components/site/section-heading";
import { products, getProductBySlug, getRelatedProducts, getCategory, getCategoryEn, productName, productShortDescription } from "@/lib/products";
import { t } from "@/lib/ui";

type Params = Promise<{ slug: string; locale: string }>;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug, locale } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const name = productName(product, locale);
  const description = productShortDescription(product, locale);
  return {
    title: name,
    description,
    openGraph: { title: name, description },
  };
}

export default async function ProductDetailPage({ params }: { params: Params }) {
  const { slug, locale } = await params;
  setRequestLocale(locale);
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = locale === "en" ? getCategoryEn(product.categorySlug) : getCategory(product.categorySlug);
  const related = getRelatedProducts(product);

  return (
    <div className="container-page py-10 lg:py-14">
      <Breadcrumb
        items={[
          { label: t(locale, "common", "home"), href: "/" },
          { label: t(locale, "common", "products"), href: "/products" },
          ...(category ? [{ label: category.name, href: `/products?category=${category.slug}` }] : []),
          { label: productName(product, locale) },
        ]}
      />

      <div className="mt-8">
        <ProductDetailView product={product} />
      </div>

      {related.length > 0 && (
        <section className="mt-24 border-t border-border pt-16">
          <SectionHeading eyebrow={t(locale, "productDetail", "relatedEyebrow")} title={t(locale, "productDetail", "relatedTitle")} />
          <div className="mt-10">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  );
}
