import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function verifyAdmin() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return {
      authorized: false,
      response: NextResponse.json(
        { message: "Unauthorized. Please login." },
        { status: 401 }
      ),
    };
  }

  if (session.user.role !== "admin") {
    return {
      authorized: false,
      response: NextResponse.json(
        { message: "Admin access required." },
        { status: 403 }
      ),
    };
  }

  return {
    authorized: true,
    user: session.user,
  };
}