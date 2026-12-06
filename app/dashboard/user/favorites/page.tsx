
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, Trash2, ExternalLink, Loader2 } from "lucide-react";
import { useAuth } from "@/components/auth-provider";

type Favorite = {
  _id: string;
  favoriteId: string;
  name: string;
  category: string;
  rentalPrice: number;
  rentalType: string;
  image: string;
};

const API_URL = "https://gearloop-server-two.vercel.app";

export default function FavoritesPage() {
  const { user, isLoading: authLoading } = useAuth();

  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState("");
  const [error, setError] = useState("");

  // Fetch favorites from MongoDB
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      setLoading(false);
      return;
    }

    const fetchFavorites = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/favorites/${user.id}`
        );

        if (!response.ok) {
          throw new Error("Failed to load favorites.");
        }

        const data = await response.json();
        setFavorites(data);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [user, authLoading]);

  // Remove favorite from MongoDB
  const removeFavorite = async (favoriteId: string) => {
    if (!user) return;

    try {
      setRemovingId(favoriteId);
      setError("");

      const response = await fetch(
        `${API_URL}/favorites/${favoriteId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId: user.id,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to remove favorite.");
      }

      setFavorites((current) =>
        current.filter((item) => item.favoriteId !== favoriteId)
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to remove favorite."
      );
    } finally {
      setRemovingId("");
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <Loader2 className="animate-spin text-[#668b36]" size={35} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="rounded-2xl border border-[#e7e1db] bg-white p-10 text-center">
        <Heart className="mx-auto text-[#8b9b7a]" size={34} />
        <p className="mt-3 font-semibold text-ink">
          Please log in to view your favorites.
        </p>
        <Link
          href="/login"
          className="mt-4 inline-flex rounded-full bg-[#d7f36a] px-5 py-2.5 text-sm font-bold text-[#26382b]"
        >
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#e7e1db] bg-white p-5 sm:p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-ink">My Favorites</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Equipment you've saved for later.
        </p>
      </div>

      {error && (
        <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#eee9e3] bg-[#faf7f3] text-ink-muted">
              <th className="px-4 py-4 font-semibold">Equipment</th>
              <th className="px-4 py-4 font-semibold">Category</th>
              <th className="px-4 py-4 font-semibold">Price</th>
              <th className="px-4 py-4 font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {favorites.length > 0 ? (
              favorites.map((item) => (
                <tr key={item.favoriteId} className="border-b border-[#eee9e3]">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="size-12 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="size-12 rounded-lg bg-[#faf7f3]" />
                      )}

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
                    <span className="text-xs font-normal text-ink-muted">
                      {" "}/ {item.rentalType}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/equipments/${item._id}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#eaf3df] px-3 py-2 text-xs font-semibold text-[#456b25] hover:bg-[#dfeccd]"
                      >
                        <ExternalLink size={14} />
                        View
                      </Link>

                      <button
                        type="button"
                        onClick={() => removeFavorite(item.favoriteId)}
                        disabled={removingId === item.favoriteId}
                        className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-500 hover:bg-red-100 disabled:opacity-50"
                      >
                        {removingId === item.favoriteId ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          <Trash2 size={14} />
                        )}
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
                    href="/equipments"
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
  );
}
