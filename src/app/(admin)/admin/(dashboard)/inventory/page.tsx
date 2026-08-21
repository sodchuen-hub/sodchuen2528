import { AlertTriangle } from "lucide-react";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import { Badge } from "@/components/ui/badge";
import { Table, Thead, Tr, Th, Td } from "@/components/ui/table";
import { products, getCategory } from "@/lib/products";
import { cn } from "@/lib/utils";

const LOW_STOCK_THRESHOLD = 40;
const MAX_STOCK_SCALE = 220;

export default function AdminInventoryPage() {
  const lowStock = products.filter((p) => p.stock < LOW_STOCK_THRESHOLD);

  return (
    <div>
      <AdminTopbar title="คลังสินค้า" description="ตรวจสอบระดับสต็อกสินค้าคงเหลือ" />
      <div className="space-y-6 p-4 sm:p-6 lg:p-8">
        {lowStock.length > 0 && (
          <div className="flex items-center gap-3 rounded-2xl border border-warning/30 bg-warning-bg px-5 py-4 text-sm text-warning">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            มีสินค้า {lowStock.length} รายการที่ใกล้หมดสต็อก ควรเติมสินค้าเร็ว ๆ นี้
          </div>
        )}

        <Table>
          <Thead>
            <tr>
              <Th>สินค้า</Th>
              <Th>หมวดหมู่</Th>
              <Th>SKU</Th>
              <Th>ระดับสต็อก</Th>
              <Th>สถานะ</Th>
            </tr>
          </Thead>
          <tbody>
            {products.map((p) => {
              const pct = Math.min(100, (p.stock / MAX_STOCK_SCALE) * 100);
              const low = p.stock < LOW_STOCK_THRESHOLD;
              return (
                <Tr key={p.id}>
                  <Td className="font-medium text-ink-900">{p.name}</Td>
                  <Td>{getCategory(p.categorySlug)?.name}</Td>
                  <Td className="text-ink-500">{p.sku}</Td>
                  <Td>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-32 overflow-hidden rounded-full bg-surface-sunken">
                        <div
                          className={cn("h-full rounded-full", low ? "bg-warning" : "bg-brand-600")}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs text-ink-500">{p.stock} ชิ้น</span>
                    </div>
                  </Td>
                  <Td>
                    {low ? <Badge variant="warning">ใกล้หมด</Badge> : <Badge variant="success">พร้อมส่ง</Badge>}
                  </Td>
                </Tr>
              );
            })}
          </tbody>
        </Table>
      </div>
    </div>
  );
}
