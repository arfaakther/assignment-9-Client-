import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { db } from "@/lib/mongodb";
import { verifyAdmin } from "@/lib/admin-auth";

const validRoles = ["user", "owner", "admin"];

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await verifyAdmin();

if (!admin.authorized) return admin.response;

if (!admin.user) {
  return NextResponse.json(
    { message: "Admin authentication required" },
    { status: 401 }
  );
}
    const { id } = await params;
    const body = await request.json();

    const update: Record<string, unknown> = {};

    if (body.role !== undefined) {
      if (!validRoles.includes(body.role)) {
        return NextResponse.json(
          { message: "Invalid role" },
          { status: 400 }
        );
      }

      if (id === admin.user.id && body.role !== "admin") {
        return NextResponse.json(
          { message: "You cannot remove your own admin role" },
          { status: 400 }
        );
      }

      update.role = body.role;
    }

    if (body.status !== undefined) {
      if (!["active", "suspended"].includes(body.status)) {
        return NextResponse.json(
          { message: "Invalid account status" },
          { status: 400 }
        );
      }

      if (id === admin.user.id && body.status === "suspended") {
        return NextResponse.json(
          { message: "You cannot suspend your own account" },
          { status: 400 }
        );
      }

      update.status = body.status;
    }

    if (!Object.keys(update).length) {
      return NextResponse.json(
        { message: "Nothing to update" },
        { status: 400 }
      );
    }

    const result = await db.collection("user").updateOne(
      { _id: new ObjectId(id) },
      { $set: update }
    );

    if (!result.matchedCount) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "User updated successfully",
    });
  } catch (error) {
    console.error("Update user error:", error);

    return NextResponse.json(
      { message: "Failed to update user" },
      { status: 500 }
    );
  }
}