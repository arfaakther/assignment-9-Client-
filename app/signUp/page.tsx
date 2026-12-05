
"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Eye,
  EyeOff,
  LoaderCircle,
  Package,
  ShieldCheck,
  Star,
  Zap,
} from "lucide-react"

import { signIn, signUp } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

type FormErrors = {
  name?: string
  email?: string
  role?:string
  image?: string
  password?: string
  confirmPassword?: string
  terms?: string
}

const benefits = [
  {
    icon: ShieldCheck,
    title: "Verified owners",
    description: "Every listing is reviewed before it goes live.",
  },
  {
    icon: CalendarCheck,
    title: "Flexible dates",
    description: "Book by the day or the week — no long contracts.",
  },
  {
    icon: Zap,
    title: "Fast checkout",
    description: "Reserve gear in minutes and pick it up nearby.",
  },
]

const stats = [
  { value: "2.4k+", label: "Rentals booked" },
  { value: "500+", label: "Gear listings" },
  { value: "4.9", label: "Avg. rating" },
]

const inputBase =
  "h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-ink outline-none transition placeholder:text-ink-muted/60 focus:ring-4"

function fieldClasses(hasError: boolean) {
  return cn(
    inputBase,
    hasError
      ? "border-[#e2a7a7] focus:border-[#d98b8b] focus:ring-[#d98b8b]/15"
      : "border-[#e7e1db] focus:border-[#A8D832] focus:ring-[#A8D832]/20"
  )
}

function FieldError({ children }: { children?: string }) {
  if (!children) return null

  return <p className="mt-1.5 text-xs text-[#b4433a]">{children}</p>
}

