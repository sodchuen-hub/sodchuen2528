import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// เว็บนี้ไม่ได้ใช้ ISR/revalidate จึงไม่ต้องต่อ incremental cache (R2/KV)
// ถ้าวันหลังเพิ่มหน้าแบบ revalidate ค่อยเติม incrementalCache ที่นี่
export default defineCloudflareConfig();
