
"use client";

import { useState, useEffect } from "react";
import { approveUsers, deleteUsers } from "@/app/lib/machin";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import {
  Search,
  Users,
  CheckCircle2,
  Clock,
  Trash2,
} from "lucide-react";

const ManageUsersClient = ({ initialUsers }) => {
  const router = useRouter();
  const [search, setSearch] = useState("");
console.log(initialUsers)

  const filteredUsers = initialUsers.filter((user) => {
    const searchText = search.toLowerCase();

    return (
      user.role === "user" &&
      (user.name?.toLowerCase().includes(searchText) ||
        user.email?.toLowerCase().includes(searchText))
    );
  });

  const handleApprove = async (id, status) => {
    try {
      await approveUsers(id, status);
      toast.success("User approved successfully!");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Approval failed!");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    try {
      await deleteUsers(id);

      setUsers((prevUsers) =>
        prevUsers.filter(
          (user) => String(user.id || user._id) !== String(id)
        )
      );

      toast.success("User deleted successfully!");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Delete failed!");
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#131C2E]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#0F172A] dark:text-white">
              Manage Registered Users
            </h2>

            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              {filteredUsers.length} users found
            </p>
          </div>

          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or email..."
              className="w-full rounded-lg border border-[#E2E8F0] bg-transparent py-3 pl-10 pr-4 text-sm outline-none focus:border-[#0F766E] dark:border-white/10 sm:w-64"
            />
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead>
              <tr className="border-b border-[#E2E8F0] text-xs uppercase text-[#64748B] dark:border-white/10 dark:text-slate-400">
                <th className="px-4 py-4">User</th>
                <th className="px-4 py-4">Role</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Joined</th>
                <th className="px-4 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => {
                const userId = user.id || user._id;
                const isApproved =
                  user.status?.toLowerCase() === "approved";

                return (
                  <tr
                    key={userId}
                    className="border-b border-[#E2E8F0] last:border-0 dark:border-white/10"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        {user.image ? (
                          <img
                            src={user.image}
                            alt={user.name || "User"}
                            className="h-10 w-10 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#CCFBF1] font-bold text-[#0F766E]">
                            {user.name?.charAt(0)?.toUpperCase() || "U"}
                          </div>
                        )}

                        <div>
                          <p className="font-semibold text-[#0F172A] dark:text-white">
                            {user.name || "Unnamed User"}
                          </p>

                          <p className="text-xs text-[#64748B] dark:text-slate-400">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <span className="rounded-lg bg-[#CCFBF1] px-3 py-1 text-xs font-bold capitalize text-[#0F766E]">
                        {user.role || "user"}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      {isApproved ? (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                          <CheckCircle2 size={13} />
                          Approved
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                          <Clock size={13} />
                          Pending
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-4 text-sm text-[#64748B] dark:text-slate-400">
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString("en-GB")
                        : "N/A"}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        {!isApproved && (
                          <button
                            onClick={() =>
                              handleApprove(userId, "approved")
                            }
                            className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#115E59]"
                          >
                            <CheckCircle2 size={14} />
                            Approve
                          </button>
                        )}

                        <button
                          onClick={() => handleDelete(userId)}
                          className="inline-flex items-center gap-2 rounded-lg bg-red-100 px-3 py-2 text-xs font-bold text-red-700 transition hover:bg-red-200"
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredUsers.length === 0 && (
            <div className="py-16 text-center">
              <Users
                size={35}
                className="mx-auto text-[#94A3B8]"
              />

              <h3 className="mt-3 font-bold text-[#0F172A] dark:text-white">
                No users found
              </h3>

              <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
                Try another search.
              </p>
            </div>
          )}
        </div>

        <div className="mt-5 border-t border-[#E2E8F0] pt-5 text-sm text-[#64748B] dark:border-white/10 dark:text-slate-400">
          Total Users: {filteredUsers.length}
        </div>
      </div>
    </div>
  );
};

export default ManageUsersClient;
