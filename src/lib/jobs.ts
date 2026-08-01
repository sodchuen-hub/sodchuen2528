import { JobOpening, JobDepartment, JobType } from "./types";

/** Department + employment-type labels. Content lives here (not in ui.ts) like the rest of content.ts. */
export const departmentLabels: Record<JobDepartment, { th: string; en: string }> = {
  sales: { th: "ฝ่ายขาย", en: "Sales" },
  marketing: { th: "การตลาดออนไลน์", en: "Online Marketing" },
  service: { th: "บริการลูกค้า", en: "Customer Service" },
  warehouse: { th: "คลังสินค้า", en: "Warehouse" },
  finance: { th: "บัญชีและการเงิน", en: "Finance & Accounting" },
};

export const jobTypeLabels: Record<JobType, { th: string; en: string }> = {
  "full-time": { th: "งานประจำ", en: "Full-time" },
  "part-time": { th: "พาร์ทไทม์", en: "Part-time" },
  contract: { th: "สัญญาจ้าง", en: "Contract" },
  internship: { th: "ฝึกงาน", en: "Internship" },
};

export const jobs: JobOpening[] = [
  {
    slug: "live-host",
    title: "พิธีกรไลฟ์สด (Live Host)",
    titleEn: "Live Streaming Host",
    department: "sales",
    type: "full-time",
    icon: "Video",
    location: "สำนักงานพิษณุโลก",
    locationEn: "Phitsanulok Office",
    salary: "18,000 - 35,000 บาท + คอมมิชชั่น",
    salaryEn: "THB 18,000 - 35,000 + commission",
    openings: 3,
    postedAt: "2026-07-20",
    featured: true,
    summary:
      "เป็นหน้าตาของแบรนด์บนไลฟ์สด Facebook และ TikTok นำเสนอสินค้าให้เข้าใจง่าย สนุก และปิดการขายด้วยความจริงใจ",
    summaryEn:
      "Be the face of the brand on Facebook and TikTok Live — present products clearly, keep the energy up, and close sales honestly.",
    responsibilities: [
      "ไลฟ์สดขายสินค้าบน Facebook และ TikTok ตามตารางกะที่กำหนด วันละ 3-4 ชั่วโมง",
      "ศึกษาข้อมูลสินค้าให้เข้าใจจริง เพื่อนำเสนอและตอบคำถามลูกค้าได้ถูกต้อง",
      "ตอบคอมเมนต์และสร้างปฏิสัมพันธ์กับผู้ชมระหว่างไลฟ์",
      "ทำงานร่วมกับทีมการตลาดในการวางสคริปต์และโปรโมชั่นแต่ละรอบ",
      "สรุปยอดขายและข้อเสนอแนะจากลูกค้าหลังจบไลฟ์แต่ละรอบ",
    ],
    responsibilitiesEn: [
      "Host live selling sessions on Facebook and TikTok, 3-4 hours per shift",
      "Learn the products in depth so you can present and answer questions accurately",
      "Reply to comments and keep viewers engaged throughout the stream",
      "Work with the marketing team on scripts and promotions for each session",
      "Report sales results and customer feedback after every session",
    ],
    qualifications: [
      "อายุ 20-35 ปี ไม่จำกัดวุฒิการศึกษา",
      "พูดจาฉะฉาน มีพลังงาน กล้าแสดงออกหน้ากล้อง",
      "มีประสบการณ์ไลฟ์สดขายของจะพิจารณาเป็นพิเศษ",
      "ทำงานเป็นกะได้ และมีความรับผิดชอบต่อตารางไลฟ์",
      "รักงานขายและชอบพูดคุยกับลูกค้า",
    ],
    qualificationsEn: [
      "Age 20-35, no minimum education requirement",
      "Confident, energetic, and comfortable on camera",
      "Live-selling experience is a strong plus",
      "Able to work shifts and commit to the streaming schedule",
      "Enjoys sales and talking with customers",
    ],
    benefits: [
      "คอมมิชชั่นจากยอดขายไม่จำกัดเพดาน",
      "ประกันสังคม + ประกันอุบัติเหตุกลุ่ม",
      "โบนัสประจำปีตามผลงาน",
      "อบรมทักษะการขายและการพูดหน้ากล้อง",
    ],
    benefitsEn: [
      "Uncapped sales commission",
      "Social security + group accident insurance",
      "Annual performance bonus",
      "Sales and on-camera training",
    ],
  },
  {
    slug: "customer-service",
    title: "เจ้าหน้าที่บริการลูกค้า (Customer Service)",
    titleEn: "Customer Service Officer",
    department: "service",
    type: "full-time",
    icon: "Headset",
    location: "สำนักงานพิษณุโลก",
    locationEn: "Phitsanulok Office",
    salary: "13,000 - 18,000 บาท",
    salaryEn: "THB 13,000 - 18,000",
    openings: 4,
    postedAt: "2026-07-18",
    featured: true,
    summary:
      "ดูแลลูกค้าทุกช่องทางแบบครอบครัว ตอบไว แก้ปัญหาจบในที่เดียว และเปลี่ยนลูกค้าใหม่ให้เป็นลูกค้าประจำ",
    summaryEn:
      "Look after customers across every channel the way family would — fast replies, problems solved in one place, first-time buyers turned into regulars.",
    responsibilities: [
      "ตอบแชทลูกค้าผ่าน Facebook, TikTok, Line OA และโทรศัพท์",
      "รับออเดอร์ ยืนยันการชำระเงิน และประสานงานกับคลังสินค้า",
      "ติดตามสถานะการจัดส่งและแจ้งความคืบหน้าให้ลูกค้า",
      "รับเรื่องร้องเรียน เปลี่ยน/คืนสินค้า และติดตามจนจบเรื่อง",
      "บันทึกข้อมูลลูกค้าและสรุปปัญหาที่พบบ่อยให้ทีมที่เกี่ยวข้อง",
    ],
    responsibilitiesEn: [
      "Answer customer chats on Facebook, TikTok, Line OA, and by phone",
      "Take orders, confirm payments, and coordinate with the warehouse",
      "Track shipments and keep customers updated",
      "Handle complaints, returns, and exchanges through to resolution",
      "Log customer records and share recurring issues with the relevant teams",
    ],
    qualifications: [
      "วุฒิ ปวส. ขึ้นไป ทุกสาขา",
      "ใช้คอมพิวเตอร์และพิมพ์ไทย-อังกฤษได้คล่อง",
      "ใจเย็น สื่อสารดี และมีใจรักบริการ",
      "มีประสบการณ์งานบริการลูกค้าออนไลน์จะพิจารณาเป็นพิเศษ",
    ],
    qualificationsEn: [
      "Vocational diploma or higher, any field",
      "Comfortable with computers, fast typing in Thai and English",
      "Patient, clear communicator, genuinely service-minded",
      "Online customer service experience is a plus",
    ],
    benefits: [
      "ประกันสังคม + ประกันสุขภาพกลุ่ม",
      "เบี้ยขยันรายเดือน",
      "โบนัสประจำปีตามผลงาน",
      "วันหยุดพักผ่อนประจำปี 6 วัน (เพิ่มตามอายุงาน)",
    ],
    benefitsEn: [
      "Social security + group health insurance",
      "Monthly attendance allowance",
      "Annual performance bonus",
      "6 days annual leave, increasing with tenure",
    ],
  },
  {
    slug: "digital-marketing",
    title: "เจ้าหน้าที่การตลาดออนไลน์",
    titleEn: "Digital Marketing Officer",
    department: "marketing",
    type: "full-time",
    icon: "Megaphone",
    location: "สำนักงานพิษณุโลก / ไฮบริด",
    locationEn: "Phitsanulok Office / Hybrid",
    salary: "18,000 - 28,000 บาท",
    salaryEn: "THB 18,000 - 28,000",
    openings: 2,
    postedAt: "2026-07-15",
    summary:
      "วางแผนคอนเทนต์และแคมเปญโฆษณาบน Facebook และ TikTok ดูแลตัวเลขให้ยอดขายโตอย่างมีที่มาที่ไป",
    summaryEn:
      "Plan content and ad campaigns on Facebook and TikTok, and own the numbers behind the growth.",
    responsibilities: [
      "วางแผนและผลิตคอนเทนต์ประจำเดือนสำหรับทุกช่องทางออนไลน์",
      "ตั้งค่าและดูแลแคมเปญโฆษณา Facebook Ads และ TikTok Ads",
      "วิเคราะห์ผลลัพธ์ ROAS, CPM, CTR และปรับแผนให้ตรงเป้า",
      "ประสานงานกับทีมไลฟ์และทีมขายเรื่องโปรโมชั่นแต่ละช่วง",
      "ติดตามเทรนด์ตลาดและคู่แข่งเพื่อหาโอกาสใหม่ ๆ",
    ],
    responsibilitiesEn: [
      "Plan and produce the monthly content calendar for all online channels",
      "Set up and manage Facebook Ads and TikTok Ads campaigns",
      "Analyse ROAS, CPM, and CTR and adjust plans to hit targets",
      "Coordinate promotions with the live and sales teams",
      "Track market trends and competitors to find new opportunities",
    ],
    qualifications: [
      "วุฒิปริญญาตรี สาขาการตลาด นิเทศศาสตร์ หรือสาขาที่เกี่ยวข้อง",
      "มีประสบการณ์ยิงโฆษณาออนไลน์อย่างน้อย 1 ปี",
      "ใช้เครื่องมือตัดต่อภาพ/วิดีโอพื้นฐานได้ (Canva, CapCut)",
      "อ่านตัวเลขเป็น และกล้าตัดสินใจจากข้อมูล",
    ],
    qualificationsEn: [
      "Bachelor's degree in Marketing, Communications, or a related field",
      "At least 1 year of hands-on paid social experience",
      "Basic photo/video editing skills (Canva, CapCut)",
      "Comfortable reading data and making decisions from it",
    ],
    benefits: [
      "ประกันสังคม + ประกันสุขภาพกลุ่ม",
      "งบอบรมและคอร์สออนไลน์ประจำปี",
      "ทำงานแบบไฮบริดได้ 2 วัน/สัปดาห์",
      "โบนัสประจำปีตามผลงาน",
    ],
    benefitsEn: [
      "Social security + group health insurance",
      "Annual training and online course budget",
      "Hybrid work up to 2 days per week",
      "Annual performance bonus",
    ],
  },
  {
    slug: "warehouse-staff",
    title: "พนักงานคลังสินค้าและแพ็คของ",
    titleEn: "Warehouse & Packing Staff",
    department: "warehouse",
    type: "full-time",
    icon: "Boxes",
    location: "คลังสินค้าพิษณุโลก",
    locationEn: "Phitsanulok Warehouse",
    salary: "11,000 - 15,000 บาท",
    salaryEn: "THB 11,000 - 15,000",
    openings: 5,
    postedAt: "2026-07-22",
    summary:
      "หัวใจของการส่งไว — จัดของ แพ็คของ และเช็คสต๊อกให้ทุกออเดอร์ออกจากคลังได้ถูกต้องและตรงเวลา",
    summaryEn:
      "The heart of fast delivery — pick, pack, and count stock so every order leaves accurate and on time.",
    responsibilities: [
      "จัดเตรียมและแพ็คสินค้าตามใบสั่งซื้อให้ถูกต้องครบถ้วน",
      "ตรวจนับสต๊อกและจัดเรียงสินค้าในคลังให้เป็นระบบ",
      "ตรวจสอบคุณภาพสินค้าก่อนจัดส่ง",
      "ประสานงานกับบริษัทขนส่งในการรับ-ส่งพัสดุประจำวัน",
      "รายงานสินค้าใกล้หมดหรือเสียหายให้หัวหน้าคลัง",
    ],
    responsibilitiesEn: [
      "Pick and pack orders accurately and completely",
      "Count stock and keep the warehouse organised",
      "Inspect product quality before dispatch",
      "Coordinate daily pickups with courier partners",
      "Report low or damaged stock to the warehouse supervisor",
    ],
    qualifications: [
      "อายุ 18 ปีขึ้นไป ไม่จำกัดวุฒิการศึกษา",
      "ขยัน อดทน และทำงานเป็นทีมได้",
      "ยกของน้ำหนักปานกลางได้",
      "หากมีใบขับขี่รถโฟล์คลิฟท์จะพิจารณาเป็นพิเศษ",
    ],
    qualificationsEn: [
      "Age 18+, no minimum education requirement",
      "Hard-working, reliable, and a team player",
      "Able to lift moderate weights",
      "Forklift licence is a plus",
    ],
    benefits: [
      "ประกันสังคม + ประกันอุบัติเหตุกลุ่ม",
      "เบี้ยขยันและค่าล่วงเวลา",
      "ชุดยูนิฟอร์มฟรี",
      "โบนัสประจำปีตามผลงาน",
    ],
    benefitsEn: [
      "Social security + group accident insurance",
      "Attendance allowance and overtime pay",
      "Free uniform",
      "Annual performance bonus",
    ],
  },
  {
    slug: "accounting-officer",
    title: "เจ้าหน้าที่บัญชีและการเงิน",
    titleEn: "Accounting & Finance Officer",
    department: "finance",
    type: "full-time",
    icon: "Calculator",
    location: "สำนักงานพิษณุโลก",
    locationEn: "Phitsanulok Office",
    salary: "16,000 - 25,000 บาท",
    salaryEn: "THB 16,000 - 25,000",
    openings: 1,
    postedAt: "2026-07-10",
    summary:
      "ดูแลบัญชีรับ-จ่าย กระทบยอดการชำระเงินจากทุกช่องทางขาย และปิดงบให้ตรงเวลาทุกเดือน",
    summaryEn:
      "Own accounts payable and receivable, reconcile payments across every sales channel, and close the books on time each month.",
    responsibilities: [
      "บันทึกรายการบัญชีรับ-จ่ายประจำวัน",
      "กระทบยอดเงินเข้าจากพร้อมเพย์ บัตรเครดิต และมาร์เก็ตเพลส",
      "จัดทำเอกสารภาษีซื้อ-ภาษีขาย และยื่นภาษีตามกำหนด",
      "จัดทำรายงานทางการเงินประจำเดือนเสนอผู้บริหาร",
      "ประสานงานกับผู้สอบบัญชีภายนอก",
    ],
    responsibilitiesEn: [
      "Record daily payables and receivables",
      "Reconcile incoming payments from PromptPay, cards, and marketplaces",
      "Prepare input/output VAT documents and file taxes on schedule",
      "Produce monthly financial reports for management",
      "Coordinate with the external auditor",
    ],
    qualifications: [
      "วุฒิปริญญาตรี สาขาบัญชีหรือการเงิน",
      "มีประสบการณ์งานบัญชีอย่างน้อย 2 ปี",
      "ใช้โปรแกรมบัญชีสำเร็จรูปและ Excel ได้ดี",
      "ละเอียดรอบคอบ และรักษาความลับของข้อมูลได้",
    ],
    qualificationsEn: [
      "Bachelor's degree in Accounting or Finance",
      "At least 2 years of accounting experience",
      "Strong with accounting software and Excel",
      "Detail-oriented and able to handle confidential information",
    ],
    benefits: [
      "ประกันสังคม + ประกันสุขภาพกลุ่ม",
      "สนับสนุนค่าสอบใบอนุญาตผู้ทำบัญชี",
      "โบนัสประจำปีตามผลงาน",
      "วันหยุดพักผ่อนประจำปี 6 วัน (เพิ่มตามอายุงาน)",
    ],
    benefitsEn: [
      "Social security + group health insurance",
      "Support for accounting licence exam fees",
      "Annual performance bonus",
      "6 days annual leave, increasing with tenure",
    ],
  },
  {
    slug: "content-creator-intern",
    title: "นักศึกษาฝึกงาน — คอนเทนต์ครีเอเตอร์",
    titleEn: "Content Creator Intern",
    department: "marketing",
    type: "internship",
    icon: "Camera",
    location: "สำนักงานพิษณุโลก",
    locationEn: "Phitsanulok Office",
    salary: "เบี้ยเลี้ยง 400 บาท/วัน",
    salaryEn: "THB 400/day allowance",
    openings: 2,
    postedAt: "2026-07-25",
    summary:
      "เรียนรู้งานคอนเทนต์อีคอมเมิร์ซของจริง ตั้งแต่คิดไอเดีย ถ่ายทำ ตัดต่อ จนถึงดูผลตอบรับจากลูกค้า",
    summaryEn:
      "Learn real e-commerce content work end to end — ideation, shooting, editing, and reading the results.",
    responsibilities: [
      "ช่วยคิดไอเดียและถ่ายทำคลิปสั้นสำหรับ TikTok และ Reels",
      "ตัดต่อวิดีโอและออกแบบภาพประกอบโพสต์",
      "ช่วยจัดฉากและเตรียมสินค้าสำหรับการถ่ายทำ",
      "สรุปผลตอบรับของคอนเทนต์แต่ละชิ้น",
    ],
    responsibilitiesEn: [
      "Help ideate and shoot short clips for TikTok and Reels",
      "Edit videos and design post graphics",
      "Set up shoots and prepare products",
      "Summarise how each piece of content performed",
    ],
    qualifications: [
      "นักศึกษาชั้นปีที่ 3-4 สาขานิเทศศาสตร์ การตลาด หรือสาขาที่เกี่ยวข้อง",
      "ฝึกงานได้ต่อเนื่องอย่างน้อย 3 เดือน",
      "ใช้ CapCut, Canva หรือโปรแกรมตัดต่อพื้นฐานได้",
      "มีผลงานหรือช่องโซเชียลของตัวเองจะพิจารณาเป็นพิเศษ",
    ],
    qualificationsEn: [
      "3rd or 4th year student in Communications, Marketing, or a related field",
      "Available for at least 3 continuous months",
      "Able to use CapCut, Canva, or similar editing tools",
      "A portfolio or personal social channel is a plus",
    ],
    benefits: [
      "เบี้ยเลี้ยงรายวันและค่าเดินทาง",
      "พี่เลี้ยงดูแลตลอดระยะฝึกงาน",
      "หนังสือรับรองการฝึกงานและใบประเมิน",
      "มีโอกาสได้รับการพิจารณาเป็นพนักงานประจำ",
    ],
    benefitsEn: [
      "Daily allowance and travel support",
      "A dedicated mentor throughout the internship",
      "Internship certificate and evaluation",
      "Opportunity to convert to a full-time role",
    ],
  },
];

