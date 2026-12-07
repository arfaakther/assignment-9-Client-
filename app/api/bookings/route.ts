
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

// Create a booking and get Stripe Checkout URL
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
        "x-user-role": user.role || "user",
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
  method: "GET",
  headers: {
    "x-internal-secret": INTERNAL_API_SECRET,
    "x-user-id": user.id,
    "x-user-role": user.role || "user",
    "x-user-email": user.email || "",
    "x-user-name": user.name || "",
  },
  cache: "no-store",
});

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

// Verify Stripe payment after returning from Checkout

export async function PATCH(request: Request) {
  try {
    const user = await getAuthenticatedUser();

    if (!user) {
      return NextResponse.json(
        { message: "Please log in to verify your payment." },
        { status: 401 }
      );
    }

    if (!BACKEND_URL || !INTERNAL_API_SECRET) {
      return NextResponse.json(
        { message: "Payment service is not configured." },
        { status: 500 }
      );
    }

    const { session_id } = await request.json();

    if (!session_id) {
      return NextResponse.json(
        { message: "Payment session ID is required." },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BACKEND_URL}/bookings/verify-payment?session_id=${encodeURIComponent(session_id)}`,
      {
        method: "GET",
        headers: {
          "x-internal-secret": INTERNAL_API_SECRET,
          "x-user-id": user.id,
          "x-user-role": user.role || "user",
          "x-user-email": user.email || "",
          "x-user-name": user.name || "",
        },
        cache: "no-store",
      }
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Verify payment error:", error);

    return NextResponse.json(
      { message: "Failed to verify payment." },
      { status: 500 }
    );
  }
}

