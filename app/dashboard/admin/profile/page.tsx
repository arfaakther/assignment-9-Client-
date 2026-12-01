
"use client";

import { useEffect, useState } from "react";
import { UserRound, Mail, Phone, MapPin, Save } from "lucide-react";

type Profile = {
  name: string;
  email: string;
  image?: string;
  phone?: string;
  address?: string;
};

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<Profile>({
    name: "",
    email: "",
    image: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch("/api/admin/profile");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load profile");
        }

        setProfile({
          name: data.name || "",
          email: data.email || "",
          image: data.image || "",
          phone: data.phone || "",
          address: data.address || "",
        });
      } catch (error) {
        setMessage(
          error instanceof Error ? error.message : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");

      const response = await fetch("/api/admin/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: profile.name,
          image: profile.image,
          phone: profile.phone,
          address: profile.address,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-3xl border border-[#e7e1db] bg-white p-10 text-center text-[#737d72]">
        Loading profile...
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm font-semibold text-[#8b9589]">ADMINISTRATION</p>

      <h1 className="mt-2 text-3xl font-black text-[#26382b]">
        My Profile
      </h1>

      <p className="mt-2 text-sm text-[#737d72]">
        Manage your personal account information.
      </p>

      <div className="mt-7 overflow-hidden rounded-3xl border border-[#e7e1db] bg-white">
        <div className="bg-[#26382b] px-6 py-8 text-white sm:px-8">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            {profile.image ? (
              <img
                src={profile.image}
                alt="Admin profile"
                className="size-20 rounded-full border-4 border-white/20 object-cover"
              />
            ) : (
              <div className="grid size-20 place-items-center rounded-full bg-[#d7f36a] text-[#26382b]">
                <UserRound size={35} />
              </div>
            )}

            <div>
              <h2 className="text-2xl font-bold">
                {profile.name || "Administrator"}
              </h2>
              <p className="mt-1 text-sm text-white/60">{profile.email}</p>
              <span className="mt-3 inline-block rounded-full bg-[#d7f36a] px-3 py-1 text-xs font-bold text-[#26382b]">
                Admin
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8">
          {message && (
            <p className="rounded-xl bg-[#eaf3df] p-3 text-sm text-[#26382b]">
              {message}
            </p>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-[#26382b]">
              Full Name
              <div className="relative mt-2">
                <UserRound
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b9589]"
                />
                <input
                  required
                  value={profile.name}
                  onChange={(e) =>
                    setProfile({ ...profile, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#e7e1db] bg-[#faf7f3] py-3 pl-10 pr-4 font-normal outline-none focus:border-[#a4c84b]"
                />
              </div>
            </label>

            <label className="block text-sm font-semibold text-[#26382b]">
              Email Address
              <div className="relative mt-2">
                <Mail
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b9589]"
                />
                <input
                  type="email"
                  value={profile.email}
                  readOnly
                  className="w-full cursor-not-allowed rounded-xl border border-[#e7e1db] bg-[#f1efeb] py-3 pl-10 pr-4 font-normal text-[#8b9589] outline-none"
                />
              </div>
            </label>

            <label className="block text-sm font-semibold text-[#26382b]">
              Phone Number
              <div className="relative mt-2">
                <Phone
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b9589]"
                />
                <input
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile({ ...profile, phone: e.target.value })
                  }
                  placeholder="Enter phone number"
                  className="w-full rounded-xl border border-[#e7e1db] bg-[#faf7f3] py-3 pl-10 pr-4 font-normal outline-none focus:border-[#a4c84b]"
                />
              </div>
            </label>

            <label className="block text-sm font-semibold text-[#26382b]">
              Profile Image URL
              <input
                type="url"
                value={profile.image}
                onChange={(e) =>
                  setProfile({ ...profile, image: e.target.value })
                }
                placeholder="https://example.com/image.jpg"
                className="mt-2 w-full rounded-xl border border-[#e7e1db] bg-[#faf7f3] p-3 font-normal outline-none focus:border-[#a4c84b]"
              />
            </label>
          </div>

          <label className="block text-sm font-semibold text-[#26382b]">
            Address
            <div className="relative mt-2">
              <MapPin
                size={17}
                className="absolute left-3 top-4 text-[#8b9589]"
              />
              <textarea
                rows={3}
                value={profile.address}
                onChange={(e) =>
                  setProfile({ ...profile, address: e.target.value })
                }
                placeholder="Enter your address"
                className="w-full resize-none rounded-xl border border-[#e7e1db] bg-[#faf7f3] p-3 pl-10 font-normal outline-none focus:border-[#a4c84b]"
              />
            </div>
          </label>

          <div className="flex justify-end border-t border-[#e7e1db] pt-5">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-[#d7f36a] px-6 py-3 text-sm font-bold text-[#26382b] transition hover:bg-[#c8e65b] disabled:opacity-50"
            >
              <Save size={17} />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
