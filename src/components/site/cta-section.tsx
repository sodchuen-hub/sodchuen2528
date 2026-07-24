import { getLocale } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./reveal";
import { Link } from "@/i18n/navigation";
import { t } from "@/lib/ui";

export async function CtaSection() {
  const locale = await getLocale();
  return (
    <section className="container-page pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-ink-950 px-8 py-16 text-center sm:px-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.7) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
          <div className="relative">
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {t(locale, "cta", "title")}
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-balance text-brand-50/80">
              {t(locale, "cta", "subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/products"
                className="focus-ring group inline-flex h-13 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-ink-900 transition-transform hover:scale-105"
              >
                {t(locale, "cta", "shopNow")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="focus-ring inline-flex h-13 items-center rounded-full border border-white/30 px-7 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                {t(locale, "cta", "talkToTeam")}
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
