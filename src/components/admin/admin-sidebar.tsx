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
  BriefcaseBusiness,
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
  { href: "/admin/applications", label: "ใบสมัครงาน", icon: BriefcaseBusiness },
  { href: "/admin/analytics", label: "วิเคราะห์ข้อมูล", icon: BarChart3 },
  { href: "/admin/settings", label: "ตั้งค่า", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border bg-surface lg:flex">
      <div className="flex h-18 items-center border-b border-border px-6">
        <Logo />
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-4" aria-label="เมนูผู้ดูแลระบบ">
        {NAV.map((item) => {
          const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "focus-ring flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                active ? "bg-ink-900 text-white" : "text-ink-600 hover:bg-surface-muted"
              )}
            >
              <item.icon className="h-[18px] w-[18px]" />
              {item.label}
            </Link>
          );
        })}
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
  );
}
