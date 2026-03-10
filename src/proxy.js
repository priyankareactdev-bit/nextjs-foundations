import { NextResponse } from "next/server";

export function proxy(request) {
  console.log("Proxy triggered:", request.nextUrl.pathname);

  const isLoggedIn = false;

  if (!isLoggedIn && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
