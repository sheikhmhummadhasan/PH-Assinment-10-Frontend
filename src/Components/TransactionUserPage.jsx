
"use client";

import { useState } from "react";
import {
  ReceiptText,
  Search,
  CalendarDays,
  MapPin,
  ArrowRight,
  Wallet,
} from "lucide-react";

const TransactionUserPage = ({ user, transactions = [] }) => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filters = ["All", "Pending", "Accepted", "Paid", "Rejected"];

  const filteredTransactions = transactions.filter((transaction) => {
    const status = transaction.status || transaction.paymentStatus || "";
    const title = transaction.ticketTitle || transaction.title || "";
    const transactionId = transaction._id || transaction.transactionId || "";

    const matchesFilter =
      activeFilter === "All" ||
      status.toLowerCase() === activeFilter.toLowerCase();

    const matchesSearch =
      title.toLowerCase().includes(search.toLowerCase()) ||
      transactionId.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "paid":
        return "bg-green-100 text-green-700";
      case "accepted":
        return "bg-blue-100 text-blue-700";
      case "pending":
        return "bg-orange-100 text-orange-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 text-[#0F172A] md:p-8">
      <div className="mx-auto max-w-6xl space-y-6">

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold md:text-3xl">
              Transaction History
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              Welcome, {user?.name || "User"}. Manage your ticket transactions.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-md border border-[#E2E8F0] bg-white px-4 py-3">
            <ReceiptText size={20} className="text-[#0F766E]" />
            <span className="text-sm font-medium">
              {transactions.length} Transactions
            </span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-md border border-[#E2E8F0] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#64748B]">Total Transactions</p>
              <ReceiptText className="text-[#0F766E]" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold">
              {transactions.length}
            </h2>
          </div>

          <div className="rounded-md border border-[#E2E8F0] bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#64748B]">Paid Transactions</p>
              <Wallet className="text-green-600" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold">
              {
                transactions.filter(
                  (item) =>
                    (item.status || item.paymentStatus)?.toLowerCase() ===
                    "paid"
                ).length
              }
            </h2>
          </div>
        </div>

        <div className="rounded-md border border-[#E2E8F0] bg-white p-4 md:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold">My Transactions</h2>
              <p className="mt-1 text-sm text-[#64748B]">
                View and track your booking transactions.
              </p>
            </div>

            <div className="relative w-full md:max-w-xs">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]"
              />
              <input
                type="text"
                placeholder="Search transaction..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-md border border-[#E2E8F0] py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#0F766E]"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                  activeFilter === filter
                    ? "bg-[#0F766E] text-white"
                    : "bg-[#F1F5F9] text-[#64748B] hover:bg-[#E2E8F0]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-4">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction, index) => {
                const status =
                  transaction.status || transaction.paymentStatus || "Unknown";

                return (
                  <div
                    key={transaction._id || transaction.transactionId || index}
                    className="rounded-md border border-[#E2E8F0] p-4 transition hover:border-[#0F766E] md:p-5"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-semibold">
                            {transaction.ticketTitle ||
                              transaction.title ||
                              "Ticket Booking"}
                          </h3>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusStyle(
                              status
                            )}`}
                          >
                            {status}
                          </span>
                        </div>

                        <p className="mt-2 text-xs text-[#64748B]">
                          Transaction ID:{" "}
                          {transaction.transactionId || transaction._id || "N/A"}
                        </p>
                      </div>

                      <div className="sm:text-right">
                        <p className="text-xs text-[#64748B]">Total Amount</p>
                        <p className="mt-1 text-xl font-bold text-[#0F766E]">
                          ৳
                          {transaction.totalPrice ??
                            transaction.amount ??
                            transaction.price ??
                            0}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-3 border-t border-[#E2E8F0] pt-4 sm:grid-cols-3">
                      <div className="flex items-center gap-2 text-sm text-[#64748B]">
                        <MapPin size={17} />
                        <span>
                          {transaction.from || "N/A"} →{" "}
                          {transaction.to || "N/A"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-[#64748B]">
                        <CalendarDays size={17} />
                        <span>
                          {formatDate(
                            transaction.departureDate || transaction.createdAt
                          )}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-[#64748B]">
                        <ReceiptText size={17} />
                        <span>Quantity: {transaction.quantity || 1}</span>
                      </div>
                    </div>

                    {transaction.status?.toLowerCase() === "accepted" && (
                      <div className="mt-4 border-t border-[#E2E8F0] pt-4">
                        <p className="text-sm font-medium text-blue-600">
                          Your booking has been accepted.
                        </p>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="py-16 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F1F5F9]">
                  <ReceiptText size={30} className="text-[#64748B]" />
                </div>

                <h3 className="mt-4 text-lg font-semibold">
                  No Transactions Found
                </h3>

                <p className="mt-2 text-sm text-[#64748B]">
                  {search || activeFilter !== "All"
                    ? "No transactions match your search or filter."
                    : "Your booking transactions will appear here."}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionUserPage;
