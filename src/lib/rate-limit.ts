/**
 * ตัวจำกัดจำนวนคำขอแบบง่าย เก็บใน memory ของ instance เดียว
 *
 * บน Vercel แต่ละ instance มีหน่วยความจำของตัวเอง จึงกันได้แค่การยิงซ้ำจาก IP เดิม
 * ในช่วงสั้น ๆ เท่านั้น ไม่ใช่การป้องกันระดับ production เต็มรูปแบบ
 * (ถ้าต้องการจริงจังให้ใช้ Vercel Firewall หรือ Upstash Redis)
 */

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

export function rateLimit(key: string, limit: number, windowMs: number): { allowed: boolean; retryAfter: number } {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now >= bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    if (buckets.size > 5000) pruneExpired(now);
    return { allowed: true, retryAfter: 0 };
  }

  if (bucket.count >= limit) {
    return { allowed: false, retryAfter: Math.ceil((bucket.resetAt - now) / 1000) };
  }

  bucket.count += 1;
  return { allowed: true, retryAfter: 0 };
}

function pruneExpired(now: number) {
  for (const [key, bucket] of buckets) {
    if (now >= bucket.resetAt) buckets.delete(key);
  }
}

/** IP ของผู้ส่งคำขอ ใช้ header ที่ Vercel ใส่ให้ */
export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}
