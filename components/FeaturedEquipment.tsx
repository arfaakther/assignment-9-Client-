
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, ArrowRight, Package } from "lucide-react";
import { useAuth } from "@/components/auth-provider";

type Equipment = {
  _id: string;
  name: string;
  category: string;
  image?: string;
  location: string;
  rentalPrice: number;
  rentalType: string;
  availableQuantity: number;
};

export function FeaturedEquipment() {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        const response = await fetch(
          "https://gearloop-server-two.vercel.app/equipments?limit=6&sort=recent"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch equipment");
        }

        const data = await response.json();
        setEquipment(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchEquipment();
  }, []);

  const handleViewDetails = (id: string) => {
    if (isLoading) return;

    if (!user) {
      router.push("/login");
      return;
    }

    router.push(`/equipments/${id}`);
  };

  return (
    <section className="bg-[#faf7f3] px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#84936d]">
              Handpicked for you
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#26382b] sm:text-4xl">
              Featured Equipment
            </h2>

            <p className="mt-3 max-w-xl text-[#737d72]">
              Explore quality equipment available for your next project.
            </p>
          </div>

          <button
            onClick={() => router.push("/equipments")}
            className="flex items-center gap-2 font-bold text-[#26382b] hover:text-[#718b3e]"
          >
            View All Equipment <ArrowRight size={18} />
          </button>
        </div>

        {loading ? (
          <div className="py-16 text-center text-[#737d72]">
            Loading equipment...
          </div>
        ) : equipment.length === 0 ? (
          <div className="rounded-2xl border border-[#e7e1db] bg-white py-16 text-center">
            <Package className="mx-auto mb-3 text-[#84936d]" size={36} />
            <p className="font-semibold text-[#26382b]">
              No featured equipment available yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {equipment.map((item) => (
              <div
                key={item._id}
                className="overflow-hidden rounded-3xl border border-[#e7e1db] bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-56 bg-[#f0ede7]">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Package size={42} className="text-[#a5ad9e]" />
                    </div>
                  )}

                  <span className="absolute left-4 top-4 rounded-full bg-[#eaf3df] px-3 py-1 text-xs font-bold text-[#365536]">
                    {item.category}
                  </span>

                  <span
                    className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${
                      item.availableQuantity > 0
                        ? "bg-white text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {item.availableQuantity > 0
                      ? "Available"
                      : "Unavailable"}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#26382b]">
                    {item.name}
                  </h3>

                  <p className="mt-2 flex items-center gap-1.5 text-sm text-[#737d72]">
                    <MapPin size={15} />
                    {item.location}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#eee9e2] pt-4">
                    <div>
                      <p className="text-xs text-[#8b9589]">
                        Rental Price
                      </p>

                      <p className="mt-1 text-xl font-black text-[#26382b]">
                        ৳{item.rentalPrice}
                        <span className="text-xs font-medium text-[#737d72]">
                          {" "}/ {item.rentalType}
                        </span>
                      </p>
                    </div>

                    <button
                      onClick={() => handleViewDetails(item._id)}
                      disabled={isLoading}
                      className="rounded-xl bg-[#26382b] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#3b523e] disabled:opacity-50"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
