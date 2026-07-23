"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products, categories } from "@/lib/products";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Pagination } from "@/components/ui/pagination";
import { ProductGrid } from "./product-grid";
import { Icon } from "@/lib/icon-map";
import { useWishlist } from "@/context/wishlist-context";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 8;

const SORT_OPTIONS = [
  { value: "featured", label: "แนะนำ" },
  { value: "price-asc", label: "ราคา: ต่ำไปสูง" },
  { value: "price-desc", label: "ราคา: สูงไปต่ำ" },
  { value: "rating", label: "คะแนนรีวิวสูงสุด" },
  { value: "newest", label: "มาใหม่" },
];

export function ProductsExplorer() {
  const searchParams = useSearchParams();

  const [search, setSearch] = React.useState("");
  const [category, setCategory] = React.useState(searchParams.get("category") ?? "all");
  const [sort, setSort] = React.useState("featured");
  const [page, setPage] = React.useState(1);
  const [showWishlistOnly, setShowWishlistOnly] = React.useState(searchParams.get("wishlist") === "1");
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);
  const { ids: wishlistIds } = useWishlist();

  React.useEffect(() => setPage(1), [search, category, sort, showWishlistOnly]);

  const filtered = React.useMemo(() => {
    let list = [...products];
    if (category !== "all") list = list.filter((p) => p.categorySlug === category);
    if (showWishlistOnly) list = list.filter((p) => wishlistIds.includes(p.id));
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.shortDescription.toLowerCase().includes(q)
      );
    }
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        list.sort((a, b) => (b.badges?.includes("new") ? 1 : 0) - (a.badges?.includes("new") ? 1 : 0));
        break;
      default:
        list.sort((a, b) => (b.badges?.includes("best-seller") ? 1 : 0) - (a.badges?.includes("best-seller") ? 1 : 0));
    }
    return list;
  }, [category, search, sort, showWishlistOnly, wishlistIds]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const FilterPanel = (
    <div className="space-y-8">
      <div>
        <h3 className="mb-3 text-sm font-semibold text-ink-900">หมวดหมู่สินค้า</h3>
        <ul className="space-y-1">
          <li>
            <button
              onClick={() => setCategory("all")}
              className={cn(
                "focus-ring flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors",
                category === "all" ? "bg-ink-900 text-white" : "text-ink-600 hover:bg-surface-muted"
              )}
            >
              สินค้าทั้งหมด
              <span className="text-xs opacity-70">{products.length}</span>
            </button>
          </li>
          {categories.map((c) => {
            const count = products.filter((p) => p.categorySlug === c.slug).length;
            return (
              <li key={c.slug}>
                <button
                  onClick={() => setCategory(c.slug)}
                  className={cn(
                    "focus-ring flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                    category === c.slug ? "bg-ink-900 text-white" : "text-ink-600 hover:bg-surface-muted"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <Icon name={c.icon} className="h-4 w-4" />
                    {c.name}
                  </span>
                  <span className="text-xs opacity-70">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <button
          onClick={() => setShowWishlistOnly((v) => !v)}
          className={cn(
            "focus-ring flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors",
            showWishlistOnly ? "bg-brand-50 text-brand-700" : "text-ink-600 hover:bg-surface-muted"
          )}
        >
          เฉพาะรายการที่ถูกใจ
          <span className="text-xs opacity-70">{wishlistIds.length}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block">{FilterPanel}</aside>

      <div>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหาสินค้า..."
              className="pl-10"
              aria-label="ค้นหาสินค้า"
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="focus-ring flex h-11 items-center gap-2 rounded-xl border border-border-strong px-4 text-sm text-ink-700 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" /> ตัวกรอง
            </button>
            <Select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="เรียงลำดับสินค้า" className="w-48">
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </Select>
          </div>
        </div>

        <p className="mb-6 text-sm text-ink-500">พบสินค้า {filtered.length} รายการ</p>

        {paginated.length > 0 ? (
          <ProductGrid products={paginated} className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 xl:grid-cols-4" />
        ) : (
          <div className="rounded-2xl border border-dashed border-border-strong py-24 text-center">
            <p className="text-ink-500">ไม่พบสินค้าที่ตรงกับเงื่อนไขการค้นหา</p>
          </div>
        )}

        <div className="mt-14">
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </div>
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink-950/50" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-full max-w-xs overflow-y-auto bg-surface p-6">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-semibold text-ink-900">ตัวกรองสินค้า</h3>
              <button onClick={() => setMobileFiltersOpen(false)} aria-label="ปิด" className="focus-ring">
                <X className="h-5 w-5" />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </div>
  );
}
