import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { isAdminAuthConfigured, safeAdminRedirect } from "@/lib/admin-auth";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "เข้าสู่ระบบผู้ดูแล",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const configured = isAdminAuthConfigured();

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-muted/40 px-4 py-16">
      <div className="w-full max-w-sm">
        <div className="flex justify-center">
          <Logo />
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-surface p-7 shadow-soft sm:p-8">
          <h1 className="text-lg font-semibold text-ink-900">เข้าสู่ระบบผู้ดูแล</h1>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
            หน้านี้สำหรับทีมงานสดชื่น2528 เท่านั้น
          </p>

          <div className="mt-6">
            {configured ? (
              <LoginForm next={safeAdminRedirect(next)} />
            ) : (
              <div className="flex items-start gap-3 rounded-xl bg-warning-bg px-4 py-3.5 text-sm leading-relaxed text-warning">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  ยังไม่ได้ตั้งค่า <code className="font-mono text-xs">ADMIN_PASSWORD</code> บนเซิร์ฟเวอร์
                  จึงยังเข้าใช้งานหน้าผู้ดูแลไม่ได้ ตั้งค่าใน Environment Variables ของ Vercel
                  (หรือไฟล์ <code className="font-mono text-xs">.env.local</code> ตอนพัฒนา) แล้วรีสตาร์ทหนึ่งครั้ง
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="focus-ring inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-900"
          >
            <ArrowLeft className="h-4 w-4" /> กลับหน้าเว็บไซต์
          </Link>
        </div>
      </div>
    </div>
  );
}
