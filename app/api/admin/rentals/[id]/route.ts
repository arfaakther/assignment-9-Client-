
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

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid rental ID." },
        { status: 400 }
      );
    }

    const body = await request.json();
    const update: Record<string, unknown> = {};

    if (body.bookingStatus !== undefined) {
      const allowedStatuses = [
        "pending",
        "confirmed",
        "active",
        "completed",
        "cancelled",
        "rejected",
      ];

      if (!allowedStatuses.includes(body.bookingStatus)) {
        return NextResponse.json(
          { message: "Invalid booking status." },
          { status: 400 }
        );
      }

      update.status = body.bookingStatus;
    }

    if (body.paymentStatus !== undefined) {
      const allowedPayments = [
        "pending",
        "paid",
        "failed",
        "refunded",
      ];

      if (!allowedPayments.includes(body.paymentStatus)) {
        return NextResponse.json(
          { message: "Invalid payment status." },
          { status: 400 }
        );
      }

      update.paymentStatus = body.paymentStatus;
    }

    if (!Object.keys(update).length) {
      return NextResponse.json(
        { message: "Nothing to update." },
        { status: 400 }
      );
    }

    update.updatedAt = new Date();

    const result = await db.collection("bookings").updateOne(
      { _id: new ObjectId(id) },
      { $set: update }
    );

    if (!result.matchedCount) {
      return NextResponse.json(
        { message: "Rental not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Rental updated successfully.",
    });
  } catch (error) {
    console.error("Update rental error:", error);

    return NextResponse.json(
      { message: "Failed to update rental." },
      { status: 500 }
    );
  }
} 
