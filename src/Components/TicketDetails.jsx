"use client";

import { useEffect, useState } from "react";
import {
  MapPin,
  CalendarDays,
  Clock,
  Bus,
  Train,
  Plane,
  Ship,
  Ticket,
  ShieldCheck,
  ArrowRight,
  Users,
  Timer,
} from "lucide-react";
import { seatUpdate } from "@/app/lib/machin";

const transportIcons = {
  bus: Bus,
  train: Train,
  flight: Plane,
  launch: Ship,
};

const TicketDetails = ({ ticket }) => {
  const [timeLeft, setTimeLeft] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);

  const departureDate = new Date(
    `${ticket.departureDate}T${ticket.departureTime}`
  );
  const departureTimestamp = departureDate.getTime();
  const isValidDate = !Number.isNaN(departureTimestamp);

  useEffect(() => {
    if (!isValidDate) return;
    const updateCountdown = () => {
      const difference = departureTimestamp - Date.now();
      if (difference <= 0) {
        setTimeLeft({
          expired: true,
        });
        return;
      }
      setTimeLeft({
        expired: false,
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [departureTimestamp, isValidDate]);

  const TransportIcon =
    transportIcons[ticket.transportType?.toLowerCase()] || Ticket;

  // Available ticket quantity
  const availableSeats = Math.max(0, Number(ticket.quantity) || 0);
  // Ticket approval check
  const isApproved = ticket.status === "approved";
  // Departure time check
  const isExpired = timeLeft?.expired || !isValidDate;
  // Total price calculation
  const totalPrice = (Number(quantity) || 0) * Number(ticket.price);

  // Booking handler - updates seat first, then submits checkout form
  const handleBooking = async (e) => {
    e.preventDefault();

    const parsedQty = Number(quantity);
    if (
      !Number.isInteger(parsedQty) ||
      parsedQty < 1 ||
      (availableSeats > 0 && parsedQty > availableSeats)
    ) {
      alert("Invalid ticket quantity");
      return;
    }

    try {
      setBookingLoading(true);
      const seat = availableSeats - parsedQty;
      const result = await seatUpdate(ticket._id, seat);

      if (result?.modifiedCount > 0) {
        // Seat updated successfully, now submit to checkout_sessions
        const checkoutForm = document.createElement("form");
        checkoutForm.method = "POST";
        checkoutForm.action = "/api/checkout_sessions";

        const ticketInput = document.createElement("input");
        ticketInput.type = "hidden";
        ticketInput.name = "ticketId";
        ticketInput.value = ticket._id;

        const qtyInput = document.createElement("input");
        qtyInput.type = "hidden";
        qtyInput.name = "quantity";
        qtyInput.value = String(parsedQty);

        checkoutForm.appendChild(ticketInput);
        checkoutForm.appendChild(qtyInput);
        document.body.appendChild(checkoutForm);
        checkoutForm.submit();
      } else {
        alert("Seat update failed");
        setBookingLoading(false);
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert("Something went wrong while booking");
      setBookingLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#F8FAFC] px-5 py-12 dark:bg-[#0B1220] md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-[#0F766E]">
            HOME / TICKETS / DETAILS
          </p>

          <h1 className="text-3xl font-extrabold text-[#0F172A] dark:text-white md:text-4xl">
            {ticket.ticketTitle}
          </h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-7 lg:col-span-2">
            <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white dark:border-white/10 dark:bg-[#131C2E]">
              <div className="relative h-72 md:h-[420px]">
                <img
                  src={ticket.image}
                  alt={ticket.ticketTitle}
                  className="h-full w-full object-cover"
                />

                <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-[#0F766E] px-4 py-2 text-sm font-bold text-white">
                  <TransportIcon size={17} />
                  {ticket.transportType}
                </span>
              </div>

              <div className="p-6 md:p-8">
                <div className="mb-8 flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#F8FAFC] p-6 dark:bg-[#0B1220] sm:flex-row">
                  <div className="text-center sm:text-left">
                    <p className="mb-2 text-sm text-[#64748B]">Departure</p>

                    <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white">
                      {ticket.from}
                    </h2>
                  </div>

                  <ArrowRight size={30} className="text-[#F97316]" />

                  <div className="text-center sm:text-right">
                    <p className="mb-2 text-sm text-[#64748B]">Destination</p>

                    <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white">
                      {ticket.to}
                    </h2>
                  </div>
                </div>

                <h3 className="mb-5 text-xl font-bold text-[#0F172A] dark:text-white">
                  Ticket Information
                </h3>

                <div className="grid gap-5 sm:grid-cols-2">
                  <InfoItem
                    icon={TransportIcon}
                    label="Transport Type"
                    value={ticket.transportType}
                  />

                  <InfoItem
                    icon={Ticket}
                    label="Available Seats"
                    value={`${availableSeats} Seats`}
                  />

                  <InfoItem
                    icon={CalendarDays}
                    label="Departure Date"
                    value={ticket.departureDate}
                  />

                  <InfoItem
                    icon={Clock}
                    label="Departure Time"
                    value={ticket.departureTime}
                  />

                  <InfoItem
                    icon={ShieldCheck}
                    label="Approval Status"
                    value={isApproved ? "Approved" : "Not Approved"}
                  />
                </div>

                <div className="my-8 border-t border-[#E2E8F0] dark:border-white/10" />

                <h3 className="mb-5 text-xl font-bold text-[#0F172A] dark:text-white">
                  Included Facilities
                </h3>

                <div className="flex flex-wrap gap-3">
                  {ticket.perks?.map((perk, index) => (
                    <span
                      key={index}
                      className="flex items-center gap-2 rounded-xl bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#0F172A] dark:bg-[#0B1220] dark:text-gray-300"
                    >
                      <ShieldCheck size={17} className="text-[#0F766E]" />
                      {perk}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#131C2E]">
              <p className="text-sm text-[#64748B]">Ticket Price</p>

              <h2 className="mt-2 text-4xl font-extrabold text-[#0F766E] dark:text-teal-400">
                ৳{ticket.price}
                <span className="ml-2 text-sm font-normal text-[#64748B]">
                  / person
                </span>
              </h2>

              <div className="my-6 border-t border-[#E2E8F0] dark:border-white/10" />

              <div className="mb-6 flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-[#64748B]">
                  <Users size={18} />
                  Available Seats
                </span>

                <span className="font-bold text-[#0F172A] dark:text-white">
                  {availableSeats}
                </span>
              </div>

              <div className="mb-6 flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm text-[#64748B]">
                  <ShieldCheck size={18} />
                  Approval Status
                </span>

                <span
                  className={`rounded-lg px-3 py-1 text-xs font-bold ${
                    isApproved
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {isApproved ? "Approved" : "Not Approved"}
                </span>
              </div>

              <button
                onClick={() => {
                  setQuantity(1);
                  setModalOpen(true);
                }}
                className="w-full rounded-lg bg-[#0F766E] py-4 font-bold text-white transition hover:bg-[#115E59] disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                Book now
              </button>

              <p className="mt-4 text-center text-xs text-[#64748B]">
                <ShieldCheck size={14} className="mr-1 inline" />
                Secure ticket booking
              </p>
            </div>

            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 dark:border-white/10 dark:bg-[#131C2E]">
              <div className="mb-5 flex items-center gap-2">
                <Timer className="text-[#F97316]" />

                <h3 className="font-bold text-[#0F172A] dark:text-white">
                  Departure Countdown
                </h3>
              </div>

              {timeLeft?.expired ? (
                <p className="font-bold text-red-500">Departure Time Passed</p>
              ) : timeLeft ? (
                <div className="grid grid-cols-4 gap-2">
                  {[
                    ["Days", timeLeft.days],
                    ["Hours", timeLeft.hours],
                    ["Minutes", timeLeft.minutes],
                    ["Seconds", timeLeft.seconds],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-xl bg-[#F8FAFC] p-3 text-center dark:bg-[#0B1220]"
                    >
                      <p className="text-2xl font-extrabold text-[#0F766E] dark:text-teal-400">
                        {String(value).padStart(2, "0")}
                      </p>

                      <p className="mt-1 text-xs text-[#64748B]">{label}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#64748B]">
                  Countdown unavailable. Check departure date and time.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl dark:bg-[#131C2E]">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white">
                Book Your Ticket
              </h2>

              <p className="mt-2 text-sm text-[#64748B]">
                Select how many seats you want to book.
              </p>
            </div>

            <form onSubmit={handleBooking}>
              <label className="mb-2 block text-sm font-semibold text-[#0F172A] dark:text-white">
                Select Ticket Quantity
              </label>

              <input
                type="number"
                min="1"
                max={availableSeats > 0 ? availableSeats : undefined}
                value={quantity}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value === "") {
                    setQuantity("");
                    return;
                  }
                  const parsed = parseInt(value, 10);
                  if (!Number.isNaN(parsed)) {
                    if (availableSeats > 0) {
                      setQuantity(Math.min(Math.max(parsed, 1), availableSeats));
                    } else {
                      setQuantity(Math.max(parsed, 1));
                    }
                  }
                }}
                className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-[#0F172A] outline-none focus:border-[#0F766E] dark:border-white/10 dark:bg-[#0B1220] dark:text-white"
                required
              />

              <p className="mt-2 text-xs text-[#64748B]">
                Maximum available: {availableSeats} tickets
              </p>

              <div className="my-6 rounded-xl bg-[#F8FAFC] p-4 dark:bg-[#0B1220]">
                <div className="flex justify-between text-sm text-[#64748B]">
                  <span>Available Tickets</span>
                  <span>{availableSeats}</span>
                </div>

                <div className="mt-3 flex justify-between text-sm text-[#64748B]">
                  <span>Selected Tickets</span>
                  <span>{quantity || 0}</span>
                </div>

                <div className="mt-3 flex justify-between text-sm text-[#64748B]">
                  <span>Price Per Ticket</span>
                  <span>৳{ticket.price}</span>
                </div>

                <div className="mt-3 flex justify-between border-t border-[#E2E8F0] pt-3 font-bold text-[#0F172A] dark:border-white/10 dark:text-white">
                  <span>Total Price</span>

                  <span className="text-[#0F766E]">
                    ৳{Number.isInteger(Number(quantity)) ? totalPrice : 0}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  disabled={bookingLoading}
                  className="flex-1 rounded-lg border border-[#E2E8F0] bg-white py-3 text-sm font-semibold text-[#64748B] transition-all duration-200 hover:bg-gray-50 active:scale-[0.98] dark:border-white/10 dark:bg-[#131C2E] dark:text-gray-300 dark:hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={bookingLoading || availableSeats === 0}
                  className="flex-1 rounded-lg bg-[#0F766E] py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#115E59] hover:shadow-md active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-gray-400 disabled:shadow-none"
                >
                  {bookingLoading ? "Processing..." : "Confirm Booking"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

const InfoItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3">
    <div className="rounded-xl bg-[#F8FAFC] p-3 dark:bg-[#0B1220]">
      <Icon size={21} className="text-[#0F766E]" />
    </div>

    <div>
      <p className="text-xs text-[#64748B]">{label}</p>

      <p className="mt-1 font-semibold text-[#0F172A] dark:text-white">
        {value || "Not available"}
      </p>
    </div>
  </div>
);

export default TicketDetails;