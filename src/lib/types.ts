export type Category = {
  slug: string;
  name: string;
  description: string;
  icon: string; // lucide icon name
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string[];
  specs: { label: string; value: string }[];
  badges?: ("best-seller" | "new" | "sale")[];
  icon: string; // lucide icon name used for the visual tile (fallback when no image)
  image?: string; // path to a real product photo, e.g. "/products/air-fryer-5-5l.jpg"
  images?: string[]; // optional extra photos for the gallery, in display order
  gallery: number; // number of gallery frames to render (icon variants)
  stock: number;
  sku: string;
  reviews: Review[];
  // English translations (optional — falls back to the Thai fields above when missing).
  nameEn?: string;
  shortDescriptionEn?: string;
  descriptionEn?: string[];
  specsEn?: { label: string; value: string }[];
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type OrderStatus = "รอดำเนินการ" | "กำลังจัดส่ง" | "จัดส่งสำเร็จ" | "ยกเลิก";

export type AdminOrder = {
  id: string;
  customer: string;
  date: string;
  items: number;
  total: number;
  status: OrderStatus;
  payment: "บัตรเครดิต" | "พร้อมเพย์ / QR" | "โอนเงิน";
};

export type JobDepartment = "sales" | "marketing" | "service" | "warehouse" | "finance";

export type JobType = "full-time" | "part-time" | "contract" | "internship";

export type JobOpening = {
  slug: string;
  title: string;
  titleEn: string;
  department: JobDepartment;
  type: JobType;
  icon: string; // lucide icon name
  location: string;
  locationEn: string;
  salary: string;
  salaryEn: string;
  openings: number;
  postedAt: string; // ISO date
  featured?: boolean;
  summary: string;
  summaryEn: string;
  responsibilities: string[];
  responsibilitiesEn: string[];
  qualifications: string[];
  qualificationsEn: string[];
  benefits: string[];
  benefitsEn: string[];
};

export type ApplicationStatus = "ใหม่" | "นัดสัมภาษณ์" | "ผ่าน" | "ไม่ผ่าน";

export type ApplicationResume = {
  name: string;
  size: number;
  type: string;
  /** base64 data URL — omitted when the file was too large to keep in browser storage. */
  dataUrl?: string;
};

export type JobApplication = {
  id: string;
  jobSlug: string;
  /** Thai job title captured at submit time so the admin table stays readable. */
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  province: string;
  education: string;
  experience: string;
  expectedSalary: string;
  availableFrom: string;
  portfolio: string;
  coverLetter: string;
  resume: ApplicationResume | null;
  status: ApplicationStatus;
  submittedAt: string; // ISO timestamp
};

export type AdminCustomer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  orders: number;
  totalSpent: number;
  joined: string;
  tier: "สมาชิกทั่วไป" | "สมาชิกเงิน" | "สมาชิกทอง";
};
