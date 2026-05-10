// middleware.ts — root of project, next to package.json
// Protects routes requiring auth. Uses a "ms_user" cookie.
// Replace with NextAuth.js in production.

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PROTECTED = ["/account", "/orders", "/cart/checkout"];
const GUEST_ONLY = ["/auth/login", "/auth/register"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoggedIn = Boolean(request.cookies.get("ms_user")?.value);

  if (isLoggedIn && GUEST_ONLY.some((r) => pathname.startsWith(r))) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (!isLoggedIn && PROTECTED.some((r) => pathname.startsWith(r))) {
    const url = new URL("/auth/login", request.url);
    url.searchParams.set("redirect", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/account/:path*",
    "/orders/:path*",
    "/cart/checkout",
    "/auth/login",
    "/auth/register",
  ],
};
