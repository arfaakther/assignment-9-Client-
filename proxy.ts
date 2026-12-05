
import { NextRequest, NextResponse } from "next/server";
import { auth } from "./lib/auth";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check the logged-in user's session
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  // If not logged in, redirect to login
  if (!session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackURL", pathname);

    return NextResponse.redirect(loginUrl);
  }

  const role = session.user.role;

  // Admin-only pages
  if (
    pathname.startsWith("/dashboard/admin") &&
    role !== "admin"
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Owner-only pages
  if (
    pathname.startsWith("/dashboard/owner") &&
    role !== "owner"
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Customer-only pages
  if (
    pathname.startsWith("/dashboard/user") &&
    role !== "user"
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
