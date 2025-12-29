import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const auth = request.cookies.get("auth")?.value;
  const { pathname } = request.nextUrl;
  const isAuthRoute = pathname.startsWith("/auth");

  if (auth && isAuthRoute) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (!auth && !isAuthRoute) {
    return NextResponse.redirect(new URL("/auth/sign-in", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
}