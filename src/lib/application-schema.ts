import { z } from "zod";

/**
 * Resume constraints — enforced both in the form and in /api/applications.
 * 3 MB keeps the whole multipart request comfortably under Vercel's ~4.5 MB body limit.
 */
export const RESUME_MAX_BYTES = 3 * 1024 * 1024; // 3 MB accepted
export const RESUME_ACCEPT = "application/pdf";

export const EDUCATION_LEVELS = ["high-school", "vocational", "diploma", "bachelor", "postgraduate", "other"] as const;
export const EXPERIENCE_LEVELS = ["none", "under-1", "1-3", "3-5", "over-5"] as const;

export type EducationLevel = (typeof EDUCATION_LEVELS)[number];
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number];

export const educationLabels: Record<EducationLevel, { th: string; en: string }> = {
  "high-school": { th: "มัธยมศึกษา / ปวช.", en: "High school / Vocational cert." },
  vocational: { th: "ปวส.", en: "High vocational cert." },
  diploma: { th: "อนุปริญญา", en: "Diploma" },
  bachelor: { th: "ปริญญาตรี", en: "Bachelor's degree" },
  postgraduate: { th: "สูงกว่าปริญญาตรี", en: "Postgraduate" },
  other: { th: "อื่น ๆ", en: "Other" },
};

export const experienceLabels: Record<ExperienceLevel, { th: string; en: string }> = {
  none: { th: "ยังไม่มีประสบการณ์", en: "No experience yet" },
  "under-1": { th: "น้อยกว่า 1 ปี", en: "Less than 1 year" },
  "1-3": { th: "1 - 3 ปี", en: "1 - 3 years" },
  "3-5": { th: "3 - 5 ปี", en: "3 - 5 years" },
  "over-5": { th: "มากกว่า 5 ปี", en: "More than 5 years" },
};

export function pickLabel(map: Record<string, { th: string; en: string }>, key: string, locale: string): string {
  const entry = map[key];
  if (!entry) return key;
  return locale === "en" ? entry.en : entry.th;
}

const messages = {
  th: {
    jobSlug: "กรุณาเลือกตำแหน่งที่ต้องการสมัคร",
    fullName: "กรุณากรอกชื่อ-นามสกุล",
    email: "กรุณากรอกอีเมลให้ถูกต้อง",
    phone: "กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง",
    province: "กรุณากรอกจังหวัดที่พักอาศัย",
    education: "กรุณาเลือกระดับการศึกษา",
    experience: "กรุณาเลือกประสบการณ์ทำงาน",
    expectedSalary: "กรุณากรอกเงินเดือนที่คาดหวัง",
    availableFrom: "กรุณาระบุวันที่พร้อมเริ่มงาน",
    portfolio: "กรุณากรอกลิงก์ให้ถูกต้อง (ขึ้นต้นด้วย https://)",
    coverLetter: "กรุณาแนะนำตัวอย่างน้อย 20 ตัวอักษร",
    consent: "กรุณายอมรับเงื่อนไขการเก็บข้อมูลก่อนส่งใบสมัคร",
  },
  en: {
    jobSlug: "Please choose the position you are applying for",
    fullName: "Please enter your full name",
    email: "Please enter a valid email address",
    phone: "Please enter a valid phone number",
    province: "Please enter the province you live in",
    education: "Please select your education level",
    experience: "Please select your work experience",
    expectedSalary: "Please enter your expected salary",
    availableFrom: "Please tell us when you can start",
    portfolio: "Please enter a valid link (starting with https://)",
    coverLetter: "Please introduce yourself in at least 20 characters",
    consent: "Please accept the data collection terms before submitting",
  },
};

export function createApplicationSchema(locale: string) {
  const m = locale === "en" ? messages.en : messages.th;

  return z.object({
    jobSlug: z.string().min(1, m.jobSlug),
    fullName: z.string().min(2, m.fullName),
    email: z.string().email(m.email),
    phone: z.string().min(9, m.phone).max(20, m.phone),
    province: z.string().min(2, m.province),
    education: z.enum(EDUCATION_LEVELS, { message: m.education }),
    experience: z.enum(EXPERIENCE_LEVELS, { message: m.experience }),
    expectedSalary: z.string().min(1, m.expectedSalary),
    availableFrom: z.string().min(1, m.availableFrom),
    portfolio: z.union([z.literal(""), z.string().url(m.portfolio)]).optional(),
    coverLetter: z.string().min(20, m.coverLetter),
    consent: z.literal(true, { message: m.consent }),
  });
}

export type ApplicationFormData = z.infer<ReturnType<typeof createApplicationSchema>>;

/** ขนาดไฟล์แบบอ่านออก ใช้แสดงชื่อไฟล์ที่ผู้สมัครแนบมา */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
