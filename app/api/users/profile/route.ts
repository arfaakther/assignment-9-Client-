
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

// Get customer profile
export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { message: "Please log in first." },
        { status: 401 }
      );
    }

    if (session.user.role !== "user") {
      return NextResponse.json(
        { message: "Only customers can access this profile." },
        { status: 403 }
      );
    }

    return NextResponse.json({
      profile: {
        name: session.user.name || "",
        email: session.user.email || "",
        image: session.user.image || "",
        phone: session.user.phone || "",
        address: session.user.address || "",
        role: session.user.role,
      },
    });
  } catch (error) {
    console.error("Get customer profile error:", error);

    return NextResponse.json(
      { message: "Failed to load customer profile." },
      { status: 500 }
    );
  }
}

// Update customer profile
export async function PATCH(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { message: "Please log in first." },
        { status: 401 }
      );
    }

    if (session.user.role !== "user") {
      return NextResponse.json(
        { message: "Only customers can update this profile." },
        { status: 403 }
      );
    }

    const { name, image, phone, address } = await request.json();

    if (!name?.trim()) {
      return NextResponse.json(
        { message: "Name is required." },
        { status: 400 }
      );
    }

    const updatedUser = await auth.api.updateUser({
      headers: await headers(),
      body: {
        name: name.trim(),
        image: image?.trim() || "",
        phone: phone?.trim() || "",
        address: address?.trim() || "",
      },
    });

    return NextResponse.json({
      message: "Profile updated successfully.",
      profile: updatedUser,
    });
  } catch (error) {
    console.error("Update customer profile error:", error);

    return NextResponse.json(
      { message: "Failed to update customer profile." },
      { status: 500 }
    );
  }
}
