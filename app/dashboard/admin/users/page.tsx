
"use client";

import { useEffect, useState } from "react";
import { Search, Users, ShieldCheck } from "lucide-react";

type User = {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "owner" | "user";
  status?: "active" | "suspended";
  createdAt?: string;
};

export default function AllUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/admin/users");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load users");
      }

      setUsers(data);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const updateUser = async (
    id: string,
    field: "role" | "status",
    value: string
  ) => {
    try {
      setMessage("");

      const response = await fetch(`/api/admin/users/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ [field]: value }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      setMessage(data.message);
      await fetchUsers();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name?.toLowerCase().includes(search.toLowerCase()) ||
      user.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div>
        <p className="text-sm font-semibold text-[#8b9589]">
          ADMINISTRATION
        </p>

        <h1 className="mt-2 text-3xl font-black text-[#26382b]">
          All Users
        </h1>

        <p className="mt-2 text-sm text-[#737d72]">
          Manage registered users and their account permissions.
        </p>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#e7e1db] bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="grid size-11 place-items-center rounded-xl bg-[#eaf3df] text-[#26382b]">
              <Users size={21} />
            </div>
            <div>
              <p className="text-sm text-[#737d72]">Total Users</p>
              <h2 className="text-2xl font-black text-[#26382b]">
                {users.length}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#e7e1db] bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="grid size-11 place-items-center rounded-xl bg-[#eaf3df] text-[#26382b]">
              <ShieldCheck size={21} />
            </div>
            <div>
              <p className="text-sm text-[#737d72]">Active Accounts</p>
              <h2 className="text-2xl font-black text-[#26382b]">
                {users.filter((user) => user.status !== "suspended").length}
              </h2>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-7 rounded-3xl border border-[#e7e1db] bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-[#26382b]">
              Registered Users
            </h2>
            <p className="mt-1 text-sm text-[#737d72]">
              View and manage all Gearloop accounts.
            </p>
          </div>

          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b9589]"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
              className="w-full rounded-xl border border-[#e7e1db] bg-[#faf7f3] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#a4c84b] sm:w-64"
            />
          </div>
        </div>

        {message && (
          <p className="mt-4 rounded-xl bg-[#eaf3df] p-3 text-sm text-[#26382b]">
            {message}
          </p>
        )}

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#e7e1db] text-[#737d72]">
                <th className="px-4 py-4 font-semibold">User</th>
                <th className="px-4 py-4 font-semibold">Role</th>
                <th className="px-4 py-4 font-semibold">Joined</th>
                <th className="px-4 py-4 font-semibold">Account Status</th>
                <th className="px-4 py-4 font-semibold">Manage Role</th>
                <th className="px-4 py-4 font-semibold">Manage User</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-[#737d72]">
                    Loading users...
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-[#737d72]">
                    No users found.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="border-b border-[#e7e1db] last:border-0"
                  >
                    <td className="px-4 py-4">
                      <p className="font-bold text-[#26382b]">
                        {user.name || "Unnamed User"}
                      </p>
                      <p className="mt-1 text-xs text-[#8b9589]">
                        {user.email}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <span className="rounded-full bg-[#eaf3df] px-3 py-1 text-xs font-bold capitalize text-[#26382b]">
                        {user.role}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-[#737d72]">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString()
                        : "—"}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          user.status === "suspended"
                            ? "bg-red-50 text-red-600"
                            : "bg-green-50 text-green-700"
                        }`}
                      >
                        {user.status || "active"}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <select
                        value={user.role}
                        onChange={(e) =>
                          updateUser(user._id, "role", e.target.value)
                        }
                        className="rounded-lg border border-[#e7e1db] bg-[#faf7f3] px-3 py-2 text-xs font-semibold text-[#26382b] outline-none"
                      >
                        <option value="user">User</option>
                        <option value="owner">Owner</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>

                    <td className="px-4 py-4">
                      <button
                        onClick={() =>
                          updateUser(
                            user._id,
                            "status",
                            user.status === "suspended" ? "active" : "suspended"
                          )
                        }
                        className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                          user.status === "suspended"
                            ? "bg-green-50 text-green-700 hover:bg-green-100"
                            : "bg-red-50 text-red-600 hover:bg-red-100"
                        }`}
                      >
                        {user.status === "suspended" ? "Activate" : "Suspend"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-xs text-[#8b9589]">
          Showing {filteredUsers.length} of {users.length} users
        </p>
      </div>
    </div>
  );
}
