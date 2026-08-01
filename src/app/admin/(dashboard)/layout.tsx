import { NextIntlClientProvider } from "next-intl";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  // /admin lives outside the [locale] tree, so shared client components that read
  // the locale (e.g. Dialog) need their own provider. The dashboard is Thai-only.
  return (
    <NextIntlClientProvider locale="th">
      <div className="min-h-screen bg-surface-muted/40">
        <AdminSidebar />
        <div className="lg:pl-64">{children}</div>
      </div>
    </NextIntlClientProvider>
  );
}
