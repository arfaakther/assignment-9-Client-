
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
        { message: "Invalid equipment ID" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const update: Record<string, unknown> = {};

    if (body.status !== undefined) {
      if (!["pending", "approved", "rejected"].includes(body.status)) {
        return NextResponse.json(
          { message: "Invalid equipment status" },
          { status: 400 }
        );
      }

      update.status = body.status;
    }

    const allowedFields = [
      "name",
      "description",
      "category",
      "location",
      "rentalPrice",
      "rentalType",
      "availableQuantity",
      "condition",
      "brand",
      "model",
      "image",
      "terms",
    ];

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        update[field] = body[field];
      }
    }

    if (!Object.keys(update).length) {
      return NextResponse.json(
        { message: "Nothing to update" },
        { status: 400 }
      );
    }

    update.updatedAt = new Date();

    const result = await db.collection("equipments").updateOne(
      { _id: new ObjectId(id) },
      { $set: update }
    );

    if (!result.matchedCount) {
      return NextResponse.json(
        { message: "Equipment not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Equipment updated successfully",
    });
  } catch (error) {
    console.error("Update equipment error:", error);

    return NextResponse.json(
      { message: "Failed to update equipment" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await verifyAdmin();

    if (!admin.authorized) return admin.response;

    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid equipment ID" },
        { status: 400 }
      );
    }

    const result = await db.collection("equipments").deleteOne({
      _id: new ObjectId(id),
    });

    if (!result.deletedCount) {
      return NextResponse.json(
        { message: "Equipment not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Equipment deleted successfully",
    });
  } catch (error) {
    console.error("Delete equipment error:", error);

    return NextResponse.json(
      { message: "Failed to delete equipment" },
      { status: 500 }
    );
  }
}
