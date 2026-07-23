"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { contactSchema, ContactFormData } from "@/lib/contact-schema";

const TOPICS = [
  { value: "order", label: "สอบถามคำสั่งซื้อ" },
  { value: "product", label: "สอบถามสินค้า" },
  { value: "partnership", label: "ติดต่อเป็นพาร์ทเนอร์" },
  { value: "other", label: "อื่น ๆ" },
];

export function ContactForm() {
  const [sent, setSent] = React.useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema), defaultValues: { topic: "order" } });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 900));
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="c-name">ชื่อ-นามสกุล</Label>
          <Input id="c-name" {...register("name")} placeholder="ชื่อของคุณ" />
          {errors.name && <p className="mt-1.5 text-xs text-error">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="c-phone">เบอร์โทรศัพท์</Label>
          <Input id="c-phone" {...register("phone")} placeholder="0812345678" />
          {errors.phone && <p className="mt-1.5 text-xs text-error">{errors.phone.message}</p>}
        </div>
      </div>
      <div>
        <Label htmlFor="c-email">อีเมล</Label>
        <Input id="c-email" type="email" {...register("email")} placeholder="you@example.com" />
        {errors.email && <p className="mt-1.5 text-xs text-error">{errors.email.message}</p>}
      </div>
      <div>
        <Label htmlFor="c-topic">หัวข้อ</Label>
        <Select id="c-topic" {...register("topic")}>
          {TOPICS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </Select>
      </div>
      <div>
        <Label htmlFor="c-message">ข้อความ</Label>
        <Textarea id="c-message" rows={5} {...register("message")} placeholder="บอกเราเกี่ยวกับสิ่งที่คุณต้องการ..." />
        {errors.message && <p className="mt-1.5 text-xs text-error">{errors.message.message}</p>}
      </div>
      <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
        ส่งข้อความ
      </Button>
      {sent && (
        <p className="flex items-center gap-2 text-sm font-medium text-success">
          <CheckCircle2 className="h-4 w-4" /> ส่งข้อความสำเร็จ ทีมงานจะติดต่อกลับโดยเร็วที่สุด
        </p>
      )}
    </form>
  );
}
