
"use client"

import Link from "next/link"
import { useState } from "react"
import { Heart, Trash2, ExternalLink } from "lucide-react"

type Favorite = {
  id: string
  name: string
  category: string
  price: number
  image: string
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Favorite[]>([])

  const removeFavorite = (id: string) => {
    setFavorites((current) => current.filter((item) => item.id !== id))
  }

  return (
    <div className="rounded-2xl border border-[#e7e1db] bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-ink">My Favorites</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Equipment you've saved for later.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#eee9e3] bg-[#faf7f3] text-ink-muted">
              <th className="px-4 py-4 font-semibold">Equipment</th>
              <th className="px-4 py-4 font-semibold">Category</th>
              <th className="px-4 py-4 font-semibold">Price / Day</th>
              <th className="px-4 py-4 font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {favorites.length > 0 ? (
              favorites.map((item) => (
                <tr key={item.id} className="border-b border-[#eee9e3]">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-12 rounded-lg object-cover"
                      />
                      <span className="font-semibold text-ink">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-ink-muted">{item.category}</td>
                  <td className="px-4 py-4 font-semibold text-ink">
                    ৳{item.price}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/equipment/${item.id}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#eaf3df] px-3 py-2 text-xs font-semibold text-[#456b25] hover:bg-[#dfeccd]"
                      >
                        <ExternalLink size={14} />
                        View
                      </Link>
                      <button
                        onClick={() => removeFavorite(item.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-500 hover:bg-red-100"
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-4 py-16 text-center">
                  <Heart className="mx-auto text-[#8b9b7a]" size={34} />
                  <p className="mt-3 font-semibold text-ink">
                    No favorite equipment yet
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">
                    Save equipment you like and find it here later.
                  </p>
                  <Link
                    href="/equipment"
                    className="mt-4 inline-flex rounded-full bg-[#d7f36a] px-5 py-2.5 text-sm font-bold text-[#26382b] hover:bg-[#c8e65b]"
                  >
                    Explore Equipment
                  </Link>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