/** A job with every bilingual field already resolved for the current locale. */
export type LocalizedJob = {
  slug: string;
  title: string;
  department: JobDepartment;
  departmentLabel: string;
  type: JobType;
  typeLabel: string;
  icon: string;
  location: string;
  salary: string;
  openings: number;
  postedAt: string;
  featured: boolean;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  benefits: string[];
};

export function localizeJob(job: JobOpening, locale: string): LocalizedJob {
  const en = locale === "en";
  return {
    slug: job.slug,
    title: en ? job.titleEn : job.title,
    department: job.department,
    departmentLabel: en ? departmentLabels[job.department].en : departmentLabels[job.department].th,
    type: job.type,
    typeLabel: en ? jobTypeLabels[job.type].en : jobTypeLabels[job.type].th,
    icon: job.icon,
    location: en ? job.locationEn : job.location,
    salary: en ? job.salaryEn : job.salary,
    openings: job.openings,
    postedAt: job.postedAt,
    featured: Boolean(job.featured),
    summary: en ? job.summaryEn : job.summary,
    responsibilities: en ? job.responsibilitiesEn : job.responsibilities,
    qualifications: en ? job.qualificationsEn : job.qualifications,
    benefits: en ? job.benefitsEn : job.benefits,
  };
}

export function getJob(slug: string): JobOpening | undefined {
  return jobs.find((job) => job.slug === slug);
}

/** Always the Thai title — used as the snapshot stored on an application so admin stays Thai-only. */
export function getJobTitleTh(slug: string): string {
  return getJob(slug)?.title ?? slug;
}

export const totalOpenings = jobs.reduce((sum, job) => sum + job.openings, 0);

/**
 * Formats a `YYYY-MM-DD` posting date. The date is parsed as local time so the
 * server and the browser always render the same day regardless of time zone.
 */
export function formatJobDate(isoDate: string, locale: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}
