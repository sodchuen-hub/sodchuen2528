import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProductDetailView } from "@/components/site/product-detail-view";
import { ProductGrid } from "@/components/site/product-grid";
import { SectionHeading } from "@/components/site/section-heading";
import { products, getProductBySlug, getRelatedProducts, getCategory } from "@/lib/products";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: { title: product.name, description: product.shortDescription },
  };
}

export default async function ProductDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategory(product.categorySlug);
  const related = getRelatedProducts(product);

  return (
    <div className="container-page py-10 lg:py-14">
      <Breadcrumb
        items={[
          { label: "หน้าแรก", href: "/" },
          { label: "สินค้า", href: "/products" },
          ...(category ? [{ label: category.name, href: `/products?category=${category.slug}` }] : []),
          { label: product.name },
        ]}
      />

      <div className="mt-8">
        <ProductDetailView product={product} />
      </div>

      {related.length > 0 && (
        <section className="mt-24 border-t border-border pt-16">
          <SectionHeading eyebrow="สินค้าที่เกี่ยวข้อง" title="คุณอาจสนใจสินค้าเหล่านี้ด้วย" />
          <div className="mt-10">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  );
}
