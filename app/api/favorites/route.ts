
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const BACKEND_URL = process.env.BACKEND_URL;
const INTERNAL_API_SECRET = process.env.INTERNAL_API_SECRET;

// GET: Load favorites
export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      );
    }

    const response = await fetch(
      `${BACKEND_URL}/favorites`,
      {
        method: "GET",
        headers: {
          "x-internal-secret": INTERNAL_API_SECRET!,
          "x-user-id": session.user.id,
          "x-user-role": session.user.role || "user",
          "x-user-name": session.user.name || "",
          "x-user-email": session.user.email || "",
        },
        cache: "no-store",
      }
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Favorites API error:", error);

    return NextResponse.json(
      { message: "Failed to load favorites" },
      { status: 500 }
    );
  }
}

// POST: Add favorite
export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const response = await fetch(`${BACKEND_URL}/favorites`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-internal-secret": INTERNAL_API_SECRET!,
        "x-user-id": session.user.id,
        "x-user-role": session.user.role || "user",
        "x-user-name": session.user.name || "",
        "x-user-email": session.user.email || "",
      },
      body: JSON.stringify({
        equipmentId: body.equipmentId,
      }),
    });

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Add favorite API error:", error);

    return NextResponse.json(
      { message: "Failed to add favorite" },
      { status: 500 }
    );
  }
}
