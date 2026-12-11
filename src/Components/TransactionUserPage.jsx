
"use client";

import { useState } from "react";
import {
  ReceiptText,
  Search,
  CalendarDays,
  MapPin,
  Wallet,
  Package,
  CreditCard,
} from "lucide-react";

const TransactionUserPage = ({ user, transactions = [] }) => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const safeText = (value, fallback = "N/A") => {
    if (value === null || value === undefined || value === "") {
      return fallback;
    }

    if (typeof value === "object") {
      if (Array.isArray(value)) return value.map((item) => safeText(item, "")).join(", ");

      return (
        value.ticketTitle ||
        value.title ||
        value.name ||
        value._id ||
        fallback
      );
    }

    return String(value);
  };

  const bookingList = Array.isArray(transactions)
    ? transactions
    : Array.isArray(transactions?.data)
      ? transactions.data
      : [];

  const getTicket = (item) => {
    if (item?.ticketId && typeof item.ticketId === "object") {
      return item.ticketId;
    }

    if (item?.ticket && typeof item.ticket === "object") {
      return item.ticket;
    }

    return item || {};
  };

  const getStatus = (item) =>
    safeText(
      item?.payment_status ||
      item?.paymentStatus ||
      item?.status,
      "Unknown"
    );

  const getTitle = (item) => {
    const ticket = getTicket(item);

    return safeText(
      item?.ticketTitle ||
      ticket?.ticketTitle ||
      item?.title ||
      ticket?.title,
      "Ticket Booking"
    );
  };

  const getAmount = (item) =>
    Number(
      item?.amount ??
      item?.totalPrice ??
      item?.amount_total ??
      0
    );

  const getDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getTransactionId = (item) =>
    safeText(
      item?.sessionId ||
      item?.transactionId ||
      item?._id
    );

  const paidCount = bookingList.filter(
    (item) => getStatus(item).toLowerCase() === "paid"
  ).length;

  const filteredTransactions = bookingList.filter((item) => {
    const status = getStatus(item).toLowerCase();
    const title = getTitle(item).toLowerCase();
    const id = getTransactionId(item).toLowerCase();

    const matchesFilter =
      activeFilter === "All" ||
      status === activeFilter.toLowerCase();

    const matchesSearch =
      title.includes(search.toLowerCase()) ||
      id.includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const getStatusStyle = (status) => {
    switch (status.toLowerCase()) {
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

  const filters = ["All", "Pending", "Accepted", "Paid", "Rejected"];

  return (
    <main className="min-h-screen bg-[#F8FAFC] p-4 text-[#0F172A] md:p-8 dark:bg-[#0B1220] dark:text-white">
      <div className="mx-auto max-w-6xl space-y-6">

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold md:text-3xl">
              Transaction History
            </h1>
            <p className="mt-2 text-sm text-[#64748B]">
              Welcome, {safeText(user?.name, "User")}. Manage your ticket transactions.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-md border border-[#E2E8F0] bg-white px-4 py-3 dark:border-white/10 dark:bg-[#131C2E]">
            <ReceiptText size={20} className="text-[#0F766E]" />
            <span className="text-sm font-medium">
              {bookingList.length} Transactions
            </span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-md border border-[#E2E8F0] bg-white p-5 dark:border-white/10 dark:bg-[#131C2E]">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#64748B]">Total Transactions</p>
              <ReceiptText className="text-[#0F766E]" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold">
              {bookingList.length}
            </h2>
          </div>

          <div className="rounded-md border border-[#E2E8F0] bg-white p-5 dark:border-white/10 dark:bg-[#131C2E]">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#64748B]">Paid Transactions</p>
              <Wallet className="text-green-600" size={22} />
            </div>
            <h2 className="mt-3 text-3xl font-bold">
              {paidCount}
            </h2>
          </div>
        </div>

        <div className="rounded-md border border-[#E2E8F0] bg-white p-4 md:p-6 dark:border-white/10 dark:bg-[#131C2E]">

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
                className="w-full rounded-md border border-[#E2E8F0] bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#0F766E] dark:border-white/10 dark:bg-[#0B1220]"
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
                    : "bg-[#F1F5F9] text-[#64748B] hover:bg-[#E2E8F0] dark:bg-[#0B1220]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="mt-6 space-y-4">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((transaction, index) => {
                const ticket = getTicket(transaction);
                const status = getStatus(transaction);
                const title = getTitle(transaction);

                const from = safeText(ticket?.from || transaction?.from);
                const to = safeText(ticket?.to || transaction?.to);

                const quantity = Number(transaction?.quantity || 1);
                const amount = getAmount(transaction);

                const transport = safeText(
                  ticket?.transportType || transaction?.transportType,
                  "Ticket Booking"
                );

                return (
                  <div
                    key={safeText(transaction?._id, index)}
                    className="rounded-md border border-[#E2E8F0] p-4 transition hover:border-[#0F766E] md:p-5 dark:border-white/10"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-semibold">{title}</h3>

                          <span className={`rounded-md px-3 py-1 text-xs font-semibold ${getStatusStyle(status)}`}>
                            {status}
                          </span>
                        </div>

                        <p className="mt-2 break-all text-xs text-[#64748B]">
                          Transaction ID: {getTransactionId(transaction)}
                        </p>
                      </div>

                      <div className="sm:text-right">
                        <p className="text-xs text-[#64748B]">Total Amount</p>
                        <p className="mt-1 text-xl font-bold text-[#0F766E]">
                          ৳{amount.toLocaleString("en-BD")}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-4 border-t border-[#E2E8F0] pt-4 sm:grid-cols-3 dark:border-white/10">
                      <div className="flex items-center gap-2 text-sm text-[#64748B]">
                        <MapPin size={17} />
                        <span>{from} → {to}</span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-[#64748B]">
                        <CalendarDays size={17} />
                        <span>
                          {getDate(
                            transaction?.paymentDate ||
                            transaction?.createdAt
                          )}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-[#64748B]">
                        <Package size={17} />
                        <span>Quantity: {quantity}</span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4 dark:border-white/10">
                      <div className="flex items-center gap-2 text-sm text-[#64748B]">
                        <CreditCard size={17} />
                        <span>
                          {transaction?.isTestMode ? "Stripe Test Mode" : "Payment"}
                        </span>
                      </div>

                      <span className="text-xs font-medium text-[#64748B]">
                        {transport}
                      </span>
                    </div>

                    {status.toLowerCase() === "accepted" && (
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
    </main>
  );
};

export default TransactionUserPage;
