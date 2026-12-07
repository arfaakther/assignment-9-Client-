
import { NextRequest, NextResponse } from "next/server";
import { auth } from "./lib/auth";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      console.log("Dashboard proxy: No session found");

      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackURL", pathname);

      return NextResponse.redirect(loginUrl);
    }

    console.log("Dashboard proxy: Session found", {
      role: session.user.role,
    });

    const role = session.user.role || "user";

    if (
      pathname.startsWith("/dashboard/admin") &&
      role !== "admin"
    ) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    if (
      pathname.startsWith("/dashboard/owner") &&
      role !== "owner"
    ) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    if (
      pathname.startsWith("/dashboard/user") &&
      role !== "user"
    ) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    return NextResponse.next();
  } catch (error) {
    console.error("Dashboard proxy error:", error);

    return NextResponse.json(
      { message: "Unable to verify your session." },
      { status: 500 }
    );
  }
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
