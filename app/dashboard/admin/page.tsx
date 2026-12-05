
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Users,
  Package,
  CalendarCheck,
  Clock,
  ArrowUpRight,
} from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState([
    { label: "Total Users", value: 0, icon: Users },
    { label: "Total Equipment", value: 0, icon: Package },
    { label: "Total Rentals", value: 0, icon: CalendarCheck },
    { label: "Pending Equipment", value: 0, icon: Clock },
  ]);

  useEffect(() => {
    async function loadStats() {
      try {
        const response = await fetch("/api/admin/overview");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load statistics");
        }

        setStats([
          { label: "Total Users", value: data.totalUsers, icon: Users },
          { label: "Total Equipment", value: data.totalEquipment, icon: Package },
          { label: "Total Rentals", value: data.totalRentals, icon: CalendarCheck },
          {
            label: "Pending Equipment",
            value: data.pendingEquipment,
            icon: Clock,
          },
        ]);
      } catch (error) {
        console.error("Dashboard error:", error);
      }
    }

    loadStats();
  }, []);

  return (
    <div>
      <div>
        <p className="text-sm font-semibold text-[#8b9589]">
          ADMINISTRATION
        </p>

        <h1 className="mt-2 text-3xl font-black text-[#26382b]">
          Dashboard Overview
        </h1>

        <p className="mt-2 text-sm text-[#737d72]">
          Manage users, equipment, and rental activities.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-3xl border border-[#e7e1db] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div className="grid size-11 place-items-center rounded-2xl bg-[#eaf3df] text-[#26382b]">
                  <Icon size={21} />
                </div>

                <ArrowUpRight size={18} className="text-[#a4b09f]" />
              </div>

              <p className="mt-5 text-sm text-[#737d72]">
                {stat.label}
              </p>

              <h2 className="mt-1 text-3xl font-black text-[#26382b]">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-3xl bg-[#26382b] p-7 text-white sm:p-9">
        <p className="text-sm text-white/60">GEARLOOP ADMIN</p>

        <h2 className="mt-3 max-w-xl text-2xl font-bold sm:text-3xl">
          Keep your rental marketplace running smoothly.
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
          Review new equipment listings, manage user accounts,
          and monitor rental activities from one place.
        </p>

        <Link
          href="/dashboard/admin/equipment"
          className="mt-6 inline-flex rounded-full bg-[#d7f36a] px-5 py-3 text-sm font-bold text-[#26382b] transition hover:bg-[#c8e65b]"
        >
          Review Equipment
        </Link>
      </div>
    </div>
  );
}
