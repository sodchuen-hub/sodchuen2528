import { AdminTopbar } from "@/components/admin/admin-topbar";
import { StatCard } from "@/components/admin/stat-card";
import { BarChart } from "@/components/admin/bar-chart";
import { DonutChart } from "@/components/admin/donut-chart";
import { formatTHB, formatNumber } from "@/lib/utils";
import { adminStats } from "@/lib/admin-data";

export default function AdminAnalyticsPage() {
  return (
    <div>
      <AdminTopbar title="วิเคราะห์ข้อมูล" description="ภาพรวมประสิทธิภาพการขายเชิงลึก" />
      <div className="space-y-6 p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <StatCard label="มูลค่าคำสั่งซื้อเฉลี่ย" value={formatTHB(adminStats.avgOrderValue)} icon="Receipt" change={{ value: "+3.2%", positive: true }} />
          <StatCard label="คำสั่งซื้อรอดำเนินการ" value={formatNumber(adminStats.ordersPending)} icon="Clock3" />
          <StatCard label="สินค้าใกล้หมดสต็อก" value={formatNumber(adminStats.lowStockCount)} icon="PackageSearch" change={{ value: "+1", positive: false }} />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="font-semibold text-ink-900">ยอดขายรายเดือน</h2>
            <div className="mt-6"><BarChart data={adminStats.revenueTrend} labels={adminStats.monthLabels} /></div>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="font-semibold text-ink-900">สัดส่วนยอดขายตามหมวดหมู่</h2>
            <div className="mt-6"><DonutChart data={adminStats.categoryShare} /></div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-semibold text-ink-900">สินค้าขายดีที่สุด</h2>
          <ul className="mt-5 divide-y divide-border">
            {adminStats.topProducts.map((p, i) => (
              <li key={p.name} className="flex items-center gap-4 py-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-semibold text-brand-700">{i + 1}</span>
                <span className="flex-1 text-sm font-medium text-ink-900">{p.name}</span>
                <span className="text-sm text-ink-500">{formatNumber(p.sold)} ชิ้น</span>
                <span className="w-28 text-right text-sm font-semibold text-ink-900">{formatTHB(p.revenue)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
