
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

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

    const user = session.user;

    return NextResponse.json({
      name: user.name || "",
      email: user.email || "",
      image: user.image || "",
      phone: user.phone || "",
      address: user.address || "",
    });
  } catch (error) {
    console.error("Get profile error:", error);

    return NextResponse.json(
      { message: "Failed to load profile." },
      { status: 500 }
    );
  }
}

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

    const { name, image, phone, address } = await request.json();

    if (!name?.trim()) {
      return NextResponse.json(
        { message: "Name is required." },
        { status: 400 }
      );
    }

    await auth.api.updateUser({
      headers: await headers(),
      body: {
        name: name.trim(),
        image: image || "",
        phone: phone || "",
        address: address || "",
      },
    });

    return NextResponse.json({
      message: "Profile updated successfully!",
    });
  } catch (error) {
    console.error("Update profile error:", error);

    return NextResponse.json(
      { message: "Failed to update profile." },
      { status: 500 }
    );
  }
}
