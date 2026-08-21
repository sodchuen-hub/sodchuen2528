"use client";

import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function AdminTopbar({ title, description }: { title: string; description?: string }) {
  return (
    <div className="flex flex-col gap-4 border-b border-border bg-surface/90 px-4 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5 lg:px-8">
      <div>
        <h1 className="text-xl font-semibold text-ink-900">{title}</h1>
        {description && <p className="mt-0.5 text-sm text-ink-500">{description}</p>}
      </div>
      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <Input placeholder="ค้นหา..." className="w-56 pl-10" aria-label="ค้นหา" />
        </div>
        <button className="focus-ring relative flex h-11 w-11 items-center justify-center rounded-full text-ink-600 hover:bg-surface-muted" aria-label="การแจ้งเตือน">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-error" />
        </button>
        <div className="flex items-center gap-2.5 rounded-full border border-border-strong py-1 pl-1 pr-3.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">SC</span>
          <span className="hidden text-sm font-medium text-ink-800 sm:inline">ผู้ดูแลระบบ</span>
        </div>
      </div>
    </div>
  );
}
