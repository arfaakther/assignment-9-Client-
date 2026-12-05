
import { NextResponse } from "next/server";
import { db } from "@/lib/mongodb";
import { verifyAdmin } from "@/lib/admin-auth";

export async function GET() {
  try {
    const admin = await verifyAdmin();

    if (!admin.authorized) return admin.response;

    const rentals = await db.collection("bookings")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(
      rentals.map((rental) => ({
        ...rental,
        _id: rental._id.toString(),
      }))
    );
  } catch (error) {
    console.error("Admin rentals error:", error);

    return NextResponse.json(
      { message: "Failed to fetch rentals." },
      { status: 500 }
    );
  }
}
