import { auth } from "@/app/lib/auth";
import { getBookingsTicketsVendor } from "@/app/lib/machin";
import { headers } from "next/headers";
import React from "react";
export const instant = false

const RevenuePage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const userId = session?.user?.id;

  if (!userId) {
    return <div className="p-6">Please login to continue.</div>;
  }

  const myBookings = await getBookingsTicketsVendor(userId);

  const totalRevenue = myBookings?.reduce(
    (total, booking) => total + Number(booking.amount || 0),
    0
  );

  const totalTickets = myBookings?.reduce(
    (total, booking) => total + Number(booking.quantity || 0),
    0
  );

  const totalBookings = myBookings?.length || 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Revenue Overview
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Track your ticket sales and payment earnings.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Revenue</p>
          <h2 className="mt-2 text-2xl font-bold text-teal-700">
            ৳{totalRevenue.toLocaleString("en-BD")}
          </h2>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Bookings</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            {totalBookings}
          </h2>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Tickets Sold</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            {totalTickets}
          </h2>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white">
        <div className="border-b border-slate-200 p-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Revenue History
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Your completed ticket payments.
          </p>
        </div>

        {!myBookings?.length ? (
          <div className="p-10 text-center">
            <h3 className="font-semibold text-slate-700">
              No revenue found!
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Your payment history will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Ticket</th>
                  <th className="p-4">Quantity</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Payment Date</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {myBookings.map((booking) => (
                  <tr key={booking._id} className="text-slate-700">
                    <td className="p-4">
                      <p className="font-medium">
                        {booking.customer_details?.name || "N/A"}
                      </p>
                      <p className="text-xs text-slate-500">
                        {booking.customer_details?.email || "N/A"}
                      </p>
                    </td>

                    <td className="p-4 font-medium">
                      {booking.ticketTitle ||
                        (typeof booking.from === "object"
                          ? booking.from?.ticketTitle
                          : "N/A")}
                    </td>

                    <td className="p-4">{booking.quantity}</td>

                    <td className="p-4 font-semibold text-teal-700">
                      ৳{Number(booking.amount || 0).toLocaleString("en-BD")}
                    </td>

                    <td className="p-4">
                      {booking.paymentDate
                        ? new Date(booking.paymentDate).toLocaleDateString(
                            "en-GB"
                          )
                        : "N/A"}
                    </td>

                    <td className="p-4">
                      <span className="rounded-md bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                        {booking.payment_status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default RevenuePage;