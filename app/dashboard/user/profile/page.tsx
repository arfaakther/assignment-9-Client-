"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/components/auth-provider"
import { UserRound, Save, Loader2 } from "lucide-react"

export default function ProfilePage() {
  const { user } = useAuth()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [image, setImage] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState("")

  // Load customer profile
  useEffect(() => {
    if (!user) return

    const loadProfile = async () => {
      try {
        const response = await fetch("/api/users/profile", {
          cache: "no-store",
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || "Failed to load profile.")
        }

        const profile = data.profile || {}

        setName(profile.name || user.name || "")
        setEmail(profile.email || user.email || "")
        setImage(profile.image || user.image || "")
        setPhone(profile.phone || "")
        setAddress(profile.address || "")
      } catch (error) {
        console.error("Load profile error:", error)

        setName(user.name || "")
        setEmail(user.email || "")
        setImage(user.image || "")
        setMessage(
          error instanceof Error
            ? error.message
            : "Could not load your profile."
        )
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [user])

  // Save customer profile
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setSaving(true)
    setMessage("")

    try {
      const response = await fetch("/api/users/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          image,
          phone,
          address,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Could not update profile.")
      }

      setMessage("Your profile has been updated successfully.")
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-[#e7e1db] bg-white p-12">
        <Loader2 className="animate-spin text-[#55752a]" size={28} />
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-[#e7e1db] bg-white p-5 sm:p-7">
      <div className="mb-7">
        <h2 className="text-xl font-bold text-ink">Profile Settings</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Keep your personal information up to date.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex items-center gap-4 rounded-xl bg-[#faf7f3] p-4">
          {image ? (
            <img
              src={image}
              alt="Profile"
              className="size-16 rounded-full object-cover"
            />
          ) : (
            <div className="grid size-16 place-items-center rounded-full bg-[#eaf3df] text-[#55752a]">
              <UserRound size={28} />
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="font-semibold text-ink">
              {name || "Your Name"}
            </p>
            <p className="text-sm text-ink-muted">{email}</p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-ink">
              Full Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-xl border border-[#e7e1db] bg-white px-4 py-3 text-sm text-ink outline-none focus:border-[#9dbb70] focus:ring-2 focus:ring-[#eaf3df]"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-ink">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              disabled
              className="w-full cursor-not-allowed rounded-xl border border-[#e7e1db] bg-[#f6f4ef] px-4 py-3 text-sm text-ink-muted"
            />
            <p className="mt-1 text-xs text-ink-muted">
              Email is managed by your authentication account.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-ink">
              Profile Image URL
            </label>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full rounded-xl border border-[#e7e1db] px-4 py-3 text-sm text-ink outline-none focus:border-[#9dbb70] focus:ring-2 focus:ring-[#eaf3df]"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-ink">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-[#e7e1db] px-4 py-3 text-sm text-ink outline-none focus:border-[#9dbb70] focus:ring-2 focus:ring-[#eaf3df]"
              placeholder="Enter your phone number"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-ink">
              Address
            </label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={3}
              className="w-full resize-none rounded-xl border border-[#e7e1db] px-4 py-3 text-sm text-ink outline-none focus:border-[#9dbb70] focus:ring-2 focus:ring-[#eaf3df]"
              placeholder="Enter your address"
            />
          </div>
        </div>

        {message && (
          <p className="rounded-lg bg-[#f6f4ef] px-4 py-3 text-sm text-ink">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#d7f36a] px-6 py-3 text-sm font-bold text-[#26382b] transition hover:bg-[#c8e65b] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Save size={16} />
          )}
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  )
}
