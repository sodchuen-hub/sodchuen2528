import { AdminTopbar } from "@/components/admin/admin-topbar";
import { Badge } from "@/components/ui/badge";
import { Table, Thead, Tr, Th, Td } from "@/components/ui/table";
import { formatTHB } from "@/lib/utils";
import { adminCustomers } from "@/lib/admin-data";

const TIER_VARIANT = {
  สมาชิกทั่วไป: "muted",
  สมาชิกเงิน: "info",
  สมาชิกทอง: "warning",
} as const;

export default function AdminCustomersPage() {
  return (
    <div>
      <AdminTopbar title="ลูกค้า" description={`ฐานลูกค้าทั้งหมด ${adminCustomers.length} ราย`} />
      <div className="p-4 sm:p-6 lg:p-8">
        <Table>
          <Thead>
            <tr>
              <Th>ชื่อลูกค้า</Th>
              <Th>ติดต่อ</Th>
              <Th>จำนวนคำสั่งซื้อ</Th>
              <Th>ยอดซื้อสะสม</Th>
              <Th>สมัครสมาชิกเมื่อ</Th>
              <Th>ระดับสมาชิก</Th>
            </tr>
          </Thead>
          <tbody>
            {adminCustomers.map((c) => (
              <Tr key={c.id}>
                <Td className="font-medium text-ink-900">{c.name}</Td>
                <Td>
                  <p>{c.email}</p>
                  <p className="text-xs text-ink-400">{c.phone}</p>
                </Td>
                <Td>{c.orders} ครั้ง</Td>
                <Td>{formatTHB(c.totalSpent)}</Td>
                <Td>{c.joined}</Td>
                <Td><Badge variant={TIER_VARIANT[c.tier]}>{c.tier}</Badge></Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
}
