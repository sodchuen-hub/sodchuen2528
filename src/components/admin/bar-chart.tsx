export function BarChart({ data, labels }: { data: number[]; labels: string[] }) {
  const max = Math.max(...data);
  return (
    <div className="flex h-52 items-end gap-2.5 sm:gap-3">
      {data.map((v, i) => (
        <div key={i} className="group flex flex-1 flex-col items-center gap-2">
          <div className="relative flex w-full flex-1 items-end">
            <div
              className="w-full rounded-t-md bg-gradient-to-t from-brand-700 to-brand-500 transition-all duration-300 group-hover:from-ink-900 group-hover:to-ink-700"
              style={{ height: `${Math.max(6, (v / max) * 100)}%` }}
            />
          </div>
          <span className="text-[10px] text-ink-400">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}
