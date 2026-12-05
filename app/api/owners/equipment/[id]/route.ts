
import { NextResponse } from "next/server"
import { headers } from "next/headers"
import { auth } from "@/lib/auth"

const BACKEND_URL = process.env.BACKEND_URL
const INTERNAL_API_SECRET = process.env.INTERNAL_API_SECRET

type Context = {
  params: Promise<{ id: string }>
}

async function getUserHeaders() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session?.user) return null

  return {
    "Content-Type": "application/json",
    "x-internal-secret": INTERNAL_API_SECRET || "",
    "x-user-id": session.user.id,
    "x-user-role": session.user.role || "user",
    "x-user-name": session.user.name || "",
    "x-user-email": session.user.email || "",
  }
}

export async function GET(request: Request, { params }: Context) {
  try {
    const { id } = await params
    const userHeaders = await getUserHeaders()

    if (!userHeaders) {
      return NextResponse.json(
        { message: "Please log in first." },
        { status: 401 }
      )
    }

    const response = await fetch(
      `${BACKEND_URL}/owner/equipment/${id}`,
      {
        headers: userHeaders,
        cache: "no-store",
      }
    )

    const data = await response.json()
    return NextResponse.json(data, { status: response.status })
  } catch (error) {
    console.error("Get equipment error:", error)
    return NextResponse.json(
      { message: "Failed to load equipment." },
      { status: 500 }
    )
  }
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    const { id } = await params
    const userHeaders = await getUserHeaders()

    if (!userHeaders) {
      return NextResponse.json(
        { message: "Please log in first." },
        { status: 401 }
      )
    }

    const body = await request.json()

    const response = await fetch(
      `${BACKEND_URL}/owner/equipment/${id}`,
      {
        method: "PATCH",
        headers: userHeaders,
        body: JSON.stringify(body),
      }
    )

    const data = await response.json()
    return NextResponse.json(data, { status: response.status })
  } catch (error) {
    console.error("Update equipment error:", error)
    return NextResponse.json(
      { message: "Failed to update equipment." },
      { status: 500 }
    )
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    const { id } = await params
    const userHeaders = await getUserHeaders()

    if (!userHeaders) {
      return NextResponse.json(
        { message: "Please log in first." },
        { status: 401 }
      )
    }

    const response = await fetch(
      `${BACKEND_URL}/owner/equipment/${id}`,
      {
        method: "DELETE",
        headers: userHeaders,
      }
    )

    const data = await response.json()
    return NextResponse.json(data, { status: response.status })
  } catch (error) {
    console.error("Delete equipment error:", error)
    return NextResponse.json(
      { message: "Failed to delete equipment." },
      { status: 500 }
    )
  }
}
