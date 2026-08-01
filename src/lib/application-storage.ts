import { ApplicationStatus, JobApplication } from "./types";

const KEY = "sodchuen2528_job_applications_v1";

/**
 * Applications live in the visitor's own browser (localStorage) — the site has no
 * backend yet, so nothing is transmitted anywhere. The admin screen reads the same
 * key, which works because /admin is served from the same origin.
 */
export function getApplications(): JobApplication[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as JobApplication[]) : [];
  } catch {
    return [];
  }
}

function write(list: JobApplication[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

/**
 * Newest first. Falls back to storing the application without its embedded resume
 * when localStorage runs out of room, so a big CV never loses the whole submission.
 */
export function addApplication(application: JobApplication): JobApplication {
  const list = [application, ...getApplications()];
  try {
    write(list);
    return application;
  } catch {
    const stripped = { ...application, resume: application.resume ? { ...application.resume, dataUrl: undefined } : null };
    try {
      write([stripped, ...getApplications().map((a) => ({ ...a, resume: a.resume ? { ...a.resume, dataUrl: undefined } : null }))]);
    } catch {
      // Storage is full or unavailable — keep the newest submission on its own.
      try {
        write([stripped]);
      } catch {
        /* nothing else we can do client-side */
      }
    }
    return stripped;
  }
}

export function updateApplicationStatus(id: string, status: ApplicationStatus) {
  write(getApplications().map((a) => (a.id === id ? { ...a, status } : a)));
}

export function removeApplication(id: string) {
  write(getApplications().filter((a) => a.id !== id));
}

export function clearApplications() {
  localStorage.removeItem(KEY);
}

export function generateApplicationId() {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AP${y}${m}${d}-${rand}`;
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
