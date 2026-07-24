"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/** Switches between /th and /en, keeping the visitor on the equivalent page. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className={cn("flex items-center rounded-full border border-border-strong p-0.5 text-xs font-medium", className)}>
      {routing.locales.map((loc) => (
        <button
          key={loc}
          onClick={() => router.replace(pathname, { locale: loc })}
          aria-current={loc === locale ? "true" : undefined}
          className={cn(
            "rounded-full px-2.5 py-1 uppercase transition-colors",
            loc === locale ? "bg-ink-900 text-white" : "text-ink-500 hover:text-ink-900"
          )}
        >
          {loc}
        </button>
      ))}
    </div>
  );
}
