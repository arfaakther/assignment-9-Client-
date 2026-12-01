
"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Edit, Trash2, ExternalLink, Package, Loader2 } from "lucide-react"

type Equipment = {
  _id: string
  name: string
  category: string
  rentalPrice: number
  rentalType: string
  availableQuantity: number
  image: string
  status: "pending" | "approved" | "rejected"
}

export default function MyEquipmentPage() {
  const router = useRouter()
  const [equipment, setEquipment] = useState<Equipment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const loadEquipment = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/owners/equipment", {
        cache: "no-store",
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Could not load equipment.")
      }

      setEquipment(data.equipment || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEquipment()
  }, [])

  const deleteEquipment = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this equipment?"
    )

    if (!confirmed) return

    try {
      const response = await fetch(`/api/owners/equipment/${id}`, {
        method: "DELETE",
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Could not delete equipment.")
      }

      setEquipment((current) => current.filter((item) => item._id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed.")
    }
  }

  const statusStyle: Record<Equipment["status"], string> = {
    pending: "bg-amber-50 text-amber-700",
    approved: "bg-[#eaf3df] text-[#456b25]",
    rejected: "bg-red-50 text-red-600",
  }

  return (
    <div className="rounded-2xl border border-[#e7e1db] bg-white p-5 sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-ink">My Equipment</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Manage your equipment listings.
          </p>
        </div>

        <Link
          href="/owner/add-equipment"
          className="rounded-full bg-[#d7f36a] px-5 py-2.5 text-sm font-bold text-[#26382b] hover:bg-[#c8e65b]"
        >
          + Add Equipment
        </Link>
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
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#eee9e3] bg-[#faf7f3] text-ink-muted">
                <th className="px-4 py-4 font-semibold">Equipment</th>
                <th className="px-4 py-4 font-semibold">Category</th>
                <th className="px-4 py-4 font-semibold">Rental Price</th>
                <th className="px-4 py-4 font-semibold">Quantity</th>
                <th className="px-4 py-4 font-semibold">Status</th>
                <th className="px-4 py-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {equipment.map((item) => (
                <tr key={item._id} className="border-b border-[#eee9e3]">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-12 rounded-lg bg-[#f6f4ef] object-cover"
                      />
                      <span className="font-semibold text-ink">
                        {item.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-ink-muted">
                    {item.category}
                  </td>

                  <td className="px-4 py-4 font-semibold text-ink">
                    ৳{item.rentalPrice}
                    <span className="block text-xs font-normal text-ink-muted">
                      / {item.rentalType}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-ink-muted">
                    {item.availableQuantity}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        statusStyle[item.status] || statusStyle.pending
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/owner/add-equipment?edit=${item._id}`}
                        title="Update"
                        className="grid size-9 place-items-center rounded-lg bg-[#eaf3df] text-[#456b25] hover:bg-[#dfeccd]"
                      >
                        <Edit size={16} />
                      </Link>

                      <Link
                        href={`/equipment/${item._id}`}
                        title="View Details"
                        className="grid size-9 place-items-center rounded-lg bg-[#f6f4ef] text-ink hover:bg-[#eee9e3]"
                      >
                        <ExternalLink size={16} />
                      </Link>

                      <button
                        onClick={() => deleteEquipment(item._id)}
                        title="Delete"
                        className="grid size-9 place-items-center rounded-lg bg-red-50 text-red-500 hover:bg-red-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {equipment.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-16 text-center">
                    <Package
                      className="mx-auto text-[#8b9b7a]"
                      size={34}
                    />
                    <p className="mt-3 font-semibold text-ink">
                      No equipment listed yet
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">
                      Add your first equipment to get started.
                    </p>
                    <Link
                      href="/owner/add-equipment"
                      className="mt-4 inline-flex rounded-full bg-[#d7f36a] px-5 py-2.5 text-sm font-bold text-[#26382b]"
                    >
                      Add Equipment
                    </Link>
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
