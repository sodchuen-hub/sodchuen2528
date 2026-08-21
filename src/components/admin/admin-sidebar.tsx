"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Package,
  Boxes,
  BarChart3,
  Settings,
  ArrowLeft,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/site/logo";
import { logoutAction } from "@/app/(admin)/admin/login/actions";

const NAV = [
  { href: "/admin", label: "แดชบอร์ด", icon: LayoutDashboard },
  { href: "/admin/orders", label: "คำสั่งซื้อ", icon: ShoppingCart },
  { href: "/admin/customers", label: "ลูกค้า", icon: Users },
  { href: "/admin/products", label: "สินค้า", icon: Package },
  { href: "/admin/inventory", label: "คลังสินค้า", icon: Boxes },
  { href: "/admin/analytics", label: "วิเคราะห์ข้อมูล", icon: BarChart3 },
  { href: "/admin/settings", label: "ตั้งค่า", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <>
      {/* Wide screens: the fixed rail. */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border bg-surface lg:flex">
        <div className="flex h-18 items-center border-b border-border px-6">
          <Logo />
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-4" aria-label="เมนูผู้ดูแลระบบ">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "focus-ring flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                isActive(item.href) ? "bg-ink-900 text-white" : "text-ink-600 hover:bg-surface-muted"
              )}
            >
              <item.icon className="h-[18px] w-[18px]" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="space-y-1 border-t border-border p-4">
          <Link
            href="/"
            className="focus-ring flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-500 hover:bg-surface-muted"
          >
            <ArrowLeft className="h-4 w-4" /> กลับหน้าเว็บไซต์
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="focus-ring flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-500 hover:bg-surface-muted"
            >
              <LogOut className="h-4 w-4" /> ออกจากระบบ
            </button>
          </form>
        </div>
      </aside>

      {/*
        Narrow screens: the same destinations as a strip, not a drawer.

        The rail was `hidden lg:flex` with nothing behind it, so every phone and
        most tablets lost the whole menu — you landed on the dashboard and could
        not reach another page or even sign out. A strip is chosen over a
        hamburger because the destinations stay visible: this is a panel staff
        open occasionally, and a hidden menu is one more thing to know about.
      */}
      <header className="sticky top-0 z-40 border-b border-border bg-surface lg:hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <Logo />
          <div className="flex items-center gap-1.5">
            <Link
              href="/"
              className="focus-ring rounded-lg p-2 text-ink-500 hover:bg-surface-muted"
              aria-label="กลับหน้าเว็บไซต์"
            >
              <ArrowLeft className="h-[18px] w-[18px]" />
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="focus-ring rounded-lg p-2 text-ink-500 hover:bg-surface-muted"
                aria-label="ออกจากระบบ"
              >
                <LogOut className="h-[18px] w-[18px]" />
              </button>
            </form>
          </div>
        </div>
        {/* Bleeds to both edges so the last destination is reachable, not clipped. */}
        <nav
          className="flex gap-1.5 overflow-x-auto px-4 pb-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="เมนูผู้ดูแลระบบ"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "focus-ring flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                isActive(item.href) ? "bg-ink-900 text-white" : "text-ink-600 hover:bg-surface-muted"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
    </>
  );
}
