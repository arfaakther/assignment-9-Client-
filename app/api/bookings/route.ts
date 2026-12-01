
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const BACKEND_URL = process.env.BACKEND_URL;
const INTERNAL_API_SECRET = process.env.INTERNAL_API_SECRET;

async function getAuthenticatedUser() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return null;
  }

  return session.user;
}

// Create a booking
export async function POST(request: Request) {
  try {
    const user = await getAuthenticatedUser();

    if (!user) {
      return NextResponse.json(
        { message: "Please log in to book equipment." },
        { status: 401 }
      );
    }

    if (!BACKEND_URL || !INTERNAL_API_SECRET) {
      return NextResponse.json(
        { message: "Booking service is not configured." },
        { status: 500 }
      );
    }

    const bookingData = await request.json();

    const response = await fetch(`${BACKEND_URL}/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-internal-secret": INTERNAL_API_SECRET,
        "x-user-id": user.id,
        "x-user-email": user.email || "",
        "x-user-name": user.name || "",
      },
      body: JSON.stringify(bookingData),
      cache: "no-store",
    });

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Create booking error:", error);

    return NextResponse.json(
      { message: "Failed to create booking." },
      { status: 500 }
    );
  }
}

// Get the logged-in customer's bookings
export async function GET() {
  try {
    const user = await getAuthenticatedUser();

    if (!user) {
      return NextResponse.json(
        { message: "Please log in to view your bookings." },
        { status: 401 }
      );
    }

    if (!BACKEND_URL || !INTERNAL_API_SECRET) {
      return NextResponse.json(
        { message: "Booking service is not configured." },
        { status: 500 }
      );
    }

    const response = await fetch(`${BACKEND_URL}/bookings/my-bookings`, {
      headers: {
        "x-internal-secret": INTERNAL_API_SECRET,
        "x-user-id": user.id,
      },
      cache: "no-store",
    });
console.log(
  "Next.js secret exists:",
  !!process.env.INTERNAL_API_SECRET
);
    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Fetch bookings error:", error);

    return NextResponse.json(
      { message: "Failed to fetch bookings." },
      { status: 500 }
    );
  }
}
