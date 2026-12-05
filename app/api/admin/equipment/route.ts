import { NextResponse } from "next/server";
import { db } from "@/lib/mongodb";
import { verifyAdmin } from "@/lib/admin-auth";

export async function GET() {
  try {
    const admin = await verifyAdmin();

    if (!admin.authorized) return admin.response;

    const equipment = await db.collection("equipments")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(
      equipment.map((item) => ({
        ...item,
        _id: item._id.toString(),
      }))
    );
  } catch (error) {
    console.error("Equipment error:", error);

    return NextResponse.json(
      { message: "Failed to fetch equipment" },
      { status: 500 }
    );
  }
}