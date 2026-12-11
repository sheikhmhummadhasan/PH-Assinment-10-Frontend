
import { auth } from "@/app/lib/auth";
import { getBookingTicket } from "@/app/lib/machin";
import { headers } from "next/headers";
import {
  Ticket,
  CalendarDays,
  CreditCard,
  Package,
  User,
  Mail,
  ReceiptText,
} from "lucide-react";
import Link from "next/link";

import TicketActions from "@/Components/TicketActions";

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

  const totalTickets = bookings.reduce(
    (total, booking) => total + Number(booking.quantity || 0),
    0,
  );

  const totalAmount = bookings.reduce(
    (total, booking) => total + Number(booking.amount || 0),
    0,
  );

  return (
    <main className="min-h-screen bg-[#F8FAFC] p-4 dark:bg-[#0B1220] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#0F172A] dark:text-white sm:text-3xl">
            My Bookings
          </h1>
          <p className="mt-2 text-sm text-[#64748B] dark:text-gray-400">
            View all your booked tickets and payment information.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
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
                  {totalTickets}
                </h2>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 dark:border-white/10 dark:bg-[#131C2E]">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-50 p-3 dark:bg-green-500/10">
                <CreditCard className="text-green-600" />
              </div>
              <div>
                <p className="text-sm text-[#64748B] dark:text-gray-400">
                  Total Spent
                </p>
                <h2 className="text-2xl font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                  ৳{totalAmount.toLocaleString("en-BD")}
                </h2>
              </div>
            </div>
          </div>
        </div>

        {bookings.length === 0 ? (
          <div className="rounded-xl border border-[#E2E8F0] bg-white px-5 py-16 text-center dark:border-white/10 dark:bg-[#131C2E]">
            <Ticket size={48} className="mx-auto text-[#94A3B8]" />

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
          <div className="grid grid-cols-1 gap-5">
            {bookings.map((booking) => {
              const ticket =
                typeof booking.ticketId === "object" &&
                booking.ticketId !== null
                  ? booking.ticketId
                  : typeof booking.ticket === "object" &&
                      booking.ticket !== null
                    ? booking.ticket
                    : booking.ticketData || {};

              const departureDate =
                ticket.departureDate || booking.departureDate;

              const departureTime =
                ticket.departureTime || booking.departureTime;

              const ticketDomId = `ticket-${booking._id || booking.sessionId}`;

              return (
                <div
                  key={booking._id || booking.sessionId}
                  id={ticketDomId}
                  className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white dark:border-white/10 dark:bg-[#131C2E]"
                >
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] p-4 dark:border-white/10">
                    <div className="flex items-center gap-2">
                      <Ticket className="text-[#0F766E] dark:text-[#2DD4BF]" />
                      <span className="font-semibold text-[#0F172A] dark:text-white">
                        Booking Details
                      </span>
                    </div>

                    <span
                      className={`rounded-md px-3 py-1 text-xs font-semibold ${
                        booking.payment_status === "paid"
                          ? "bg-green-50 text-green-600 dark:bg-green-500/10"
                          : "bg-yellow-50 text-yellow-600 dark:bg-yellow-500/10"
                      }`}
                    >
                      {(booking.payment_status || "pending").toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 p-5 lg:grid-cols-[1fr_280px]">
                    <div className="space-y-5">
                      <div>
                        <p className="text-xs text-[#64748B] dark:text-gray-400">
                          Ticket Name
                        </p>
                        <h2 className="mt-1 text-xl font-bold text-[#0F172A] dark:text-white">
                          {booking.ticketTitle ||
                            ticket.ticketTitle ||
                            "Ticket Booking"}
                        </h2>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-[#64748B] dark:text-gray-400">
                            Quantity
                          </p>
                          <p className="mt-1 font-semibold text-[#0F172A] dark:text-white">
                            {booking.quantity || 0} Tickets
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-[#64748B] dark:text-gray-400">
                            Total Amount
                          </p>
                          <p className="mt-1 text-lg font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                            ৳
                            {Number(booking.amount || 0).toLocaleString(
                              "en-BD",
                            )}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 rounded-lg bg-[#F8FAFC] p-4 dark:bg-[#0B1220]">
                        <div className="flex items-center gap-3">
                          <User size={17} className="text-[#64748B]" />
                          <div>
                            <p className="text-xs text-[#64748B] dark:text-gray-400">
                              Customer Name
                            </p>
                            <p className="text-sm font-medium text-[#0F172A] dark:text-white">
                              {booking.customer_details?.name || "N/A"}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Mail size={17} className="text-[#64748B]" />
                          <div>
                            <p className="text-xs text-[#64748B] dark:text-gray-400">
                              Email Address
                            </p>
                            <p className="break-all text-sm font-medium text-[#0F172A] dark:text-white">
                              {booking.customer_details?.email || "N/A"}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <CreditCard size={17} className="text-[#64748B]" />
                          <div>
                            <p className="text-xs text-[#64748B] dark:text-gray-400">
                              Payment Method
                            </p>
                            <p className="text-sm font-medium text-[#0F172A] dark:text-white">
                              {booking.payment_method_types?.join(", ") ||
                                booking.mode ||
                                "N/A"}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-[#64748B] dark:text-gray-400">
                            Payment Mode
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#0F172A] dark:text-white">
                            {booking.isTestMode ? "Test Mode" : "Live Mode"}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-[#64748B] dark:text-gray-400">
                            Currency
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#0F172A] dark:text-white">
                            {(booking.currency || "BDT").toUpperCase()}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-[#E2E8F0] pt-4 dark:border-white/10">
                        <div className="flex items-center gap-2">
                          <ReceiptText size={15} className="text-[#64748B]" />
                          <p className="text-xs text-[#64748B] dark:text-gray-400">
                            Transaction ID
                          </p>
                        </div>
                        <p className="mt-1 break-all text-xs text-[#0F172A] dark:text-gray-300">
                          {booking.sessionId || "N/A"}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-gray-400">
                        <CalendarDays size={15} />
                        {booking.paymentDate
                          ? new Date(booking.paymentDate).toLocaleString(
                              "en-BD",
                              {
                                dateStyle: "medium",
                                timeStyle: "short",
                              },
                            )
                          : "Date not available"}
                      </div>
                    </div>

                    <div className="lg:border-l lg:border-[#E2E8F0] lg:pl-5 dark:lg:border-white/10">

                      <div className="mt-4 rounded-xl bg-[#F8FAFC] p-4 dark:bg-[#0B1220]">
                        <p className="text-xs text-[#64748B] dark:text-gray-400">
                          Departure Date
                        </p>
                        <p className="mt-1 font-semibold text-[#0F172A] dark:text-white">
                          {departureDate || "N/A"}
                        </p>

                        <p className="mt-3 text-xs text-[#64748B] dark:text-gray-400">
                          Departure Time
                        </p>
                        <p className="mt-1 font-semibold text-[#0F172A] dark:text-white">
                          {departureTime || "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <TicketActions ticketId={ticketDomId} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};

export default BookingUserPage;
