"use client";

import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Truck } from "lucide-react";
import { heroCopy, heroCopyEn, company } from "@/lib/content";
import { products } from "@/lib/products";
import { t, pickText } from "@/lib/ui";
import { Link } from "@/i18n/navigation";
import { ProductVisual } from "./product-visual";

const floatCards = [products[0], products[7], products[3], products[10]];

export function Hero() {
  const locale = useLocale();
  const copy = locale === "en" ? heroCopyEn : heroCopy;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/60 via-surface to-surface">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(38,156,84,0.14), transparent 40%), radial-gradient(circle at 85% 10%, rgba(23,25,26,0.08), transparent 35%)",
        }}
      />
      <div className="container-page relative grid grid-cols-1 items-center gap-14 pb-20 pt-14 lg:grid-cols-2 lg:pb-28 lg:pt-20">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/80 px-4 py-1.5 text-xs font-medium text-ink-600 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            {copy.eyebrow}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 whitespace-pre-line text-balance text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-ink-900 sm:text-6xl"
          >
            {copy.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-md text-balance text-lg leading-relaxed text-ink-500"
          >
            {copy.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/products"
              className="focus-ring group inline-flex h-13 items-center gap-2 rounded-full bg-ink-900 px-7 text-sm font-medium text-white transition-all hover:bg-ink-800"
            >
              {t(locale, "hero", "shopNow")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/about"
              className="focus-ring inline-flex h-13 items-center rounded-full border border-border-strong px-7 text-sm font-medium text-ink-800 transition-colors hover:bg-surface-muted"
            >
              {t(locale, "hero", "learnMore")}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ink-500"
          >
            <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand-600" /> {t(locale, "hero", "quality")}</span>
            <span className="flex items-center gap-2"><Truck className="h-4 w-4 text-brand-600" /> {t(locale, "hero", "delivery")}</span>
            <span>{pickText(locale, `ตั้งแต่ปี ${company.founded}`, "Since 2021")}</span>
          </motion.div>
        </div>

        <div className="relative mx-auto hidden aspect-square w-full max-w-md lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="grid h-full grid-cols-2 gap-4"
          >
            {floatCards.map((p, i) => (
              <motion.div
                key={p.id}
                animate={{ y: [0, i % 2 === 0 ? -10 : 10, 0] }}
                transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
                className={i === 1 ? "mt-8" : i === 2 ? "-mt-8" : ""}
              >
                <ProductVisual icon={p.icon} image={p.image} alt={p.name} category={p.categorySlug} seed={i} className="shadow-elevated" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="border-y border-border bg-surface-muted/70">
        <div className="container-page flex flex-wrap items-center justify-center gap-x-12 gap-y-3 py-6 text-xs font-medium uppercase tracking-[0.14em] text-ink-400">
          <span>{t(locale, "hero", "strip1")}</span>
          <span className="hidden sm:inline">•</span>
          <span>{t(locale, "hero", "strip2")}</span>
          <span className="hidden sm:inline">•</span>
          <span>{t(locale, "hero", "strip3")}</span>
          <span className="hidden sm:inline">•</span>
          <span>{t(locale, "hero", "strip4")}</span>
        </div>
      </div>
    </section>
  );
}
