import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center justify-center py-32 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">404</p>
      <h1 className="mt-3 text-3xl font-semibold text-ink-900 sm:text-4xl">ไม่พบหน้าที่คุณต้องการ</h1>
      <p className="mt-3 max-w-md text-ink-500">หน้านี้อาจถูกย้ายหรือไม่มีอยู่จริง ลองกลับไปเลือกซื้อสินค้าที่หน้าแรกของเรา</p>
      <Link href="/" className="mt-8">
        <Button>กลับหน้าแรก</Button>
      </Link>
    </div>
  );
}
