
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

export default function EquipmentDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();

  const id = params.id as string;

  const [equipment, setEquipment] = useState<Equipment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Check login and fetch equipment
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    const fetchEquipment = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/equipments/${id}`
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Equipment not found."
              : "Failed to load equipment."
          );
        }

        const data = await response.json();
        setEquipment(data);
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

    if (id) {
      fetchEquipment();
    }
  }, [id, user, authLoading, router]);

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

        {/* Back Button */}
        <Link
          href="/equipments"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#737d72] transition hover:text-[#668b36]"
        >
          <ArrowLeft size={18} />
          Back to Equipment
        </Link>

        {/* Equipment Details */}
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
              <p className="text-sm text-[#737d72]">
                Rental Price
              </p>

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

            {/* Buttons - functionality comes in next steps */}
            <div className="mt-7 grid grid-cols-2 gap-3">
              <button
                type="button"
                disabled
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#dce8d2] bg-white px-4 py-3 font-bold text-[#55752a] opacity-60"
                title="Favorites functionality will be added next"
              >
                <Heart size={18} />
                Add to Favorites
              </button>

              <button
                type="button"
                disabled={!isAvailable}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#26382b] px-4 py-3 font-bold text-white transition hover:bg-[#3c5742] disabled:cursor-not-allowed disabled:opacity-50"
                title="Booking functionality will be added next"
              >
                <CalendarDays size={18} />
                Book Now
              </button>
            </div>

            <p className="mt-3 text-xs text-[#84936d]">
              Favorites and booking will be connected in the next steps.
            </p>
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
    </main>
  );
}
