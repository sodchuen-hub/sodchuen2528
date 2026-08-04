"use client";

import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { t } from "@/lib/ui";

export default function NotFound() {
  const locale = useLocale();
  return (
    <div className="container-page flex flex-col items-center justify-center py-32 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">404</p>
      <h1 className="mt-3 text-3xl font-semibold text-ink-900 sm:text-4xl">{t(locale, "notFound", "title")}</h1>
      <p className="mt-3 max-w-md text-ink-500">{t(locale, "notFound", "subtitle")}</p>
      <Link href="/" className="mt-8">
        <Button>{t(locale, "common", "backHome")}</Button>
      </Link>
    </div>
  );
}
