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
    slug: "admin-supervisor",
    title: "หัวหน้าแอดมิน (Admin Supervisor)",
    titleEn: "Admin Supervisor",
    department: "sales",
    type: "full-time",
    icon: "UsersRound",
    location: "อ.เมืองพิษณุโลก จ.พิษณุโลก",
    locationEn: "Mueang Phitsanulok, Phitsanulok",
    salary: "18,000 - 20,000 บาท",
    salaryEn: "THB 18,000 - 20,000",
    openings: 1,
    postedAt: "2026-08-21",
    featured: true,
    summary:
      "ดูแลทีมแอดมินขาย วางเป้าและกระตุ้นยอด โค้ชทีมเรื่องการตอบลูกค้าและการปิดการขาย พร้อมนำ AI และระบบอัตโนมัติมาลดขั้นตอนการทำงาน",
    summaryEn:
      "Lead the sales admin team: set targets, coach the team on customer replies and closing, and bring AI and automation in to cut manual steps.",
    responsibilities: [
      "ดูแลทีมแอดมินขาย และโค้ชน้องในทีมเรื่องการตอบลูกค้า การปิดยอด และวินัยการทำงาน",
      "วางเป้าการขายรายวัน รายสัปดาห์ และกระตุ้นให้ทีมปิดยอดได้",
      "ตรวจสอบความถูกต้องของบิล รายการสินค้า และราคา ก่อนปิดยอด",
      "ประสานงานกับฝ่ายคลังสินค้าและขนส่ง ให้การส่งสินค้าเป็นไปตามกำหนด",
      "วางแผนคอนเทนต์ ออกแบบสคริปต์การตอบลูกค้าและข้อมูลสินค้าสำหรับโพสต์ขาย",
      "นำเสนอไอเดียใหม่เพื่อเพิ่มยอดขายให้ทีมและบริษัท",
      "สรุปยอดขาย รายงานปัญหาพร้อมวิธีแก้ไข และรายงานผลการตอบลูกค้ารายวัน",
      "รับสายและแก้ปัญหาเคสที่ลูกค้าติดปัญหา ต่อจากแอดมินในทีม",
      "ประยุกต์ใช้ AI และระบบ Automation เพื่อลดขั้นตอนการทำงาน",
      "ดูแลเสถียรภาพของแพลตฟอร์ม AI และแก้ไขปัญหาที่เกิดขึ้น",
      "วิเคราะห์ข้อมูลและทำรายงานสรุปประจำเดือน",
    ],
    responsibilitiesEn: [
      "Lead the sales admin team and coach them on customer replies, closing and work discipline",
      "Set daily and weekly sales targets and drive the team to hit them",
      "Check invoices, product lines and prices for accuracy before closing",
      "Coordinate with warehouse and logistics so deliveries go out on schedule",
      "Plan content and write reply scripts and product information for sales posts",
      "Bring new ideas to the team to grow sales",
      "Report daily sales, problems with proposed fixes, and customer response results",
      "Take calls and resolve escalated customer cases from the team",
      "Apply AI and automation to reduce manual steps",
      "Keep the AI platform stable and troubleshoot issues",
      "Analyse data and produce a monthly summary report",
    ],
    qualifications: [
      "เพศไม่จำกัด อายุ 25 - 40 ปี",
      "วุฒิปริญญาตรี สาขาการตลาด บริหารธุรกิจ หรือสาขาที่เกี่ยวข้อง",
      "มีประสบการณ์ด้านการขาย แอดมินขาย การตลาด หรือการบริหารทีม อย่างน้อย 1-3 ปี",
      "คุ้นเคยกับการขายผ่านช่องทางออนไลน์ เช่น แช็ตบนโซเชียลมีเดีย หรืออีคอมเมิร์ซ",
      "มีทักษะการสื่อสาร เจรจาต่อรอง และบริหารทีม",
      "มีความเป็นผู้นำ คิดวิเคราะห์ดี รับแรงกดดันและแก้ปัญหาเฉพาะหน้าได้",
      "เข้าใจเทคโนโลยี AI, Chatbot หรือระบบอัตโนมัติ",
      "ใช้ Microsoft Office และเครื่องมือจัดการข้อมูลได้ดี",
    ],
    qualificationsEn: [
      "Any gender, age 25-40",
      "Bachelor's degree in marketing, business administration or a related field",
      "At least 1-3 years in sales, sales admin, marketing or team management",
      "Comfortable selling online — social media chat or e-commerce platforms",
      "Strong communication, negotiation and team management skills",
      "Leadership, analytical thinking, and composure under pressure",
      "Understands AI, chatbots or automation tools",
      "Confident with Microsoft Office and data management tools",
    ],
    benefits: [
      "ประกันสังคม · ประกันกลุ่ม (OPD/IPD) · ประกันอุบัติเหตุและชีวิต",
      "ตรวจสุขภาพประจำปี · ค่าทันตกรรม · ค่ายาและค่ารักษาพยาบาล",
      "โบนัสประจำปี · ปรับเงินเดือนทุก 6 เดือนตามผลประเมิน · กองทุนสำรองเลี้ยงชีพ",
      "ชุดยูนิฟอร์ม · ค่าเดินทาง/ค่าน้ำมัน · โทรศัพท์พร้อมซิมเน็ตสำหรับทำงาน",
      "ค่าอาหาร มีครัวกลาง ตู้เย็น ไมโครเวฟ น้ำดื่ม ขนม กาแฟ",
      "OT · เบี้ยขยัน · เงินกู้ฉุกเฉินพนักงาน · เงินช่วยเหลืองานศพ · ของขวัญคลอดบุตร",
      "คอร์สเรียนออนไลน์ · ค่าอบรม · Skill Training",
    ],
    benefitsEn: [
      "Social security, group health (OPD/IPD), accident and life insurance",
      "Annual health check, dental cover, medicine and medical expenses",
      "Annual bonus, salary review every 6 months, provident fund",
      "Uniform, travel and fuel allowance, work phone with data SIM",
      "Meal allowance, shared kitchen with fridge, microwave, water, snacks and coffee",
      "Overtime, attendance bonus, emergency staff loan, funeral and childbirth support",
      "Online courses, training budget, skill training",
    ],
  },
  {
    slug: "content-planner",
    title: "Content Planning",
    titleEn: "Content Planner",
    department: "marketing",
    type: "full-time",
    icon: "Megaphone",
    location: "อ.เมืองพิษณุโลก จ.พิษณุโลก",
    locationEn: "Mueang Phitsanulok, Phitsanulok",
    salary: "15,000 - 17,000 บาท",
    salaryEn: "THB 15,000 - 17,000",
    openings: 1,
    postedAt: "2026-08-21",
    summary:
      "วางแผนคอนเทนต์ทุกแพลตฟอร์ม ตั้งแต่กำหนดกลุ่มเป้าหมาย ทำปฏิทินคอนเทนต์ เขียนบรีฟให้ทีมออกแบบ ไปจนถึงติดตามผลและปรับแผนจากตัวเลขจริง",
    summaryEn:
      "Own the content plan across platforms — from audience and content calendar, to briefs for the design team, to tracking performance and adjusting from real numbers.",
    responsibilities: [
      "กำหนดเป้าหมายและวิเคราะห์กลุ่มเป้าหมายที่ต้องการ",
      "สร้างปฏิทินคอนเทนต์ วางแผนล่วงหน้าว่าจะโพสต์เรื่องอะไร เมื่อไหร่ ช่องทางไหน (Facebook, TikTok)",
      "ค้นหาไอเดียคอนเทนต์ที่สอดคล้องกับเทรนด์และเหมาะกับกลุ่มเป้าหมาย พร้อมวางเสาหลักคอนเทนต์",
      "วางรูปแบบการนำเสนอ กำหนดหัวข้อหลัก แผนกิจกรรม และเนื้อหาสำคัญ",
      "จัดทำตารางหัวข้อหลักสำหรับทุกแพลตฟอร์ม",
      "เขียน Creative brief / Content brief ให้ทีมออกแบบ และประสานงานกับทีมกราฟิกและฝ่ายขาย",
      "ตรวจสอบความถูกต้องของเนื้อหา ภาษาที่ใช้ ภาพลักษณ์ของแบรนด์ และ CTA",
      "วางแผนให้สอดคล้องกับเทศกาล ช่วงโปรโมชั่น และกิจกรรมการขาย",
      "ติดตามผลคอนเทนต์และสรุปรายงาน Performance",
      "ปรับปรุงแผนคอนเทนต์จากข้อมูลจริงอยู่เสมอ",
    ],
    responsibilitiesEn: [
      "Define goals and analyse the target audience",
      "Build the content calendar — what gets posted, when, and on which channel (Facebook, TikTok)",
      "Find content ideas that fit current trends and the audience, and set the content pillars",
      "Decide the format, main topics, activity plan and key messages",
      "Maintain the topic schedule across every platform",
      "Write creative and content briefs for the design team, and coordinate with graphics and sales",
      "Check content accuracy, tone of voice, brand image and CTA",
      "Align plans with festivals, promotion periods and sales campaigns",
      "Track content performance and report on it",
      "Keep improving the plan from real data",
    ],
    qualifications: [
      "เพศไม่ระบุ อายุ 25 - 35 ปี",
      "วุฒิปริญญาตรีขึ้นไป ประสบการณ์ 1 ปีขึ้นไป",
      "เข้าใจการตลาดออนไลน์และพฤติกรรมผู้บริโภค",
      "วางแผนงานเป็นระบบและส่งงานตามกำหนดได้",
      "สื่อสารชัดเจน ทำงานเป็นทีม และประสานงานกับแผนกอื่นได้ดี",
      "อ่านตัวเลขพื้นฐานได้ เช่น Reach, Engagement, CTR, Conversion",
      "เข้าใจว่าคอนเทนต์แต่ละแพลตฟอร์มต้องใช้รูปแบบไหน",
      "คิดสร้างสรรค์ และทำคอนเทนต์ให้ตรงเป้าธุรกิจได้",
      "ใช้ Google Sheets, Notion, Trello หรือ Meta Business Suite ได้",
    ],
    qualificationsEn: [
      "Any gender, age 25-35",
      "Bachelor's degree or higher, at least 1 year of experience",
      "Understands online marketing and consumer behaviour",
      "Plans work systematically and meets deadlines",
      "Communicates clearly, works well in a team and across departments",
      "Reads basic metrics — reach, engagement, CTR, conversion",
      "Knows what kind of content each platform needs",
      "Creative, and keeps content aligned with business goals",
      "Comfortable with Google Sheets, Notion, Trello or Meta Business Suite",
    ],
    benefits: [
      "ประกันสังคม · ประกันกลุ่ม (OPD/IPD) · ประกันอุบัติเหตุและชีวิต",
      "ตรวจสุขภาพประจำปี · ค่าทันตกรรม · ค่ายาและค่ารักษาพยาบาล",
      "โบนัสประจำปี · ปรับเงินเดือนทุก 6 เดือนตามผลประเมิน · กองทุนสำรองเลี้ยงชีพ",
      "ชุดยูนิฟอร์ม · ค่าเดินทาง/ค่าน้ำมัน · โทรศัพท์พร้อมซิมเน็ตสำหรับทำงาน",
      "ค่าอาหาร มีครัวกลาง ตู้เย็น ไมโครเวฟ น้ำดื่ม ขนม กาแฟ",
      "OT · เบี้ยขยัน · เงินกู้ฉุกเฉินพนักงาน · เงินช่วยเหลืองานศพ · ของขวัญคลอดบุตร",
      "คอร์สเรียนออนไลน์ · ค่าอบรม · Skill Training",
    ],
    benefitsEn: [
      "Social security, group health (OPD/IPD), accident and life insurance",
      "Annual health check, dental cover, medicine and medical expenses",
      "Annual bonus, salary review every 6 months, provident fund",
      "Uniform, travel and fuel allowance, work phone with data SIM",
      "Meal allowance, shared kitchen with fridge, microwave, water, snacks and coffee",
      "Overtime, attendance bonus, emergency staff loan, funeral and childbirth support",
      "Online courses, training budget, skill training",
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
