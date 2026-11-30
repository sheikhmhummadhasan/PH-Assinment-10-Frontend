import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  CalendarDays,
  Ticket,
  Bus,
  Train,
  Plane,
  Ship,
} from "lucide-react";

const transportIcons = {
  bus: Bus,
  train: Train,
  flight: Plane,
  launch: Ship,
};

const TicketCard = ({ ticket }) => {
  const TransportIcon =
    transportIcons[ticket.transportType?.toLowerCase()] || Ticket;

  return (
    <div className="group overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/10 dark:border-white/10 dark:bg-[#131C2E]">

      <div className="relative h-52 overflow-hidden">
        <img
          src={ticket.image || "/placeholder.png"}
          alt={ticket.ticketTitle || "Ticket"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <span className="absolute left-4 top-4 rounded-full bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white">
          {ticket.transportType}
        </span>
      </div>

      <div className="space-y-4 p-5">

        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 text-lg font-bold text-[#0F172A] dark:text-white">
            {ticket.ticketTitle}
          </h3>

          <p className="shrink-0 font-bold text-[#0F766E] dark:text-teal-400">
            ৳{ticket.price}
          </p>
        </div>

        {ticket.from && ticket.to && (
          <div className="flex items-center gap-2 text-sm text-[#64748B] dark:text-gray-400">
            <MapPin size={16} />
            <span>{ticket.from}</span>
            <span className="text-[#F97316]">→</span>
            <span>{ticket.to}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-sm text-[#64748B] dark:text-gray-400">
          <span className="flex items-center gap-2">
            <TransportIcon size={17} />
            {ticket.transportType}
          </span>

          <span className="flex items-center gap-1">
            <Ticket size={16} />
            {ticket.quantity} Seats
          </span>
        </div>

        {ticket.departureDate && (
          <p className="flex items-center gap-2 text-sm text-[#64748B] dark:text-gray-400">
            <CalendarDays size={16} />
            {ticket.departureDate} {ticket.departureTime}
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          {ticket.perks?.slice(0, 3).map((perk, index) => (
            <span
              key={index}
              className="rounded-full bg-[#F8FAFC] px-3 py-1 text-xs text-[#64748B] dark:bg-[#0B1220] dark:text-gray-300"
            >
              {perk}
            </span>
          ))}
        </div>

        <Link
          href={`/all-tickets/${ticket._id}`}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] py-3 text-sm font-semibold text-white transition hover:bg-[#115E59]"
        >
          See Details
          <ArrowUpRight size={17} />
        </Link>

      </div>
    </div>
  );
};

export default TicketCard;