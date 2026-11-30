"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import {
  LayoutDashboard,
  Users,
  Package,
  CalendarCheck,
  UserRound,
  LogOut,
} from "lucide-react";

const links = [
  {
    label: "Overview",
    href: "/dashboard/admin",
    icon: LayoutDashboard,
  },
  {
    label: "All Users",
    href: "/dashboard/admin/users",
    icon: Users,
  },
  {
    label: "All Equipment",
    href: "/dashboard/admin/equipment",
    icon: Package,
  },
  {
    label: "All Rentals",
    href: "/dashboard/admin/rentals",
    icon: CalendarCheck,
  },
  {
    label: "My Profile",
    href: "/dashboard/admin/profile",
    icon: UserRound,
  },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
const { user, isLoading } = useAuth();
  return (
    <div className="min-h-screen bg-[#faf7f3]">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 px-4 py-6 lg:flex-row lg:px-8">
        <aside className="w-full shrink-0 rounded-3xl border border-[#e7e1db] bg-white p-5 lg:sticky lg:top-6 lg:h-[calc(100vh-48px)] lg:w-64">
          <Link
            href="/"
            className="text-2xl font-black tracking-tight text-[#26382b]"
          >
            Gearloop<span className="text-[#a4c84b]">.</span>
          </Link>

          <div className="mt-8 rounded-2xl bg-[#26382b] p-4 text-white">
            <p className="text-xs text-white/60">Dashboard</p>
            <h2 className="mt-1 text-lg font-bold">{user?.name}</h2>
            <p className="text-xs text-white/60">{user?.email}</p>

            <span className="mt-3 inline-block rounded-full bg-[#d7f36a] px-3 py-1 text-xs font-bold text-[#26382b]">
              Admin
            </span>
          </div>

          <nav className="mt-7 space-y-2">
            {links.map((link) => {
              const Icon = link.icon;
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-[#eaf3df] text-[#26382b]"
                      : "text-[#737d72] hover:bg-[#f6f1ec] hover:text-[#26382b]"
                  }`}
                >
                  <Icon size={19} />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/"
            className="mt-8 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
          >
            <LogOut size={19} />
            Back to Website
          </Link>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}