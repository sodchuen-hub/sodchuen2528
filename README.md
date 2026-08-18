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
npm run build      # สร้างไฟล์ production
npm run start      # รัน production server (ต้อง build ก่อน)
npm run lint       # ตรวจสอบโค้ดด้วย ESLint
npm run cf:preview # build แล้วรันบน Cloudflare Workers runtime จริงที่ localhost:8788
npm run cf:deploy  # build แล้ว deploy ขึ้น Cloudflare Workers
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
- `/careers` ร่วมงานกับเรา (ตำแหน่งงานที่เปิดรับ)
- `/careers/[slug]` รายละเอียดตำแหน่งงาน + ฟอร์มสมัครงานออนไลน์
- `/privacy` นโยบายความเป็นส่วนตัว (PDPA)
- `/shipping` นโยบายการจัดส่งสินค้า
- `/returns` นโยบายการคืนสินค้าและคืนเงิน

Admin Dashboard (`src/app/admin`, UI ต้นแบบ ไม่เชื่อมต่อระบบจริง — ต้องล็อกอินก่อนเข้า):
- `/admin/login` เข้าสู่ระบบผู้ดูแล
- `/admin` แดชบอร์ด
- `/admin/orders` คำสั่งซื้อ
- `/admin/customers` ลูกค้า
- `/admin/products` สินค้า
- `/admin/inventory` คลังสินค้า
- `/admin/applications` ใบสมัครงาน
- `/admin/analytics` วิเคราะห์ข้อมูล
- `/admin/settings` ตั้งค่า

## ตั้งค่ารหัสผ่านหน้า Admin

หน้า `/admin` ทั้งหมดถูกป้องกันด้วยรหัสผ่านผ่าน middleware — ถ้าไม่มีเซสชันที่ถูกต้อง
จะถูกส่งไปที่ `/admin/login` เสมอ

คัดลอก `.env.example` เป็น `.env.local` แล้วตั้งค่า:

```bash
ADMIN_PASSWORD=รหัสผ่านที่ต้องการ
ADMIN_SESSION_SECRET=   # ไม่บังคับ สร้างด้วย: openssl rand -base64 32
```

สำหรับ production ต้องตั้งค่าตัวแปรเดียวกันใน **Vercel → Project → Settings → Environment Variables**
แล้ว redeploy หนึ่งครั้ง หากยังไม่ได้ตั้ง `ADMIN_PASSWORD` หน้าล็อกอินจะแจ้งเตือนและจะเข้าหน้าผู้ดูแลไม่ได้

เซสชันมีอายุ 12 ชั่วโมง เก็บเป็นคุกกี้ httpOnly ที่เซ็นด้วย HMAC-SHA256 (ไม่มีการเก็บรหัสผ่านไว้ในคุกกี้)

## ตั้งค่าการส่งอีเมล (Resend)

