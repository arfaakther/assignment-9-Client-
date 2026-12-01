
"use client"

import { useEffect, useState } from "react"
import { CalendarDays } from "lucide-react"

type Booking = {
  _id: string
  equipmentName?: string
  equipmentTitle?: string
  equipment?: string
  startDate: string
  endDate: string
  createdAt: string
  totalPrice?: number
  totalAmount?: number
  paymentStatus?: string
  status?: string
  bookingStatus?: string
}

export default function MyRentalsPage() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch("/api/bookings", {
          cache: "no-store",
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || "Failed to load rentals.")
        }

        setBookings(Array.isArray(data) ? data : data.bookings || [])
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        )
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [])

  const formatDate = (date: string) => {
    if (!date) return "—"

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  }

  const getStatusStyle = (status: string) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return "bg-[#eaf3df] text-[#456b25]"
      case "cancelled":
      case "rejected":
        return "bg-red-100 text-red-700"
      default:
        return "bg-[#f6f1df] text-[#92702a]"
    }
  }

  return (
    <div className="rounded-2xl border border-[#e7e1db] bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-ink">My Rentals</h2>
        <p className="mt-1 text-sm text-ink-muted">
          View and manage your equipment rental bookings.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#eee9e3] bg-[#faf7f3] text-ink-muted">
              <th className="px-4 py-4 font-semibold">Equipment Name</th>
              <th className="px-4 py-4 font-semibold">Rental Start</th>
              <th className="px-4 py-4 font-semibold">Rental End</th>
              <th className="px-4 py-4 font-semibold">Booking Date</th>
              <th className="px-4 py-4 font-semibold">Total Amount</th>
              <th className="px-4 py-4 font-semibold">Payment</th>
              <th className="px-4 py-4 font-semibold">Booking Status</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-16 text-center text-ink-muted">
                  Loading your rentals...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={7} className="px-4 py-16 text-center text-red-600">
                  {error}
                </td>
              </tr>
            ) : bookings.length > 0 ? (
              bookings.map((booking) => {
                const status = booking.bookingStatus || booking.status || "pending"

                return (
                  <tr key={booking._id} className="border-b border-[#eee9e3]">
                    <td className="px-4 py-4 font-semibold text-ink">
                      {booking.equipmentName ||
                        booking.equipmentTitle ||
                        booking.equipment ||
                        "Equipment"}
                    </td>

                    <td className="px-4 py-4 text-ink-muted">
                      {formatDate(booking.startDate)}
                    </td>

                    <td className="px-4 py-4 text-ink-muted">
                      {formatDate(booking.endDate)}
                    </td>

                    <td className="px-4 py-4 text-ink-muted">
                      {formatDate(booking.createdAt)}
                    </td>

                    <td className="px-4 py-4 font-semibold text-ink">
                      ৳{booking.totalPrice ?? booking.totalAmount ?? 0}
                    </td>

                    <td className="px-4 py-4">
                      <span className="rounded-full bg-[#eaf3df] px-3 py-1 text-xs font-semibold text-[#456b25]">
                        {booking.paymentStatus || "Unpaid"}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(status)}`}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                )
              })
            ) : (
              <tr>
                <td colSpan={7} className="px-4 py-16 text-center">
                  <CalendarDays
                    className="mx-auto text-[#8b9b7a]"
                    size={34}
                  />
                  <p className="mt-3 font-semibold text-ink">
                    No rentals found
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">
                    Your equipment bookings will appear here.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

