import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { isMailConfigured, renderEmail, sendMail } from "@/lib/mail";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const TOPIC_LABELS: Record<string, string> = {
  order: "สอบถามคำสั่งซื้อ",
  product: "สอบถามสินค้า",
  partnership: "ติดต่อเป็นพาร์ทเนอร์",
  other: "อื่น ๆ",
};

export async function POST(request: Request) {
  const limit = rateLimit(`contact:${clientIp(request)}`, 5, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "rate-limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
  }

  if (!isMailConfigured()) {
    return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid-json" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "invalid-input" }, { status: 400 });
  }

  const data = parsed.data;
  const html = renderEmail(
    `ข้อความใหม่จากฟอร์มติดต่อ — ${TOPIC_LABELS[data.topic] ?? data.topic}`,
    [
      { label: "ชื่อ-นามสกุล", value: data.name },
      { label: "อีเมล", value: data.email },
      { label: "เบอร์โทรศัพท์", value: data.phone },
      { label: "หัวข้อ", value: TOPIC_LABELS[data.topic] ?? data.topic },
      { label: "ข้อความ", value: data.message },
    ],
    "ส่งอัตโนมัติจากแบบฟอร์มติดต่อบนเว็บไซต์ sodchuen2528shop.com — ตอบกลับอีเมลฉบับนี้เพื่อติดต่อลูกค้าได้ทันที"
  );

  const result = await sendMail({
    subject: `[ติดต่อเรา] ${data.name} — ${TOPIC_LABELS[data.topic] ?? data.topic}`,
    html,
    replyTo: data.email,
  });

  if (!result.ok) {
    return NextResponse.json({ ok: false, error: result.reason }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
