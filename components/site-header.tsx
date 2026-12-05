
"use client"

import Link from "next/link"
import { useState,useEffect } from "react"
import {
  Building,
  LogIn,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  User,
  UserPlus,
  Package,
  X,
} from "lucide-react"

import { usePathname } from "next/navigation"
import { useAuth } from "@/components/auth-provider"
import { cn } from "@/lib/utils"



const navItems = [
  { label: "Home", href: "/#top", },
  { label: "All Equipment", href: "/equipments" },
  { label: "About Us", href: "/#footer" },
 { 
  label: "Contact Us",
  href: "https://mail.google.com/mail/?view=cm&fs=1&to=hello@gearloop.com&su=Contact%20GearLoop"
},
  { label: "How It Works", href: "/#how-it-works" },
] as const

const roleBadges = {
  admin: {
    label: "Admin",
    icon: ShieldCheck,
    className:
      "border-[#e7dcff] bg-[#f8f4ff] text-[#7c3aed] hover:bg-[#f1e9ff]",
  },
  owner: {
    label: "Owner",
    icon: Building,
    className:
      "border-[#f4e4ad] bg-[#fffaeb] text-[#9a7415] hover:bg-[#fff5d6]",
  },
  user: {
    label: "User",
    icon: User,
    className:
      "border-[#dce8d2] bg-[#f3f8ed] text-[#55752a] hover:bg-[#eaf3df]",
  },
} as const


export function SiteHeader() {
  const { user, logout } = useAuth()
  
  const [active, setActive] = useState("Home")
    const [menuOpen, setMenuOpen] = useState(false)

  const pathname = usePathname()

useEffect(() => {
window.history.scrollRestoration = "manual"
if (!window.location.hash) {
    window.scrollTo(0, 0)
  }
}, [pathname])

  // Use User as the default role if no recognized role exists.
  const role =
    user?.role === "admin" || user?.role === "owner"
      ? user.role
      : "user"

  const roleBadge = user ? roleBadges[role] : null

  const initials = user?.name
    ?.split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

const dashboardLink =
    user?.role === "admin"
      ? "/dashboard/admin"
      : user?.role === "owner"
        ? "/dashboard/owner"
        : "/dashboard/user";


  return (
    <header className="sticky top-0 z-50 border-b border-[#efe9e3] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90">
      <div className="mx-auto flex h-20 w-full max-w-[1320px] items-center gap-9 px-5 sm:px-8">
        {/* Logo */}
        <Link
          href="/"
          aria-label="Gearloop home"
          className="flex shrink-0 items-center gap-2.5"
        >
          <span className="grid size-11 place-items-center rounded-[13px] bg-gradient-to-br from-[#D7F36A] to-[#A8D832] shadow-[0_6px_14px_-6px_rgba(168,216,50,0.6)]">
            <Package className="size-[22px] text-[#173F35]" strokeWidth={2.4} />
          </span>

          <span className="text-[26px] leading-none font-extrabold tracking-[-0.02em] text-ink">
            Gear<span className="text-[#A8D832]">loop</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 min-[1350px]:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={active === item.label ? "page" : undefined}
              onClick={() => setActive(item.label)}
              className={cn(
                "relative py-2 text-[15px] font-medium whitespace-nowrap transition-colors",
                active === item.label
                  ? "text-[#A8D832]"
                  : "text-ink-muted hover:text-[#A8D832]"
              )}
            >
              {item.label}

              <span
                className={cn(
                  "absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#A8D832] transition-opacity",
                  active === item.label ? "opacity-100" : "opacity-0"
                )}
              />
            </Link>
          ))}
        </nav>

        {/* Desktop Right Section */}
        <div className="ml-auto hidden shrink-0 items-center gap-2 min-[1350px]:flex">
          <button
            type="button"
            aria-label="Search equipment"
            className="grid size-9 place-items-center rounded-full text-ink-muted transition-colors hover:bg-[#f6f1ec] hover:text-ink"
          >
            <Search className="size-[18px]" />
          </button>

          {user ? (
            <div className="ml-1 flex items-center gap-3 border-l border-[#efe9e3] pl-3">
              
              {/* User Information */}
              <Link href={dashboardLink}>
<div className="flex items-center gap-2.5">
  {user.image ? (
    <img
      src={user.image}
      alt={user.name || "User"}
      className="size-10 rounded-full border border-[#efe9e3] object-cover"
    />
  ) : (
    <div className="grid size-10 shrink-0 place-items-center rounded-full bg-[#eaf3df] text-sm font-bold text-[#55752a]">
      {initials || "U"}
    </div>
  )}

  <div className="min-w-0">
    <p className="max-w-[130px] truncate text-[13px] font-bold text-ink">
      {user.name || "User"}
    </p>
    <p className="max-w-[150px] truncate text-[11px] text-ink-muted">
      {user.email}
    </p>
  </div>

  {/* Role Badge */}
  {roleBadge && (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 items-center gap-1 rounded-full border px-2.5 text-[11px] font-semibold",
        roleBadge.className
      )}
    >
      <roleBadge.icon className="size-3.5" />
      {roleBadge.label}
    </span>
  )}
