import { AdminCustomer, AdminOrder } from "./types";

export const adminOrders: AdminOrder[] = [
  { id: "SC26718-4821", customer: "นภา สดใส", date: "18 ก.ค. 2569", items: 3, total: 2870, status: "จัดส่งสำเร็จ", payment: "พร้อมเพย์ / QR" },
  { id: "SC26718-3390", customer: "ธนกร วงศ์ไพศาล", date: "18 ก.ค. 2569", items: 1, total: 1490, status: "กำลังจัดส่ง", payment: "บัตรเครดิต" },
  { id: "SC26717-9012", customer: "อารีย์ พงษ์เจริญ", date: "17 ก.ค. 2569", items: 2, total: 1340, status: "กำลังจัดส่ง", payment: "โอนเงิน" },
  { id: "SC26717-2205", customer: "สมหญิง จันทร์เพ็ญ", date: "17 ก.ค. 2569", items: 4, total: 3960, status: "รอดำเนินการ", payment: "พร้อมเพย์ / QR" },
  { id: "SC26716-6634", customer: "วีระ กิตติชัย", date: "16 ก.ค. 2569", items: 1, total: 990, status: "จัดส่งสำเร็จ", payment: "บัตรเครดิต" },
  { id: "SC26716-1187", customer: "ปิยะ นาคสุข", date: "16 ก.ค. 2569", items: 2, total: 780, status: "จัดส่งสำเร็จ", payment: "โอนเงิน" },
  { id: "SC26715-7748", customer: "กมลชนก อ่อนละมัย", date: "15 ก.ค. 2569", items: 1, total: 350, status: "ยกเลิก", payment: "พร้อมเพย์ / QR" },
  { id: "SC26715-3321", customer: "รัตนา มีสุข", date: "15 ก.ค. 2569", items: 5, total: 4250, status: "จัดส่งสำเร็จ", payment: "บัตรเครดิต" },
  { id: "SC26714-5560", customer: "ศิริชัย บุญมาก", date: "14 ก.ค. 2569", items: 2, total: 1880, status: "จัดส่งสำเร็จ", payment: "โอนเงิน" },
  { id: "SC26714-9987", customer: "ดวงใจ ทองสุข", date: "14 ก.ค. 2569", items: 1, total: 890, status: "กำลังจัดส่ง", payment: "พร้อมเพย์ / QR" },
];

export const adminCustomers: AdminCustomer[] = [
  { id: "C-1001", name: "นภา สดใส", email: "napa.s@example.com", phone: "081-234-5678", orders: 14, totalSpent: 24800, joined: "ม.ค. 2568", tier: "สมาชิกทอง" },
  { id: "C-1002", name: "ธนกร วงศ์ไพศาล", email: "thanakorn.w@example.com", phone: "082-345-6789", orders: 6, totalSpent: 9200, joined: "มี.ค. 2568", tier: "สมาชิกเงิน" },
  { id: "C-1003", name: "อารีย์ พงษ์เจริญ", email: "aree.p@example.com", phone: "083-456-7890", orders: 3, totalSpent: 4100, joined: "พ.ค. 2568", tier: "สมาชิกทั่วไป" },
  { id: "C-1004", name: "สมหญิง จันทร์เพ็ญ", email: "somying.j@example.com", phone: "084-567-8901", orders: 21, totalSpent: 41250, joined: "ธ.ค. 2567", tier: "สมาชิกทอง" },
  { id: "C-1005", name: "วีระ กิตติชัย", email: "weera.k@example.com", phone: "085-678-9012", orders: 2, totalSpent: 1980, joined: "มิ.ย. 2569", tier: "สมาชิกทั่วไป" },
  { id: "C-1006", name: "รัตนา มีสุข", email: "rattana.m@example.com", phone: "086-789-0123", orders: 9, totalSpent: 15600, joined: "ก.พ. 2568", tier: "สมาชิกเงิน" },
];

export const adminStats = {
  revenueToday: 8940,
  revenueThisMonth: 214650,
  ordersToday: 12,
  ordersPending: 3,
  newCustomersThisMonth: 38,
  avgOrderValue: 1240,
  lowStockCount: 4,
  revenueTrend: [42, 55, 48, 63, 71, 66, 80, 74, 88, 95, 90, 108],
  monthLabels: ["ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค.", "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค."],
  topProducts: [
    { name: "หม้อทอดไร้น้ำมันอัจฉริยะ 5.5L", sold: 312, revenue: 464880 },
    { name: "กระทะโค้ทติ้งเพชร เซ็ต 3 ใบ", sold: 208, revenue: 205920 },
    { name: "กระติกน้ำสุญญากาศ เก็บความเย็น 24 ชม.", sold: 421, revenue: 147350 },
    { name: "ชุดไขควงอเนกประสงค์ 46 ชิ้น", sold: 267, revenue: 120150 },
    { name: "ไม้ถูพื้นหมุน 360 องศา พร้อมถัง", sold: 233, revenue: 114170 },
  ],
  categoryShare: [
    { name: "ของใช้ในบ้าน", value: 28 },
    { name: "ครัวเรือน", value: 24 },
    { name: "เครื่องใช้ไฟฟ้าขนาดเล็ก", value: 22 },
    { name: "เครื่องมือช่าง", value: 16 },
    { name: "ทำความสะอาด", value: 10 },
  ],
};
