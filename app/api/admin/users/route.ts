import { NextResponse } from "next/server";
import { db } from "@/lib/mongodb";
import { verifyAdmin } from "@/lib/admin-auth";

export async function GET() {
  try {
    const admin = await verifyAdmin();

    if (!admin.authorized) return admin.response;

    const users = await db.collection("user")
      .find({})
      .project({
        name: 1,
        email: 1,
        role: 1,
        createdAt: 1,
        image: 1,
        status: 1,
      })
      .sort({ createdAt: -1 })
      .toArray();

    const formattedUsers = users.map((user) => ({
      ...user,
      _id: user._id.toString(),
    }));

    return NextResponse.json(formattedUsers);
  } catch (error) {
    console.error("Admin users error:", error);

    return NextResponse.json(
      { message: "Failed to fetch users" },
      { status: 500 }
    );
  }
}