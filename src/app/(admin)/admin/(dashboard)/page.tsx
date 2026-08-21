import { AdminTopbar } from "@/components/admin/admin-topbar";
import { StatCard } from "@/components/admin/stat-card";
import { BarChart } from "@/components/admin/bar-chart";
import { StatusBadge } from "@/components/admin/status-badge";
import { Table, Thead, Tr, Th, Td } from "@/components/ui/table";
import { formatTHB, formatNumber } from "@/lib/utils";
import { adminOrders, adminStats } from "@/lib/admin-data";

export default function AdminDashboardPage() {
  const recentOrders = adminOrders.slice(0, 5);

  return (
    <div>
      <AdminTopbar title="แดชบอร์ด" description="ภาพรวมยอดขายและกิจกรรมล่าสุดของร้าน" />

      <div className="space-y-6 p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard label="ยอดขายวันนี้" value={formatTHB(adminStats.revenueToday)} change={{ value: "+12.4%", positive: true }} icon="DollarSign" />
          <StatCard label="ยอดขายเดือนนี้" value={formatTHB(adminStats.revenueThisMonth)} change={{ value: "+8.1%", positive: true }} icon="TrendingUp" />
          <StatCard label="คำสั่งซื้อวันนี้" value={formatNumber(adminStats.ordersToday)} change={{ value: "-2.3%", positive: false }} icon="ShoppingCart" />
          <StatCard label="ลูกค้าใหม่เดือนนี้" value={formatNumber(adminStats.newCustomersThisMonth)} change={{ value: "+5.6%", positive: true }} icon="Users" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-ink-900">แนวโน้มยอดขายรายเดือน</h2>
              <span className="text-xs text-ink-400">12 เดือนล่าสุด</span>
            </div>
            <div className="mt-6">
              <BarChart data={adminStats.revenueTrend} labels={adminStats.monthLabels} />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="font-semibold text-ink-900">สินค้าขายดี</h2>
            <ul className="mt-5 space-y-4">
              {adminStats.topProducts.map((p, i) => (
                <li key={p.name} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-muted text-xs font-semibold text-ink-600">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink-900">{p.name}</p>
                    <p className="text-xs text-ink-400">ขายแล้ว {formatNumber(p.sold)} ชิ้น</p>
                  </div>
                  <span className="shrink-0 text-sm font-medium text-ink-900">{formatTHB(p.revenue)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-ink-900">คำสั่งซื้อล่าสุด</h2>
            <a href="/admin/orders" className="focus-ring text-sm font-medium text-brand-700 hover:underline">ดูทั้งหมด</a>
          </div>
          <div className="mt-5">
            <Table>
              <Thead>
                <tr>
                  <Th>หมายเลขคำสั่งซื้อ</Th>
                  <Th>ลูกค้า</Th>
                  <Th>วันที่</Th>
                  <Th>ยอดรวม</Th>
                  <Th>สถานะ</Th>
                </tr>
              </Thead>
              <tbody>
                {recentOrders.map((o) => (
                  <Tr key={o.id}>
                    <Td className="font-medium text-ink-900">{o.id}</Td>
                    <Td>{o.customer}</Td>
                    <Td>{o.date}</Td>
                    <Td>{formatTHB(o.total)}</Td>
                    <Td><StatusBadge status={o.status} /></Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
}
