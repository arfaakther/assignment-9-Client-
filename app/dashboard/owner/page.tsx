
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Package,
  CalendarCheck,
  Wallet,
  Plus,
  ArrowRight,
  Clock,
  Loader2,
} from "lucide-react"

type Equipment = {
  _id: string
  name: string
}

type Rental = {
  _id: string
  customer?: {
    name?: string
  }
  equipment?: {
    name?: string
  }
  equipmentName?: string
  startDate: string
  endDate: string
  totalAmount?: number
  totalPrice?: number
  paymentStatus?: string
  bookingStatus?: string
  status?: string
}

export default function OwnerDashboardPage() {
  const [rentals, setRentals] = useState<Rental[]>([])
  const [equipmentCount, setEquipmentCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [rentalResponse, equipmentResponse] = await Promise.all([
          fetch("/api/owners/rentals", { cache: "no-store" }),
          fetch("/api/owners/equipment", { cache: "no-store" }),
        ])

        if (rentalResponse.ok) {
          const data = await rentalResponse.json()
          setRentals(data.rentals || [])
        }

        if (equipmentResponse.ok) {
          const data = await equipmentResponse.json()
          const equipment: Equipment[] = data.equipment || []
          setEquipmentCount(equipment.length)
        }
      } catch (error) {
        console.error("Owner dashboard error:", error)
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  const totalEarnings = rentals
    .filter(
      (rental) => rental.paymentStatus?.toLowerCase() === "paid"
    )
    .reduce(
      (total, rental) =>
        total + Number(rental.totalAmount ?? rental.totalPrice ?? 0),
      0
    )

  const stats = [
    {
      label: "Total Equipment",
      value: equipmentCount.toString(),
      icon: Package,
    },
    {
      label: "Total Rentals",
      value: rentals.length.toString(),
      icon: CalendarCheck,
    },
    {
      label: "Total Earnings",
      value: `৳${totalEarnings.toLocaleString("en-BD")}`,
      icon: Wallet,
    },
  ]

  const recentRentals = rentals.slice(0, 3)

  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-[#26382b] p-6 text-white sm:p-8">
        <p className="text-sm font-medium text-[#d7f36a]">
          YOUR EQUIPMENT BUSINESS
        </p>

        <h2 className="mt-3 max-w-xl text-2xl font-bold sm:text-3xl">
          Turn your equipment into an opportunity.
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
          List your equipment, manage rental requests, and grow your business
          with Gearloop.
        </p>

        <Link
          href="/dashboard/owner/add-equipment"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d7f36a] px-5 py-3 text-sm font-bold text-[#26382b] transition hover:bg-[#c8e65b]"
        >
          <Plus size={17} /> Add Equipment
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-2xl border border-[#e7e1db] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-ink-muted">
                {label}
              </p>

              <span className="grid size-10 place-items-center rounded-xl bg-[#eaf3df] text-[#55752a]">
                <Icon size={19} />
              </span>
            </div>

            <p className="mt-5 text-3xl font-bold text-ink">
              {loading ? (
                <Loader2 className="animate-spin" size={25} />
              ) : (
                value
              )}
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#e7e1db] bg-white p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-ink">
              Recent Rental Requests
            </h3>

            <Link
              href="/dashboard/owner/rentals"
              className="text-sm font-semibold text-[#668b36] hover:underline"
            >
              View all
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="animate-spin text-[#668b36]" />
            </div>
          ) : recentRentals.length === 0 ? (
            <div className="mt-5 rounded-xl bg-[#faf7f3] px-4 py-10 text-center">
              <Clock className="mx-auto text-[#8b9b7a]" size={30} />

              <p className="mt-3 font-semibold text-ink">
                No rental requests yet
              </p>

              <p className="mt-1 text-sm text-ink-muted">
                Customer rental requests will appear here.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {recentRentals.map((rental) => (
                <div
                  key={rental._id}
                  className="rounded-xl bg-[#faf7f3] p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-ink">
                        {rental.equipment?.name ||
                          rental.equipmentName ||
                          "Equipment"}
                      </p>

                      <p className="mt-1 text-xs text-ink-muted">
                        {rental.customer?.name || "Customer"}
                      </p>
                    </div>

                    <span className="rounded-full bg-[#eaf3df] px-3 py-1 text-xs font-semibold capitalize text-[#456b25]">
                      {rental.bookingStatus || rental.status || "Pending"}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-ink-muted">
                    {rental.startDate} to {rental.endDate}
                  </p>

                  <p className="mt-2 text-sm font-bold text-[#55752a]">
                    ৳{Number(
                      rental.totalAmount ?? rental.totalPrice ?? 0
                    ).toLocaleString("en-BD")}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#e7e1db] bg-white p-5">
          <h3 className="font-bold text-ink">Quick Actions</h3>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link
              href="/dashboard/owner/add-equipment"
              className="rounded-xl border border-[#e7e1db] p-4 text-center text-sm font-semibold text-ink hover:border-[#a8c875] hover:bg-[#f7faef]"
            >
              <Plus className="mx-auto mb-2 text-[#668b36]" />
              Add Equipment
            </Link>

            <Link
              href="/dashboard/owner/my-equipment"
              className="rounded-xl border border-[#e7e1db] p-4 text-center text-sm font-semibold text-ink hover:border-[#a8c875] hover:bg-[#f7faef]"
            >
              <Package className="mx-auto mb-2 text-[#668b36]" />
              My Equipment
            </Link>

            <Link
              href="/dashboard/owner/rentals"
              className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-[#eaf3df] p-4 text-sm font-semibold text-[#456b25] hover:bg-[#dfeccd]"
            >
              Manage Rental Requests <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

