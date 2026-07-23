import { z } from "zod";

export const checkoutSchema = z.object({
  fullName: z.string().min(2, "กรุณากรอกชื่อ-นามสกุล"),
  phone: z.string().regex(/^0\d{8,9}$/, "กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง (เช่น 0812345678)"),
  email: z.string().email("กรุณากรอกอีเมลให้ถูกต้อง"),
  address: z.string().min(10, "กรุณากรอกที่อยู่ให้ครบถ้วน"),
  province: z.string().min(1, "กรุณาเลือกจังหวัด"),
  postalCode: z.string().regex(/^\d{5}$/, "รหัสไปรษณีย์ต้องมี 5 หลัก"),
  deliveryMethod: z.enum(["standard", "express"]),
  paymentMethod: z.enum(["card", "qr", "transfer"]),
  note: z.string().optional(),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;

export const provinces = [
  "กรุงเทพมหานคร",
  "นนทบุรี",
  "ปทุมธานี",
  "สมุทรปราการ",
  "ชลบุรี",
  "เชียงใหม่",
  "ขอนแก่น",
  "นครราชสีมา",
  "สงขลา",
  "ภูเก็ต",
];
