import { cn } from "@/lib/utils";

/**
 * The wrapper already scrolled, but the table had no floor to scroll against:
 * it shrank to the viewport instead, so on a phone six columns of Thai text
 * became six unreadable slivers. A min-width makes the wrapper do its job —
 * the table keeps a legible size and the container scrolls, while the page
 * body never moves sideways.
 */
export function Table({ className, ...props }: React.TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border">
      <table className={cn("w-full min-w-[42rem] text-left text-sm", className)} {...props} />
    </div>
  );
}
export function Thead({ className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={cn("bg-surface-muted text-xs uppercase tracking-wide text-ink-500", className)} {...props} />;
}
export function Th({ className, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return <th className={cn("px-5 py-3.5 font-medium", className)} {...props} />;
}
export function Td({ className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn("px-5 py-4 text-ink-800", className)} {...props} />;
}
export function Tr({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={cn("border-t border-border hover:bg-surface-muted/60 transition-colors", className)} {...props} />;
}
