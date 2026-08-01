/**
 * Password gate for the /admin dashboard.
 *
 * The session is a signed, expiring token kept in an httpOnly cookie. Everything
 * here uses Web Crypto only, so it runs in the Edge middleware as well as in
 * Server Actions. No database and no third-party auth service required.
 *
 * Configure with these environment variables:
 *   ADMIN_PASSWORD        (required) the dashboard password
 *   ADMIN_SESSION_SECRET  (optional) signing key; falls back to ADMIN_PASSWORD,
 *                         which means changing the password logs everyone out
 */

export const ADMIN_COOKIE = "sc_admin_session";
export const ADMIN_LOGIN_PATH = "/admin/login";

/** How long a login lasts before the dashboard asks for the password again. */
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 12; // 12 hours

function getSigningSecret(): string | null {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || null;
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sign(payload: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return toBase64Url(new Uint8Array(signature));
}

/** Compares two strings without leaking their contents through timing. */
export function safeEqual(a: string, b: string): boolean {
  const encoder = new TextEncoder();
  const left = encoder.encode(a);
  const right = encoder.encode(b);
  // Compare a fixed number of bytes so the loop length never depends on the input.
  const length = Math.max(left.length, right.length);
  let diff = left.length ^ right.length;
  for (let i = 0; i < length; i += 1) {
    diff |= (left[i] ?? 0) ^ (right[i] ?? 0);
  }
  return diff === 0;
}

export async function verifyPassword(candidate: string): Promise<boolean> {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  return safeEqual(candidate, expected);
}

/** Builds a `<expiresAt>.<signature>` token valid for SESSION_MAX_AGE_SECONDS. */
export async function createSessionToken(now = Date.now()): Promise<string | null> {
  const secret = getSigningSecret();
  if (!secret) return null;
  const expiresAt = String(now + SESSION_MAX_AGE_SECONDS * 1000);
  return `${expiresAt}.${await sign(expiresAt, secret)}`;
}

export async function verifySessionToken(token: string | undefined | null, now = Date.now()): Promise<boolean> {
  const secret = getSigningSecret();
  if (!secret || !token) return false;

  const separator = token.indexOf(".");
  if (separator < 1) return false;

  const expiresAt = token.slice(0, separator);
  const signature = token.slice(separator + 1);
  if (!/^\d+$/.test(expiresAt)) return false;
  if (Number(expiresAt) <= now) return false;

  return safeEqual(signature, await sign(expiresAt, secret));
}

/** Only allow post-login redirects back into the dashboard itself. */
export function safeAdminRedirect(target: string | null | undefined): string {
  if (!target) return "/admin";
  if (!target.startsWith("/admin")) return "/admin";
  if (target.startsWith("//")) return "/admin";
  if (target === ADMIN_LOGIN_PATH) return "/admin";
  return target;
}
