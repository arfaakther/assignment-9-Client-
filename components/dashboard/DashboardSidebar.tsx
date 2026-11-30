
"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  LayoutDashboard,
  CalendarDays,
  Heart,
  UserRound,
  LogOut,
} from "lucide-react"
import { useAuth } from "@/components/auth-provider"

const links = [
  { label: "Overview", href: "/dashboard/user", icon: LayoutDashboard },
  { label: "My Rentals", href: "/dashboard/user/my-rentals", icon: CalendarDays },
  { label: "Favorites", href: "/dashboard/user/favorites", icon: Heart },
  { label: "Profile", href: "/dashboard/user/profile", icon: UserRound },
]

export default function DashboardSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    router.push("/login")
  }

  return (
    <aside className="w-full shrink-0 rounded-2xl border border-[#e7e1db] bg-white p-4 lg:sticky lg:top-24 lg:w-64 lg:self-start">
      <div className="flex items-center gap-3 border-b border-[#eee9e3] px-2 pb-5">
        {user?.image ? (
          <img
            src={user.image}
            alt={user.name || "Profile"}
            className="size-11 rounded-full object-cover"
          />
        ) : (
          <div className="grid size-11 place-items-center rounded-full bg-[#eaf3df] font-bold text-[#55752a]">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
        )}

        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-ink">
            {user?.name || "Your Account"}
          </p>
          <p className="text-xs capitalize text-ink-muted">
            {user?.role || "Customer"}
          </p>
        </div>
      </div>

      <nav className="mt-5 flex gap-2 overflow-x-auto lg:flex-col">
        {links.map(({ label, href, icon: Icon }) => {
          const active =
            pathname === href ||
            (href !== "/dashboard/user" && pathname.startsWith(href))

          return (
            <Link
              key={href}
              href={href}
              className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                active
                  ? "bg-[#eaf3df] text-[#456b25]"
                  : "text-ink-muted hover:bg-[#f6f4ef] hover:text-ink"
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          )
        })}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-5 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  )
}
