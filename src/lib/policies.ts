// Legal / policy page content (bilingual).
// Each policy renders through <PolicyArticle> at /privacy, /shipping and /returns.
//
// NOTE: เนื้อหาเรียบเรียงตามแนวปฏิบัติทั่วไปของ PDPA และการค้าออนไลน์ในไทย
// ควรให้ที่ปรึกษากฎหมายของบริษัทตรวจทานก่อนใช้เป็นเอกสารอ้างอิงทางกฎหมาย

import { company } from "./content";

export type Bilingual = { th: string; en: string };

export type PolicySection = {
  heading: Bilingual;
  /** ย่อหน้าเนื้อความ แสดงก่อนรายการ bullet */
  paragraphs?: Bilingual[];
  bullets?: Bilingual[];
};

export type Policy = {
  slug: "privacy" | "shipping" | "returns";
  icon: string;
  title: Bilingual;
  summary: Bilingual;
  /** วันที่มีผลบังคับใช้ (ISO) */
  effectiveDate: string;
  sections: PolicySection[];
};

export type LocalizedPolicy = {
  slug: Policy["slug"];
  icon: string;
  title: string;
  summary: string;
  effectiveDate: string;
  sections: { heading: string; paragraphs: string[]; bullets: string[] }[];
};

const privacyPolicy: Policy = {
  slug: "privacy",
  icon: "ShieldCheck",
  effectiveDate: "2026-08-04",
  title: {
    th: "นโยบายความเป็นส่วนตัว",
    en: "Privacy Policy",
  },
  summary: {
    th: "นโยบายฉบับนี้อธิบายว่าบริษัท สดชื่น2528 จำกัด เก็บรวบรวม ใช้ และเปิดเผยข้อมูลส่วนบุคคลของคุณอย่างไร ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
    en: "This policy explains how SODCHUEN 2528 Co., Ltd. collects, uses and discloses your personal data under Thailand's Personal Data Protection Act B.E. 2562 (PDPA).",
  },
  sections: [
    {
      heading: { th: "1. ผู้ควบคุมข้อมูลส่วนบุคคล", en: "1. Data controller" },
      paragraphs: [
        {
          th: `${company.legalNameTh} สำนักงานตั้งอยู่ที่ ${company.addressLine1} ${company.addressLine2} เป็นผู้ควบคุมข้อมูลส่วนบุคคลตามนโยบายฉบับนี้`,
          en: `${company.legalNameEn}, located at ${company.addressLine1} ${company.addressLine2}, acts as the data controller under this policy.`,
        },
        {
          th: `หากมีข้อสงสัยเกี่ยวกับนโยบายนี้ หรือต้องการใช้สิทธิของเจ้าของข้อมูล ติดต่อได้ที่อีเมล ${company.email} หรือโทร ${company.phone}`,
          en: `For questions about this policy, or to exercise your rights as a data subject, contact us at ${company.email} or ${company.phone}.`,
        },
      ],
    },
    {
      heading: { th: "2. ข้อมูลที่เราเก็บรวบรวม", en: "2. Data we collect" },
      paragraphs: [
        {
          th: "เราเก็บเฉพาะข้อมูลที่จำเป็นต่อการให้บริการ และเก็บเมื่อคุณเป็นผู้ให้ข้อมูลกับเราเองเท่านั้น",
          en: "We collect only what is necessary to provide our services, and only when you provide it to us yourself.",
        },
      ],
      bullets: [
        {
          th: "ข้อมูลติดต่อ — ชื่อ อีเมล เบอร์โทรศัพท์ และข้อความ เมื่อคุณส่งแบบฟอร์มติดต่อเรา",
          en: "Contact details — name, email, phone number and your message when you submit the contact form.",
        },
        {
          th: "ข้อมูลผู้สมัครงาน — ชื่อ อีเมล เบอร์โทรศัพท์ จังหวัด ระดับการศึกษา ประสบการณ์ เงินเดือนที่คาดหวัง ผลงาน/พอร์ตโฟลิโอ จดหมายสมัครงาน และไฟล์เรซูเม่ที่คุณแนบ",
          en: "Job application data — name, email, phone, province, education level, experience, expected salary, portfolio link, cover letter and any résumé file you attach.",
        },
        {
          th: "ข้อมูลการสั่งซื้อในเว็บไซต์ — ตะกร้าสินค้า รายการที่ถูกใจ และข้อมูลที่กรอกในหน้าชำระเงินจำลอง ซึ่งเก็บไว้ในเบราว์เซอร์ของคุณเอง (localStorage) ไม่ถูกส่งมายังเซิร์ฟเวอร์ของบริษัท",
          en: "On-site shopping data — cart, wishlist and anything entered in the simulated checkout. This stays in your own browser (localStorage) and is not sent to our servers.",
        },
        {
          th: "ข้อมูลการใช้งานเว็บไซต์ — สถิติการเข้าชมแบบไม่ระบุตัวตนจาก Vercel Web Analytics ซึ่งไม่ใช้คุกกี้และไม่เก็บ IP แบบระบุตัวบุคคล",
          en: "Usage data — anonymous traffic statistics from Vercel Web Analytics, which uses no cookies and stores no personally identifying IP address.",
        },
      ],
    },
    {
      heading: { th: "3. วัตถุประสงค์และฐานทางกฎหมาย", en: "3. Purposes and legal basis" },
      bullets: [
        {
          th: "ตอบกลับคำถามและให้บริการลูกค้า — ฐานประโยชน์อันชอบด้วยกฎหมาย และความยินยอมที่คุณให้เมื่อส่งแบบฟอร์ม",
          en: "Responding to enquiries and providing customer service — legitimate interest, plus the consent you give when submitting a form.",
        },
        {
          th: "พิจารณาใบสมัครงานและติดต่อนัดสัมภาษณ์ — ฐานความยินยอม และการดำเนินการตามคำขอก่อนเข้าทำสัญญาจ้าง",
          en: "Reviewing job applications and arranging interviews — consent, and steps taken at your request prior to entering an employment contract.",
        },
        {
          th: "ปรับปรุงเนื้อหาและประสิทธิภาพของเว็บไซต์ — ฐานประโยชน์อันชอบด้วยกฎหมาย",
          en: "Improving website content and performance — legitimate interest.",
        },
        {
          th: "เราไม่นำข้อมูลของคุณไปขาย แลกเปลี่ยน หรือใช้ส่งโฆษณาโดยที่คุณไม่ได้ยินยอม",
          en: "We never sell or trade your data, and never use it for marketing without your consent.",
        },
      ],
    },
    {
      heading: { th: "4. การเปิดเผยข้อมูลแก่บุคคลภายนอก", en: "4. Disclosure to third parties" },
      paragraphs: [
        {
          th: "เราเปิดเผยข้อมูลเท่าที่จำเป็นให้แก่ผู้ให้บริการที่ช่วยเราดำเนินงาน โดยผูกพันตามสัญญาให้รักษาความลับ",
          en: "We disclose data only as necessary to service providers who help us operate, under contractual confidentiality obligations.",
        },
      ],
      bullets: [
        {
          th: "Vercel Inc. — ผู้ให้บริการโฮสต์เว็บไซต์และสถิติการเข้าชม",
          en: "Vercel Inc. — website hosting and analytics provider.",
        },
        {
          th: "Resend — ผู้ให้บริการส่งอีเมล ใช้ส่งข้อความจากแบบฟอร์มติดต่อและใบสมัครงานมายังอีเมลของบริษัท",
          en: "Resend — email delivery provider used to forward contact form messages and job applications to our company inbox.",
        },
        {
          th: "หน่วยงานราชการหรือหน่วยงานกำกับดูแล เมื่อมีหน้าที่ต้องเปิดเผยตามกฎหมาย",
          en: "Government or regulatory authorities where disclosure is required by law.",
        },
      ],
    },
    {
      heading: { th: "5. ระยะเวลาการเก็บรักษาข้อมูล", en: "5. Data retention" },
      bullets: [
        {
          th: "ข้อความจากแบบฟอร์มติดต่อ — เก็บไม่เกิน 1 ปี นับจากวันที่ติดต่อ",
          en: "Contact form messages — kept for no more than 1 year from the date of contact.",
        },
        {
          th: "ใบสมัครงานและเรซูเม่ — เก็บไม่เกิน 1 ปี เพื่อพิจารณาตำแหน่งที่เปิดรับในอนาคต หลังจากนั้นจะลบทิ้ง",
          en: "Job applications and résumés — kept for no more than 1 year to consider you for future openings, then deleted.",
        },
        {
          th: "ข้อมูลในเบราว์เซอร์ของคุณ (ตะกร้า/รายการที่ถูกใจ) — คุณลบเองได้ทุกเมื่อโดยล้างข้อมูลเว็บไซต์ในเบราว์เซอร์",
          en: "Data in your own browser (cart / wishlist) — you can delete it at any time by clearing site data in your browser.",
        },
      ],
    },
    {
      heading: { th: "6. สิทธิของเจ้าของข้อมูลส่วนบุคคล", en: "6. Your rights as a data subject" },
      paragraphs: [
        {
          th: "ตาม PDPA คุณมีสิทธิดังต่อไปนี้ และเราจะดำเนินการตามคำขอภายใน 30 วัน โดยไม่มีค่าใช้จ่าย",
          en: "Under the PDPA you have the following rights. We will act on your request within 30 days, free of charge.",
        },
      ],
      bullets: [
        { th: "สิทธิขอเข้าถึงและขอสำเนาข้อมูลส่วนบุคคลของคุณ", en: "The right to access and obtain a copy of your personal data." },
        { th: "สิทธิขอแก้ไขข้อมูลให้ถูกต้องและเป็นปัจจุบัน", en: "The right to have inaccurate or outdated data corrected." },
        { th: "สิทธิขอลบหรือทำลายข้อมูล", en: "The right to erasure or destruction of your data." },
        { th: "สิทธิขอระงับการใช้ข้อมูล และสิทธิคัดค้านการเก็บรวบรวม ใช้ หรือเปิดเผยข้อมูล", en: "The right to restrict processing, and to object to collection, use or disclosure." },
        { th: "สิทธิขอให้โอนย้ายข้อมูลไปยังผู้ควบคุมข้อมูลรายอื่น", en: "The right to data portability." },
        { th: "สิทธิถอนความยินยอมเมื่อใดก็ได้ โดยไม่กระทบการดำเนินการที่ทำไปแล้วก่อนถอนความยินยอม", en: "The right to withdraw consent at any time, without affecting processing carried out before withdrawal." },
        {
          th: "สิทธิร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.) หากเห็นว่าเราไม่ปฏิบัติตามกฎหมาย",
          en: "The right to lodge a complaint with Thailand's Personal Data Protection Committee (PDPC) if you believe we are not complying with the law.",
        },
      ],
    },
    {
      heading: { th: "7. คุกกี้และการเก็บข้อมูลในเบราว์เซอร์", en: "7. Cookies and browser storage" },
      paragraphs: [
        {
          th: "เว็บไซต์นี้ไม่ใช้คุกกี้เพื่อการโฆษณาหรือติดตามข้ามเว็บไซต์ เราใช้ localStorage ของเบราว์เซอร์เพื่อจำตะกร้าสินค้าและรายการที่ถูกใจของคุณ และใช้คุกกี้เฉพาะสำหรับเซสชันเข้าสู่ระบบของทีมงานในหน้าผู้ดูแลเท่านั้น",
          en: "This site uses no advertising or cross-site tracking cookies. We use browser localStorage to remember your cart and wishlist, and cookies only for staff login sessions in the admin area.",
        },
      ],
    },
    {
      heading: { th: "8. ความมั่นคงปลอดภัยของข้อมูล", en: "8. Data security" },
      paragraphs: [
        {
          th: "เว็บไซต์เข้ารหัสการรับส่งข้อมูลด้วย HTTPS ทุกหน้า หน้าผู้ดูแลระบบป้องกันด้วยรหัสผ่านและเซสชันที่เซ็นด้วยลายเซ็นดิจิทัล และจำกัดการเข้าถึงข้อมูลผู้สมัครงานเฉพาะเจ้าหน้าที่ฝ่ายบุคคลที่เกี่ยวข้อง",
          en: "All pages are served over HTTPS. The admin area is password-protected with cryptographically signed sessions, and access to applicant data is limited to the HR staff who need it.",
        },
      ],
    },
    {
      heading: { th: "9. การเปลี่ยนแปลงนโยบาย", en: "9. Changes to this policy" },
      paragraphs: [
        {
          th: "เราอาจปรับปรุงนโยบายฉบับนี้เป็นครั้งคราว โดยจะแสดงวันที่มีผลบังคับใช้ล่าสุดไว้ที่ต้นหน้า หากมีการเปลี่ยนแปลงในสาระสำคัญ เราจะแจ้งให้ทราบผ่านช่องทางของบริษัท",
          en: "We may update this policy from time to time. The effective date at the top of this page always reflects the current version, and we will announce any material change through our official channels.",
        },
      ],
    },
  ],
};

