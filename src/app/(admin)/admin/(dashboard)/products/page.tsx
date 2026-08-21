import { Pencil, Plus, Trash2 } from "lucide-react";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import { Button } from "@/components/ui/button";
import { Table, Thead, Tr, Th, Td } from "@/components/ui/table";
import { ProductVisual } from "@/components/site/product-visual";
import { formatTHB } from "@/lib/utils";
import { products, getCategory } from "@/lib/products";

export default function AdminProductsPage() {
  return (
    <div>
      <AdminTopbar title="สินค้า" description={`สินค้าในระบบทั้งหมด ${products.length} รายการ`} />
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-5 flex justify-end">
          <Button size="sm"><Plus className="h-4 w-4" /> เพิ่มสินค้าใหม่</Button>
        </div>
        <Table>
          <Thead>
            <tr>
              <Th>สินค้า</Th>
              <Th>หมวดหมู่</Th>
              <Th>SKU</Th>
              <Th>ราคา</Th>
              <Th>คงเหลือ</Th>
              <Th>คะแนนรีวิว</Th>
              <Th></Th>
            </tr>
          </Thead>
          <tbody>
            {products.map((p) => (
              <Tr key={p.id}>
                <Td>
                  <div className="flex items-center gap-3">
                    <div className="w-11 shrink-0"><ProductVisual icon={p.icon} image={p.image} alt={p.name} category={p.categorySlug} /></div>
                    <span className="line-clamp-1 max-w-[220px] font-medium text-ink-900">{p.name}</span>
                  </div>
                </Td>
                <Td>{getCategory(p.categorySlug)?.name}</Td>
                <Td className="text-ink-500">{p.sku}</Td>
                <Td>{formatTHB(p.price)}</Td>
                <Td>{p.stock}</Td>
                <Td>{p.rating.toFixed(1)} ({p.reviewCount})</Td>
                <Td>
                  <div className="flex items-center justify-end gap-1.5">
                    <button className="focus-ring flex h-8 w-8 items-center justify-center rounded-lg text-ink-500 hover:bg-surface-muted" aria-label="แก้ไข">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button className="focus-ring flex h-8 w-8 items-center justify-center rounded-lg text-ink-500 hover:bg-error-bg hover:text-error" aria-label="ลบ">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
}
