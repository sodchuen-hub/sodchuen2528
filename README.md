# สดชื่น2528 — Corporate & E-commerce Website

เว็บไซต์บริษัทพร้อมระบบร้านค้าออนไลน์ (จำลอง) สำหรับ **บริษัท สดชื่น2528 จำกัด**
สร้างด้วย Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion

## เริ่มต้นใช้งาน

ต้องมี Node.js เวอร์ชัน 18.18 ขึ้นไป (แนะนำ 20+)

```bash
npm install
npm run dev
```

เปิดเบราว์เซอร์ไปที่ http://localhost:3000

### คำสั่งอื่น ๆ

```bash
npm run build   # สร้างไฟล์ production
npm run start   # รัน production server (ต้อง build ก่อน)
npm run lint    # ตรวจสอบโค้ดด้วย ESLint
```

## โครงสร้างเว็บไซต์

หน้าเว็บฝั่งลูกค้า (`src/app/(site)`):
- `/` หน้าแรก
- `/about` เกี่ยวกับเรา
- `/products` สินค้าทั้งหมด (ค้นหา/กรอง/เรียงลำดับ/แบ่งหน้า)
- `/products/[slug]` รายละเอียดสินค้า
- `/cart` ตะกร้าสินค้า
- `/checkout` ชำระเงิน (กรอกข้อมูลลูกค้า/ที่อยู่/วิธีจัดส่ง)
- `/payment` หน้าชำระเงินจำลอง (บัตรเครดิต / QR / โอนเงิน) พร้อมใบเสร็จ
- `/contact` ติดต่อเรา + FAQ

Admin Dashboard (`src/app/admin`, UI ต้นแบบ ไม่เชื่อมต่อระบบจริง):
- `/admin` แดชบอร์ด
- `/admin/orders` คำสั่งซื้อ
- `/admin/customers` ลูกค้า
- `/admin/products` สินค้า
- `/admin/inventory` คลังสินค้า
- `/admin/analytics` วิเคราะห์ข้อมูล
- `/admin/settings` ตั้งค่า

## หมายเหตุสำคัญ

- **ระบบชำระเงินเป็นการจำลองเพื่อสาธิต UI/UX เท่านั้น** ไม่มีการเชื่อมต่อ payment gateway จริง และไม่มีการตัดเงินจริงทุกกรณี
- **Admin Dashboard เป็น UI ต้นแบบ** ใช้ mock data ทั้งหมด ยังไม่เชื่อมต่อฐานข้อมูลหรือ backend จริง
- ข้อมูลบริษัท ประวัติ วิสัยทัศน์ พันธกิจ และค่านิยมองค์กร นำมาจากเอกสาร Company Profile ที่แนบมา แล้วเรียบเรียงใหม่เป็นภาษาเว็บไซต์
- ตะกร้าสินค้าและรายการที่ถูกใจ (wishlist) เก็บข้อมูลไว้ใน `localStorage` ของเบราว์เซอร์
- **ภาพสินค้า/สำนักงาน/คลังสินค้า** ในเว็บไซต์นี้เป็นภาพกราฟิกนามธรรม (gradient + ไอคอน) ที่ออกแบบด้วยโทนสีแบรนด์ แทนภาพถ่ายจริง เนื่องจากไม่มีภาพสินค้าจริงหรือคลังภาพถ่ายให้ใช้งาน — สามารถแทนที่ด้วยภาพถ่ายจริงได้ภายหลังผ่านคอมโพเนนต์ `ProductVisual` และ `FacilityGallery`

## Design System

Design tokens (สี/spacing/radius/shadow) กำหนดไว้ที่ `src/app/globals.css` เป็น CSS variables ที่มาจากสีโลโก้บริษัท (เขียว `#269c54` / เขียวเข้ม `#0f5029` / ดำ-เทาเข้ม) ส่วนคอมโพเนนต์ UI พื้นฐาน (ปุ่ม, การ์ด, badge, input, dialog, tabs, accordion, pagination, table ฯลฯ) อยู่ที่ `src/components/ui`

## คูปองส่วนลดตัวอย่าง (สำหรับทดสอบตะกร้าสินค้า)

- `SODCHUEN10` — ลด 10%
- `WELCOME50` — ลด 50 บาท
- `FRESH100` — ลด 100 บาท