const shippingPolicy: Policy = {
  slug: "shipping",
  icon: "Truck",
  effectiveDate: "2026-08-04",
  title: {
    th: "นโยบายการจัดส่งสินค้า",
    en: "Shipping Policy",
  },
  summary: {
    th: "เงื่อนไขการจัดส่ง ค่าจัดส่ง ระยะเวลา และการติดตามพัสดุของสดชื่น2528",
    en: "Delivery terms, shipping fees, timeframes and parcel tracking at SODCHUEN 2528.",
  },
  sections: [
    {
      heading: { th: "1. พื้นที่ให้บริการ", en: "1. Service area" },
      paragraphs: [
        {
          th: "เราจัดส่งสินค้าทั่วประเทศไทยผ่านบริษัทขนส่งเอกชนและไปรษณีย์ไทย ปัจจุบันยังไม่มีบริการจัดส่งไปต่างประเทศ",
          en: "We deliver throughout Thailand via private couriers and Thailand Post. We do not currently ship internationally.",
        },
      ],
    },
    {
      heading: { th: "2. ค่าจัดส่งและระยะเวลา", en: "2. Fees and delivery time" },
      bullets: [
        {
          th: "จัดส่งแบบมาตรฐาน — ค่าจัดส่ง 50 บาท ถึงมือผู้รับภายใน 2–4 วันทำการ",
          en: "Standard delivery — ฿50, arriving within 2–4 business days.",
        },
        {
          th: "จัดส่งด่วน — เพิ่ม 90 บาท ถึงมือผู้รับภายใน 1–2 วันทำการ เฉพาะพื้นที่ที่ขนส่งให้บริการ",
          en: "Express delivery — additional ฿90, arriving within 1–2 business days where the courier operates.",
        },
        {
          th: "สั่งซื้อครบ 1,000 บาทขึ้นไป (หลังหักส่วนลด) ส่งฟรีแบบมาตรฐาน",
          en: "Orders of ฿1,000 or more (after discount) qualify for free standard shipping.",
        },
        {
          th: "พื้นที่ห่างไกล เกาะ และพื้นที่พิเศษ อาจใช้เวลาเพิ่มอีก 1–3 วันทำการ",
          en: "Remote areas, islands and special zones may require an extra 1–3 business days.",
        },
      ],
    },
    {
      heading: { th: "3. การจัดเตรียมและตัดรอบส่ง", en: "3. Order processing and cut-off" },
      bullets: [
        {
          th: "คำสั่งซื้อที่ยืนยันก่อน 14:00 น. ของวันทำการ จะถูกจัดส่งภายในวันเดียวกัน",
          en: "Orders confirmed before 2:00 PM on a business day are dispatched the same day.",
        },
        {
          th: "คำสั่งซื้อหลัง 14:00 น. วันหยุดสุดสัปดาห์ และวันหยุดนักขัตฤกษ์ จะจัดส่งในวันทำการถัดไป",
          en: "Orders after 2:00 PM, on weekends or on public holidays are dispatched on the next business day.",
        },
        {
          th: "สินค้าทุกชิ้นผ่านการตรวจสอบคุณภาพและห่อกันกระแทกก่อนส่งออกจากคลัง",
          en: "Every item is quality-checked and protectively packed before it leaves our warehouse.",
        },
      ],
    },
    {
      heading: { th: "4. การติดตามพัสดุ", en: "4. Tracking your parcel" },
      paragraphs: [
        {
          th: `เมื่อพัสดุออกจากคลัง เราจะแจ้งเลขติดตามพัสดุให้ทางช่องทางที่คุณสั่งซื้อ (Facebook, TikTok หรือ Line) หากไม่ได้รับเลขพัสดุภายใน 2 วันทำการ ติดต่อเราได้ที่ ${company.phone}`,
          en: `Once your parcel leaves the warehouse we send the tracking number through the channel you ordered from (Facebook, TikTok or Line). If you have not received it within 2 business days, call us at ${company.phone}.`,
        },
      ],
    },
    {
      heading: { th: "5. พัสดุเสียหายหรือสูญหาย", en: "5. Damaged or lost parcels" },
      bullets: [
        {
          th: "กรุณาถ่ายคลิปตอนแกะกล่องทุกครั้ง เพื่อใช้เป็นหลักฐานหากสินค้าเสียหายระหว่างขนส่ง",
          en: "Please film yourself unboxing — it is the evidence we need if goods are damaged in transit.",
        },
        {
          th: "แจ้งเราภายใน 3 วันนับจากวันที่ได้รับสินค้า พร้อมภาพถ่ายกล่องและสินค้า เราจะประสานกับขนส่งและส่งสินค้าใหม่ให้โดยไม่มีค่าใช้จ่าย",
          en: "Notify us within 3 days of delivery with photos of the box and item. We will handle the courier claim and send a replacement at no cost.",
        },
        {
          th: "กรณีพัสดุสูญหาย เราจะติดตามกับบริษัทขนส่งและแจ้งผลให้ทราบภายใน 7 วันทำการ",
          en: "For lost parcels we will trace with the courier and report back within 7 business days.",
        },
      ],
    },
    {
      heading: { th: "6. ที่อยู่จัดส่งไม่ถูกต้อง", en: "6. Incorrect delivery address" },
      paragraphs: [
        {
          th: "กรุณาตรวจสอบชื่อผู้รับ ที่อยู่ และเบอร์โทรศัพท์ก่อนยืนยันคำสั่งซื้อ หากพัสดุตีกลับเนื่องจากที่อยู่ไม่ถูกต้องหรือไม่มีผู้รับ ลูกค้าเป็นผู้รับผิดชอบค่าจัดส่งรอบใหม่",
          en: "Please check the recipient name, address and phone number before confirming your order. If a parcel is returned because the address was wrong or nobody was available, the customer covers the cost of re-delivery.",
        },
      ],
    },
  ],
};

