
"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

type Rental = {
  _id: string;
  userName?: string;
  userEmail?: string;
  ownerName?: string;
  ownerEmail?: string;
  equipmentName?: string;
  startDate?: string;
  endDate?: string;
  totalPrice?: number;
  paymentStatus?: string;
  status?: string;
};

export default function AllRentalsPage() {
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);

  const fetchRentals = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/admin/rentals");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load rentals");
      }

      setRentals(data);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRentals();
  }, []);

  const updateRental = async (
    id: string,
    field: "bookingStatus" | "paymentStatus",
    value: string
  ) => {
    try {
      setSavingId(id);
      setMessage("");

      const response = await fetch(`/api/admin/rentals/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: value }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      setMessage(data.message);
      await fetchRentals();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Update failed");
    } finally {
      setSavingId(null);
    }
  };

  const filteredRentals = rentals.filter((rental) => {
    const searchText = [
      rental.userName,
      rental.userEmail,
      rental.ownerName,
      rental.ownerEmail,
      rental.equipmentName,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchText.includes(search.toLowerCase());
  });

  return (
    <div>
      <p className="text-sm font-semibold text-[#8b9589]">ADMINISTRATION</p>

      <h1 className="mt-2 text-3xl font-black text-[#26382b]">
        All Rentals
      </h1>

      <p className="mt-2 text-sm text-[#737d72]">
        Monitor bookings, customers, owners, and rental payments.
      </p>

      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total Rentals", value: rentals.length },
          {
            label: "Pending Bookings",
            value: rentals.filter((r) => r.status === "pending").length,
          },
          {
            label: "Paid Rentals",
            value: rentals.filter((r) => r.paymentStatus === "paid").length,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[#e7e1db] bg-white p-5"
          >
            <p className="text-sm text-[#737d72]">{item.label}</p>
            <h2 className="mt-2 text-3xl font-black text-[#26382b]">
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      <div className="mt-7 rounded-3xl border border-[#e7e1db] bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-[#26382b]">
              Rental Records
            </h2>
            <p className="mt-1 text-sm text-[#737d72]">
              View and manage all rental bookings.
            </p>
          </div>

          
        </div>

        {message && (
          <p className="mt-4 rounded-xl bg-[#eaf3df] p-3 text-sm text-[#26382b]">
            {message}
          </p>
        )}

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[1150px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#e7e1db] text-[#737d72]">
                <th className="px-4 py-4">Customer</th>
                <th className="px-4 py-4">Owner</th>
                <th className="px-4 py-4">Equipment</th>
                <th className="px-4 py-4">Duration</th>
                <th className="px-4 py-4">Amount</th>
                <th className="px-4 py-4">Payment</th>
                <th className="px-4 py-4">Booking</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[#737d72]">
                    Loading rentals...
                  </td>
                </tr>
              ) : filteredRentals.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[#737d72]">
                    No rental records found.
                  </td>
                </tr>
              ) : (
                filteredRentals.map((rental) => (
                  <tr
                    key={rental._id}
                    className="border-b border-[#e7e1db] last:border-0"
                  >
                    <td className="px-4 py-4">
                      <p className="font-bold text-[#26382b]">
                        {rental.userName || "—"}
                      </p>
                      <p className="mt-1 text-xs text-[#8b9589]">
                        {rental.userEmail || ""}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <p className="font-semibold text-[#26382b]">
                        {rental.ownerName || "—"}
                      </p>
                      <p className="mt-1 text-xs text-[#8b9589]">
                        {rental.ownerEmail || ""}
                      </p>
                    </td>

                    <td className="px-4 py-4 font-semibold text-[#26382b]">
                      {rental.equipmentName || "—"}
                    </td>

                    <td className="px-4 py-4 text-[#737d72]">
                      {rental.startDate && rental.endDate
                        ? `${new Date(rental.startDate).toLocaleDateString()} – ${new Date(rental.endDate).toLocaleDateString()}`
                        : "—"}
                    </td>

                    <td className="px-4 py-4 font-bold text-[#26382b]">
                      ৳{rental.totalPrice ?? 0}
                    </td>

                    <td className="px-4 py-4">
                      <select
                        value={rental.paymentStatus || "pending"}
                        disabled={savingId === rental._id}
                        onChange={(e) =>
                          updateRental(
                            rental._id,
                            "paymentStatus",
                            e.target.value
                          )
                        }
                        className="rounded-lg border border-[#e7e1db] bg-[#faf7f3] px-3 py-2 text-xs text-[#26382b] outline-none focus:border-[#26382b]"
                      >
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="failed">Failed</option>
                        <option value="refunded">Refunded</option>
                      </select>
                    </td>

                    <td className="px-4 py-4">
                      <select
                        value={rental.status || "pending"}
                        disabled={savingId === rental._id}
                        onChange={(e) =>
                          updateRental(
                            rental._id,
                            "bookingStatus",
                            e.target.value
                          )
                        }
                        className="rounded-lg border border-[#e7e1db] bg-[#faf7f3] px-3 py-2 text-xs text-[#26382b] outline-none focus:border-[#26382b]"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="active">Active</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

