"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  Building,
  LogOut,
  Package,
  ShieldCheck,
} from "lucide-react"

import { useAuth } from "@/components/auth-provider"
import type { UserRole } from "@/lib/auth-types"
import { cn } from "@/lib/utils"

const roles = [
  {
    role: "admin",
    title: "Admin",
    description: "Manage listings, users and the whole platform.",
    icon: ShieldCheck,
    className:
      "border-[#e7dcff] bg-[#f8f4ff] text-[#7c3aed] hover:bg-[#f1e9ff]",
  },
  {
    role: "owner",
    title: "Owner",
    description: "Manage your equipment, availability and rentals.",
    icon: Building,
    className:
      "border-[#f4e4ad] bg-[#fffaeb] text-[#9a7415] hover:bg-[#fff5d6]",
  },
] as const

export default function LoginPage() {
  const router = useRouter()
  const { user, login, logout } = useAuth()

  function handleLogin(role: UserRole) {
    login(role)
    router.push("/")
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-[#faf7f3] px-5 py-12">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-4" />
          Back to Gearloop
        </Link>

        <div className="rounded-2xl border border-[#e7e1db] bg-white p-7 shadow-[0_24px_60px_-32px_rgba(23,63,53,0.4)]">
          <div className="mb-6 flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-[12px] bg-gradient-to-br from-[#D7F36A] to-[#A8D832]">
              <Package className="size-5 text-[#173F35]" strokeWidth={2.4} />
            </span>
            <span className="text-xl font-extrabold tracking-[-0.02em] text-ink">
              Gear<span className="text-[#A8D832]">loop</span>
            </span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-[-0.02em] text-ink">
            {user ? "You're signed in" : "Sign in to Gearloop"}
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            {user
              ? `Your ${user.role} badge is now visible in the navbar.`
              : "Choose a demo role to preview the navbar badges."}
          </p>

          {user ? (
            <div className="mt-6 flex flex-col gap-2">
              <Link
                href="/"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] bg-[#173F35] text-sm font-semibold text-white transition-colors hover:bg-[#24574a]"
              >
                Go to home
                <ArrowRight className="size-4" />
              </Link>
              <button
                type="button"
                onClick={logout}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] border border-[#e7e1db] bg-white text-sm font-semibold text-ink transition-colors hover:bg-[#faf7f4]"
              >
                <LogOut className="size-4" />
                Sign out
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-3">
              {roles.map((item) => (
                <button
                  key={item.role}
                  type="button"
                  onClick={() => handleLogin(item.role)}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl border p-3.5 text-left transition-colors",
                    item.className
                  )}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/70">
                    <item.icon className="size-5" strokeWidth={2.2} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-xs opacity-80">
                      {item.description}
                    </span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5" />
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-ink-muted">
          Demo sign-in only. Connect your real auth provider before going live.
        </p>
      </div>
    </main>
  )
}
