import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "กรุณากรอกชื่อ"),
  email: z.string().email("กรุณากรอกอีเมลให้ถูกต้อง"),
  phone: z.string().min(9, "กรุณากรอกเบอร์โทรศัพท์"),
  topic: z.enum(["order", "product", "partnership", "other"]),
  message: z.string().min(10, "กรุณากรอกข้อความอย่างน้อย 10 ตัวอักษร"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
