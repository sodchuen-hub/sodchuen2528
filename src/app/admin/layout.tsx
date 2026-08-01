import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Admin Dashboard", template: "%s | Admin สดชื่น2528" },
  robots: { index: false, follow: false },
};

/**
 * Shared by the dashboard and the login screen. The sidebar lives in
 * (dashboard)/layout.tsx so /admin/login can render on its own.
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
