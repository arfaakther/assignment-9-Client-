
"use client"

import { Suspense, useEffect, useState, type FormEvent } from "react"
import { useSearchParams } from "next/navigation"
import { ImagePlus, Loader2, UploadCloud } from "lucide-react"

const categories = [
  "Power Tools",
  "Construction Equipment",
  "Gardening Equipment",
  "Vehicles",
  "Audio & Video",
  "Photography",
  "Home Appliances",
  "Other",
]

const initialForm = {
  name: "",
  description: "",
  category: "",
  location: "",
  rentalPrice: "",
  rentalType: "Daily",
  availableQuantity: "1",
  condition: "Good",
  brand: "",
  model: "",
  image: "",
  terms: "",
}

function AddEquipmentForm() {
  const searchParams = useSearchParams()
  const editId = searchParams.get("edit")

  const [form, setForm] = useState(initialForm)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [preview, setPreview] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  useEffect(() => {
    if (!editId) return

    const loadEquipment = async () => {
      try {
        const response = await fetch(`/api/owners/equipment/${editId}`)
        if (!response.ok) throw new Error("Could not load equipment.")

        const data = await response.json()
        const item = data.equipment

        setForm({
          name: item.name || "",
          description: item.description || "",
          category: item.category || "",
          location: item.location || "",
          rentalPrice: String(item.rentalPrice ?? ""),
          rentalType: item.rentalType || "Daily",
          availableQuantity: String(item.availableQuantity ?? 1),
          condition: item.condition || "Good",
          brand: item.brand || "",
          model: item.model || "",
          image: item.image || "",
          terms: item.terms || "",
        })

        setPreview(item.image || "")
      } catch (error) {
        setMessage(
          error instanceof Error ? error.message : "Something went wrong."
        )
      }
    }

    loadEquipment()
  }, [editId])

  const updateField = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }))
  }

  const handleImageChange = (file: File | null) => {
    if (!file) return

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be less than 5 MB.")
      return
    }

    setImageFile(file)
    setPreview(URL.createObjectURL(file))
    setMessage("")
  }

  const uploadImage = async () => {
    if (!imageFile) return form.image

    const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY

    if (!apiKey) {
      throw new Error("Please configure your ImgBB API key.")
    }

    const imageData = new FormData()
    imageData.append("image", imageFile)

    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${apiKey}`,
      {
        method: "POST",
        body: imageData,
      }
    )

    const result = await response.json()

    if (!response.ok || !result.success) {
      throw new Error("Image upload failed. Please try again.")
    }

    return result.data.url as string
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    try {
      const image = await uploadImage()

      const payload = {
        ...form,
        image,
        rentalPrice: Number(form.rentalPrice),
        availableQuantity: Number(form.availableQuantity),
      }

      const response = await fetch(
        editId
          ? `/api/owners/equipment/${editId}`
          : "/api/owners/equipment",
        {
          method: editId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || "Could not save equipment.")
      }

      setMessage(
        editId
          ? "Equipment updated successfully."
          : "Equipment submitted successfully. It is now pending approval."
      )

      if (!editId) {
        setForm(initialForm)
        setImageFile(null)
        setPreview("")
      } else {
        setForm((current) => ({ ...current, image }))
      }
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

  const labelClass = "mb-2 block text-sm font-semibold text-ink"

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-2xl border border-[#e7e1db] bg-white p-5 sm:p-7">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-ink">
            {editId ? "Update Equipment" : "Add New Equipment"}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Provide accurate information so customers can find your equipment.
          </p>
        </div>

        <h3 className="mb-4 font-bold text-ink">Equipment Information</h3>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Equipment Name *</label>
            <input
              name="name"
              value={form.name}
              onChange={updateField}
              required
              className={inputClass}
              placeholder="e.g. Cordless Drill"
            />
          </div>

          <div>
            <label className={labelClass}>Category *</label>
            <select
              name="category"
              value={form.category}
              onChange={updateField}
              required
              className={inputClass}
            >
              <option value="">Select category</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Description *</label>
            <textarea
              name="description"
              value={form.description}
              onChange={updateField}
              required
              rows={4}
              className={inputClass}
              placeholder="Describe your equipment, features, and usage..."
            />
          </div>

          <div>
            <label className={labelClass}>Brand</label>
            <input
              name="brand"
              value={form.brand}
              onChange={updateField}
              className={inputClass}
              placeholder="e.g. Bosch"
            />
          </div>

          <div>
            <label className={labelClass}>Model</label>
            <input
              name="model"
              value={form.model}
              onChange={updateField}
              className={inputClass}
              placeholder="e.g. GSR 120-LI"
            />
          </div>

          <div>
            <label className={labelClass}>Location *</label>
            <input
              name="location"
              value={form.location}
              onChange={updateField}
              required
              className={inputClass}
              placeholder="e.g. Dhaka, Bangladesh"
            />
          </div>

          <div>
            <label className={labelClass}>Equipment Condition *</label>
            <select
              name="condition"
              value={form.condition}
              onChange={updateField}
              className={inputClass}
            >
              <option>New</option>
              <option>Excellent</option>
              <option>Good</option>
              <option>Fair</option>
            </select>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#e7e1db] bg-white p-5 sm:p-7">
        <h3 className="mb-5 font-bold text-ink">Rental Information</h3>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Rental Price (৳) *</label>
            <input
              type="number"
              name="rentalPrice"
              value={form.rentalPrice}
              onChange={updateField}
              required
              min="1"
              className={inputClass}
              placeholder="500"
            />
          </div>

          <div>
            <label className={labelClass}>Rental Type *</label>
            <select
              name="rentalType"
              value={form.rentalType}
              onChange={updateField}
              className={inputClass}
            >
              <option>Daily</option>
              <option>Weekly</option>
              <option>Monthly</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>Available Quantity *</label>
            <input
              type="number"
              name="availableQuantity"
              value={form.availableQuantity}
              onChange={updateField}
              required
              min="1"
              className={inputClass}
            />
          </div>
        </div>

        <div className="mt-5">
          <label className={labelClass}>Rental Terms and Conditions *</label>
          <textarea
            name="terms"
            value={form.terms}
            onChange={updateField}
            required
            rows={4}
            className={inputClass}
            placeholder="Explain return policy, damage policy, security deposit, and other rental conditions..."
          />
        </div>
      </div>

      <div className="rounded-2xl border border-[#e7e1db] bg-white p-5 sm:p-7">
        <h3 className="mb-4 font-bold text-ink">Equipment Image *</h3>

        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#b5ca91] bg-[#f7faef] p-6 text-center transition hover:bg-[#f0f6e5]">
          {preview ? (
            <img
              src={preview}
              alt="Equipment preview"
              className="mb-4 h-48 w-full rounded-xl object-contain"
            />
          ) : (
            <ImagePlus size={38} className="mb-3 text-[#668b36]" />
          )}

          <span className="font-semibold text-ink">
            {preview ? "Change equipment image" : "Upload equipment image"}
          </span>
          <span className="mt-1 text-xs text-ink-muted">
            PNG, JPG or WEBP. Maximum 5 MB.
          </span>

          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleImageChange(e.target.files?.[0] || null)}
          />
        </label>
      </div>

      <div className="rounded-2xl border border-[#e7e1db] bg-white p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-ink">Listing Status</p>
            <p className="mt-1 text-sm text-ink-muted">
              New equipment listings are submitted for admin approval.
            </p>
          </div>

          <span className="rounded-full bg-amber-50 px-4 py-2 text-xs font-bold capitalize text-amber-700">
            {editId ? "Existing status managed by admin" : "Pending"}
          </span>
        </div>

        {message && (
          <p className="mt-5 rounded-xl bg-[#f6f4ef] px-4 py-3 text-sm text-ink">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d7f36a] px-7 py-3 text-sm font-bold text-[#26382b] transition hover:bg-[#c8e65b] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <Loader2 size={17} className="animate-spin" />
          ) : (
            <UploadCloud size={17} />
          )}

          {loading
            ? "Saving..."
            : editId
              ? "Update Equipment"
              : "Submit Equipment"}
        </button>
      </div>
    </form>
  )
}

export default function AddEquipmentPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-20">
          <Loader2 size={28} className="animate-spin text-[#668b36]" />
          <span className="ml-3 text-sm text-ink-muted">
            Loading equipment form...
          </span>
        </div>
      }
    >
      <AddEquipmentForm />
    </Suspense>
  )
}
