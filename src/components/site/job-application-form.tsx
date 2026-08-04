"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, FileText, Info, Paperclip, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  ApplicationFormData,
  EDUCATION_LEVELS,
  EXPERIENCE_LEVELS,
  RESUME_ACCEPT,
  RESUME_EMBED_MAX_BYTES,
  RESUME_MAX_BYTES,
  createApplicationSchema,
  educationLabels,
  experienceLabels,
  pickLabel,
} from "@/lib/application-schema";
import {
  addApplication,
  formatFileSize,
  generateApplicationId,
  readFileAsDataUrl,
} from "@/lib/application-storage";
import { Link } from "@/i18n/navigation";
import { getJobTitleTh, jobs } from "@/lib/jobs";
import { ApplicationResume } from "@/lib/types";
import { t } from "@/lib/ui";

export function JobApplicationForm({ defaultJobSlug }: { defaultJobSlug: string }) {
  const locale = useLocale();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [resume, setResume] = React.useState<File | null>(null);
  const [resumeError, setResumeError] = React.useState<string | null>(null);
  const [submittedId, setSubmittedId] = React.useState<string | null>(null);
  const [sendError, setSendError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(createApplicationSchema(locale)),
    defaultValues: {
      jobSlug: defaultJobSlug,
      education: "bachelor",
      experience: "1-3",
      portfolio: "",
      consent: false as unknown as true,
    },
  });

  const positionOptions = jobs.map((job) => ({
    value: job.slug,
    label: locale === "en" ? job.titleEn : job.title,
  }));

  function onPickFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    if (!file) return;
    if (file.type !== RESUME_ACCEPT) {
      setResume(null);
      setResumeError(t(locale, "applyForm", "resumeErrorType"));
      return;
    }
    if (file.size > RESUME_MAX_BYTES) {
      setResume(null);
      setResumeError(t(locale, "applyForm", "resumeErrorSize"));
      return;
    }
    setResumeError(null);
    setResume(file);
  }

  function clearFile() {
    setResume(null);
    setResumeError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  const onSubmit = async (data: ApplicationFormData) => {
    if (!resume) {
      setResumeError(t(locale, "applyForm", "resumeRequired"));
      return;
    }
    setSendError(null);

    const applicationId = generateApplicationId();

    // ส่งใบสมัครถึงฝ่ายบุคคลก่อน ถ้าอีเมลไม่ออก ก็ไม่ควรบอกผู้สมัครว่าส่งสำเร็จ
    const payload = new FormData();
    payload.set("applicationId", applicationId);
    payload.set("jobSlug", data.jobSlug);
    payload.set("fullName", data.fullName);
    payload.set("email", data.email);
    payload.set("phone", data.phone);
    payload.set("province", data.province);
    payload.set("education", data.education);
    payload.set("experience", data.experience);
    payload.set("expectedSalary", data.expectedSalary);
    payload.set("availableFrom", data.availableFrom);
    payload.set("portfolio", data.portfolio ?? "");
    payload.set("coverLetter", data.coverLetter);
    payload.set("consent", String(data.consent));
    payload.set("resume", resume);

    try {
      const response = await fetch("/api/applications", { method: "POST", body: payload });
      if (!response.ok) {
        setSendError(
          response.status === 429
            ? t(locale, "applyForm", "sendErrorRateLimited")
            : t(locale, "applyForm", "sendErrorBody")
        );
        return;
      }
    } catch {
      setSendError(t(locale, "applyForm", "sendErrorBody"));
      return;
    }

    // Files above the embed limit would blow past the localStorage quota, so we
    // keep only their metadata. Anything smaller is stored inline as a data URL
    // so the admin screen can actually open the CV.
    let resumeRecord: ApplicationResume = { name: resume.name, size: resume.size, type: resume.type };
    if (resume.size <= RESUME_EMBED_MAX_BYTES) {
      try {
        resumeRecord = { ...resumeRecord, dataUrl: await readFileAsDataUrl(resume) };
      } catch {
        /* keep metadata only */
      }
    }

    const saved = addApplication({
      id: applicationId,
      jobSlug: data.jobSlug,
      jobTitle: getJobTitleTh(data.jobSlug),
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      province: data.province,
      education: data.education,
      experience: data.experience,
      expectedSalary: data.expectedSalary,
      availableFrom: data.availableFrom,
      portfolio: data.portfolio ?? "",
      coverLetter: data.coverLetter,
      resume: resumeRecord,
      status: "ใหม่",
      submittedAt: new Date().toISOString(),
    });

    setSubmittedId(saved.id);
    reset({ jobSlug: defaultJobSlug, education: "bachelor", experience: "1-3", portfolio: "", consent: false as unknown as true });
    clearFile();
  };

  if (submittedId) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success-bg text-success">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 text-lg font-semibold text-ink-900">{t(locale, "applyForm", "successTitle")}</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-500">
          {t(locale, "applyForm", "successBody")}
        </p>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-surface-muted px-4 py-2 text-sm text-ink-700">
          {t(locale, "applyForm", "successRef")}
          <span className="font-semibold text-ink-900">{submittedId}</span>
        </p>
        <div className="mt-6">
          <Button variant="outline" onClick={() => setSubmittedId(null)}>
            {t(locale, "applyForm", "successAnother")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div>
        <Label htmlFor="a-position">{t(locale, "applyForm", "position")}</Label>
        <Select id="a-position" {...register("jobSlug")}>
          {positionOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        {errors.jobSlug && <p className="mt-1.5 text-xs text-error">{errors.jobSlug.message}</p>}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="a-name">{t(locale, "applyForm", "fullName")}</Label>
          <Input id="a-name" {...register("fullName")} placeholder={t(locale, "applyForm", "fullNamePlaceholder")} />
          {errors.fullName && <p className="mt-1.5 text-xs text-error">{errors.fullName.message}</p>}
        </div>
        <div>
          <Label htmlFor="a-phone">{t(locale, "applyForm", "phone")}</Label>
          <Input id="a-phone" type="tel" {...register("phone")} placeholder="0812345678" />
          {errors.phone && <p className="mt-1.5 text-xs text-error">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="a-email">{t(locale, "applyForm", "email")}</Label>
          <Input id="a-email" type="email" {...register("email")} placeholder="you@example.com" />
          {errors.email && <p className="mt-1.5 text-xs text-error">{errors.email.message}</p>}
        </div>
        <div>
          <Label htmlFor="a-province">{t(locale, "applyForm", "province")}</Label>
          <Input id="a-province" {...register("province")} placeholder={t(locale, "applyForm", "provincePlaceholder")} />
          {errors.province && <p className="mt-1.5 text-xs text-error">{errors.province.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="a-education">{t(locale, "applyForm", "education")}</Label>
          <Select id="a-education" {...register("education")}>
            {EDUCATION_LEVELS.map((level) => (
              <option key={level} value={level}>
                {pickLabel(educationLabels, level, locale)}
              </option>
            ))}
          </Select>
          {errors.education && <p className="mt-1.5 text-xs text-error">{errors.education.message}</p>}
        </div>
        <div>
          <Label htmlFor="a-experience">{t(locale, "applyForm", "experience")}</Label>
          <Select id="a-experience" {...register("experience")}>
            {EXPERIENCE_LEVELS.map((level) => (
              <option key={level} value={level}>
                {pickLabel(experienceLabels, level, locale)}
              </option>
            ))}
          </Select>
          {errors.experience && <p className="mt-1.5 text-xs text-error">{errors.experience.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="a-salary">{t(locale, "applyForm", "expectedSalary")}</Label>
          <Input id="a-salary" inputMode="numeric" {...register("expectedSalary")} placeholder={t(locale, "applyForm", "expectedSalaryPlaceholder")} />
          {errors.expectedSalary && <p className="mt-1.5 text-xs text-error">{errors.expectedSalary.message}</p>}
        </div>
        <div>
          <Label htmlFor="a-start">{t(locale, "applyForm", "availableFrom")}</Label>
          <Input id="a-start" type="date" {...register("availableFrom")} />
          {errors.availableFrom && <p className="mt-1.5 text-xs text-error">{errors.availableFrom.message}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="a-portfolio">
          {t(locale, "applyForm", "portfolio")}{" "}
          <span className="font-normal text-ink-400">({t(locale, "applyForm", "optional")})</span>
        </Label>
        <Input id="a-portfolio" type="url" {...register("portfolio")} placeholder={t(locale, "applyForm", "portfolioPlaceholder")} />
        {errors.portfolio && <p className="mt-1.5 text-xs text-error">{errors.portfolio.message}</p>}
      </div>

      <div>
        <Label htmlFor="a-cover">{t(locale, "applyForm", "coverLetter")}</Label>
        <Textarea id="a-cover" rows={5} {...register("coverLetter")} placeholder={t(locale, "applyForm", "coverLetterPlaceholder")} />
        {errors.coverLetter && <p className="mt-1.5 text-xs text-error">{errors.coverLetter.message}</p>}
      </div>

      <div>
        <Label htmlFor="a-resume">{t(locale, "applyForm", "resume")}</Label>
        <input
          ref={fileInputRef}
          id="a-resume"
          type="file"
          accept=".pdf,application/pdf"
          className="sr-only"
          onChange={onPickFile}
        />
        {resume ? (
          <div className="flex items-center gap-3 rounded-xl border border-border-strong bg-surface px-4 py-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
              <FileText className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-ink-900">{resume.name}</span>
              <span className="block text-xs text-ink-500">
                {formatFileSize(resume.size)}
                {resume.size > RESUME_EMBED_MAX_BYTES && ` · ${t(locale, "applyForm", "resumeTooBigToStore")}`}
              </span>
            </span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="focus-ring hidden rounded-full px-3 py-1.5 text-xs font-medium text-ink-600 hover:bg-surface-muted sm:block"
            >
              {t(locale, "applyForm", "resumeChange")}
            </button>
            <button
              type="button"
              onClick={clearFile}
              aria-label={t(locale, "applyForm", "resumeRemove")}
              className="focus-ring flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-500 hover:bg-surface-muted"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="focus-ring flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-strong bg-surface px-4 py-8 text-center transition-colors hover:border-brand-600 hover:bg-brand-50/40"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-muted text-ink-600">
              <Upload className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium text-ink-900">{t(locale, "applyForm", "resumeChoose")}</span>
            <span className="text-xs text-ink-500">{t(locale, "applyForm", "resumeHint")}</span>
          </button>
        )}
        {resumeError && <p className="mt-1.5 text-xs text-error">{resumeError}</p>}
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-700">
          <input
            type="checkbox"
            {...register("consent")}
            className="focus-ring mt-0.5 h-4 w-4 shrink-0 rounded border-border-strong accent-brand-600"
          />
          <span>
            {t(locale, "applyForm", "consent")}{" "}
            <Link href="/privacy" className="focus-ring font-medium text-brand-700 underline underline-offset-2">
              {t(locale, "applyForm", "consentPolicyLink")}
            </Link>
          </span>
        </label>
        {errors.consent && <p className="mt-1.5 text-xs text-error">{errors.consent.message}</p>}
      </div>

      <p className="flex items-start gap-2 rounded-xl bg-surface-muted px-4 py-3 text-xs leading-relaxed text-ink-500">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        {t(locale, "applyForm", "demoNote")}
      </p>

      {sendError && (
        <div role="alert" className="flex items-start gap-3 rounded-xl bg-error-bg px-4 py-3.5 text-sm leading-relaxed text-error">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            <span className="font-medium">{t(locale, "applyForm", "sendErrorTitle")}</span>
            <br />
            {sendError}
          </span>
        </div>
      )}

      <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
        <Paperclip className="h-4 w-4" />
        {isSubmitting ? t(locale, "applyForm", "submitting") : t(locale, "applyForm", "submit")}
      </Button>
    </form>
  );
}
