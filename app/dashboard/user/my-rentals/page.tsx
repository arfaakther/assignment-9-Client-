
import { CalendarDays } from "lucide-react"

const bookings: {
  id: string
  equipment: string
  startDate: string
  endDate: string
  bookingDate: string
  amount: number
  paymentStatus: string
  bookingStatus: string
}[] = []

export default function MyRentalsPage() {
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
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <tr key={booking.id} className="border-b border-[#eee9e3]">
                  <td className="px-4 py-4 font-semibold text-ink">
                    {booking.equipment}
                  </td>
                  <td className="px-4 py-4 text-ink-muted">{booking.startDate}</td>
                  <td className="px-4 py-4 text-ink-muted">{booking.endDate}</td>
                  <td className="px-4 py-4 text-ink-muted">{booking.bookingDate}</td>
                  <td className="px-4 py-4 font-semibold text-ink">
                    ৳{booking.amount}
                  </td>
                  <td className="px-4 py-4">
                    <span className="rounded-full bg-[#eaf3df] px-3 py-1 text-xs font-semibold text-[#456b25]">
                      {booking.paymentStatus}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="rounded-full bg-[#f6f1df] px-3 py-1 text-xs font-semibold text-[#92702a]">
                      {booking.bookingStatus}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-4 py-16 text-center">
                  <CalendarDays className="mx-auto text-[#8b9b7a]" size={34} />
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
