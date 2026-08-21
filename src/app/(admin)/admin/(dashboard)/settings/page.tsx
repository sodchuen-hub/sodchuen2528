"use client";

import * as React from "react";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { company } from "@/lib/content";
import { cn } from "@/lib/utils";

function Toggle({ defaultChecked, label, desc }: { defaultChecked?: boolean; label: string; desc: string }) {
  const [on, setOn] = React.useState(Boolean(defaultChecked));
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-medium text-ink-900">{label}</p>
        <p className="mt-0.5 text-xs text-ink-500">{desc}</p>
      </div>
      <button
        onClick={() => setOn((v) => !v)}
        role="switch"
        aria-checked={on}
        className={cn("relative h-7 w-12 shrink-0 rounded-full transition-colors", on ? "bg-brand-600" : "bg-ink-200")}
      >
        <span className={cn("absolute top-1 h-5 w-5 rounded-full bg-white transition-transform", on ? "translate-x-6" : "translate-x-1")} />
      </button>
    </div>
  );
}

export default function AdminSettingsPage() {
  return (
    <div>
      <AdminTopbar title="ตั้งค่า" description="จัดการข้อมูลร้านค้าและการแจ้งเตือน (UI ตัวอย่าง ไม่เชื่อมต่อระบบจริง)" />
      <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-2 lg:p-8">
        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <h2 className="font-semibold text-ink-900">ข้อมูลร้านค้า</h2>
            <div className="mt-5 space-y-4">
              <div>
                <Label htmlFor="s-name">ชื่อบริษัท</Label>
                <Input id="s-name" defaultValue={company.legalNameTh} />
              </div>
              <div>
                <Label htmlFor="s-email">อีเมลติดต่อ</Label>
                <Input id="s-email" defaultValue={company.email} />
              </div>
              <div>
                <Label htmlFor="s-phone">เบอร์โทรศัพท์</Label>
                <Input id="s-phone" defaultValue={company.phone} />
              </div>
              <div>
                <Label htmlFor="s-address">ที่อยู่</Label>
                <Textarea id="s-address" rows={3} defaultValue={`${company.addressLine1} ${company.addressLine2}`} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <h2 className="font-semibold text-ink-900">ค่าจัดส่ง</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="s-shipfee">ค่าส่งมาตรฐาน (บาท)</Label>
                <Input id="s-shipfee" type="number" defaultValue={50} />
              </div>
              <div>
                <Label htmlFor="s-freeship">ยอดขั้นต่ำส่งฟรี (บาท)</Label>
                <Input id="s-freeship" type="number" defaultValue={1000} />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <h2 className="font-semibold text-ink-900">การแจ้งเตือน</h2>
            <div className="mt-2 divide-y divide-border">
              <Toggle label="แจ้งเตือนคำสั่งซื้อใหม่" desc="รับอีเมลทันทีเมื่อมีคำสั่งซื้อเข้ามา" defaultChecked />
              <Toggle label="แจ้งเตือนสต็อกใกล้หมด" desc="แจ้งเมื่อสินค้าคงเหลือต่ำกว่าเกณฑ์ที่กำหนด" defaultChecked />
              <Toggle label="รายงานสรุปยอดขายรายสัปดาห์" desc="ส่งสรุปยอดขายทุกวันจันทร์" />
              <Toggle label="แจ้งเตือนรีวิวใหม่จากลูกค้า" desc="แจ้งเมื่อมีลูกค้ารีวิวสินค้า" defaultChecked />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
            <h2 className="font-semibold text-ink-900">การชำระเงิน</h2>
            <div className="mt-2 divide-y divide-border">
              <Toggle label="บัตรเครดิต/เดบิต" desc="เปิดใช้งานการชำระผ่านบัตร" defaultChecked />
              <Toggle label="พร้อมเพย์ / QR Payment" desc="เปิดใช้งานการชำระผ่าน QR" defaultChecked />
              <Toggle label="โอนเงินผ่านธนาคาร" desc="เปิดใช้งานการโอนเงินและแนบสลิป" defaultChecked />
              <Toggle label="เก็บเงินปลายทาง" desc="เปิดใช้งานเฉพาะพื้นที่ให้บริการ" />
            </div>
          </div>

          <Button size="lg" className="w-full">บันทึกการเปลี่ยนแปลง</Button>
        </div>
      </div>
    </div>
  );
}