const returnsPolicy: Policy = {
  slug: "returns",
  icon: "RotateCcw",
  effectiveDate: "2026-08-04",
  title: {
    th: "นโยบายการคืนสินค้าและคืนเงิน",
    en: "Returns & Refunds Policy",
  },
  summary: {
    th: "เงื่อนไขการเปลี่ยน คืนสินค้า และการคืนเงิน ภายใน 7 วันนับจากวันที่ได้รับสินค้า",
    en: "Conditions for exchanges, returns and refunds within 7 days of delivery.",
  },
  sections: [
    {
      heading: { th: "1. ระยะเวลาการคืนสินค้า", en: "1. Return window" },
      paragraphs: [
        {
          th: "คุณสามารถขอเปลี่ยนหรือคืนสินค้าได้ภายใน 7 วันนับจากวันที่ได้รับสินค้า โดยแจ้งความประสงค์มายังช่องทางติดต่อของบริษัทก่อนส่งสินค้ากลับทุกครั้ง",
          en: "You may request an exchange or return within 7 days of receiving your order. Always contact us first before sending anything back.",
        },
      ],
    },
    {
      heading: { th: "2. เงื่อนไขสินค้าที่รับคืน", en: "2. Conditions for accepted returns" },
      bullets: [
        {
          th: "สินค้าอยู่ในสภาพสมบูรณ์ ไม่ผ่านการใช้งาน พร้อมกล่อง อุปกรณ์เสริม และป้ายสินค้าครบถ้วน",
          en: "The item is in complete, unused condition with its box, accessories and tags intact.",
        },
        {
          th: "มีหลักฐานการสั่งซื้อ เช่น เลขคำสั่งซื้อ สลิปโอนเงิน หรือประวัติแชทกับทีมงาน",
          en: "You can show proof of purchase — an order number, payment slip, or chat history with our team.",
        },
        {
          th: "สินค้าชำรุด เสียหาย หรือส่งผิดรายการ บริษัทรับผิดชอบค่าจัดส่งขากลับทั้งหมด",
          en: "If the item is defective, damaged or incorrect, we cover the full cost of return shipping.",
        },
        {
          th: "หากเปลี่ยนใจหรือสั่งผิดเอง ลูกค้ารับผิดชอบค่าจัดส่งขากลับ",
          en: "If you simply changed your mind or ordered the wrong item, you cover return shipping.",
        },
      ],
    },
    {
      heading: { th: "3. สินค้าที่ไม่รับคืน", en: "3. Items we cannot accept" },
      bullets: [
        {
          th: "สินค้าที่ผ่านการใช้งาน ซัก ล้าง หรือแกะซีลเพื่อสุขอนามัย เช่น ผลิตภัณฑ์ทำความสะอาด ของใช้ส่วนตัว",
          en: "Items that have been used, washed, or unsealed for hygiene reasons — cleaning products and personal-care goods.",
        },
        {
          th: "สินค้าลดราคาพิเศษ สินค้าตัวโชว์ หรือสินค้าในรายการเคลียร์สต็อกที่ระบุว่าไม่รับเปลี่ยนคืน",
          en: "Clearance, display, or final-sale items explicitly marked as non-returnable.",
        },
        {
          th: "สินค้าที่เสียหายจากการใช้งานผิดวิธี หรือเกิน 7 วันนับจากวันที่ได้รับ",
          en: "Items damaged through misuse, or requests made more than 7 days after delivery.",
        },
      ],
    },
    {
      heading: { th: "4. ขั้นตอนการขอคืนสินค้า", en: "4. How to request a return" },
      bullets: [
        {
          th: `แจ้งความประสงค์ทางอีเมล ${company.email} หรือโทร ${company.phone} พร้อมเลขคำสั่งซื้อและภาพถ่ายสินค้า`,
          en: `Contact us at ${company.email} or ${company.phone} with your order number and photos of the item.`,
        },
        {
          th: "ทีมงานตรวจสอบและแจ้งผลภายใน 2 วันทำการ พร้อมส่งที่อยู่สำหรับจัดส่งสินค้ากลับ",
          en: "Our team reviews and replies within 2 business days with the return address.",
        },
        {
          th: "ส่งสินค้ากลับพร้อมเก็บหลักฐานการส่ง และแจ้งเลขพัสดุให้ทีมงาน",
          en: "Ship the item back, keep your proof of postage, and send us the tracking number.",
        },
        {
          th: "เมื่อได้รับสินค้าและตรวจสอบเรียบร้อย เราจะดำเนินการเปลี่ยนสินค้าหรือคืนเงินให้ทันที",
          en: "Once we receive and inspect the item, we process the exchange or refund immediately.",
        },
      ],
    },
    {
      heading: { th: "5. การคืนเงิน", en: "5. Refunds" },
      bullets: [
        {
          th: "คืนเงินเข้าบัญชีธนาคารเดิมที่ใช้ชำระเงิน ภายใน 7–14 วันทำการนับจากวันที่ตรวจรับสินค้า",
          en: "Refunds are returned to the original bank account within 7–14 business days of us inspecting the item.",
        },
        {
          th: "ค่าจัดส่งเดิมจะคืนให้เต็มจำนวน เฉพาะกรณีที่ความผิดพลาดเกิดจากทางบริษัท",
          en: "The original shipping fee is refunded in full only when the error was ours.",
        },
        {
          th: "กรณีใช้คูปองส่วนลด จะคืนเงินตามยอดที่ชำระจริงหลังหักส่วนลด",
          en: "If a discount coupon was used, we refund the amount actually paid after the discount.",
        },
      ],
    },
    {
      heading: { th: "6. การรับประกันสินค้า", en: "6. Product warranty" },
      paragraphs: [
        {
          th: "สินค้ากลุ่มเครื่องมือช่างและเครื่องใช้ไฟฟ้าบางรายการมีการรับประกันจากผู้ผลิต ระยะเวลารับประกันระบุไว้ในหน้ารายละเอียดสินค้าแต่ละชิ้น การรับประกันครอบคลุมเฉพาะความเสียหายจากการผลิต ไม่ครอบคลุมการใช้งานผิดวิธีหรือการสึกหรอตามปกติ",
          en: "Selected hardware tools and electrical goods carry a manufacturer's warranty; the period is stated on each product page. Warranty covers manufacturing defects only, not misuse or normal wear.",
        },
      ],
    },
  ],
};

export const policies: Policy[] = [privacyPolicy, shippingPolicy, returnsPolicy];

export function getPolicy(slug: Policy["slug"]): Policy {
  const found = policies.find((p) => p.slug === slug);
  if (!found) throw new Error(`Unknown policy: ${slug}`);
  return found;
}

function pick(value: Bilingual, locale: string): string {
  return locale === "en" ? value.en : value.th;
}

export function localizePolicy(policy: Policy, locale: string): LocalizedPolicy {
  return {
    slug: policy.slug,
    icon: policy.icon,
    title: pick(policy.title, locale),
    summary: pick(policy.summary, locale),
    effectiveDate: policy.effectiveDate,
    sections: policy.sections.map((section) => ({
      heading: pick(section.heading, locale),
      paragraphs: (section.paragraphs ?? []).map((p) => pick(p, locale)),
      bullets: (section.bullets ?? []).map((b) => pick(b, locale)),
    })),
  };
}
