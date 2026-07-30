import createMiddleware from "next-intl/middleware";
import { routing } from "./src/i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Run on everything except /admin, Next internals, API routes, generated
  // metadata images (they live outside [locale]), and files with an extension.
  matcher: ["/((?!api|admin|_next|opengraph-image|icon|apple-icon|.*\\..*).*)"],
};
