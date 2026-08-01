"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { t } from "@/lib/ui";
import { Logo } from "./logo";
import { LanguageSwitcher } from "./language-switcher";
import { Link } from "@/i18n/navigation";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";

export function Navbar() {
  const pathname = usePathname();
  const locale = useLocale();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { count } = useCart();
  const { ids } = useWishlist();

  const NAV_LINKS = [
    { href: "/", label: t(locale, "common", "home") },
    { href: "/about", label: t(locale, "common", "about") },
    { href: "/products", label: t(locale, "common", "products") },
    { href: "/careers", label: t(locale, "common", "careers") },
    { href: "/contact", label: t(locale, "common", "contact") },
  ];

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-border bg-surface/85 backdrop-blur-lg"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="container-page flex h-18 items-center justify-between py-3">
        <Logo href={`/${locale}`} />

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t(locale, "nav", "mainNav")}>
          {NAV_LINKS.map((link) => {
            const localePrefixed = `/${locale}${link.href === "/" ? "" : link.href}`;
            const active = link.href === "/" ? pathname === localePrefixed : pathname.startsWith(localePrefixed);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "focus-ring relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active ? "text-ink-900" : "text-ink-500 hover:text-ink-900"
                )}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-brand-600"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link
            href="/products"
            className="focus-ring hidden h-10 w-10 items-center justify-center rounded-full text-ink-600 hover:bg-surface-muted sm:flex"
            aria-label={t(locale, "nav", "searchAria")}
          >
            <Search className="h-[18px] w-[18px]" />
          </Link>
          <Link
            href="/products?wishlist=1"
            className="focus-ring relative hidden h-10 w-10 items-center justify-center rounded-full text-ink-600 hover:bg-surface-muted sm:flex"
            aria-label={t(locale, "nav", "wishlistAria")}
          >
            <Heart className="h-[18px] w-[18px]" />
            {ids.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-ink-900 text-[9px] font-bold text-white">
                {ids.length}
              </span>
            )}
          </Link>
          <Link
            href="/cart"
            className="focus-ring relative flex h-10 w-10 items-center justify-center rounded-full text-ink-600 hover:bg-surface-muted"
            aria-label={t(locale, "nav", "cartAria")}
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-600 text-[9px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <LanguageSwitcher className="hidden lg:inline-flex" />
          <Link
            href="/contact"
            className="focus-ring ml-1 hidden rounded-full bg-ink-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-ink-800 lg:inline-flex"
          >
            {t(locale, "nav", "contactUs")}
          </Link>
          <button
            className="focus-ring flex h-10 w-10 items-center justify-center rounded-full text-ink-700 lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label={t(locale, "nav", "openMenu")}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-ink-950/50 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col bg-surface p-6 shadow-elevated lg:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <Logo href={`/${locale}`} />
                <button
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-full text-ink-600 hover:bg-surface-muted"
                  onClick={() => setMobileOpen(false)}
                  aria-label={t(locale, "nav", "closeMenu")}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-1" aria-label={t(locale, "nav", "mobileNav")}>
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="focus-ring rounded-xl px-4 py-3 text-base font-medium text-ink-800 hover:bg-surface-muted"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-4">
                <LanguageSwitcher />
              </div>
              <div className="mt-auto flex flex-col gap-3 border-t border-border pt-6">
                <Link href="/cart" className="focus-ring flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-ink-800 hover:bg-surface-muted">
                  <ShoppingBag className="h-4 w-4" /> {t(locale, "nav", "cartWithCount")} ({count})
                </Link>
                <Link href="/contact" className="focus-ring rounded-full bg-ink-900 px-5 py-3 text-center text-sm font-medium text-white">
                  {t(locale, "nav", "contactUs")}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
