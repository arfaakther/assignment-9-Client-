
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  Package,
  ShieldCheck,
  CalendarDays,
  User,
  Loader2,
  Heart,
  CheckCircle,
  X,
} from "lucide-react";

import { useAuth } from "@/components/auth-provider";

type Equipment = {
  _id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  rentalPrice: number;
  rentalType: string;
  location: string;
  availableQuantity: number;
  condition?: string;
  brand?: string;
  model?: string;
  terms?: string;
  ownerName?: string;
  ownerEmail?: string;
  ownerImage?: string;
  createdAt?: string;
};

const API_URL = "https://gearloop-server-two.vercel.app";

export default function EquipmentDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();

  const id = params.id as string;

  const [equipment, setEquipment] = useState<Equipment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Favorites
  const [favoriteId, setFavoriteId] = useState("");
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [favoriteMessage, setFavoriteMessage] = useState("");

  // Booking
  const [bookingOpen, setBookingOpen] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [contactNumber, setContactNumber] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");
  const [bookingSubmitting, setBookingSubmitting] = useState(false);

  const today = new Date().toLocaleDateString("en-CA");

  // Fetch equipment and favorites
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [equipmentResponse, favoritesResponse] = await Promise.all([
          fetch(`${API_URL}/equipments/${id}`),
          fetch(`${API_URL}/favorites/${user.id}`),
        ]);

        if (!equipmentResponse.ok) {
          throw new Error(
            equipmentResponse.status === 404
              ? "Equipment not found."
              : "Failed to load equipment."
          );
        }

        const equipmentData = await equipmentResponse.json();
        setEquipment(equipmentData);

        if (favoritesResponse.ok) {
          const favoritesData = await favoritesResponse.json();

          const savedEquipment = favoritesData.find(
            (item: Equipment & { favoriteId: string }) =>
              item._id === id
          );

          setFavoriteId(savedEquipment?.favoriteId || "");
        }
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

    if (id && user.id) {
      fetchData();
    }
  }, [id, user, authLoading, router]);

  // Add or remove favorite
  const handleFavorite = async () => {
    if (!user) {
      router.push("/login");
      return;
    }

    try {
      setFavoriteLoading(true);
      setFavoriteMessage("");

      if (favoriteId) {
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

        setFavoriteId("");
        setFavoriteMessage("Removed from favorites.");
      } else {
        const response = await fetch(`${API_URL}/favorites`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId: user.id,
            equipmentId: id,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to add favorite.");
        }

        const favoritesResponse = await fetch(
          `${API_URL}/favorites/${user.id}`
        );

        if (favoritesResponse.ok) {
          const favoritesData = await favoritesResponse.json();

          const savedEquipment = favoritesData.find(
            (item: Equipment & { favoriteId: string }) =>
              item._id === id
          );

          setFavoriteId(savedEquipment?.favoriteId || "");
        }

        setFavoriteMessage("Added to favorites!");
      }
    } catch (error) {
      setFavoriteMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setFavoriteLoading(false);
    }
  };

  // Rental calculation
  const rentalDays =
    startDate && endDate
      ? Math.max(
          0,
          Math.ceil(
            (new Date(`${endDate}T00:00:00`).getTime() -
              new Date(`${startDate}T00:00:00`).getTime()) /
              (1000 * 60 * 60 * 24)
          ) + 1
        )
      : 0;

  const rentalType = equipment?.rentalType?.toLowerCase() || "day";

  let rentalUnits = rentalDays;

  if (rentalType.includes("week")) {
    rentalUnits = Math.ceil(rentalDays / 7);
  } else if (rentalType.includes("month")) {
    rentalUnits = Math.ceil(rentalDays / 30);
  }

  const totalPrice =
    equipment && rentalUnits > 0
      ? equipment.rentalPrice * rentalUnits * quantity
      : 0;

  // Open booking modal
  const openBooking = () => {
    setBookingError("");
    setBookingMessage("");
    setBookingOpen(true);
  };

  // Booking form validation
 

const handleBookingSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  setBookingError("");
  setBookingMessage("");

  if (!startDate || !endDate) {
    setBookingError("Please select your rental dates.");
    return;
  }

  if (startDate < today) {
    setBookingError("Start date cannot be in the past.");
    return;
  }

  if (endDate < startDate) {
    setBookingError("End date must be after the start date.");
    return;
  }

  if (
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > equipment!.availableQuantity
  ) {
    setBookingError("Please enter a valid quantity.");
    return;
  }

  if (!contactNumber.trim() || !deliveryAddress.trim()) {
    setBookingError(
      "Please provide your contact number and delivery address."
    );
    return;
  }

  try {
    setBookingSubmitting(true);

    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        equipmentId: equipment!._id,
        startDate,
        endDate,
        quantity,
        contactNumber,
        deliveryAddress,
        notes,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to create booking.");
    }

    if (!data.checkoutUrl) {
      throw new Error("Payment link was not received.");
    }

    // Redirect to Stripe Checkout
    window.location.href = data.checkoutUrl;

  } catch (error) {
    setBookingError(
      error instanceof Error
        ? error.message
        : "Something went wrong."
    );

    setBookingSubmitting(false);
  }
};



  if (authLoading || loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#faf7f3]">
        <Loader2 className="animate-spin text-[#668b36]" size={38} />
      </main>
    );
  }

  if (!user) {
    return null;
  }

  if (error || !equipment) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#faf7f3] px-5">
        <div className="max-w-md rounded-2xl border border-[#e7e1db] bg-white p-8 text-center">
          <Package className="mx-auto mb-4 text-[#84936d]" size={42} />

          <h2 className="text-xl font-bold text-[#26382b]">
            {error || "Equipment not found"}
          </h2>

          <p className="mt-2 text-sm text-[#737d72]">
            This equipment may have been removed or is no longer available.
          </p>

          <Link
            href="/equipments"
            className="mt-6 inline-flex rounded-full bg-[#26382b] px-6 py-3 text-sm font-bold text-white hover:bg-[#3c5742]"
          >
            Browse Equipment
          </Link>
        </div>
      </main>
    );
  }

  const isAvailable = equipment.availableQuantity > 0;

  return (
    <main className="min-h-screen bg-[#faf7f3] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/equipments"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#737d72] transition hover:text-[#668b36]"
        >
          <ArrowLeft size={18} />
          Back to Equipment
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Equipment Image */}
          <div className="overflow-hidden rounded-3xl border border-[#e7e1db] bg-white">
            <div className="relative h-[300px] sm:h-[450px]">
              {equipment.image ? (
                <img
                  src={equipment.image}
                  alt={equipment.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Package size={65} className="text-[#a0aa98]" />
                </div>
              )}

              <span
                className={`absolute left-5 top-5 rounded-full px-4 py-2 text-xs font-bold ${
                  isAvailable
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {isAvailable ? "Available" : "Unavailable"}
              </span>
            </div>
          </div>

          {/* Information */}
          <div className="flex flex-col">
            <span className="w-fit rounded-full bg-[#eaf3df] px-4 py-2 text-xs font-bold text-[#55752a]">
              {equipment.category}
            </span>

            <h1 className="mt-5 text-3xl font-black text-[#26382b] sm:text-4xl">
              {equipment.name}
            </h1>

            <div className="mt-4 flex items-center gap-2 text-sm text-[#737d72]">
              <MapPin size={18} />
              {equipment.location}
            </div>

            {/* Price */}
            <div className="mt-7 rounded-2xl border border-[#e7e1db] bg-white p-5">
              <p className="text-sm text-[#737d72]">Rental Price</p>

              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-black text-[#26382b]">
                  ৳{equipment.rentalPrice}
                </span>

                <span className="text-sm font-medium text-[#737d72]">
                  / {equipment.rentalType}
                </span>
              </div>
            </div>

            {/* Availability */}
            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white p-4">
              <Package className="text-[#668b36]" size={22} />

              <div>
                <p className="text-sm font-bold text-[#26382b]">
                  Available Quantity
                </p>

                <p className="mt-1 text-sm text-[#737d72]">
                  {equipment.availableQuantity} units available
                </p>
              </div>
            </div>

            {/* Extra Information */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              {equipment.condition && (
                <div className="rounded-xl border border-[#e7e1db] bg-white p-4">
                  <p className="text-xs text-[#737d72]">Condition</p>
                  <p className="mt-1 font-bold text-[#26382b]">
                    {equipment.condition}
                  </p>
                </div>
              )}

              {equipment.brand && (
                <div className="rounded-xl border border-[#e7e1db] bg-white p-4">
                  <p className="text-xs text-[#737d72]">Brand</p>
                  <p className="mt-1 font-bold text-[#26382b]">
                    {equipment.brand}
                  </p>
                </div>
              )}

              {equipment.model && (
                <div className="rounded-xl border border-[#e7e1db] bg-white p-4">
                  <p className="text-xs text-[#737d72]">Model</p>
                  <p className="mt-1 font-bold text-[#26382b]">
                    {equipment.model}
                  </p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-7 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleFavorite}
                disabled={favoriteLoading}
                className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-3 font-bold transition disabled:cursor-not-allowed disabled:opacity-60 ${
                  favoriteId
                    ? "border-red-200 bg-red-50 text-red-600"
                    : "border-[#dce8d2] bg-white text-[#55752a] hover:bg-[#eaf3df]"
                }`}
              >
                {favoriteLoading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Heart
                    size={18}
                    fill={favoriteId ? "currentColor" : "none"}
                  />
                )}

                {favoriteLoading
                  ? "Please wait..."
                  : favoriteId
                    ? "Remove Favorite"
                    : "Add to Favorites"}
              </button>

              <button
                type="button"
                onClick={openBooking}
                disabled={!isAvailable}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#26382b] px-4 py-3 font-bold text-white transition hover:bg-[#3c5742] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <CalendarDays size={18} />
                Book Now
              </button>
            </div>

            {favoriteMessage && (
              <p className="mt-3 text-sm text-[#668b36]">
                {favoriteMessage}
              </p>
            )}
          </div>
        </div>

        {/* Description */}
        <section className="mt-10 rounded-3xl border border-[#e7e1db] bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-[#26382b]">
            Equipment Description
          </h2>

          <p className="mt-4 whitespace-pre-line text-sm leading-8 text-[#737d72]">
            {equipment.description || "No description available."}
          </p>
        </section>

        {/* Owner Information */}
        <section className="mt-6 rounded-3xl border border-[#e7e1db] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <User className="text-[#668b36]" size={23} />
            <h2 className="text-2xl font-bold text-[#26382b]">
              Owner Information
            </h2>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            {equipment.ownerImage ? (
              <img
                src={equipment.ownerImage}
                alt={equipment.ownerName || "Equipment owner"}
                className="size-14 rounded-full object-cover"
              />
            ) : (
              <div className="grid size-14 place-items-center rounded-full bg-[#eaf3df]">
                <User className="text-[#55752a]" size={25} />
              </div>
            )}

            <div>
              <p className="font-bold text-[#26382b]">
                {equipment.ownerName || "Equipment Owner"}
              </p>

              {equipment.ownerEmail && (
                <p className="mt-1 text-sm text-[#737d72]">
                  {equipment.ownerEmail}
                </p>
              )}

              <div className="mt-1 flex items-center gap-1 text-xs font-medium text-[#668b36]">
                <ShieldCheck size={14} />
                Listed Equipment Owner
              </div>
            </div>
          </div>
        </section>

        {/* Rental Terms */}
        <section className="mt-6 rounded-3xl border border-[#e7e1db] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <CheckCircle className="text-[#668b36]" size={23} />
            <h2 className="text-2xl font-bold text-[#26382b]">
              Rental Terms & Conditions
            </h2>
          </div>

          <p className="mt-4 whitespace-pre-line text-sm leading-8 text-[#737d72]">
            {equipment.terms || "No rental terms have been provided."}
          </p>
        </section>
      </div>

      
      {/* Booking Modal */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
          <div className="relative flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-white shadow-xl">

            {/* Modal Header - Always Visible */}
            <div className="sticky top-0 z-20 flex shrink-0 items-center justify-between border-b border-[#eee9e3] bg-white px-5 py-4 sm:px-7">
              <div>
                <h2 className="text-xl font-black text-[#26382b] sm:text-2xl">
                  Book Equipment
                </h2>
                <p className="mt-1 text-xs text-[#737d72] sm:text-sm">
                  Enter your rental details below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setBookingOpen(false)}
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#faf7f3] text-[#26382b] transition hover:bg-[#e7e1db]"
                aria-label="Close booking form"
              >
                <X size={22} />
              </button>
            </div>

            {/* Scrollable Form Content */}
            <div className="overflow-y-auto overscroll-contain px-5 py-5 sm:px-7">
              {/* Equipment Summary */}
              <div className="mb-5 flex items-center gap-3 rounded-2xl bg-[#faf7f3] p-3 sm:gap-4 sm:p-4">
                {equipment.image && (
                  <img
                    src={equipment.image}
                    alt={equipment.name}
                    className="size-14 shrink-0 rounded-xl object-cover sm:size-16"
                  />
                )}

                <div className="min-w-0">
                  <h3 className="truncate font-bold text-[#26382b]">
                    {equipment.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#737d72]">
                    ৳{equipment.rentalPrice} / {equipment.rentalType}
                  </p>
                  <p className="mt-1 text-xs text-[#668b36]">
                    {equipment.availableQuantity} units available
                  </p>
                </div>
              </div>

              <form onSubmit={handleBookingSubmit} className="space-y-4">
                {/* Rental Dates */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#26382b]">
                      Start Date
                    </label>
                    <input
                      type="date"
                      min={today}
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      required
                      className="w-full rounded-xl border border-[#e7e1db] bg-white px-3 py-2.5 text-sm text-[#26382b] outline-none focus:border-[#668b36]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#26382b]">
                      End Date
                    </label>
                    <input
                      type="date"
                      min={startDate || today}
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      required
                      className="w-full rounded-xl border border-[#e7e1db] bg-white px-3 py-2.5 text-sm text-[#26382b] outline-none focus:border-[#668b36]"
                    />
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#26382b]">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={equipment.availableQuantity}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    required
                    className="w-full rounded-xl border border-[#e7e1db] bg-white px-3 py-2.5 text-sm text-[#26382b] outline-none focus:border-[#668b36]"
                  />
                  <p className="mt-1 text-xs text-[#737d72]">
                    Maximum {equipment.availableQuantity} units.
                  </p>
                </div>

                {/* Contact Number */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#26382b]">
                    Contact Number
                  </label>
                  <input
                    type="tel"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="Enter your phone number"
                    required
                    className="w-full rounded-xl border border-[#e7e1db] bg-white px-3 py-2.5 text-sm text-[#26382b] outline-none focus:border-[#668b36]"
                  />
                </div>

                {/* Delivery Address */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#26382b]">
                    Delivery Address
                  </label>
                  <textarea
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Enter your complete delivery address"
                    rows={2}
                    required
                    className="w-full resize-none rounded-xl border border-[#e7e1db] bg-white px-3 py-2.5 text-sm text-[#26382b] outline-none focus:border-[#668b36]"
                  />
                </div>

                {/* Additional Notes */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#26382b]">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any special instructions?"
                    rows={2}
                    className="w-full resize-none rounded-xl border border-[#e7e1db] bg-white px-3 py-2.5 text-sm text-[#26382b] outline-none focus:border-[#668b36]"
                  />
                </div>

                {/* Price Summary */}
                <div className="rounded-2xl border border-[#dce8d2] bg-[#f5f9ef] p-3 sm:p-4">
                  <div className="flex justify-between text-sm text-[#737d72]">
                    <span>Rental Duration</span>
                    <span>{rentalDays} days</span>
                  </div>

                  <div className="mt-2 flex justify-between text-sm text-[#737d72]">
                    <span>Quantity</span>
                    <span>{quantity} units</span>
                  </div>

                  <div className="mt-2 flex justify-between text-sm text-[#737d72]">
                    <span>Rental Units</span>
                    <span>{rentalUnits}</span>
                  </div>

                  <div className="my-3 border-t border-[#dce8d2]" />

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#26382b]">
                      Estimated Total
                    </span>
                    <span className="text-xl font-black text-[#55752a] sm:text-2xl">
                      ৳{totalPrice.toLocaleString("en-BD")}
                    </span>
                  </div>
                </div>

                {/* Error */}
                {bookingError && (
                  <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                    {bookingError}
                  </p>
                )}

                {/* Success */}
                {bookingMessage && (
                  <p className="rounded-xl bg-green-50 p-3 text-sm text-green-700">
                    {bookingMessage}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={bookingSubmitting}
                  className="w-full rounded-full bg-[#26382b] px-6 py-3 font-bold text-white transition hover:bg-[#3c5742] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {bookingSubmitting
  ? "Redirecting to Payment..."
  : "Confirm Booking"}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}
