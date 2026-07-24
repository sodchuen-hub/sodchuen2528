"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Icon } from "@/lib/icon-map";

const CATEGORY_THEME: Record<string, { from: string; to: string; icon: string }> = {
  "home-living": { from: "from-brand-400", to: "to-brand-700", icon: "text-white" },
  kitchen: { from: "from-brand-700", to: "to-ink-900", icon: "text-white" },
  appliances: { from: "from-ink-700", to: "to-ink-950", icon: "text-brand-300" },
  tools: { from: "from-ink-800", to: "to-ink-950", icon: "text-brand-200" },
  cleaning: { from: "from-brand-500", to: "to-brand-800", icon: "text-white" },
};

export function ProductVisual({
  icon,
  image,
  alt,
  category,
  seed = 0,
  className,
  iconClassName,
}: {
  icon: string;
  /** Path to a real product photo (e.g. "/products/p01.jpg"). When provided, this replaces the gradient/icon placeholder. Must be a path served from `public/`, so do NOT include the "/public" prefix. */
  image?: string;
  alt?: string;
  category?: string;
  seed?: number;
  className?: string;
  iconClassName?: string;
}) {
  const [failed, setFailed] = React.useState(false);
  const theme = CATEGORY_THEME[category ?? ""] ?? CATEGORY_THEME["home-living"];
  const rotate = [0, 6, -5, 3, -3][seed % 5];

  // Reset the failed state if a different image path is passed in (e.g. switching gallery frames).
  React.useEffect(() => {
    setFailed(false);
  }, [image]);

  if (image && !failed) {
    return (
      <div
        className={cn(
          "relative aspect-square w-full overflow-hidden rounded-2xl bg-surface-muted",
          className
        )}
      >
        <Image
          src={image}
          alt={alt ?? ""}
          fill
          sizes="(min-width: 1024px) 25vw, 50vw"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br",
        theme.from,
        theme.to,
        className
      )}
    >
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-black/10 blur-2xl" />
      <div
        className="relative flex h-[46%] w-[46%] items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm ring-1 ring-white/15"
        style={{ transform: `rotate(${rotate}deg)` }}
      >
        <Icon
          name={icon}
          className={cn("h-[52%] w-[52%]", theme.icon, iconClassName)}
          strokeWidth={1.5}
        />
      </div>
    </div>
  );
}
