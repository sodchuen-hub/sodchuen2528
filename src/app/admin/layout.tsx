import type { Metadata } from "next";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export const metadata: Metadata = {
  title: { default: "Admin Dashboard", template: "%s | Admin สดชื่น2528" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-muted/40">
      <AdminSidebar />
      <div className="lg:pl-64">{children}</div>
    </div>
  );
}
