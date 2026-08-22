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

/**
 * Openings, read from the HR system.
 *
 * They used to be the array that stood here. HR now writes them in the same
 * admin that receives the applications, and this page renders whatever is open
 * — so a hiring decision no longer waits on a deploy.
 *
 * Revalidated every minute rather than fetched per request: HR expects an edit
 * to show up while they are still looking at the page, and a job advert is not
 * worth a round trip on every visit.
 */
const HR_JOBS_URL =
  process.env.NEXT_PUBLIC_HR_JOBS_URL ?? "https://hr-line-assistant.vercel.app/api/jobs";

export async function fetchJobs(): Promise<JobOpening[]> {
  try {
    const response = await fetch(HR_JOBS_URL, { next: { revalidate: 60 } });
    if (!response.ok) throw new Error(`HR responded ${response.status}`);
    const body = (await response.json()) as { jobs?: HrJob[] };
    return (body.jobs ?? []).map(toJobOpening);
  } catch (error) {
    // An empty careers page is the honest failure here. Showing a stale
    // hard-coded list would advertise roles that may have closed, and the
    // page itself says what to do instead.
    console.error("Failed to load job openings from HR", error);
    return [];
  }
}

interface HrJob {
  slug: string;
  title: string;
  titleEn: string | null;
  department: string | null;
  employmentType: string;
  location: string | null;
  locationEn: string | null;
  salary: string | null;
  salaryEn: string | null;
  openings: number;
  summary: string | null;
  summaryEn: string | null;
  responsibilities: string[];
  responsibilitiesEn: string[];
  qualifications: string[];
  qualificationsEn: string[];
  benefits: string[];
  benefitsEn: string[];
  icon: string | null;
  isFeatured: boolean;
  postedAt: string;
}

function toJobOpening(job: HrJob): JobOpening {
  const type = (["full-time", "part-time", "contract", "internship"] as JobType[]).includes(
    job.employmentType as JobType,
  )
    ? (job.employmentType as JobType)
    : "full-time";

  return {
    slug: job.slug,
    title: job.title,
    // English is optional in the admin, because HR writes Thai first and a
    // posting should not be blocked on a translation. Falling back to the Thai
    // title is better than an English page with a blank heading.
    titleEn: job.titleEn || job.title,
    department: job.department ?? "",
    departmentEn: job.department ?? "",
    type,
    icon: job.icon || "Briefcase",
    location: job.location ?? "",
    locationEn: job.locationEn || job.location || "",
    salary: job.salary ?? "",
    salaryEn: job.salaryEn || job.salary || "",
    openings: job.openings,
    postedAt: job.postedAt,
    featured: job.isFeatured,
    summary: job.summary ?? "",
    summaryEn: job.summaryEn || job.summary || "",
    responsibilities: job.responsibilities,
    responsibilitiesEn: job.responsibilitiesEn.length
      ? job.responsibilitiesEn
      : job.responsibilities,
    qualifications: job.qualifications,
    qualificationsEn: job.qualificationsEn.length ? job.qualificationsEn : job.qualifications,
    benefits: job.benefits,
    benefitsEn: job.benefitsEn.length ? job.benefitsEn : job.benefits,
  };
}

/** A job with every bilingual field already resolved for the current locale. */
export type LocalizedJob = {
  slug: string;
  title: string;
  department: string;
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
    // Free text from the admin rather than a fixed enum: HR adds departments
    // nobody thought of when this was written, and a missing key here used to
    // throw rather than degrade.
    departmentLabel:
      departmentLabels[job.department as JobDepartment]?.[en ? "en" : "th"] ??
      (en ? job.departmentEn || job.department : job.department),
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

export async function getJob(slug: string): Promise<JobOpening | undefined> {
  return (await fetchJobs()).find((job) => job.slug === slug);
}

/** Always the Thai title — the snapshot stored on an application so admin stays Thai-only. */
export function jobTitleTh(list: JobOpening[], slug: string): string {
  return list.find((job) => job.slug === slug)?.title ?? slug;
}

export function countOpenings(list: JobOpening[]): number {
  return list.reduce((sum, job) => sum + job.openings, 0);
}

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
