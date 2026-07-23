import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Icon } from "@/lib/icon-map";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  change,
  icon,
}: {
  label: string;
  value: string;
  change?: { value: string; positive: boolean };
  icon: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
          <Icon name={icon} className="h-5 w-5" />
        </span>
        {change && (
          <span
            className={cn(
              "flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
              change.positive ? "bg-success-bg text-success" : "bg-error-bg text-error"
            )}
          >
            {change.positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {change.value}
          </span>
        )}
      </div>
      <p className="mt-4 text-2xl font-semibold text-ink-900">{value}</p>
      <p className="mt-1 text-sm text-ink-500">{label}</p>
    </div>
  );
}