export default function SignUpPage() {
  const router = useRouter()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [role, setRole] = useState<"user" | "owner">("user")
  const [image, setImage] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [errors, setErrors] = useState<FormErrors>({})
  const [formError, setFormError] = useState<string | null>(null)

  const [pending, setPending] = useState(false)
  const [googlePending, setGooglePending] = useState(false)

  // Validate form fields
  function validateForm() {
    const newErrors: FormErrors = {}

    if (name.trim().length < 2) {
      newErrors.name = "Enter your full name."
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Enter a valid email address."
    }

    if (
      password.length < 6 ||
      !/[a-z]/.test(password) ||
      !/[A-Z]/.test(password)
    ) {
      newErrors.password =
        "Use at least 6 characters, including an uppercase and a lowercase letter."
    }

    try {
      new URL(image.trim())
    } catch {
      newErrors.image = "Enter a valid photo URL."
    }

    if (confirmPassword !== password) {
      newErrors.confirmPassword = "Passwords don't match."
    }

    if (!acceptedTerms) {
      newErrors.terms = "Please accept the terms to continue."
    }

    return newErrors
  }

  // Email sign-up
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormError(null)

    const newErrors = validateForm()
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    setPending(true)

    try {
      const { error } = await signUp.email({
  name: name.trim(),
  email: email.trim(),
  image: image.trim(),
  password,
  role,
  callbackURL: "/",
})

      if (error) {
        setFormError(
          error.message ??
            "We couldn't create your account. Please check your details and try again."
        )
        return
      }

      router.push("/")
      router.refresh()
    } catch {
      setFormError(
        "We couldn't reach the sign-up service. Check your connection and try again."
      )
    } finally {
      setPending(false)
    }
  }

  // Google sign-up
  async function handleGoogleSignUp() {
    setFormError(null)
    setGooglePending(true)

    try {
      const { error } = await signIn.social({
        provider: "google",
        callbackURL: "/",
      })

      if (error) {
        setFormError(error.message ?? "Google sign-up isn't available right now.")
        setGooglePending(false)
      }
    } catch {
      setFormError("Google sign-up isn't available right now.")
      setGooglePending(false)
    }
  }

  return (
    <main className="flex min-h-svh flex-col justify-center bg-[#faf7f3] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto w-full max-w-5xl">
        <Link
          href="/"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-4" />
          Back to Gearloop
        </Link>

        <div className="grid overflow-hidden rounded-[1.75rem] border border-[#e7e1db] bg-white shadow-[0_40px_90px_-55px_rgba(23,63,53,0.6)] lg:grid-cols-[0.92fr_1.08fr]">

          {/* Left side */}
          <aside className="relative hidden overflow-hidden bg-[#173F35] p-9 text-white lg:flex lg:flex-col xl:p-10">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -top-24 -left-20 size-72 rounded-full bg-[#D7F36A]/15 blur-3xl" />
              <div className="absolute -right-24 bottom-0 size-80 rounded-full bg-[#A8D832]/10 blur-3xl" />

              <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
                  backgroundSize: "42px 42px",
                }}
              />
            </div>

            <Link
              href="/"
              aria-label="Gearloop home"
              className="relative inline-flex items-center gap-2.5 self-start"
            >
              <span className="grid size-11 place-items-center rounded-[13px] bg-gradient-to-br from-[#D7F36A] to-[#A8D832] shadow-[0_6px_14px_-6px_rgba(168,216,50,0.6)]">
                <Package className="size-[22px] text-[#173F35]" strokeWidth={2.4} />
              </span>

              <span className="text-[26px] leading-none font-extrabold tracking-[-0.02em] text-white">
                Gear<span className="text-[#D7F36A]">loop</span>
              </span>
            </Link>

            <div className="relative mt-10">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#D7F36A]/25 bg-[#D7F36A]/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#D7F36A] uppercase">
                <Zap className="size-3 fill-[#D7F36A] text-[#D7F36A]" />
                Free to join
              </p>

              <h2 className="mt-5 text-[28px] leading-[1.15] font-extrabold tracking-[-0.02em] text-balance xl:text-[32px]">
                Rent the gear you need. Earn from the gear you own.
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-white/60">
                Join makers, event planners, and weekend adventurers who rent
                smarter instead of buying everything.
              </p>

              <ul className="mt-7 space-y-4">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon

                  return (
                    <li key={benefit.title} className="flex gap-3">
                      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-[#D7F36A]/10 text-[#D7F36A]">
                        <Icon className="size-[18px]" strokeWidth={2} />
                      </span>

                      <div>
                        <p className="text-sm font-semibold text-white">
                          {benefit.title}
                        </p>

                        <p className="mt-0.5 text-xs leading-relaxed text-white/50">
                          {benefit.description}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="relative mt-auto pt-10">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                <div className="flex items-center gap-0.5 text-[#D7F36A]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-3.5 fill-current" />
                  ))}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  &ldquo;Found a tile saw two streets away and saved a whole
                  weekend of delays.&rdquo;
                </p>

                <p className="mt-2 text-xs text-white/45">
                  Mira · weekend renovator
                </p>
              </div>

              <div className="mt-4 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03]">
                {stats.map((stat) => (
                  <div key={stat.label} className="px-3 py-3.5 text-center">
                    <p className="text-base font-extrabold text-white">
                      {stat.value}
                    </p>

                    <p className="mt-0.5 text-[10px] font-semibold tracking-[0.12em] text-white/45 uppercase">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Right side */}
          <div className="px-5 py-8 sm:px-9 sm:py-10 lg:px-10">
            <div className="mx-auto w-full max-w-md">

              <Link
                href="/"
                aria-label="Gearloop home"
                className="mb-6 inline-flex items-center gap-2.5 lg:hidden"
              >
                <span className="grid size-10 place-items-center rounded-[12px] bg-gradient-to-br from-[#D7F36A] to-[#A8D832]">
                  <Package className="size-5 text-[#173F35]" strokeWidth={2.4} />
                </span>

                <span className="text-xl font-extrabold tracking-[-0.02em] text-ink">
                  Gear<span className="text-[#A8D832]">loop</span>
                </span>
              </Link>

              <h1 className="text-2xl font-extrabold tracking-[-0.02em] text-ink sm:text-[28px]">
                Create your account
              </h1>

              <p className="mt-1.5 text-sm text-ink-muted">
                Start renting in minutes — no subscription required.
              </p>

              {/* General error */}
              {formError && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2 rounded-xl border border-[#f0cfcb] bg-[#fdf3f2] px-3.5 py-3 text-xs leading-relaxed text-[#a33b32]"
                >
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[#a33b32] text-[9px] font-bold text-white">
                    !
                  </span>
                  {formError}
                </div>
              )}

              {/* Google sign-up */}
              <button
                type="button"
                onClick={handleGoogleSignUp}
                disabled={googlePending || pending}
                className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-[#e7e1db] bg-white text-sm font-semibold text-ink transition-colors hover:border-[#d9d0c7] hover:bg-[#faf7f4] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {googlePending ? (
                  <LoaderCircle className="size-4 animate-spin" />
                ) : (
                  <GoogleIcon className="size-[18px]" />
                )}
                Continue with Google
              </button>

              <div className="relative my-6">
                <div aria-hidden className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-[#efe9e3]" />
                </div>

                <div className="relative flex justify-center">
                  <span className="bg-white px-3 text-[10px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
                    or sign up with email
                  </span>
                </div>
              </div>

              {/* Sign-up form */}
              <form noValidate onSubmit={handleSubmit} className="space-y-4">

                {/* Name */}
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-[13px] font-semibold text-ink">
                    Full name
                  </label>

                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Alex Morgan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    className={fieldClasses(Boolean(errors.name))}
                  />

                  <FieldError>{errors.name}</FieldError>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-[13px] font-semibold text-ink">
                    Email address
                  </label>

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    className={fieldClasses(Boolean(errors.email))}
                  />

                  <FieldError>{errors.email}</FieldError>
                </div>


{/* Account type */}
<div>
  <label className="mb-2 block text-[13px] font-semibold text-ink">
    Choose your account type
  </label>

  <div className="grid grid-cols-2 gap-3">
    <button
      type="button"
      onClick={() => setRole("user")}
      className={cn(
        "rounded-xl border p-3 text-left transition",
        role === "user"
          ? "border-[#A8D832] bg-[#f4f8eb] ring-2 ring-[#A8D832]/20"
          : "border-[#e7e1db] bg-white hover:bg-[#faf7f4]"
      )}
    >
      <Package className="mb-2 size-5 text-[#173F35]" />
      <p className="text-sm font-bold text-ink">User</p>
      <p className="mt-1 text-xs text-ink-muted">
        Rent equipment
      </p>
    </button>

    <button
      type="button"
      onClick={() => setRole("owner")}
      className={cn(
        "rounded-xl border p-3 text-left transition",
        role === "owner"
          ? "border-[#A8D832] bg-[#f4f8eb] ring-2 ring-[#A8D832]/20"
          : "border-[#e7e1db] bg-white hover:bg-[#faf7f4]"
      )}
    >
      <ShieldCheck className="mb-2 size-5 text-[#173F35]" />
      <p className="text-sm font-bold text-ink">Owner</p>
      <p className="mt-1 text-xs text-ink-muted">
        List your equipment
      </p>
    </button>
  </div>
</div>


                {/* Profile image */}
                <div>
                  <label htmlFor="image" className="mb-1.5 block text-[13px] font-semibold text-ink">
                    Profile photo URL
                  </label>

                  <input
                    id="image"
                    type="url"
                    placeholder="https://example.com/photo.jpg"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    aria-invalid={Boolean(errors.image)}
                    className={fieldClasses(Boolean(errors.image))}
                  />

                  <FieldError>{errors.image}</FieldError>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="mb-1.5 block text-[13px] font-semibold text-ink">
                    Password
                  </label>

                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="At least 6 characters, uppercase + lowercase"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      aria-invalid={Boolean(errors.password)}
                      className={cn(fieldClasses(Boolean(errors.password)), "pr-11")}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute inset-y-0 right-1.5 my-auto grid size-8 place-items-center rounded-lg text-ink-muted transition-colors hover:bg-[#f4efe9] hover:text-ink"
                    >
                      {showPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>

                  {errors.password ? (
                    <FieldError>{errors.password}</FieldError>
                  ) : (
                    <p className="mt-1.5 text-xs text-ink-muted">
                      At least 6 characters, including uppercase and lowercase letters.
                    </p>
                  )}
                </div>

                {/* Confirm password */}
                <div>
                  <label htmlFor="confirm-password" className="mb-1.5 block text-[13px] font-semibold text-ink">
                    Confirm password
                  </label>

                  <div className="relative">
                    <input
                      id="confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      aria-invalid={Boolean(errors.confirmPassword)}
                      className={cn(
                        fieldClasses(Boolean(errors.confirmPassword)),
                        "pr-11"
                      )}
                    />

                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      aria-label={
                        showConfirmPassword
                          ? "Hide password confirmation"
                          : "Show password confirmation"
                      }
                      className="absolute inset-y-0 right-1.5 my-auto grid size-8 place-items-center rounded-lg text-ink-muted transition-colors hover:bg-[#f4efe9] hover:text-ink"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>

                  <FieldError>{errors.confirmPassword}</FieldError>
                </div>

                {/* Terms */}
                <div className="pt-1">
                  <div className="flex items-start gap-2.5">
                    <input
                      id="terms"
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => setAcceptedTerms(e.target.checked)}
                      aria-invalid={Boolean(errors.terms)}
                      className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-[#d9d0c7] accent-[#173F35]"
                    />

                    <label htmlFor="terms" className="text-xs leading-relaxed text-ink-muted">
                      I agree to Gearloop&apos;s{" "}
                      <Link
                        href="/terms"
                        className="font-semibold text-[#5f7a15] underline-offset-2 hover:underline"
                      >
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy"
                        className="font-semibold text-[#5f7a15] underline-offset-2 hover:underline"
                      >
                        Privacy Policy
                      </Link>.
                    </label>
                  </div>

                  <FieldError>{errors.terms}</FieldError>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={pending || googlePending}
                  aria-busy={pending}
                  className="group mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#173F35] text-sm font-bold text-white shadow-[0_14px_30px_-16px_rgba(23,63,53,0.9)] transition-colors hover:bg-[#24574A] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {pending ? (
                    <>
                      <LoaderCircle className="size-4 animate-spin" />
                      Creating account…
                    </>
                  ) : (
                    <>
                      Create account
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-ink-muted">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-[#173F35] underline-offset-2 hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

// Google icon
function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        fill="#4285F4"
        d="M21.6 12.23c0-.68-.06-1.33-.17-1.96H12v3.71h5.38a4.6 4.6 0 0 1-2 3.02v2.5h3.24c1.9-1.74 2.98-4.3 2.98-7.27Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 4.96-.9 6.62-2.43l-3.24-2.5c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.06v2.58A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.41 13.91a6 6 0 0 1 0-3.82V7.51H3.06a10 10 0 0 0 0 8.98l3.35-2.58Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.98c1.47 0 2.79.5 3.83 1.5l2.87-2.87A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.94 5.51l3.35 2.58C7.2 7.73 9.4 5.98 12 5.98Z"
      />
    </svg>
  )
}
