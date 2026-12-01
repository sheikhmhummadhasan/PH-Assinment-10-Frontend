
import Link from "next/link";
import TicketCard from "./TicketCard";

const TicketSection = ({ title, subtitle, tickets = [], viewAll = false }) => {
  return (
    <section className="bg-[#F8FAFC] px-6 py-16 dark:bg-[#0B1220] md:px-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-[#0F172A] dark:text-white">
              {title}
            </h2>
            <p className="mt-2 text-[#64748B] dark:text-gray-400">
              {subtitle}
            </p>
          </div>

          {viewAll && (
            <Link
              href="/all-tickets"
              className="font-semibold text-[#0F766E] hover:text-[#F97316]"
            >
              View All →
            </Link>
          )}
        </div>

        {tickets.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tickets.map((ticket) => (
              <TicketCard key={ticket._id} ticket={ticket} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#E2E8F0] py-16 text-center dark:border-white/10">
            <p className="font-medium text-[#64748B] dark:text-gray-400">
              No tickets available right now.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};

export default TicketSection;
