export const instant = false
import Link from "next/link";
import {
  CheckCircle2,
  Ticket,
  Home,
  ArrowRight,
  Mail,
  CreditCard,
} from "lucide-react";
import { stripe } from "../lib/stripe";
import { auth } from "../lib/auth";
import { headers } from "next/headers";
import { bookingTicket, getTicketsById } from "../lib/machin";

export default async function Success({ searchParams }) {
  const { session_id } = await searchParams;

  if (!session_id) {
    throw new Error("Please provide a valid session_id");
  }

  const user = await auth.api.getSession({
    headers: await headers(),
  });

  const userData = user?.user?.id;

  if (!userData) {
    throw new Error("Please login to complete your booking");
  }

  const session = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["line_items", "payment_intent"],
  });

  if (session.payment_status !== "paid") {
    throw new Error("Payment was not successful");
  }

  const ticketId = session.metadata?.ticketId;
  const quantity = Number(session.metadata?.quantity || 0);
  const customer_details = session.customer_details;

  if (!ticketId || !Number.isInteger(quantity) || quantity < 1) {
    throw new Error("Ticket information is missing");
  }
  const getTicket = await getTicketsById(ticketId);
  console.log(getTicket)
  const {payment_status} = session;
  // console.log(session)
  const payment_history = {
    ticketTitle : getTicket.ticketTitle,
    departureTime : getTicket.departureTime,
    departureDate : getTicket.departureDate,
    transportType : getTicket.transportType,
    to : getTicket.to,
    from : getTicket.from,
    sessionId: session.id,
    ticketId,
    quantity,
    amount_subtotal: session.amount_subtotal,
    amount_total: session.amount_total,
    amount: session.amount_total / 100,
    currency: session.currency,
    customer: session.customer,
    customer_details,
    mode: session.mode,
    payment_method_types: session.payment_method_types,
    payment_status: session.payment_status,
    subscription: session.subscription,
    userData,
    paymentDate: new Date(session.created * 1000),
    isTestMode: !session.livemode,
  };

  if (userData && payment_status === "paid") {
    await bookingTicket(payment_history);
  }

  const totalAmount = new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: session.currency.toUpperCase(),
  }).format(session.amount_total / 100);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-4 py-12 dark:bg-[#0B1220]">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xl dark:border-white/10 dark:bg-[#131C2E]">
        <div className="bg-[#0F766E] px-6 py-10 text-center dark:bg-[#115E59]">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white/15">
            <CheckCircle2 size={48} className="text-white" />
          </div>

          <h1 className="text-3xl font-bold text-white">Payment Successful!</h1>

          <p className="mt-2 text-sm text-white/80">
            Thank you for choosing TicketBari.
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-6 text-center">
            <p className="text-sm text-[#64748B] dark:text-gray-400">
              Your payment has been received successfully.
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#0F766E] dark:text-[#2DD4BF]">
              {totalAmount}
            </h2>
          </div>

          <div className="space-y-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-teal-50 p-2 dark:bg-teal-500/10">
                <Mail
                  size={19}
                  className="text-[#0F766E] dark:text-[#2DD4BF]"
                />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-[#64748B] dark:text-gray-400">
                  Confirmation Email
                </p>
                <p className="break-all text-sm font-semibold text-[#0F172A] dark:text-white">
                  {customer_details?.email || "Not available"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-teal-50 p-2 dark:bg-teal-500/10">
                <CreditCard
                  size={19}
                  className="text-[#0F766E] dark:text-[#2DD4BF]"
                />
              </div>

              <div>
                <p className="text-xs text-[#64748B] dark:text-gray-400">
                  Payment Status
                </p>
                <p className="text-sm font-semibold text-green-600">
                  Paid Successfully
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-teal-50 p-2 dark:bg-teal-500/10">
                <Ticket
                  size={19}
                  className="text-[#0F766E] dark:text-[#2DD4BF]"
                />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-[#64748B] dark:text-gray-400">
                  Total Tickets
                </p>
                <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                  {quantity}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-teal-50 p-2 dark:bg-teal-500/10">
                <Ticket
                  size={19}
                  className="text-[#0F766E] dark:text-[#2DD4BF]"
                />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-[#64748B] dark:text-gray-400">
                  Transaction ID
                </p>
                <p className="break-all text-sm font-semibold text-[#0F172A] dark:text-white">
                  {session.id}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3">
            <Link
              href="/userDashbord/transactions"
              className="flex items-center justify-center gap-2 rounded-lg bg-[#0F766E] py-3 font-semibold text-white transition hover:bg-[#115E59] active:scale-[0.98]"
            >
              <Ticket size={18} />
              View My Bookings
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/"
              className="flex items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] py-3 font-semibold text-[#64748B] transition hover:bg-gray-50 dark:border-white/10 dark:text-gray-300 dark:hover:bg-white/5"
            >
              <Home size={18} />
              Back to Home
            </Link>
          </div>

          <p className="mt-6 text-center text-xs text-[#94A3B8]">
            Thank you for booking with TicketBari!
          </p>
        </div>
      </div>
    </main>
  );
}
