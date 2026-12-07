
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const BACKEND_URL = process.env.BACKEND_URL;
const INTERNAL_API_SECRET = process.env.INTERNAL_API_SECRET;

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json(
        { message: "Please login first." },
        { status: 401 }
      );
    }

    if (!BACKEND_URL || !INTERNAL_API_SECRET) {
      return NextResponse.json(
        { message: "Server configuration error." },
        { status: 500 }
      );
    }

    const { id } = await params;

    const response = await fetch(
      `${BACKEND_URL}/favorites/${id}`,
      {
        method: "DELETE",
        headers: {
          "x-internal-secret": INTERNAL_API_SECRET,
          "x-user-id": session.user.id,
          "x-user-role": session.user.role || "user",
          "x-user-name": session.user.name || "",
          "x-user-email": session.user.email || "",
        },
      }
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Remove favorite error:", error);

    return NextResponse.json(
      { message: "Failed to remove favorite." },
      { status: 500 }
    );
  }
}
