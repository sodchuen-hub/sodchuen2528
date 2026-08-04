import { NextResponse } from "next/server";
import {
  RESUME_ACCEPT,
  RESUME_MAX_BYTES,
  createApplicationSchema,
  educationLabels,
  experienceLabels,
  pickLabel,
} from "@/lib/application-schema";
import { formatJobDate, getJobTitleTh } from "@/lib/jobs";
import { isMailConfigured, renderEmail, sendMail } from "@/lib/mail";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limit = rateLimit(`apply:${clientIp(request)}`, 5, 30 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "rate-limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  if (!isMailConfigured()) {
    return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid-form" }, { status: 400 });
  }

  const raw = {
    jobSlug: String(form.get("jobSlug") ?? ""),
    fullName: String(form.get("fullName") ?? ""),
    email: String(form.get("email") ?? ""),
    phone: String(form.get("phone") ?? ""),
    province: String(form.get("province") ?? ""),
    education: String(form.get("education") ?? ""),
    experience: String(form.get("experience") ?? ""),
    expectedSalary: String(form.get("expectedSalary") ?? ""),
    availableFrom: String(form.get("availableFrom") ?? ""),
    portfolio: String(form.get("portfolio") ?? ""),
    coverLetter: String(form.get("coverLetter") ?? ""),
    consent: form.get("consent") === "true",
  };

  const parsed = createApplicationSchema("th").safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid-input" }, { status: 400 });
  }
  const data = parsed.data;

  const applicationId = String(form.get("applicationId") ?? "").slice(0, 32);
  const resume = form.get("resume");
  const attachments = [];

  if (resume instanceof File && resume.size > 0) {
    if (resume.type !== RESUME_ACCEPT) {
      return NextResponse.json({ ok: false, error: "invalid-file-type" }, { status: 400 });
    }
    if (resume.size > RESUME_MAX_BYTES) {
      return NextResponse.json({ ok: false, error: "file-too-large" }, { status: 413 });
    }
    attachments.push({
      filename: safeFilename(data.fullName),
      content: Buffer.from(await resume.arrayBuffer()),
    });
  }

  const html = renderEmail(
    `ใบสมัครงานใหม่ — ${getJobTitleTh(data.jobSlug)}`,
    [
      { label: "เลขที่ใบสมัคร", value: applicationId },
      { label: "ตำแหน่งที่สมัคร", value: getJobTitleTh(data.jobSlug) },
      { label: "ชื่อ-นามสกุล", value: data.fullName },
      { label: "อีเมล", value: data.email },
      { label: "เบอร์โทรศัพท์", value: data.phone },
      { label: "จังหวัด", value: data.province },
      { label: "การศึกษา", value: pickLabel(educationLabels, data.education, "th") },
      { label: "ประสบการณ์", value: pickLabel(experienceLabels, data.experience, "th") },
      { label: "เงินเดือนที่คาดหวัง", value: `${data.expectedSalary} บาท` },
      { label: "พร้อมเริ่มงาน", value: formatJobDate(data.availableFrom, "th") },
      { label: "ผลงาน / โซเชียล", value: data.portfolio ?? "" },
      { label: "แนะนำตัว", value: data.coverLetter },
      { label: "เรซูเม่", value: attachments.length > 0 ? attachments[0].filename : "ไม่ได้แนบไฟล์" },
    ],
    "ส่งอัตโนมัติจากหน้าร่วมงานกับเราบนเว็บไซต์ sodchuen2528shop.com — ตอบกลับอีเมลฉบับนี้เพื่อติดต่อผู้สมัครได้ทันที"
  );

  const result = await sendMail({
    subject: `[ใบสมัครงาน] ${data.fullName} — ${getJobTitleTh(data.jobSlug)}`,
    html,
    replyTo: data.email,
    attachments,
  });

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.reason }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

/** ชื่อไฟล์แนบที่ปลอดภัย และอ่านง่ายเมื่อฝ่ายบุคคลดาวน์โหลดหลายไฟล์พร้อมกัน */
function safeFilename(applicantName: string): string {
  const cleaned = applicantName.replace(/[^\p{L}\p{N} _-]/gu, "").trim().replace(/\s+/g, "-");
  return `resume-${cleaned.length > 0 ? cleaned : "applicant"}.pdf`;
}
