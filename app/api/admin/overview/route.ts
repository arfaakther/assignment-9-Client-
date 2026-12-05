
import { NextResponse } from "next/server";
import { db } from "@/lib/mongodb";
import { verifyAdmin } from "@/lib/admin-auth";

export async function GET() {
  try {
    const admin = await verifyAdmin();

    if (!admin.authorized) return admin.response;

    const users = await db.collection("user").countDocuments();
    const equipment = await db.collection("equipments").countDocuments();
    const rentals = await db.collection("bookings").countDocuments();

    const pendingEquipment = await db
      .collection("equipments")
      .countDocuments({ status: "pending" });

    return NextResponse.json({
      totalUsers: users,
      totalEquipment: equipment,
      totalRentals: rentals,
      pendingEquipment,
    });
  } catch (error) {
    console.error("Admin overview error:", error);

    return NextResponse.json(
      { message: "Failed to load dashboard statistics." },
      { status: 500 }
    );
  }
}