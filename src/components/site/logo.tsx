import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  dark = false,
  href = "/",
}: {
  className?: string;
  dark?: boolean;
  /** Override the destination — site pages should pass the locale-prefixed home path, e.g. `/${locale}`. */
  href?: string;
}) {
  return (
    <Link
      href={href}
      className={cn("focus-ring group inline-flex items-center gap-2.5 rounded-lg", className)}
      aria-label="สดชื่น2528 — กลับหน้าแรก"
    >
      <Image
        src="/brand/logo-full.png"
        alt="สดชื่น 2528"
        width={34}
        height={34}
        className="h-[34px] w-[34px] shrink-0 object-contain"
        priority
      />
      <span className="flex flex-col leading-none">
        <span className={cn("text-[15px] font-bold tracking-tight", dark ? "text-white" : "text-ink-900")}>
          สดชื่น<span className="text-brand-600">2528</span>
        </span>
        <span className={cn("text-[9px] font-medium uppercase tracking-[0.16em]", dark ? "text-white/50" : "text-ink-400")}>
          Sodchuen 2528 Co., Ltd.
        </span>
      </span>
    </Link>
  );
}
