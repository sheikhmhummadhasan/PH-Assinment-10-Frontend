
const getText = (value, fallback = "N/A") => {
  if (typeof value === "string" || typeof value === "number") {
    return value;
  }

  if (value && typeof value === "object") {
    return (
      value.ticketTitle ||
      value.name ||
      value.title ||
      fallback
    );
  }

  return fallback;
};

const BookingTicketCard = ({ booking }) => {
  const ticket =
    booking.ticket && typeof booking.ticket === "object"
      ? booking.ticket
      : booking.ticketId && typeof booking.ticketId === "object"
        ? booking.ticketId
        : booking.ticketData && typeof booking.ticketData === "object"
          ? booking.ticketData
          : booking;

  const title = getText(ticket.ticketTitle || booking.ticketTitle, "Travel Ticket");
  const from = getText(ticket.from || booking.from);
  const to = getText(ticket.to || booking.to);

  const date = ticket.departureDate || booking.departureDate;
  const time = getText(ticket.departureTime || booking.departureTime);

  const amount =
    booking.amount ||
    (Number(booking.amount_total) / 100) ||
    ticket.price ||
    0;

  const status = getText(
    booking.payment_status || booking.status,
    "pending"
  );

  return (
    <div className="rounded-lg border border-[#E2E8F0] bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-[#0F172A]">{title}</h3>
          <p className="mt-1 text-sm text-[#64748B]">
            {from} → {to}
          </p>
        </div>

        <span className="shrink-0 rounded-md bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
          {status}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E2E8F0] pt-3 text-sm">
        <div>
          <p className="text-[#64748B]">Departure</p>
          <p className="mt-1 font-medium text-[#0F172A]">
            {date ? new Date(date).toLocaleDateString() : "N/A"}
          </p>
        </div>

        <div>
          <p className="text-[#64748B]">Time</p>
          <p className="mt-1 font-medium text-[#0F172A]">{time}</p>
        </div>

        <div>
          <p className="text-[#64748B]">Quantity</p>
          <p className="mt-1 font-medium text-[#0F172A]">
            {getText(booking.quantity, "1")}
          </p>
        </div>

        <div>
          <p className="text-[#64748B]">Total Amount</p>
          <p className="mt-1 font-semibold text-[#0F766E]">
            ৳{getText(amount, "0")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BookingTicketCard;
