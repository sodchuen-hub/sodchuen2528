import type { Metadata } from "next";
import "@fontsource/prompt/300.css";
import "@fontsource/prompt/400.css";
import "@fontsource/prompt/500.css";
import "@fontsource/prompt/600.css";
import "@fontsource/prompt/700.css";
import "@/app/globals.css";
import { ToastProvider } from "@/context/toast-context";

/** Root layout ของหน้าผู้ดูแล แยกจากฝั่งลูกค้าเพราะ /admin ไม่ได้อยู่ใต้ /[locale] */
export const metadata: Metadata = {
  title: { default: "Admin Dashboard", template: "%s | Admin สดชื่น2528" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-surface text-ink-900">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
