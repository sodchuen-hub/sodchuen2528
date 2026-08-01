import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "@/i18n/routing";
import { ADMIN_COOKIE, ADMIN_LOGIN_PATH, verifySessionToken } from "@/lib/admin-auth";

const intlMiddleware = createMiddleware(routing);

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // The dashboard is not localized — it gets a password gate instead.
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (pathname === ADMIN_LOGIN_PATH) return NextResponse.next();

    const token = request.cookies.get(ADMIN_COOKIE)?.value;
    if (await verifySessionToken(token)) return NextResponse.next();

    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = ADMIN_LOGIN_PATH;
    loginUrl.search = pathname === "/admin" ? "" : `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(loginUrl);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: [
    // Localized site: everything except /admin, Next internals, API routes, generated
    // metadata images (they live outside [locale]), and files with an extension.
    "/((?!api|admin|_next|opengraph-image|icon|apple-icon|.*\\..*).*)",
    // Dashboard: guarded by the password gate above.
    "/admin",
    "/admin/:path*",
  ],
};
