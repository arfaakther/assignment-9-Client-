
"use client"

import { useEffect, useState } from "react"
import { CalendarDays, Loader2 } from "lucide-react"

type Rental = {
  _id: string
  customer: {
    name: string
    email: string
    image?: string
  }
  equipment: {
    name: string
    image: string
  }
  startDate: string
  endDate: string
  quantity: number
  totalAmount: number
  paymentStatus: string
  bookingStatus: string
}

export default function OwnerRentalsPage() {
  const [rentals, setRentals] = useState<Rental[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const loadRentals = async () => {
      try {
        const response = await fetch("/api/owners/rentals", {
          cache: "no-store",
        })
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || "Could not load rental requests.")
        }

        setRentals(data.rentals || [])
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Something went wrong."
        )
      } finally {
        setLoading(false)
      }
    }

    loadRentals()
  }, [])

  const badgeClass = (value: string) => {
    const status = value.toLowerCase()

    if (["paid", "confirmed"].includes(status)) {
      return "bg-[#eaf3df] text-[#456b25]"
    }

    if (["cancelled", "rejected", "refunded"].includes(status)) {
      return "bg-red-50 text-red-600"
    }

    return "bg-amber-50 text-amber-700"
  }

  return (
    <div className="rounded-2xl border border-[#e7e1db] bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-ink">Equipment Rentals</h2>
        <p className="mt-1 text-sm text-ink-muted">
          View rental bookings made for your equipment.
        </p>
      </div>

      {error && (
        <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="animate-spin text-[#668b36]" />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#eee9e3] bg-[#faf7f3] text-ink-muted">
                <th className="px-4 py-4 font-semibold">Customer</th>
                <th className="px-4 py-4 font-semibold">Equipment</th>
                <th className="px-4 py-4 font-semibold">Rental Duration</th>
                <th className="px-4 py-4 font-semibold">Quantity</th>
                <th className="px-4 py-4 font-semibold">Booking Amount</th>
                <th className="px-4 py-4 font-semibold">Payment</th>
                <th className="px-4 py-4 font-semibold">Booking Status</th>
              </tr>
            </thead>

            <tbody>
              {rentals.map((rental) => (
                <tr key={rental._id} className="border-b border-[#eee9e3]">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      {rental.customer.image ? (
                        <img
                          src={rental.customer.image}
                          alt={rental.customer.name}
                          className="size-9 rounded-full object-cover"
                        />
                      ) : (
                        <div className="grid size-9 place-items-center rounded-full bg-[#eaf3df] font-bold text-[#55752a]">
                          {rental.customer.name?.charAt(0) || "C"}
                        </div>
                      )}
                      <div>
                        <p className="font-semibold text-ink">
                          {rental.customer.name}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {rental.customer.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <img
                        src={rental.equipment.image}
                        alt={rental.equipment.name}
                        className="size-10 rounded-lg object-cover"
                      />
                      <span className="font-medium text-ink">
                        {rental.equipment.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-ink-muted">
                    <span className="block">{rental.startDate}</span>
                    <span className="text-xs">to {rental.endDate}</span>
                  </td>

                  <td className="px-4 py-4 text-ink-muted">
                    {rental.quantity}
                  </td>

                  <td className="px-4 py-4 font-semibold text-ink">
                    ৳{rental.totalAmount}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${badgeClass(rental.paymentStatus)}`}
                    >
                      {rental.paymentStatus}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${badgeClass(rental.bookingStatus)}`}
                    >
                      {rental.bookingStatus}
                    </span>
                  </td>
                </tr>
              ))}

              {rentals.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-16 text-center">
                    <CalendarDays
                      className="mx-auto text-[#8b9b7a]"
                      size={34}
                    />
                    <p className="mt-3 font-semibold text-ink">
                      No equipment rentals yet
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">
                      Customer bookings for your equipment will appear here.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
