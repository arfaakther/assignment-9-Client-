
"use client"

import { useEffect, useState, type FormEvent } from "react"
import { useAuth } from "@/components/auth-provider"
import { Loader2, Save, UserRound } from "lucide-react"

export default function OwnerProfilePage() {
  const { user } = useAuth()

  const [name, setName] = useState("")
  const [image, setImage] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetch("/api/owners/profile", { cache: "no-store" })
        if (!response.ok) return

        const data = await response.json()
        const profile = data.profile || {}

        setName(profile.name || user?.name || "")
        setImage(profile.image || user?.image || "")
        setPhone(profile.phone || "")
        setAddress(profile.address || "")
      } catch {
        setName(user?.name || "")
        setImage(user?.image || "")
      }
    }

    loadProfile()
  }, [user])

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    try {
      const response = await fetch("/api/owners/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, image, phone, address }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Could not update your profile.")
      }

      setMessage("Your profile has been updated successfully.")
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      )
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[#e7e1db] bg-white px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-[#9dbb70] focus:ring-2 focus:ring-[#eaf3df]"

  return (
    <div className="rounded-2xl border border-[#e7e1db] bg-white p-5 sm:p-7">
      <div className="mb-7">
        <h2 className="text-xl font-bold text-ink">My Profile</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Manage your personal and contact information.
        </p>
      </div>

      <div className="mb-7 flex items-center gap-4 rounded-xl bg-[#faf7f3] p-4">
        {image ? (
          <img
            src={image}
            alt={name || "Profile"}
            className="size-16 rounded-full object-cover"
          />
        ) : (
          <div className="grid size-16 place-items-center rounded-full bg-[#eaf3df] text-[#55752a]">
            <UserRound size={28} />
          </div>
        )}

        <div>
          <p className="font-bold text-ink">{name || "Your Name"}</p>
          <p className="text-sm text-ink-muted">{user?.email}</p>
          <p className="mt-1 text-xs capitalize text-[#668b36]">
            {user?.role || "Owner"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-ink">
              Full Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className={inputClass}
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-ink">
              Email Address
            </label>
            <input
              value={user?.email || ""}
              disabled
              className={`${inputClass} cursor-not-allowed bg-[#f6f4ef]`}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-ink">
              Profile Image URL
            </label>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className={inputClass}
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
              className={inputClass}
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
              rows={4}
              className={inputClass}
              placeholder="Enter your address"
            />
          </div>
        </div>

        {message && (
          <p className="rounded-xl bg-[#f6f4ef] px-4 py-3 text-sm text-ink">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full bg-[#d7f36a] px-6 py-3 text-sm font-bold text-[#26382b] transition hover:bg-[#c8e65b] disabled:opacity-60"
        >
          {loading ? (
            <Loader2 size={17} className="animate-spin" />
          ) : (
            <Save size={17} />
          )}
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  )
}
