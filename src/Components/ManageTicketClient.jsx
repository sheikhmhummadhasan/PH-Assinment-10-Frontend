"use client";
import { useState, useEffect } from "react";
import {
  approveTickets,
  deleteTickets,
  rejectTickets,
} from "@/app/lib/machin";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import {
  Search,
  Ticket,
  CheckCircle2,
  Clock,
  Trash2,
  XCircle,
} from "lucide-react";

const ManageTicketClient = ({ initialTickets = [] }) => {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const filteredTickets = initialTickets.filter((ticket) => {
    const searchText = search.toLowerCase();

    return (
      ticket.ticketTitle?.toLowerCase().includes(searchText) ||
      ticket.from?.toLowerCase().includes(searchText) ||
      ticket.to?.toLowerCase().includes(searchText) ||
      ticket.transportType?.toLowerCase().includes(searchText)
    );
  });

  const handleApprove = async (id, status) => {
    // console.log(status)
    try {
      await approveTickets(id, status);
      toast.success("Ticket approved successfully!");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Approval failed!");
    }
  };

  const handleReject = async (id, status) => {
    // console.log(status)
    try {
      await rejectTickets(id, status);
      toast.success("Ticket rejected successfully!");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Rejection failed!");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this ticket?"
    );
    if (!confirmed) return;
    try {
      await deleteTickets(id);
      toast.success("Ticket deleted successfully!");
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
              Manage Tickets
            </h2>

            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              {filteredTickets.length} tickets found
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
              placeholder="Search tickets..."
              className="w-full rounded-lg border border-[#E2E8F0] bg-transparent py-3 pl-10 pr-4 text-sm outline-none focus:border-[#0F766E] dark:border-white/10 sm:w-64"
            />
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead>
              <tr className="border-b border-[#E2E8F0] text-xs uppercase text-[#64748B] dark:border-white/10 dark:text-slate-400">
                <th className="px-4 py-4">Ticket</th>
                <th className="px-4 py-4">Route</th>
                <th className="px-4 py-4">Type</th>
                <th className="px-4 py-4">Price</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredTickets.map((ticket) => {
                const ticketId =  ticket._id;
                const status = ticket.status;
                const isApproved = status === "approved";
                const isRejected = status === "rejected";
                // console.log(ticket)
                return (
                  <tr
                    key={ticketId}
                    className="border-b border-[#E2E8F0] last:border-0 dark:border-white/10"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        {ticket.image ? (
                          <img
                            src={ticket.image}
                            alt={ticket.ticketTitle || "Ticket"}
                            className="h-12 w-14 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-14 items-center justify-center rounded-lg bg-[#CCFBF1] text-[#0F766E]">
                            <Ticket size={22} />
                          </div>
                        )}

                        <div>
                          <p className="font-semibold text-[#0F172A] dark:text-white">
                            {ticket.ticketTitle || "Untitled Ticket"}
                          </p>

                          <p className="text-xs text-[#64748B] dark:text-slate-400">
                            Quantity: {ticket.quantity ?? 0}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm text-[#64748B] dark:text-slate-300">
                      {ticket.from} → {ticket.to}
                    </td>

                    <td className="px-4 py-4">
                      <span className="rounded-lg bg-[#CCFBF1] px-3 py-1 text-xs font-bold capitalize text-[#0F766E]">
                        {ticket.transportType || "N/A"}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-sm font-semibold text-[#0F172A] dark:text-white">
                      ৳{ticket.price}
                    </td>

                    <td className="px-4 py-4">
                      {isApproved ? (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                          <CheckCircle2 size={13} />
                          Approved
                        </span>
                      ) : isRejected ? (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
                          <XCircle size={13} />
                          Rejected
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                          <Clock size={13} />
                          Pending
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        {status === "pending" && (
                          <>
                            <button
                              onClick={() =>
                                handleApprove(ticketId, "approved")
                              }
                              className="rounded-lg bg-[#0F766E] px-3 py-2 text-xs font-bold text-white hover:bg-[#115E59]"
                            >
                              Approve
                            </button>

                            <button
                              onClick={() =>
                                handleReject(ticketId, "rejected")
                              }
                              className="rounded-lg bg-orange-100 px-3 py-2 text-xs font-bold text-orange-700 hover:bg-orange-200"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        <button
                          onClick={() => handleDelete(ticketId)}
                          className="inline-flex items-center gap-1 rounded-lg bg-red-100 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-200"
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

          {filteredTickets.length === 0 && (
            <div className="py-16 text-center">
              <Ticket
                size={35}
                className="mx-auto text-[#94A3B8]"
              />

              <h3 className="mt-3 font-bold text-[#0F172A] dark:text-white">
                No tickets found
              </h3>

              <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
                Try another search.
              </p>
            </div>
          )}
        </div>

        <div className="mt-5 border-t border-[#E2E8F0] pt-5 text-sm text-[#64748B] dark:border-white/10 dark:text-slate-400">
          Total Tickets: {filteredTickets.length}
        </div>
      </div>
    </div>
  );
};

export default ManageTicketClient;
