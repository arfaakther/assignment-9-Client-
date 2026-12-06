
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const BACKEND_URL = process.env.BACKEND_URL;
const INTERNAL_API_SECRET = process.env.INTERNAL_API_SECRET;

async function getOwnerSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return { error: "Please log in first.", status: 401 };
  }

  if (session.user.role !== "owner") {
    return { error: "Only owners can access this page.", status: 403 };
  }

  return { user: session.user };
}

function getBackendHeaders(user: {
  id: string;
  name: string;
  email: string;
 role?: string | null;
}) {
  return {
    "x-internal-secret": INTERNAL_API_SECRET!,
    "x-user-id": user.id,
    "x-user-role": user.role || "user",
    "x-user-name": user.name || "",
    "x-user-email": user.email || "",
  };
}

// GET: Fetch logged-in owner's equipment
export async function GET() {
  try {
    const result = await getOwnerSession();

    if ("error" in result) {
      return NextResponse.json(
        { message: result.error },
        { status: result.status }
      );
    }

    if (!BACKEND_URL || !INTERNAL_API_SECRET) {
      return NextResponse.json(
        { message: "Server is not configured." },
        { status: 500 }
      );
    }

    const response = await fetch(
      `${BACKEND_URL}/owner/equipment`,
      {
        headers: getBackendHeaders(result.user),
        cache: "no-store",
      }
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Fetch owner equipment error:", error);

    return NextResponse.json(
      { message: "Failed to fetch equipment." },
      { status: 500 }
    );
  }
}

// POST: Add new equipment
export async function POST(request: Request) {
  try {
    const result = await getOwnerSession();

    if ("error" in result) {
      return NextResponse.json(
        { message: result.error },
        { status: result.status }
      );
    }

    if (!BACKEND_URL || !INTERNAL_API_SECRET) {
      return NextResponse.json(
        { message: "Server is not configured." },
        { status: 500 }
      );
    }

    const equipmentData = await request.json();

    const response = await fetch(`${BACKEND_URL}/equipments`, {
      method: "POST",
      headers: {
        ...getBackendHeaders(result.user),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(equipmentData),
      cache: "no-store",
    });

    const responseText = await response.text();

    let data;

    try {
      data = JSON.parse(responseText);
    } catch {
      console.error("Invalid backend response:", responseText);

      return NextResponse.json(
        {
          message: "Express backend returned an invalid response.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Add equipment error:", error);

    return NextResponse.json(
      { message: "Failed to add equipment." },
      { status: 500 }
    );
  }
}
