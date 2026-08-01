"use client";

import * as React from "react";
import { Download, FileText, Inbox, Trash2 } from "lucide-react";
import { AdminTopbar } from "@/components/admin/admin-topbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Select } from "@/components/ui/select";
import { Table, Thead, Tr, Th, Td } from "@/components/ui/table";
import {
  formatFileSize,
  getApplications,
  removeApplication,
  updateApplicationStatus,
} from "@/lib/application-storage";
import { educationLabels, experienceLabels, pickLabel } from "@/lib/application-schema";
import { ApplicationStatus, JobApplication } from "@/lib/types";
import { formatJobDate, jobs } from "@/lib/jobs";

const STATUSES: ApplicationStatus[] = ["ใหม่", "นัดสัมภาษณ์", "ผ่าน", "ไม่ผ่าน"];

const STATUS_VARIANT: Record<ApplicationStatus, "info" | "warning" | "success" | "error"> = {
  ใหม่: "info",
  นัดสัมภาษณ์: "warning",
  ผ่าน: "success",
  ไม่ผ่าน: "error",
};

function formatSubmitted(iso: string) {
  return new Intl.DateTimeFormat("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

function toCsv(rows: JobApplication[]) {
  const headers = [
    "เลขที่ใบสมัคร", "วันที่สมัคร", "ตำแหน่ง", "ชื่อ-นามสกุล", "อีเมล", "เบอร์โทร",
    "จังหวัด", "การศึกษา", "ประสบการณ์", "เงินเดือนที่คาดหวัง", "เริ่มงานได้", "ลิงก์ผลงาน", "สถานะ", "ไฟล์เรซูเม่",
  ];
  const escape = (value: string) => `"${String(value).replace(/"/g, '""')}"`;
  const lines = rows.map((a) =>
    [
      a.id, formatSubmitted(a.submittedAt), a.jobTitle, a.fullName, a.email, a.phone,
      a.province, pickLabel(educationLabels, a.education, "th"), pickLabel(experienceLabels, a.experience, "th"),
      a.expectedSalary, formatJobDate(a.availableFrom, "th"), a.portfolio, a.status, a.resume?.name ?? "-",
    ].map(escape).join(",")
  );
  return "﻿" + [headers.map(escape).join(","), ...lines].join("\n");
}

export default function AdminApplicationsPage() {
  const [applications, setApplications] = React.useState<JobApplication[]>([]);
  const [loaded, setLoaded] = React.useState(false);
  const [status, setStatus] = React.useState("ทั้งหมด");
  const [position, setPosition] = React.useState("ทั้งหมด");
  const [selected, setSelected] = React.useState<JobApplication | null>(null);

  React.useEffect(() => {
    setApplications(getApplications());
    setLoaded(true);
  }, []);

  const filtered = applications.filter(
    (a) => (status === "ทั้งหมด" || a.status === status) && (position === "ทั้งหมด" || a.jobSlug === position)
  );

  function changeStatus(id: string, next: ApplicationStatus) {
    updateApplicationStatus(id, next);
    setApplications(getApplications());
    setSelected((current) => (current && current.id === id ? { ...current, status: next } : current));
  }

  function remove(id: string) {
    removeApplication(id);
    setApplications(getApplications());
    setSelected(null);
  }

  function exportCsv() {
    const blob = new Blob([toCsv(filtered)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `job-applications-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  const counts = STATUSES.map((s) => ({ status: s, count: applications.filter((a) => a.status === s).length }));

  return (
    <div>
      <AdminTopbar title="ใบสมัครงาน" description={`ทั้งหมด ${applications.length} ใบสมัคร`} />

      <div className="p-6 lg:p-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {counts.map((item) => (
            <div key={item.status} className="rounded-2xl border border-border bg-surface p-5">
              <p className="text-sm text-ink-500">{item.status}</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-ink-900">{item.count}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full sm:w-44" aria-label="กรองตามสถานะ">
              <option value="ทั้งหมด">ทุกสถานะ</option>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </Select>
            <Select value={position} onChange={(e) => setPosition(e.target.value)} className="w-full sm:w-64" aria-label="กรองตามตำแหน่ง">
              <option value="ทั้งหมด">ทุกตำแหน่ง</option>
              {jobs.map((job) => <option key={job.slug} value={job.slug}>{job.title}</option>)}
            </Select>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-sm text-ink-500">แสดง {filtered.length} รายการ</p>
            <Button variant="outline" size="sm" onClick={exportCsv} disabled={filtered.length === 0}>
              <Download className="h-4 w-4" /> ส่งออก CSV
            </Button>
          </div>
        </div>

        {loaded && applications.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-border-strong bg-surface px-6 py-16 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted text-ink-500">
              <Inbox className="h-5 w-5" />
            </span>
            <p className="mt-4 text-sm font-medium text-ink-900">ยังไม่มีใบสมัครงาน</p>
            <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-ink-500">
              ใบสมัครที่ส่งผ่านหน้า &ldquo;ร่วมงานกับเรา&rdquo; จะถูกบันทึกไว้ในเบราว์เซอร์เครื่องนี้
              เนื่องจากเว็บไซต์ยังไม่ได้เชื่อมต่อฐานข้อมูล ใบสมัครจากเครื่องอื่นจะไม่แสดงที่นี่
            </p>
          </div>
        ) : (
          <div className="mt-6">
            <Table>
              <Thead>
                <tr>
                  <Th>เลขที่</Th>
                  <Th>ผู้สมัคร</Th>
                  <Th>ตำแหน่ง</Th>
                  <Th>วันที่สมัคร</Th>
                  <Th>เรซูเม่</Th>
                  <Th>สถานะ</Th>
                  <Th className="text-right">จัดการ</Th>
                </tr>
              </Thead>
              <tbody>
                {filtered.map((a) => (
                  <Tr key={a.id}>
                    <Td className="font-medium text-ink-900">{a.id}</Td>
                    <Td>
                      <span className="block font-medium text-ink-900">{a.fullName}</span>
                      <span className="block text-xs text-ink-500">{a.phone}</span>
                    </Td>
                    <Td>{a.jobTitle}</Td>
                    <Td className="whitespace-nowrap">{formatSubmitted(a.submittedAt)}</Td>
                    <Td>
                      {a.resume?.dataUrl ? (
                        <a
                          href={a.resume.dataUrl}
                          download={a.resume.name}
                          className="focus-ring inline-flex items-center gap-1.5 text-sm text-brand-700 hover:underline"
                        >
                          <FileText className="h-4 w-4" /> ดาวน์โหลด
                        </a>
                      ) : (
                        <span className="text-xs text-ink-400">{a.resume ? `${a.resume.name} (ไม่ได้เก็บไฟล์)` : "-"}</span>
                      )}
                    </Td>
                    <Td><Badge variant={STATUS_VARIANT[a.status]}>{a.status}</Badge></Td>
                    <Td className="text-right">
                      <Button variant="ghost" size="sm" onClick={() => setSelected(a)}>ดูรายละเอียด</Button>
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
            {loaded && applications.length > 0 && filtered.length === 0 && (
              <p className="mt-4 text-center text-sm text-ink-500">ไม่พบใบสมัครที่ตรงกับตัวกรอง</p>
            )}
          </div>
        )}
      </div>

      <Dialog open={Boolean(selected)} onClose={() => setSelected(null)} labelledBy="application-detail-title">
        {selected && (
          <div className="p-7 sm:p-8">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-400">{selected.id}</p>
            <h2 id="application-detail-title" className="mt-1 text-xl font-semibold text-ink-900">
              {selected.fullName}
            </h2>
            <p className="mt-1 text-sm text-ink-500">
              สมัครตำแหน่ง {selected.jobTitle} · {formatSubmitted(selected.submittedAt)}
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-4 rounded-2xl bg-surface-muted p-5 sm:grid-cols-2">
              {[
                { label: "อีเมล", value: selected.email },
                { label: "เบอร์โทรศัพท์", value: selected.phone },
                { label: "จังหวัด", value: selected.province },
                { label: "การศึกษา", value: pickLabel(educationLabels, selected.education, "th") },
                { label: "ประสบการณ์", value: pickLabel(experienceLabels, selected.experience, "th") },
                { label: "เงินเดือนที่คาดหวัง", value: `${selected.expectedSalary} บาท` },
                { label: "พร้อมเริ่มงาน", value: formatJobDate(selected.availableFrom, "th") },
                { label: "ลิงก์ผลงาน", value: selected.portfolio || "-" },
              ].map((row) => (
                <div key={row.label}>
                  <dt className="text-xs text-ink-400">{row.label}</dt>
                  <dd className="mt-0.5 break-words text-sm font-medium text-ink-900">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6">
              <h3 className="text-sm font-semibold text-ink-900">แนะนำตัว</h3>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink-600">{selected.coverLetter}</p>
            </div>

            {selected.resume && (
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-border p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <FileText className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink-900">{selected.resume.name}</p>
                  <p className="text-xs text-ink-500">
                    {formatFileSize(selected.resume.size)}
                    {!selected.resume.dataUrl && " · ไฟล์ใหญ่เกินกว่าจะเก็บในเบราว์เซอร์"}
                  </p>
                </div>
                {selected.resume.dataUrl && (
                  <a
                    href={selected.resume.dataUrl}
                    download={selected.resume.name}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-border-strong px-4 py-2 text-sm font-medium text-ink-900 hover:bg-surface-muted"
                  >
                    <Download className="h-4 w-4" /> ดาวน์โหลด
                  </a>
                )}
              </div>
            )}

            <div className="mt-7 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm text-ink-500">สถานะ</span>
                <Select
                  value={selected.status}
                  onChange={(e) => changeStatus(selected.id, e.target.value as ApplicationStatus)}
                  className="w-44"
                  aria-label="เปลี่ยนสถานะใบสมัคร"
                >
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </Select>
              </div>
              <Button variant="danger" size="sm" onClick={() => remove(selected.id)}>
                <Trash2 className="h-4 w-4" /> ลบใบสมัคร
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
