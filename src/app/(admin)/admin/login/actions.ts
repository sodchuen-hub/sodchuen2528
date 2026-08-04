"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  ADMIN_LOGIN_PATH,
  SESSION_MAX_AGE_SECONDS,
  createSessionToken,
  isAdminAuthConfigured,
  safeAdminRedirect,
  verifyPassword,
} from "@/lib/admin-auth";

export type LoginState = { error: string | null };

export async function loginAction(_previous: LoginState, formData: FormData): Promise<LoginState> {
  if (!isAdminAuthConfigured()) {
    return { error: "ยังไม่ได้ตั้งค่า ADMIN_PASSWORD บนเซิร์ฟเวอร์ กรุณาตั้งค่าก่อนเข้าใช้งาน" };
  }

  const password = String(formData.get("password") ?? "");
  if (!password) return { error: "กรุณากรอกรหัสผ่าน" };

  if (!(await verifyPassword(password))) {
    // Slow failed attempts down a little so the password can't be brute-forced quickly.
    await new Promise((resolve) => setTimeout(resolve, 700));
    return { error: "รหัสผ่านไม่ถูกต้อง" };
  }

  const token = await createSessionToken();
  if (!token) return { error: "ตั้งค่าเซสชันไม่สำเร็จ กรุณาตรวจสอบ ADMIN_SESSION_SECRET" };

  const store = await cookies();
  store.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });

  redirect(safeAdminRedirect(String(formData.get("next") ?? "")));
}

export async function logoutAction() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect(ADMIN_LOGIN_PATH);
}
