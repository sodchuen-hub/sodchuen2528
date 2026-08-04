import { Resend } from "resend";
import { company } from "./content";

/**
 * Email delivery through Resend.
 *
 * ทุกอย่างในไฟล์นี้ต้องทำงานได้แม้ยังไม่ได้ตั้งค่า RESEND_API_KEY — ฟอร์มจะยังส่งได้
 * และผู้ใช้จะเห็นข้อความว่า "ส่งเรียบร้อย" ไม่ได้ แต่จะได้ error ที่บอกให้ติดต่อทางอื่นแทน
 */

export type MailAttachment = { filename: string; content: Buffer };

export type SendResult =
  | { ok: true; id: string | null }
  | { ok: false; reason: "not-configured" | "send-failed"; detail?: string };

/** ที่อยู่ผู้ส่ง ต้องเป็นโดเมนที่ยืนยันแล้วใน Resend */
function fromAddress(): string {
  return process.env.MAIL_FROM || "SODCHUEN 2528 <onboarding@resend.dev>";
}

/** กล่องจดหมายปลายทางของบริษัท */
export function inboxAddress(): string {
  return process.env.MAIL_TO || company.email;
}

export function isMailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

export async function sendMail(options: {
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: MailAttachment[];
}): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { ok: false, reason: "not-configured" };

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromAddress(),
      to: [inboxAddress()],
      subject: options.subject,
      html: options.html,
      replyTo: options.replyTo,
      attachments: options.attachments?.map((file) => ({
        filename: file.filename,
        content: file.content,
      })),
    });

    if (error) {
      console.error("[mail] resend rejected the message:", error.message);
      return { ok: false, reason: "send-failed", detail: error.message };
    }
    return { ok: true, id: data?.id ?? null };
  } catch (err) {
    console.error("[mail] unexpected failure:", err);
    return { ok: false, reason: "send-failed" };
  }
}

/** กันการฝัง HTML แปลกปลอมจากข้อมูลที่ผู้ใช้กรอก */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** ตารางสองคอลัมน์อย่างง่าย ใช้ได้กับ email client ส่วนใหญ่ */
export function renderEmail(title: string, rows: { label: string; value: string }[], footnote?: string): string {
  const cells = rows
    .filter((row) => row.value.trim().length > 0)
    .map(
      (row) => `
      <tr>
        <td style="padding:10px 14px;background:#f6f8f7;border-bottom:1px solid #e6eae8;font-size:13px;color:#5b6560;white-space:nowrap;vertical-align:top;">${escapeHtml(row.label)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e6eae8;font-size:14px;color:#171a19;white-space:pre-wrap;">${escapeHtml(row.value)}</td>
      </tr>`
    )
    .join("");

  return `<!doctype html>
<html lang="th"><body style="margin:0;padding:24px;background:#f0f2f1;font-family:-apple-system,'Segoe UI',Roboto,'Helvetica Neue',sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e6eae8;">
    <tr><td style="padding:20px 24px;background:#0f5029;color:#ffffff;font-size:16px;font-weight:600;">${escapeHtml(title)}</td></tr>
    <tr><td style="padding:8px 24px 20px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-top:14px;">${cells}</table>
      ${footnote ? `<p style="margin:18px 0 0;font-size:12px;color:#8a938e;line-height:1.6;">${escapeHtml(footnote)}</p>` : ""}
    </td></tr>
  </table>
</body></html>`;
}
