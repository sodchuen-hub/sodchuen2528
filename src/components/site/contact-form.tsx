"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { contactSchema, ContactFormData } from "@/lib/contact-schema";
import { t } from "@/lib/ui";

export function ContactForm() {
  const locale = useLocale();
  const [sent, setSent] = React.useState(false);
  const [sendError, setSendError] = React.useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema), defaultValues: { topic: "order" } });

  const TOPICS = [
    { value: "order", label: t(locale, "contactForm", "topicOrder") },
    { value: "product", label: t(locale, "contactForm", "topicProduct") },
    { value: "partnership", label: t(locale, "contactForm", "topicPartnership") },
    { value: "other", label: t(locale, "contactForm", "topicOther") },
  ];

  const onSubmit = async (data: ContactFormData) => {
    setSendError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        setSendError(
          response.status === 429
            ? t(locale, "contactForm", "sendErrorRateLimited")
            : t(locale, "contactForm", "sendError")
        );
        return;
      }
    } catch {
      setSendError(t(locale, "contactForm", "sendError"));
      return;
    }

    setSent(true);
    reset();
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="c-name">{t(locale, "contactForm", "name")}</Label>
          <Input id="c-name" {...register("name")} placeholder={t(locale, "contactForm", "namePlaceholder")} />
          {errors.name && <p className="mt-1.5 text-xs text-error">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="c-phone">{t(locale, "contactForm", "phone")}</Label>
          <Input id="c-phone" {...register("phone")} placeholder="0812345678" />
          {errors.phone && <p className="mt-1.5 text-xs text-error">{errors.phone.message}</p>}
        </div>
      </div>
      <div>
        <Label htmlFor="c-email">{t(locale, "contactForm", "email")}</Label>
        <Input id="c-email" type="email" {...register("email")} placeholder="you@example.com" />
        {errors.email && <p className="mt-1.5 text-xs text-error">{errors.email.message}</p>}
      </div>
      <div>
        <Label htmlFor="c-topic">{t(locale, "contactForm", "topic")}</Label>
        <Select id="c-topic" {...register("topic")}>
          {TOPICS.map((topic) => <option key={topic.value} value={topic.value}>{topic.label}</option>)}
        </Select>
      </div>
      <div>
        <Label htmlFor="c-message">{t(locale, "contactForm", "message")}</Label>
        <Textarea id="c-message" rows={5} {...register("message")} placeholder={t(locale, "contactForm", "messagePlaceholder")} />
        {errors.message && <p className="mt-1.5 text-xs text-error">{errors.message.message}</p>}
      </div>
      <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
        {t(locale, "contactForm", "send")}
      </Button>
      {sent && (
        <p className="flex items-center gap-2 text-sm font-medium text-success">
          <CheckCircle2 className="h-4 w-4" /> {t(locale, "contactForm", "sent")}
        </p>
      )}
      {sendError && (
        <p role="alert" className="flex items-start gap-2 text-sm font-medium text-error">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {sendError}
        </p>
      )}
    </form>
  );
}
