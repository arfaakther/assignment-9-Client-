
import { NextResponse } from "next/server"
import { headers } from "next/headers"
import { auth } from "@/lib/auth"

export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    })

    if (!session) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      )
    }

    const response = await fetch(
      `${process.env.BACKEND_URL}/favorites/${session.user.id}`,
      {
        method: "GET",
        headers: {
          "x-internal-secret": process.env.INTERNAL_API_SECRET!,
          "x-user-id": session.user.id,
          "x-user-role": session.user.role || "user",
          "x-user-name": session.user.name || "",
          "x-user-email": session.user.email || "",
        },
        cache: "no-store",
      }
    )

    const data = await response.json()

    return NextResponse.json(data, {
      status: response.status,
    })
  } catch (error) {
    console.error("Favorites API error:", error)

    return NextResponse.json(
      { message: "Failed to load favorites" },
      { status: 500 }
    )
  }
}
