import Script from "next/script";

/**
 * Cloudflare Web Analytics — ฟรี ไม่จำกัดจำนวน pageview และไม่ใช้คุกกี้
 *
 * รับ token ได้จาก Cloudflare Dashboard → Analytics & Logs → Web Analytics → Add a site
 * แล้วตั้งค่า NEXT_PUBLIC_CF_BEACON_TOKEN ถ้าไม่ตั้ง คอมโพเนนต์นี้จะไม่ render อะไรเลย
 */
export function WebAnalytics() {
  const token = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;
  if (!token) return null;

  return (
    <Script
      defer
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token })}
      strategy="afterInteractive"
    />
  );
}
