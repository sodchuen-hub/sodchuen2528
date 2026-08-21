"use client";

import * as React from "react";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import { StatusBadge } from "@/components/admin/status-badge";
import { Table, Thead, Tr, Th, Td } from "@/components/ui/table";
import { Select } from "@/components/ui/select";
import { formatTHB } from "@/lib/utils";
import { adminOrders } from "@/lib/admin-data";
import { OrderStatus } from "@/lib/types";

const STATUSES: (OrderStatus | "ทั้งหมด")[] = ["ทั้งหมด", "รอดำเนินการ", "กำลังจัดส่ง", "จัดส่งสำเร็จ", "ยกเลิก"];

export default function AdminOrdersPage() {
  const [status, setStatus] = React.useState<string>("ทั้งหมด");
  const filtered = status === "ทั้งหมด" ? adminOrders : adminOrders.filter((o) => o.status === status);

  return (
    <div>
      <AdminTopbar title="คำสั่งซื้อ" description={`ทั้งหมด ${adminOrders.length} คำสั่งซื้อ`} />
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="mb-5 flex items-center justify-between">
          <Select value={status} onChange={(e) => setStatus(e.target.value)} className="w-52" aria-label="กรองตามสถานะ">
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </Select>
          <p className="text-sm text-ink-500">แสดง {filtered.length} รายการ</p>
        </div>
        <Table>
          <Thead>
            <tr>
              <Th>หมายเลขคำสั่งซื้อ</Th>
              <Th>ลูกค้า</Th>
              <Th>วันที่</Th>
              <Th>จำนวนสินค้า</Th>
              <Th>ยอดรวม</Th>
              <Th>การชำระเงิน</Th>
              <Th>สถานะ</Th>
            </tr>
          </Thead>
          <tbody>
            {filtered.map((o) => (
              <Tr key={o.id}>
                <Td className="font-medium text-ink-900">{o.id}</Td>
                <Td>{o.customer}</Td>
                <Td>{o.date}</Td>
                <Td>{o.items} ชิ้น</Td>
                <Td>{formatTHB(o.total)}</Td>
                <Td>{o.payment}</Td>
                <Td><StatusBadge status={o.status} /></Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
}
