import { getLocale } from "next-intl/server";
import { Icon } from "@/lib/icon-map";
import { Reveal } from "./reveal";
import { t } from "@/lib/ui";

const TILE_THEME = [
  "from-ink-800 to-ink-950",
  "from-brand-600 to-brand-900",
  "from-ink-700 to-ink-900",
  "from-brand-700 to-ink-950",
  "from-ink-800 to-brand-900",
  "from-brand-800 to-ink-950",
];

export async function FacilityGallery() {
  const locale = await getLocale();
  const items = [
    { icon: "Building2", label: t(locale, "facility", "hq"), desc: t(locale, "facility", "hqDesc") },
    { icon: "Warehouse", label: t(locale, "facility", "warehouse"), desc: t(locale, "facility", "warehouseDesc") },
    { icon: "UsersRound", label: t(locale, "facility", "team"), desc: t(locale, "facility", "teamDesc") },
    { icon: "PackageCheck", label: t(locale, "facility", "packing"), desc: t(locale, "facility", "packingDesc") },
    { icon: "Truck", label: t(locale, "facility", "delivery"), desc: t(locale, "facility", "deliveryDesc") },
    { icon: "Headset", label: t(locale, "facility", "support"), desc: t(locale, "facility", "supportDesc") },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <Reveal key={item.label} delay={i * 0.06}>
          <div
            className={`group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white ${TILE_THEME[i % TILE_THEME.length]}`}
          >
            <div
              className="absolute inset-0 opacity-[0.1] transition-transform duration-500 group-hover:scale-110"
              style={{
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              }}
            />
            <Icon
              name={item.icon}
              className="absolute right-5 top-5 h-8 w-8 text-white/40 transition-transform duration-500 group-hover:scale-110 group-hover:text-white/60"
              strokeWidth={1.5}
            />
            <div className="relative">
              <h3 className="text-lg font-semibold">{item.label}</h3>
              <p className="mt-1 text-sm text-white/70">{item.desc}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
