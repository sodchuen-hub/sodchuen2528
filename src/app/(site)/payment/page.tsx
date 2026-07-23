"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  CreditCard,
  Landmark,
  Loader2,
  Printer,
  QrCode,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { cn, formatTHB, generateOrderId } from "@/lib/utils";
import { useCart } from "@/context/cart-context";
import {
  CompletedOrder,
  clearPendingOrder,
  getLastOrder,
  getPendingOrder,
  PendingOrder,
  setLastOrder,
} from "@/lib/order-storage";

type PaymentMethod = "card" | "qr" | "transfer";
type Stage = "form" | "loading" | "success";

const METHOD_TABS: { value: PaymentMethod; label: string; icon: React.ElementType }[] = [
  { value: "card", label: "บัตรเครดิต/เดบิต", icon: CreditCard },
  { value: "qr", label: "พร้อมเพย์ / QR", icon: QrCode },
  { value: "transfer", label: "โอนเงินผ่านธนาคาร", icon: Landmark },
];

export default function PaymentPage() {
  const router = useRouter();
  const { clear } = useCart();
  const [order, setOrder] = React.useState<PendingOrder | null | undefined>(undefined);
  const [method, setMethod] = React.useState<PaymentMethod>("card");
  const [stage, setStage] = React.useState<Stage>("form");
  const [completedOrder, setCompletedOrder] = React.useState<CompletedOrder | null>(null);

  React.useEffect(() => {
    const pending = getPendingOrder();
    if (pending) {
      setOrder(pending);
      setMethod(pending.customer.paymentMethod);
      return;
    }
    const last = getLastOrder();
    if (last) {
      setOrder(null);
      setCompletedOrder(last);
      setStage("success");
    } else {
      setOrder(null);
    }
  }, []);

  const handleConfirm = () => {
    setStage("loading");
    setTimeout(() => {
      if (!order) return;
      const orderId = generateOrderId();
      const finalOrder: CompletedOrder = {
        ...order,
        orderId,
        paidAt: new Date().toLocaleString("th-TH", { dateStyle: "long", timeStyle: "short" }),
      };
      setLastOrder(finalOrder);
      setCompletedOrder(finalOrder);
      clearPendingOrder();
      clear();
      setStage("success");
    }, 2200);
  };

  if (order === undefined) {
    return <div className="container-page py-24 text-center text-ink-400">กำลังโหลด...</div>;
  }

  if (order === null && stage !== "success") {
    return (
      <div className="container-page py-24 text-center">
        <p className="text-lg font-medium text-ink-900">ไม่พบคำสั่งซื้อที่รอชำระเงิน</p>
        <p className="mt-2 text-sm text-ink-500">กรุณาทำรายการสั่งซื้อใหม่อีกครั้ง</p>
        <Button className="mt-6" onClick={() => router.push("/products")}>เลือกซื้อสินค้า</Button>
      </div>
    );
  }

  return (
    <div className="container-page py-12 lg:py-16">
      <div className="mx-auto max-w-2xl">
        <AnimatePresence mode="wait">
          {stage === "form" && order && (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="text-center">
                <h1 className="text-3xl font-semibold tracking-tight text-ink-900">ชำระเงิน</h1>
                <p className="mt-2 text-ink-500">ยอดที่ต้องชำระ</p>
                <p className="mt-1 text-4xl font-semibold text-brand-700">{formatTHB(order.total)}</p>
              </div>

              <div className="mt-8 flex justify-center gap-2 rounded-full bg-surface-muted p-1.5">
                {METHOD_TABS.map((tab) => (
                  <button
                    key={tab.value}
                    onClick={() => setMethod(tab.value)}
                    className={cn(
                      "focus-ring flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors",
                      method === tab.value ? "bg-ink-900 text-white" : "text-ink-600 hover:text-ink-900"
                    )}
                  >
                    <tab.icon className="h-4 w-4" /> <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-border p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  {method === "card" && (
                    <motion.div key="card" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-5">
                      <div>
                        <Label htmlFor="cardNumber">หมายเลขบัตร</Label>
                        <Input id="cardNumber" placeholder="4242 4242 4242 4242" defaultValue="4242 4242 4242 4242" maxLength={19} />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="cardExpiry">วันหมดอายุ</Label>
                          <Input id="cardExpiry" placeholder="12/29" defaultValue="12/29" />
                        </div>
                        <div>
                          <Label htmlFor="cardCvc">CVC</Label>
                          <Input id="cardCvc" placeholder="123" defaultValue="123" maxLength={3} />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="cardName">ชื่อบนบัตร</Label>
                        <Input id="cardName" placeholder="SODCHUEN CUSTOMER" defaultValue={order.customer.fullName.toUpperCase()} />
                      </div>
                    </motion.div>
                  )}

                  {method === "qr" && (
                    <motion.div key="qr" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="flex flex-col items-center text-center">
                      <div className="flex h-52 w-52 items-center justify-center rounded-2xl border-2 border-dashed border-border-strong bg-surface-muted">
                        <QrPattern />
                      </div>
                      <p className="mt-4 text-sm text-ink-600">สแกน QR ผ่านแอปธนาคารหรือ Mobile Banking</p>
                      <p className="mt-1 text-xs text-ink-400">รหัสอ้างอิง: {crypto.randomUUID?.().slice(0, 8).toUpperCase() ?? "SC2528QR"}</p>
                    </motion.div>
                  )}

                  {method === "transfer" && (
                    <motion.div key="transfer" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">
                      <div className="rounded-xl bg-surface-muted p-4">
                        <p className="text-xs text-ink-500">ธนาคารกสิกรไทย</p>
                        <p className="mt-1 text-lg font-semibold text-ink-900">123-4-56789-0</p>
                        <p className="mt-1 text-sm text-ink-600">บัญชี บริษัท สดชื่น2528 จำกัด</p>
                      </div>
                      <p className="text-sm text-ink-500">โอนเงินตามยอดที่ต้องชำระ แล้วกดยืนยันการชำระเงินด้านล่าง ทีมงานจะตรวจสอบและแจ้งผลภายใน 30 นาที</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-8 flex items-center justify-center gap-2 text-xs text-ink-400">
                <ShieldCheck className="h-4 w-4" /> การชำระเงินนี้เป็นการจำลองเพื่อสาธิต ไม่มีการตัดเงินจริง
              </div>

              <Button size="lg" className="mt-6 w-full" onClick={handleConfirm}>
                ยืนยันการชำระเงิน
              </Button>
            </motion.div>
          )}

          {stage === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32 text-center"
            >
              <Loader2 className="h-12 w-12 animate-spin text-brand-600" />
              <p className="mt-6 text-lg font-medium text-ink-900">กำลังดำเนินการชำระเงิน...</p>
              <p className="mt-1 text-sm text-ink-500">กรุณารอสักครู่ ห้ามปิดหน้านี้</p>
            </motion.div>
          )}

          {stage === "success" && completedOrder && (
            <ReceiptView order={completedOrder} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function QrPattern() {
  const cells = React.useMemo(() => Array.from({ length: 49 }, () => Math.random() > 0.42), []);
  return (
    <div className="grid grid-cols-7 gap-1 p-4">
      {cells.map((filled, i) => (
        <span key={i} className={cn("h-4 w-4 rounded-[2px]", filled ? "bg-ink-900" : "bg-transparent")} />
      ))}
    </div>
  );
}

function ReceiptView({ order }: { order: CompletedOrder }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-success-bg text-success"
        >
          <CheckCircle2 className="h-9 w-9" />
        </motion.div>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-ink-900">ชำระเงินสำเร็จ!</h1>
        <p className="mt-2 text-ink-500">ขอบคุณที่ไว้วางใจสดชื่น2528 คำสั่งซื้อของคุณกำลังเตรียมจัดส่ง</p>
      </div>

      <div id="receipt" className="mt-10 rounded-2xl border border-border p-6 sm:p-8 print:border-none">
        <div className="flex items-center justify-between border-b border-dashed border-border pb-5">
          <div>
            <p className="text-xs uppercase tracking-wide text-ink-400">หมายเลขคำสั่งซื้อ</p>
            <p className="mt-1 text-lg font-semibold text-ink-900">{order.orderId}</p>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-wide text-ink-400">วันที่ชำระเงิน</p>
            <p className="mt-1 text-sm text-ink-700">{order.paidAt}</p>
          </div>
        </div>

        <div className="mt-5 space-y-3 border-b border-dashed border-border pb-5">
          {order.items.map((item) => (
            <div key={item.productId} className="flex justify-between text-sm">
              <span className="text-ink-600">{item.name} x{item.quantity}</span>
              <span className="font-medium text-ink-900">{formatTHB(item.price * item.quantity)}</span>
            </div>
          ))}
        </div>

        <dl className="mt-5 space-y-2 text-sm">
          <div className="flex justify-between text-ink-600"><dt>ราคาสินค้ารวม</dt><dd>{formatTHB(order.subtotal)}</dd></div>
          {order.discount > 0 && <div className="flex justify-between text-brand-700"><dt>ส่วนลด{order.coupon ? ` (${order.coupon})` : ""}</dt><dd>-{formatTHB(order.discount)}</dd></div>}
          <div className="flex justify-between text-ink-600"><dt>ค่าจัดส่ง</dt><dd>{order.shipping === 0 ? "ฟรี" : formatTHB(order.shipping)}</dd></div>
        </dl>
        <div className="mt-4 flex justify-between border-t border-border pt-4">
          <span className="font-semibold text-ink-900">ยอดชำระทั้งสิ้น</span>
          <span className="text-xl font-semibold text-ink-900">{formatTHB(order.total)}</span>
        </div>

        <div className="mt-6 border-t border-dashed border-border pt-5 text-sm text-ink-600">
          <p className="font-medium text-ink-900">จัดส่งไปยัง</p>
          <p className="mt-1">{order.customer.fullName} · {order.customer.phone}</p>
          <p>{order.customer.address} {order.customer.province} {order.customer.postalCode}</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row print:hidden">
        <Button variant="outline" className="flex-1" onClick={() => window.print()}>
          <Printer className="h-4 w-4" /> พิมพ์ใบเสร็จ
        </Button>
        <a href="/products" className="flex-1">
          <Button className="w-full">เลือกซื้อสินค้าต่อ</Button>
        </a>
      </div>
    </motion.div>
  );
}
