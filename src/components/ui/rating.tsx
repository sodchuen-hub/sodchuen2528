import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({
  value,
  count,
  size = 14,
  className,
}: {
  value: number;
  count?: number;
  size?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i + 1 <= Math.round(value);
          return (
            <Star
              key={i}
              size={size}
              className={filled ? "fill-brand-500 text-brand-500" : "fill-ink-100 text-ink-100"}
            />
          );
        })}
      </div>
      {count !== undefined && (
        <span className="text-xs text-ink-500">
          {value.toFixed(1)} ({count})
        </span>
      )}
    </div>
  );
}
