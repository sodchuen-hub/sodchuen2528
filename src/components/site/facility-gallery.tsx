import { Icon } from "@/lib/icon-map";
import { Reveal } from "./reveal";

const TILE_THEME = [
  "from-ink-800 to-ink-950",
  "from-brand-600 to-brand-900",
  "from-ink-700 to-ink-900",
  "from-brand-700 to-ink-950",
  "from-ink-800 to-brand-900",
  "from-brand-800 to-ink-950",
];

const items = [
  { icon: "Building2", label: "สำนักงานใหญ่", desc: "ศูนย์กลางบริหารงานทุกฝ่าย" },
  { icon: "Warehouse", label: "คลังสินค้า", desc: "รองรับสินค้าหลายร้อย SKU" },
  { icon: "UsersRound", label: "ทีมงานสดชื่น2528", desc: "บุคลากรกว่า 80 ชีวิต" },
  { icon: "PackageCheck", label: "แพ็กสินค้าพิถีพิถัน", desc: "ตรวจสอบคุณภาพก่อนส่งทุกชิ้น" },
  { icon: "Truck", label: "ระบบจัดส่งรวดเร็ว", desc: "กระจายสินค้าทั่วประเทศ" },
  { icon: "Headset", label: "ทีมบริการลูกค้า", desc: "ตอบไว ดูแลเหมือนครอบครัว" },
];

export function FacilityGallery() {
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
