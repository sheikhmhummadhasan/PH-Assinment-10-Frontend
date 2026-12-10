
import { auth } from "@/app/lib/auth";
import { getBookingTicket } from "@/app/lib/machin";
import { headers } from "next/headers";
import {
  Ticket,
  MapPin,
  CalendarDays,
  Clock,
  CreditCard,
  Package,
} from "lucide-react";
import Link from "next/link";

const BookingUserPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const userId = session?.user?.id;

  if (!userId) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-500">Please login to view your bookings.</p>
      </div>
    );
  }

  const getBooking = await getBookingTicket(userId);
  const bookings = Array.isArray(getBooking)
    ? getBooking
    : getBooking?.data || [];

  return (
    <main className="min-h-screen bg-[#F8FAFC] p-4 dark:bg-[#0B1220] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#0F172A] dark:text-white sm:text-3xl">
            My Bookings
          </h1>
          <p className="mt-2 text-sm text-[#64748B] dark:text-gray-400">
            View and manage all your booked tickets.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 dark:border-white/10 dark:bg-[#131C2E]">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-teal-50 p-3 dark:bg-teal-500/10">
                <Ticket className="text-[#0F766E] dark:text-[#2DD4BF]" />
              </div>
              <div>
                <p className="text-sm text-[#64748B] dark:text-gray-400">
                  Total Bookings
                </p>
                <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white">
                  {bookings.length}
                </h2>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 dark:border-white/10 dark:bg-[#131C2E]">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-orange-50 p-3 dark:bg-orange-500/10">
                <Package className="text-[#F97316]" />
              </div>
              <div>
                <p className="text-sm text-[#64748B] dark:text-gray-400">
                  Total Tickets
                </p>
                <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white">
                  {bookings.reduce(
                    (total, booking) => total + Number(booking.quantity || 0),
                    0
                  )}
                </h2>
              </div>
            </div>
          </div>
        </div>

        {bookings.length === 0 ? (
          <div className="rounded-xl border border-[#E2E8F0] bg-white px-5 py-16 text-center dark:border-white/10 dark:bg-[#131C2E]">
            <Ticket
              size={48}
              className="mx-auto text-[#94A3B8]"
            />
            <h2 className="mt-4 text-xl font-semibold text-[#0F172A] dark:text-white">
              No Bookings Found
            </h2>
            <p className="mt-2 text-sm text-[#64748B] dark:text-gray-400">
              You have not booked any tickets yet.
            </p>
            <Link
              href="/allTickets"
              className="mt-6 inline-flex items-center rounded-lg bg-[#0F766E] px-5 py-3 font-semibold text-white hover:bg-[#115E59]"
            >
              Explore Tickets
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {bookings.map((booking) => (
              <div
                key={booking._id || booking.sessionId}
                className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white dark:border-white/10 dark:bg-[#131C2E]"
              >
                <div className="flex items-center justify-between border-b border-[#E2E8F0] p-4 dark:border-white/10">
                  <div className="flex items-center gap-2">
                    <Ticket className="text-[#0F766E] dark:text-[#2DD4BF]" />
                    <span className="font-semibold text-[#0F172A] dark:text-white">
                      Ticket Booking
                    </span>
                  </div>

                  <span className="rounded-md bg-green-50 px-3 py-1 text-xs font-semibold text-green-600 dark:bg-green-500/10">
                    {booking.payment_status || "Paid"}
                  </span>
                </div>

                <div className="space-y-4 p-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-[#64748B] dark:text-gray-400">
                        Ticket ID
                      </p>
                      <p className="mt-1 break-all text-sm font-semibold text-[#0F172A] dark:text-white">
                        {booking.ticketId || "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#64748B] dark:text-gray-400">
                        Quantity
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#0F172A] dark:text-white">
                        {booking.quantity || 0} Tickets
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-[#64748B] dark:text-gray-400">
                        Total Amount
                      </p>
                      <p className="mt-1 text-lg font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                        {new Intl.NumberFormat("en-BD", {
                          style: "currency",
                          currency: (booking.currency || "BDT").toUpperCase(),
                        }).format(Number(booking.amount || 0))}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-[#64748B] dark:text-gray-400">
                        Payment Mode
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#0F172A] dark:text-white">
                        {booking.mode || "Payment"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-[#64748B] dark:text-gray-400">
                      Customer Email
                    </p>
                    <p className="mt-1 break-all text-sm text-[#0F172A] dark:text-white">
                      {booking.customer_details?.email || "N/A"}
                    </p>
                  </div>

                  <div className="border-t border-[#E2E8F0] pt-4 dark:border-white/10">
                    <p className="text-xs text-[#64748B] dark:text-gray-400">
                      Transaction ID
                    </p>
                    <p className="mt-1 break-all text-xs text-[#0F172A] dark:text-gray-300">
                      {booking.sessionId || "N/A"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-gray-400">
                    <CalendarDays size={15} />
                    {booking.paymentDate
                      ? new Date(booking.paymentDate).toLocaleString("en-BD")
                      : "Date not available"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default BookingUserPage;
