import { NextResponse, type NextRequest } from "next/server";
import { readSessionFromRequest } from "@/lib/auth/token";
import { PANEL_ROUTES } from "@/lib/panels";

/**
 * لایهٔ اول محافظت از مسیرها.
 *
 * فقط کوکی را می‌خواند و JWT را امضا/بررسی می‌کند؛ هیچ دسترسی به دیتابیس
 * ندارد چون Middleware روی runtime لبه (edge) اجرا می‌شود.
 * مرجع نهاییٔ مجوزها، گاردهای داخل Route Handler و صفحه‌های سروری است.
 */
export async function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const session = await readSessionFromRequest(req);

  if (!session) {
    const login = new URL("/login", req.url);
    login.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(login);
  }

  const home = PANEL_ROUTES[session.role];
  if (home && !pathname.startsWith(home)) {
    return NextResponse.redirect(new URL(home, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/queue/:path*", "/dashboard/:path*"],
};
