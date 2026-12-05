
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const BACKEND_URL = process.env.BACKEND_URL;
const INTERNAL_API_SECRET = process.env.INTERNAL_API_SECRET;

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { message: "Please log in first." },
        { status: 401 }
      );
    }

    if (!BACKEND_URL || !INTERNAL_API_SECRET) {
      return NextResponse.json(
        { message: "Server is not configured." },
        { status: 500 }
      );
    }

    const { id } = await context.params;
    const body = await request.json();

    if (!["confirmed", "rejected"].includes(body.status)) {
      return NextResponse.json(
        { message: "Invalid booking status." },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BACKEND_URL}/owner/rentals/${id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-internal-secret": INTERNAL_API_SECRET,
          "x-user-id": session.user.id,
          "x-user-role": session.user.role || "user",
        },
        body: JSON.stringify({
          status: body.status,
        }),
        cache: "no-store",
      }
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Update owner rental API error:", error);

    return NextResponse.json(
      { message: "Failed to update booking." },
      { status: 500 }
    );
  }
}