</div></Link>

              {/* Logout */}
              <button
                type="button"
                onClick={logout}
                className="inline-flex h-7 items-center gap-1.5 rounded-[10px] border border-[#e7e1db] bg-white px-3 text-[11px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-[#d9d0c7] hover:bg-[#cd7369]"
              >
                <LogOut className="size-[15px]" strokeWidth={2.2} />
                Logout
              </button>
            </div>
          ) : (
            <div className="ml-1 flex items-center gap-2">
              <Link
                href="/login"
                className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[#e7e1db] bg-white px-3.5 text-[13px] font-semibold whitespace-nowrap text-ink transition-colors hover:border-[#d9d0c7] hover:bg-[#faf7f4]"
              >
                <LogIn className="size-[15px]" strokeWidth={2.2} />
                Login
              </Link>

              <Link
                href="/signUp"
                className="inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-ink px-3.5 text-[13px] font-semibold whitespace-nowrap text-white shadow-[0_6px_14px_-8px_rgba(43,27,19,0.9)] transition-colors hover:bg-[#3d281d]"
              >
                <UserPlus
                  className="size-[15px] text-[#A8D832]"
                  strokeWidth={2.2}
                />
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="ml-auto flex shrink-0 items-center gap-1 min-[1350px]:hidden">
          <button
            type="button"
            aria-label="Search equipment"
            className="grid size-9 place-items-center rounded-full text-ink-muted transition-colors hover:bg-[#f6f1ec] hover:text-ink"
          >
            <Search className="size-[18px]" />
          </button>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-[#f6f1ec]"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-[#efe9e3] bg-white px-5 pt-2 pb-5 shadow-[0_18px_32px_-20px_rgba(43,27,19,0.45)] min-[1350px]:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active === item.label ? "page" : undefined}
                onClick={() => {
                  setActive(item.label)
                  setMenuOpen(false)
                }}
                className={cn(
                  "rounded-lg px-3 py-3 text-[15px] font-medium transition-colors",
                  active === item.label
                    ? "bg-brand-soft text-[#5f7a15]"
                    : "text-ink-muted hover:bg-[#faf7f4] hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 space-y-3">
            {user ? (
              <>
                {/* Mobile User Information */}
                <Link href={dashboardLink}>
                <div className="flex items-center gap-3 rounded-xl border border-[#efe9e3] bg-[#faf7f4] p-3">
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "User"}
                      className="size-12 rounded-full border border-[#e7e1db] object-cover"
                    />
                  ) : (
                    <div className="grid size-12 shrink-0 place-items-center rounded-full bg-[#eaf3df] text-sm font-bold text-[#55752a]">
                      {initials || "U"}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-ink">
                      {user.name || "User"}
                    </p>
                    <p className="truncate text-xs text-ink-muted">
                      {user.email}
                    </p>

                    {roleBadge && (
                      <span
                        className={cn(
                          "mt-1.5 inline-flex h-6 items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-semibold",
                          roleBadge.className
                        )}
                      >
                        <roleBadge.icon className="size-3.5" />
                        {roleBadge.label}
                      </span>
                    )}
                  </div>
                </div></Link>

                <button
                  type="button"
                  onClick={() => {
                    logout()
                    setMenuOpen(false)
                  }}
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-[10px] border border-[#e7e1db] bg-white text-[13px] font-semibold text-ink transition-colors hover:bg-[#faf7f4]"
                >
                  <LogOut className="size-[15px]" strokeWidth={2.2} />
                  Logout
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] border border-[#e7e1db] bg-white text-[13px] font-semibold text-ink transition-colors hover:bg-[#faf7f4]"
                >
                  <LogIn className="size-[15px]" strokeWidth={2.2} />
                  Login
                </Link>

                <Link
                  href="/signUp"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] bg-ink text-[13px] font-semibold text-white transition-colors hover:bg-[#3d281d]"
                >
                  <UserPlus
                    className="size-[15px] text-[#A8D832]"
                    strokeWidth={2.2}
                  />
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
