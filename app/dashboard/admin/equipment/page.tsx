
"use client";

import { useEffect, useState } from "react";
import { Search, Pencil, Trash2, X, Check } from "lucide-react";

const API_URL = "https://gearloop-server-two.vercel.app";

type Equipment = {
  _id: string;
  name: string;
  category: string;
  location?: string;
  rentalPrice: number;
  rentalType: string;
  availableQuantity: number;
  status: "pending" | "approved" | "rejected";
  ownerName?: string;
};

export default function AllEquipmentPage() {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState<Equipment | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Fetch all equipment
  const fetchEquipment = async () => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/admin/equipments`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load equipment.");
      }

      setEquipment(data);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  // Update equipment or change its status
  const updateEquipment = async (
    id: string,
    updates: Partial<Equipment>
  ) => {
    try {
      setSaving(true);
      setMessage("");

      const response = await fetch(
        `${API_URL}/admin/equipments/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updates),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed.");
      }

      setEditing(null);
      setMessage(data.message || "Equipment updated successfully.");

      await fetchEquipment();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Update failed."
      );
    } finally {
      setSaving(false);
    }
  };

  // Approve or reject equipment
  const handleStatusChange = async (
    id: string,
    status: "approved" | "rejected"
  ) => {
    await updateEquipment(id, { status });
  };

  // Delete equipment
  const deleteEquipment = async (id: string) => {
    try {
      setSaving(true);
      setMessage("");

      const response = await fetch(
        `${API_URL}/admin/equipments/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed.");
      }

      setDeleting(null);
      setMessage(data.message || "Equipment deleted successfully.");

      await fetchEquipment();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Delete failed."
      );
    } finally {
      setSaving(false);
    }
  };

  // Search and filter
  const filteredEquipment = equipment.filter((item) => {
    const matchesSearch =
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.category?.toLowerCase().includes(search.toLowerCase()) ||
      item.ownerName?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  // Status badge styles
  const statusStyle = (status: string) => {
    if (status === "approved") {
      return "bg-green-50 text-green-700";
    }

    if (status === "rejected") {
      return "bg-red-50 text-red-600";
    }

    return "bg-yellow-50 text-yellow-700";
  };

  return (
    <div>
      <p className="text-sm font-semibold text-[#8b9589]">
        ADMINISTRATION
      </p>

      <h1 className="mt-2 text-3xl font-black text-[#26382b]">
        All Equipment
      </h1>

      <p className="mt-2 text-sm text-[#737d72]">
        Review and manage all equipment listings.
      </p>

      {/* Statistics */}
      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total Equipment",
            value: equipment.length,
          },
          {
            label: "Pending",
            value: equipment.filter(
              (x) => x.status === "pending"
            ).length,
          },
          {
            label: "Approved",
            value: equipment.filter(
              (x) => x.status === "approved"
            ).length,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[#e7e1db] bg-white p-5"
          >
            <p className="text-sm text-[#737d72]">
              {item.label}
            </p>

            <h2 className="mt-2 text-3xl font-black text-[#26382b]">
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Equipment table */}
      <div className="mt-7 rounded-3xl border border-[#e7e1db] bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row">
          <div>
            <h2 className="text-xl font-bold text-[#26382b]">
              Equipment Listings
            </h2>

            <p className="mt-1 text-sm text-[#737d72]">
              Approve, reject, edit, or remove listings.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b9589]"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search equipment..."
                className="w-full rounded-xl border border-[#e7e1db] bg-[#faf7f3] py-3 pl-9 pr-3 text-sm outline-none sm:w-56"
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-[#e7e1db] bg-[#faf7f3] px-3 py-3 text-sm outline-none"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        {message && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#eaf3df] p-3 text-sm text-[#26382b]">
            <p>{message}</p>

            <button
              onClick={() => setMessage("")}
              className="shrink-0"
              aria-label="Dismiss message"
            >
              <X size={16} />
            </button>
          </div>
        )}

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#e7e1db] text-[#737d72]">
                <th className="px-4 py-4">Equipment</th>
                <th className="px-4 py-4">Owner</th>
                <th className="px-4 py-4">Category</th>
                <th className="px-4 py-4">Rental Price</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-12 text-center text-[#737d72]"
                  >
                    Loading equipment...
                  </td>
                </tr>
              ) : filteredEquipment.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-12 text-center text-[#737d72]"
                  >
                    No equipment found.
                  </td>
                </tr>
              ) : (
                filteredEquipment.map((item) => (
                  <tr
                    key={item._id}
                    className="border-b border-[#e7e1db] last:border-0"
                  >
                    <td className="px-4 py-4">
                      <p className="font-bold text-[#26382b]">
                        {item.name}
                      </p>

                      <p className="mt-1 text-xs text-[#8b9589]">
                        {item.location || "—"}
                      </p>
                    </td>

                    <td className="px-4 py-4 text-[#737d72]">
                      {item.ownerName || "—"}
                    </td>

                    <td className="px-4 py-4 text-[#737d72]">
                      {item.category}
                    </td>

                    <td className="px-4 py-4 font-semibold text-[#26382b]">
                      ৳{item.rentalPrice} / {item.rentalType}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${statusStyle(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex flex-wrap items-center gap-2">
                        {item.status !== "approved" && (
                          <button
                            onClick={() =>
                              handleStatusChange(
                                item._id,
                                "approved"
                              )
                            }
                            disabled={saving}
                            title="Approve"
                            className="rounded-lg bg-green-50 p-2 text-green-700 hover:bg-green-100 disabled:opacity-50"
                          >
                            <Check size={16} />
                          </button>
                        )}

                        {item.status !== "rejected" && (
                          <button
                            onClick={() =>
                              handleStatusChange(
                                item._id,
                                "rejected"
                              )
                            }
                            disabled={saving}
                            title="Reject"
                            className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100 disabled:opacity-50"
                          >
                            <X size={16} />
                          </button>
                        )}

                        <button
                          onClick={() => setEditing(item)}
                          disabled={saving}
                          title="Edit"
                          className="rounded-lg bg-[#eaf3df] p-2 text-[#26382b] hover:bg-[#dcebcf]"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => setDeleting(item._id)}
                          disabled={saving}
                          title="Delete"
                          className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#26382b]">
                Update Equipment
              </h2>

              <button
                onClick={() => setEditing(null)}
                className="rounded-full p-2 hover:bg-red-100"
              >
                <X className="text-[#f85712]" size={20} />
              </button>
            </div>

            <form
              className="mt-5 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();

                updateEquipment(editing._id, {
                  name: editing.name,
                  category: editing.category,
                  rentalPrice: Number(editing.rentalPrice),
                  rentalType: editing.rentalType,
                  availableQuantity: Number(
                    editing.availableQuantity
                  ),
                });
              }}
            >
              <label className="block text-sm font-semibold text-[#26382b]">
                Equipment Name

                <input
                  required
                  value={editing.name}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      name: e.target.value,
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-[#e7e1db] p-3 font-normal outline-none focus:border-[#a4c84b]"
                />
              </label>

              <label className="block text-sm font-semibold text-[#26382b]">
                Category

                <input
                  required
                  value={editing.category}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      category: e.target.value,
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-[#e7e1db] p-3 font-normal outline-none focus:border-[#a4c84b]"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block text-sm font-semibold text-[#26382b]">
                  Price

                  <input
                    required
                    min="0"
                    type="number"
                    value={editing.rentalPrice}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        rentalPrice: Number(e.target.value),
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-[#e7e1db] p-3 font-normal outline-none"
                  />
                </label>

                <label className="block text-sm font-semibold text-[#26382b]">
                  Rental Type

                  <select
                    value={editing.rentalType}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        rentalType: e.target.value,
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-[#e7e1db] bg-white p-3 font-normal outline-none"
                  >
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Monthly</option>
                  </select>
                </label>
              </div>

              <label className="block text-sm font-semibold text-[#26382b]">
                Available Quantity

                <input
                  required
                  min="0"
                  type="number"
                  value={editing.availableQuantity}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      availableQuantity: Number(e.target.value),
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-[#e7e1db] p-3 font-normal outline-none"
                />
              </label>

              <button
                disabled={saving}
                className="w-full rounded-xl bg-[#26382b] py-3 font-bold text-white hover:bg-[#354b39] disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6">
            <h2 className="text-xl font-bold text-[#26382b]">
              Delete Equipment?
            </h2>

            <p className="mt-2 text-sm text-[#737d72]">
              This action cannot be undone. Are you sure you want to
              delete this listing?
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setDeleting(null)}
                className="flex-1 rounded-xl border border-[#e7e1db] py-3 text-sm font-bold text-[#26382b]"
              >
                Cancel
              </button>

              <button
                onClick={() => deleteEquipment(deleting)}
                disabled={saving}
                className="flex-1 rounded-xl bg-red-600 py-3 text-sm font-bold text-white disabled:opacity-50"
              >
                {saving ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

