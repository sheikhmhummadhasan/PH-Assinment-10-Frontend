
import { auth } from "@/app/lib/auth";
import {
  getTicketsByUserId,
  getBookingsTicketsVendor,
} from "@/app/lib/machin";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  Ticket,
  CheckCircle,
  Clock,
  XCircle,
  Users,
  Wallet,
  Plus,
  ArrowRight,
  TrendingUp,
  ClipboardList,
  Bus,
} from "lucide-react";
export const instance = false;
const VendorDashboardPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/login");
  if (session.user.role !== "vendor") redirect("/");

  const userId = session.user.id;

  const [ticketsData, bookingsData] = await Promise.all([
    getTicketsByUserId(userId),
    getBookingsTicketsVendor(userId),
  ]);

  const myTickets = Array.isArray(ticketsData) ? ticketsData : [];
  const myBookings = Array.isArray(bookingsData) ? bookingsData : [];

  const paidBookings = myBookings.filter(
    (booking) => booking.payment_status === "paid"
  );

  const totalTickets = myTickets.length;

  const approvedTickets = myTickets.filter(
    (ticket) => ticket.status === "approved"
  ).length;

  const pendingTickets = myTickets.filter(
    (ticket) => ticket.status === "pending"
  ).length;

  const rejectedTickets = myTickets.filter(
    (ticket) => ticket.status === "rejected"
  ).length;

  const totalBookings = paidBookings.length;

  const ticketsSold = paidBookings.reduce(
    (total, booking) => total + Number(booking.quantity || 0),
    0
  );

  const totalRevenue = paidBookings.reduce(
    (total, booking) => total + Number(booking.amount || 0),
    0
  );

  const stats = [
    {
      title: "Total Tickets",
      value: totalTickets,
      icon: Ticket,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Approved Tickets",
      value: approvedTickets,
      icon: CheckCircle,
      color: "bg-green-100 text-green-700",
    },
    {
      title: "Pending Tickets",
      value: pendingTickets,
      icon: Clock,
      color: "bg-yellow-100 text-yellow-700",
    },
    {
      title: "Rejected Tickets",
      value: rejectedTickets,
      icon: XCircle,
      color: "bg-red-100 text-red-700",
    },
    {
      title: "Total Bookings",
      value: totalBookings,
      icon: Users,
      color: "bg-purple-100 text-purple-700",
    },
    {
      title: "Tickets Sold",
      value: ticketsSold,
      icon: Bus,
      color: "bg-orange-100 text-orange-700",
    },
    {
      title: "Total Revenue",
      value: `৳${totalRevenue.toLocaleString("en-BD")}`,
      icon: Wallet,
      color: "bg-teal-100 text-teal-700",
    },
  ];

  const recentBookings = [...paidBookings]
    .sort(
      (a, b) =>
        new Date(b.paymentDate || 0) - new Date(a.paymentDate || 0)
    )
    .slice(0, 5);

  const recentTickets = [...myTickets]
    .sort(
      (a, b) =>
        new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    )
    .slice(0, 5);

  const quickActions = [
    {
      title: "Add New Ticket",
      description: "Create and submit a new ticket.",
      href: "/vandorDashbord/add-ticket",
      icon: Plus,
    },
    {
      title: "My Tickets",
      description: "Manage all your submitted tickets.",
      href: "/vandorDashbord/my-tickets",
      icon: Ticket,
    },
    {
      title: "Customer Bookings",
      description: "See who booked your tickets.",
      href: "/vandorDashbord/bookings",
      icon: ClipboardList,
    },
    {
      title: "Revenue",
      description: "Check your ticket sales and earnings.",
      href: "/vandorDashbord/revenue",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Vendor Overview
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Welcome back, {session.user.name || "Vendor"}! Here is your business summary.
          </p>
        </div>

        <Link
          href="/vandorDashbord/add-ticket"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#115E59]"
        >
          <Plus size={18} />
          Add New Ticket
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#131C2E]"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {item.title}
                </p>

                <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${item.color}`}>
                  <Icon size={21} />
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
                {item.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">
          Quick Actions
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-[#0F766E] hover:shadow-md dark:border-white/10 dark:bg-[#131C2E]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#CCFBF1] text-[#0F766E]">
                    <Icon size={21} />
                  </div>

                  <ArrowRight
                    size={18}
                    className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#0F766E]"
                  />
                </div>

                <h3 className="mt-4 font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent Bookings */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#131C2E]">
        <div className="flex items-center justify-between border-b border-slate-200 p-5 dark:border-white/10">
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white">
              Recent Bookings
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Latest customer payments.
            </p>
          </div>

          <Link
            href="/vandorDashbord/bookings"
            className="text-sm font-semibold text-[#0F766E] hover:underline"
          >
            View All
          </Link>
        </div>

        {recentBookings.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No bookings found yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500 dark:bg-slate-800">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Ticket</th>
                  <th className="p-4">Quantity</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Payment</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                {recentBookings.map((booking) => (
                  <tr key={booking._id}>
                    <td className="p-4">
                      <p className="font-semibold text-slate-800 dark:text-white">
                        {booking.customer_details?.name || "N/A"}
                      </p>
                      <p className="text-xs text-slate-500">
                        {booking.customer_details?.email || "N/A"}
                      </p>
                    </td>

                    <td className="p-4 text-slate-700 dark:text-slate-300">
                      {booking.ticketTitle ||
                        booking.from?.ticketTitle ||
                        "N/A"}
                    </td>

                    <td className="p-4 text-slate-700 dark:text-slate-300">
                      {booking.quantity || 0}
                    </td>

                    <td className="p-4 font-semibold text-[#0F766E]">
                      ৳{Number(booking.amount || 0).toLocaleString("en-BD")}
                    </td>

                    <td className="p-4">
                      <span className="rounded-md bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
                        Paid
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Recent Tickets */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#131C2E]">
        <div className="flex items-center justify-between border-b border-slate-200 p-5 dark:border-white/10">
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white">
              Recently Added Tickets
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Your latest submitted tickets.
            </p>
          </div>

          <Link
            href="/vandorDashbord/my-tickets"
            className="text-sm font-semibold text-[#0F766E] hover:underline"
          >
            View All
          </Link>
        </div>

        {recentTickets.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            You have not added any tickets yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500 dark:bg-slate-800">
                <tr>
                  <th className="p-4">Ticket</th>
                  <th className="p-4">Route</th>
                  <th className="p-4">Transport</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200 dark:divide-white/10">
                {recentTickets.map((ticket) => (
                  <tr key={ticket._id}>
                    <td className="p-4 font-semibold text-slate-800 dark:text-white">
                      {ticket.ticketTitle}
                    </td>

                    <td className="p-4 text-slate-600 dark:text-slate-300">
                      {ticket.from} → {ticket.to}
                    </td>

                    <td className="p-4 text-slate-600 dark:text-slate-300">
                      {ticket.transportType}
                    </td>

                    <td className="p-4 font-semibold text-slate-800 dark:text-white">
                      ৳{Number(ticket.price || 0).toLocaleString("en-BD")}
                    </td>

                    <td className="p-4">
                      <span
                        className={`rounded-md px-2 py-1 text-xs font-semibold ${
                          ticket.status === "approved"
                            ? "bg-green-100 text-green-700"
                            : ticket.status === "rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {ticket.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default VendorDashboardPage;
