"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav className="flex items-center justify-center gap-2" aria-label="เปลี่ยนหน้า">
      <button
        className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-ink-600 hover:bg-surface-muted disabled:opacity-40"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="หน้าก่อนหน้า"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          aria-current={p === page ? "page" : undefined}
          className={cn(
            "focus-ring flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-colors",
            p === page ? "bg-ink-900 text-white" : "text-ink-600 hover:bg-surface-muted"
          )}
        >
          {p}
        </button>
      ))}
      <button
        className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-ink-600 hover:bg-surface-muted disabled:opacity-40"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="หน้าถัดไป"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
