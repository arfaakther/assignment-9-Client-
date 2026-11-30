import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { db } from "@/lib/mongodb";
import { verifyAdmin } from "@/lib/admin-auth";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await verifyAdmin();

    if (!admin.authorized) return admin.response;

    const { id } = await params;
    const body = await request.json();

    const update: Record<string, unknown> = {};

    if (body.bookingStatus !== undefined) {
      if (
        !["pending", "confirmed", "active", "completed", "cancelled", "rejected"].includes(
          body.bookingStatus
        )
      ) {
        return NextResponse.json(
          { message: "Invalid booking status" },
          { status: 400 }
        );
      }

      update.bookingStatus = body.bookingStatus;
    }

    if (body.paymentStatus !== undefined) {
      if (!["pending", "paid", "failed", "refunded"].includes(body.paymentStatus)) {
        return NextResponse.json(
          { message: "Invalid payment status" },
          { status: 400 }
        );
      }

      update.paymentStatus = body.paymentStatus;
    }

    if (!Object.keys(update).length) {
      return NextResponse.json(
        { message: "Nothing to update" },
        { status: 400 }
      );
    }

    update.updatedAt = new Date();

    const result = await db.collection("rentals").updateOne(
      { _id: new ObjectId(id) },
      { $set: update }
    );

    if (!result.matchedCount) {
      return NextResponse.json(
        { message: "Rental not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Rental updated successfully",
    });
  } catch (error) {
    console.error("Update rental error:", error);

    return NextResponse.json(
      { message: "Failed to update rental" },
      { status: 500 }
    );
  }
}