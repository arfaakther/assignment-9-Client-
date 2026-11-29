
"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Package,
  Loader2,
} from "lucide-react"

import { useAuth } from "@/components/auth-provider"

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      await login(email, password)
      router.push("/")
      router.refresh()
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Invalid email or password. Please try again."
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-[#faf7f4] px-5 py-12">
      <div className="w-full max-w-[440px]">
        {/* Logo */}
        <Link
          href="/"
          className="mb-8 flex items-center justify-center gap-2.5"
        >
          <span className="grid size-11 place-items-center rounded-[13px] bg-gradient-to-br from-[#D7F36A] to-[#A8D832] shadow-[0_6px_14px_-6px_rgba(168,216,50,0.6)]">
            <Package className="size-[22px] text-[#173F35]" strokeWidth={2.4} />
          </span>

          <span className="text-[28px] font-extrabold tracking-[-0.02em] text-ink">
            Gear<span className="text-[#A8D832]">loop</span>
          </span>
        </Link>

        {/* Login Card */}
        <div className="rounded-3xl border border-[#efe9e3] bg-white p-7 shadow-[0_12px_40px_-24px_rgba(43,27,19,0.2)] sm:p-9">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-extrabold tracking-tight text-ink">
              Welcome Back!
            </h1>
            <p className="mt-2 text-sm text-ink-muted">
              Sign in to continue to your Gearloop account.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-ink"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute top-1/2 left-3.5 size-[18px] -translate-y-1/2 text-ink-muted" />

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="h-12 w-full rounded-xl border border-[#e7e1db] bg-white pr-4 pl-11 text-sm text-ink outline-none transition placeholder:text-[#aaa29b] focus:border-[#A8D832] focus:ring-2 focus:ring-[#A8D832]/20"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold text-ink"
                >
                  Password
                </label>
              </div>

              <div className="relative">
                <Lock className="absolute top-1/2 left-3.5 size-[18px] -translate-y-1/2 text-ink-muted" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="h-12 w-full rounded-xl border border-[#e7e1db] bg-white px-11 pr-12 text-sm text-ink outline-none transition placeholder:text-[#aaa29b] focus:border-[#A8D832] focus:ring-2 focus:ring-[#A8D832]/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-3.5 -translate-y-1/2 text-ink-muted transition hover:text-ink"
                >
                  {showPassword ? (
                    <EyeOff className="size-[18px]" />
                  ) : (
                    <Eye className="size-[18px]" />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-ink text-sm font-bold text-white shadow-[0_6px_14px_-8px_rgba(43,27,19,0.9)] transition hover:bg-[#3d281d] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Login to Account
                  <ArrowRight className="size-4 text-[#A8D832]" />
                </>
              )}
            </button>
          </form>

          {/* Register Link */}
          <p className="mt-7 text-center text-sm text-ink-muted">
            Don't have an account?{" "}
            <Link
              href="/signUp"
              className="font-bold text-[#789d20] transition hover:text-[#557515]"
            >
              Create Account
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-ink-muted">
          © {new Date().getFullYear()} Gearloop. All rights reserved.
        </p>
      </div>
    </main>
  )
}

