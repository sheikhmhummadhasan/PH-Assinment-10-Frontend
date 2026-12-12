import { auth } from "@/app/lib/auth";
import { getBookingsTicketsVendor } from "@/app/lib/machin";
import { headers } from "next/headers";
export const instant = false

const BookingsPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const userId = session?.user?.id;

  if (!userId) {
    return <div className="p-6">Please login to continue.</div>;
  }

  const myBookings = await getBookingsTicketsVendor(userId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Customer Bookings
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage bookings and payment information for your tickets.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Bookings</p>
          <h2 className="mt-2 text-2xl font-bold">
            {myBookings?.length || 0}
          </h2>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Tickets Sold</p>
          <h2 className="mt-2 text-2xl font-bold">
            {myBookings?.reduce(
              (total, booking) => total + Number(booking.quantity || 0),
              0
            )}
          </h2>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Revenue</p>
          <h2 className="mt-2 text-2xl font-bold text-teal-700">
            ৳
            {myBookings
              ?.reduce(
                (total, booking) => total + Number(booking.amount || 0),
                0
              )
              .toLocaleString("en-BD")}
          </h2>
        </div>
      </div>

      {!myBookings?.length ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center">
          <h2 className="text-lg font-semibold text-slate-700">
            No bookings found!
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Customer bookings will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Ticket</th>
                <th className="p-4">Route</th>
                <th className="p-4">Quantity</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Booking Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {myBookings.map((booking) => (
                <tr key={booking._id} className="text-slate-700">
                  <td className="p-4">
                    <p className="font-semibold">
                      {booking.customer_details?.name || "N/A"}
                    </p>
                    <p className="text-xs text-slate-500">
                      {booking.customer_details?.email || "N/A"}
                    </p>
                  </td>

                  <td className="p-4 font-medium">
                    {booking.ticketTitle || "N/A"}
                  </td>

                  <td className="p-4">
                    {booking.from || "N/A"} → {booking.to || "N/A"}
                  </td>

                  <td className="p-4">{booking.quantity}</td>

                  <td className="p-4 font-semibold">
                    ৳{Number(booking.amount || 0).toLocaleString("en-BD")}
                  </td>

                  <td className="p-4">
                    <span className="rounded-md bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                      {booking.payment_status}
                    </span>
                  </td>

                  <td className="p-4">
                    {booking.paymentDate
                      ? new Date(booking.paymentDate).toLocaleDateString(
                          "en-GB"
                        )
                      : "N/A"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BookingsPage;