ฟอร์ม "ติดต่อเรา" และ "ใบสมัครงาน" ส่งอีเมลจริงผ่าน [Resend](https://resend.com) โดยเรียก
Route Handler ที่ `/api/contact` และ `/api/applications`

1. สมัครบัญชีที่ resend.com (แผนฟรีส่งได้ 3,000 ฉบับ/เดือน)
2. **Domains → Add Domain** ใส่ `sodchuen2528shop.com` แล้วเพิ่ม DNS record (SPF/DKIM) ตามที่ Resend บอก
   ถ้าโดเมนอยู่กับ Vercel ให้เพิ่มที่ Vercel → Domains → sodchuen2528shop.com → DNS Records
3. **API Keys → Create API Key** สิทธิ์ `Sending access` แล้วคัดลอกค่า
4. ตั้งค่าใน Vercel → Settings → Environment Variables (เลือกทั้ง Production และ Preview)

```bash
RESEND_API_KEY=re_xxxxxxxx
MAIL_FROM=SODCHUEN 2528 <no-reply@sodchuen2528shop.com>
MAIL_TO=sd.sodchuenhr01@gmail.com
```

5. Redeploy หนึ่งครั้ง

ถ้ายังไม่ได้ตั้ง `RESEND_API_KEY` API จะตอบ 503 และฟอร์มจะแจ้งผู้ใช้ว่าส่งไม่สำเร็จ พร้อมแนะนำช่องทางอื่น
(ไม่มีการหลอกว่าส่งสำเร็จ) ก่อนยืนยันโดเมน Resend อนุญาตให้ส่งจาก `onboarding@resend.dev`
ไปยังอีเมลเจ้าของบัญชีเท่านั้น

ทั้งสอง endpoint มีตัวจำกัดจำนวนคำขอต่อ IP อย่างง่าย (ติดต่อเรา 5 ครั้ง/10 นาที, ใบสมัครงาน 5 ครั้ง/30 นาที)
เก็บใน memory ของแต่ละ instance จึงเป็นการกันแบบหลวม ๆ ไม่ใช่ระบบป้องกันเต็มรูปแบบ

## Deploy บน Cloudflare Workers

เว็บนี้รันบน Cloudflare Workers ผ่าน [OpenNext](https://opennext.js.org/cloudflare)
(`wrangler.jsonc` + `open-next.config.ts`)

```bash
npx wrangler login          # ครั้งแรกครั้งเดียว
npm run cf:preview          # ทดสอบบน Workers runtime ที่เครื่องตัวเองก่อน
npm run cf:deploy           # ขึ้น production
```

### ตัวแปรลับ (3 ตัว)

ตั้งด้วย `npx wrangler secret put <ชื่อ>` หรือใน Cloudflare Dashboard →
Workers & Pages → sodchuen2528 → Settings → Variables and Secrets

| ตัวแปร | ที่มา |
| --- | --- |
| `ADMIN_PASSWORD` | ตั้งเอง — รหัสสำหรับเข้า `/admin` |
| `ADMIN_SESSION_SECRET` | สุ่ม: `openssl rand -base64 32 \| npx wrangler secret put ADMIN_SESSION_SECRET` |
| `RESEND_API_KEY` | resend.com → API Keys → Create API Key |

ส่วน `MAIL_TO` / `MAIL_FROM` ไม่ใช่ความลับ อยู่ใน `vars` ของ `wrangler.jsonc` แล้ว
และ `NEXT_PUBLIC_CF_BEACON_TOKEN` ต้องมีตั้งแต่ตอน build จึงใส่ใน `.env.local` ไม่ใช่ secret

ตอนพัฒนา ค่าทั้งหมดอ่านจาก `.dev.vars` (ไม่ถูก commit)

### ทำไมทุกหน้าฝั่งลูกค้าถึงต้องเป็น static

Workers แผนฟรีให้ CPU แค่ **10 ms ต่อ request** ซึ่ง Next.js ที่ render สดมักใช้เกิน
ทุกหน้าใต้ `/[locale]` จึงถูก prerender เป็น HTML ตั้งแต่ตอน build (`●` SSG ในผลลัพธ์ `next build`)
โดยรับ `locale` จาก `params` แล้วเรียก `setRequestLocale(locale)` — **ห้ามใช้ `getLocale()`
ในหน้าเหล่านี้** เพราะจะทำให้ทั้งหน้ากลับไปเป็น dynamic

เหลือแค่ `/admin/*` (ต้องเช็กเซสชัน) กับ `/api/*` (ส่งอีเมล) ที่ยัง render สด ซึ่งมีทราฟฟิกน้อยมาก

### สถิติผู้เข้าชม

ใช้ Cloudflare Web Analytics (ฟรี ไม่จำกัด ไม่ใช้คุกกี้) เอา token จาก Cloudflare Dashboard →
Analytics & Logs → Web Analytics แล้วตั้ง `NEXT_PUBLIC_CF_BEACON_TOKEN`
ถ้าไม่ตั้ง คอมโพเนนต์ `WebAnalytics` จะไม่ render อะไรเลย

## หมายเหตุสำคัญ

- **ระบบชำระเงินเป็นการจำลองเพื่อสาธิต UI/UX เท่านั้น** ไม่มีการเชื่อมต่อ payment gateway จริง และไม่มีการตัดเงินจริงทุกกรณี
- **Admin Dashboard เป็น UI ต้นแบบ** ใช้ mock data ทั้งหมด ยังไม่เชื่อมต่อฐานข้อมูลหรือ backend จริง (ยกเว้นหน้าใบสมัครงาน ที่อ่านจาก `localStorage`)
- **ระบบรับสมัครงานส่งอีเมลจริง แต่ยังไม่มีฐานข้อมูล** ใบสมัครจากหน้า `/careers/[slug]` จะถูกส่งไปยังอีเมลฝ่ายบุคคลพร้อมไฟล์เรซูเม่แนบ และเก็บสำเนาไว้ใน `localStorage` ของเบราว์เซอร์ผู้สมัคร ซึ่งเป็นสิ่งที่หน้า `/admin/applications` อ่าน — หน้า admin จึงเห็นเฉพาะใบสมัครที่ส่งจากเบราว์เซอร์เครื่องเดียวกัน ไม่ใช่ใบสมัครทั้งหมดของบริษัท (ต้องดูในอีเมลแทน)
- **หน้านโยบาย (`/privacy`, `/shipping`, `/returns`)** เรียบเรียงตามแนวปฏิบัติทั่วไปของ PDPA และการค้าออนไลน์ในไทย ควรให้ที่ปรึกษากฎหมายตรวจทานก่อนใช้อ้างอิงทางกฎหมาย และปรับเงื่อนไข (ระยะเวลาคืนสินค้า ค่าจัดส่ง) ให้ตรงกับการดำเนินงานจริง
- ข้อมูลบริษัท ประวัติ วิสัยทัศน์ พันธกิจ และค่านิยมองค์กร นำมาจากเอกสาร Company Profile ที่แนบมา แล้วเรียบเรียงใหม่เป็นภาษาเว็บไซต์
- ตะกร้าสินค้าและรายการที่ถูกใจ (wishlist) เก็บข้อมูลไว้ใน `localStorage` ของเบราว์เซอร์
- **ภาพสินค้า/สำนักงาน/คลังสินค้า** ในเว็บไซต์นี้เป็นภาพกราฟิกนามธรรม (gradient + ไอคอน) ที่ออกแบบด้วยโทนสีแบรนด์ แทนภาพถ่ายจริง เนื่องจากไม่มีภาพสินค้าจริงหรือคลังภาพถ่ายให้ใช้งาน — สามารถแทนที่ด้วยภาพถ่ายจริงได้ภายหลังผ่านคอมโพเนนต์ `ProductVisual` และ `FacilityGallery`

## Design System

Design tokens (สี/spacing/radius/shadow) กำหนดไว้ที่ `src/app/globals.css` เป็น CSS variables ที่มาจากสีโลโก้บริษัท (เขียว `#269c54` / เขียวเข้ม `#0f5029` / ดำ-เทาเข้ม) ส่วนคอมโพเนนต์ UI พื้นฐาน (ปุ่ม, การ์ด, badge, input, dialog, tabs, accordion, pagination, table ฯลฯ) อยู่ที่ `src/components/ui`

## คูปองส่วนลดตัวอย่าง (สำหรับทดสอบตะกร้าสินค้า)

- `SODCHUEN10` — ลด 10%
- `WELCOME50` — ลด 50 บาท
- `FRESH100` — ลด 100 บาท
