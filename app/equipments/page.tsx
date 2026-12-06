
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  Package,
  Loader2,
} from "lucide-react";

type Equipment = {
  _id: string;
  name: string;
  image: string;
  category: string;
  rentalPrice: number;
  rentalType: string;
  location: string;
  availableQuantity: number;
  status: string;
  createdAt: string;
};

const categories = [
  "All",
  "Power Tools",
  "Construction Equipment",
  "Gardening Equipment",
  "Vehicles",
  "Audio & Video",
  "Photography",
  "Home Appliances",
  "Other",
];

export default function EquipmentsPage() {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search and filters
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [rentalType, setRentalType] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [availability, setAvailability] = useState("All");
  const [sort, setSort] = useState("recent");

  // Read category from URL and scroll to top
  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const params = new URLSearchParams(window.location.search);
    const selectedCategory = params.get("category");

    if (selectedCategory && categories.includes(selectedCategory)) {
      setCategory(selectedCategory);
    }
  }, []);

  // Fetch equipment whenever filters change
  useEffect(() => {
    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (search.trim()) {
          params.set("search", search.trim());
        }

        if (category !== "All") {
          params.set("category", category);
        }

        if (rentalType !== "All") {
          params.set("rentalType", rentalType);
        }

        if (minPrice) {
          params.set("minPrice", minPrice);
        }

        if (maxPrice) {
          params.set("maxPrice", maxPrice);
        }

        if (availability !== "All") {
          params.set("availability", availability);
        }

        params.set("sort", sort);

        const response = await fetch(
          `https://gearloop-server-two.vercel.app/equipments?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Could not load equipment.");
        }

        const data = await response.json();
        setEquipment(data);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [
    search,
    category,
    rentalType,
    minPrice,
    maxPrice,
    availability,
    sort,
  ]);

  // Update URL when category changes
  const handleCategoryChange = (value: string) => {
    setCategory(value);

    const params = new URLSearchParams(window.location.search);

    if (value === "All") {
      params.delete("category");
    } else {
      params.set("category", value);
    }

    const query = params.toString();

    window.history.replaceState(
      {},
      "",
      query ? `/equipments?${query}` : "/equipments"
    );
  };

  // Reset all filters
  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setRentalType("All");
    setMinPrice("");
    setMaxPrice("");
    setAvailability("All");
    setSort("recent");

    window.history.replaceState({}, "", "/equipments");
  };

  const inputClass =
    "w-full rounded-xl border border-[#e7e1db] bg-white px-4 py-3 text-sm text-ink outline-none focus:border-[#9dbb70] focus:ring-2 focus:ring-[#eaf3df]";

  return (
    <main className="min-h-screen bg-[#faf7f3] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#668b36]">
            Find what you need
          </p>

          <h1 className="text-3xl font-bold text-[#26382b] sm:text-4xl">
            Explore Equipment
          </h1>

          <p className="mt-2 text-sm text-ink-muted">
            Discover quality equipment available for rent near you.
          </p>
        </div>

        {/* Search */}
        <div className="mb-6 rounded-2xl border border-[#e7e1db] bg-white p-4 sm:p-5">
          <div className="relative">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"
            />

            <input
              type="text"
              placeholder="Search by equipment name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`${inputClass} pl-12`}
            />
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 rounded-2xl border border-[#e7e1db] bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={19} className="text-[#668b36]" />
              <h2 className="font-bold text-[#26382b]">Filters</h2>
            </div>

            <button
              onClick={resetFilters}
              className="text-sm font-semibold text-[#668b36] hover:underline"
            >
              Clear filters
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-ink">
                Equipment Category
              </label>

              <select
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className={inputClass}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* Rental Type */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-ink">
                Rental Type
              </label>

              <select
                value={rentalType}
                onChange={(e) => setRentalType(e.target.value)}
                className={inputClass}
              >
                <option value="All">All Rental Types</option>
                <option value="Daily">Daily</option>
                <option value="Weekly">Weekly</option>
                <option value="Monthly">Monthly</option>
              </select>
            </div>

            {/* Availability */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-ink">
                Availability
              </label>

              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className={inputClass}
              >
                <option value="All">All</option>
                <option value="available">Available</option>
                <option value="unavailable">Unavailable</option>
              </select>
            </div>

            {/* Minimum Price */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-ink">
                Minimum Price (৳)
              </label>

              <input
                type="number"
                min="0"
                placeholder="Minimum price"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Maximum Price */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-ink">
                Maximum Price (৳)
              </label>

              <input
                type="number"
                min="0"
                placeholder="Maximum price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Sorting */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-ink">
                Sort By
              </label>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className={inputClass}
              >
                <option value="recent">Recently Added</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Equipment Heading */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#26382b]">
              Available Equipment
            </h2>

            <p className="mt-1 text-sm text-ink-muted">
              {equipment.length} equipment found
            </p>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-[#668b36]" size={35} />
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && equipment.length === 0 && (
          <div className="rounded-2xl border border-[#e7e1db] bg-white px-5 py-16 text-center">
            <Package size={42} className="mx-auto mb-4 text-[#9ca895]" />

            <h3 className="text-lg font-bold text-[#26382b]">
              No equipment found
            </h3>

            <p className="mt-2 text-sm text-ink-muted">
              Try changing your search or filters.
            </p>

            <button
              onClick={resetFilters}
              className="mt-5 rounded-full bg-[#d7f36a] px-6 py-3 text-sm font-bold text-[#26382b] hover:bg-[#c8e65b]"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Equipment Cards */}
        {!loading && !error && equipment.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {equipment.map((item) => {
              const isAvailable = item.availableQuantity > 0;

              return (
                <div
                  key={item._id}
                  className="overflow-hidden rounded-2xl border border-[#e7e1db] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Image */}
                  <div className="relative h-56 bg-[#f2f0eb]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Package size={45} className="text-[#a0aa98]" />
                      </div>
                    )}

                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#26382b] shadow-sm">
                      {item.category}
                    </span>

                    <span
                      className={`absolute right-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold ${
                        isAvailable
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {isAvailable ? "Available" : "Unavailable"}
                    </span>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <h3 className="line-clamp-1 text-lg font-bold text-[#26382b]">
                      {item.name}
                    </h3>

                    <div className="mt-3 flex items-center gap-2 text-sm text-ink-muted">
                      <MapPin size={16} />
                      <span>{item.location}</span>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <p className="text-xs text-ink-muted">
                          Rental Price
                        </p>

                        <p className="mt-1 text-xl font-bold text-[#26382b]">
                          ৳{item.rentalPrice}
                          <span className="text-sm font-medium text-ink-muted">
                            /{item.rentalType}
                          </span>
                        </p>
                      </div>

                      <span className="rounded-full bg-[#eaf3df] px-3 py-1.5 text-xs font-semibold text-[#526e35]">
                        {item.rentalType}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#eee9e3] pt-4">
                      <p className="text-xs text-ink-muted">
                        {isAvailable
                          ? `${item.availableQuantity} available`
                          : "Currently unavailable"}
                      </p>
                    </div>

                    <Link
                      href={`/equipments/${item._id}`}
                      className="mt-4 block w-full rounded-full bg-[#26382b] px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-[#3c5742]"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

