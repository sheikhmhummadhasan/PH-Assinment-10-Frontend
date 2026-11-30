"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import TicketCard from "../Home/TicketCard";

const AllTickets = ({ tickets = [] }) => {
  const [search, setSearch] = useState("");
  const [transport, setTransport] = useState("All");

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const isPending =
        ticket.status?.toLowerCase().trim() === "pending";

      const matchesSearch =
        ticket.ticketTitle?.toLowerCase().includes(search.toLowerCase()) ||
        ticket.from?.toLowerCase().includes(search.toLowerCase()) ||
        ticket.to?.toLowerCase().includes(search.toLowerCase());

      const matchesTransport =
        transport === "All" ||
        ticket.transportType?.toLowerCase() === transport.toLowerCase();

      return isPending && matchesSearch && matchesTransport;
    });
  }, [tickets, search, transport]);

  return (
    <section className="min-h-screen bg-[#F8FAFC] px-6 py-16 dark:bg-[#0B1220] md:px-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold text-[#0F172A] dark:text-white">
            Explore All Tickets
          </h1>

          <p className="mt-3 text-[#64748B] dark:text-gray-400">
            Find your perfect ticket and start your journey.
          </p>
        </div>

        <div className="mb-10 flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
              size={20}
            />

            <input
              type="text"
              placeholder="Search destination or ticket..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] bg-white py-4 pl-12 pr-4 text-[#0F172A] outline-none focus:border-[#0F766E] dark:border-white/10 dark:bg-[#131C2E] dark:text-white"
            />
          </div>

          <select
            value={transport}
            onChange={(e) => setTransport(e.target.value)}
            className="rounded-xl border border-[#E2E8F0] bg-white px-5 py-4 text-[#0F172A] outline-none focus:border-[#0F766E] dark:border-white/10 dark:bg-[#131C2E] dark:text-white"
          >
            <option value="All">All Transport</option>
            <option value="Bus">Bus</option>
            <option value="Train">Train</option>
            <option value="Launch">Launch</option>
            <option value="Flight">Flight</option>
          </select>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-[#64748B] dark:text-gray-400">
            Showing {filteredTickets.length} tickets
          </p>
        </div>

        {filteredTickets.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTickets.map((ticket) => (
              <TicketCard key={ticket._id} ticket={ticket} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#E2E8F0] py-20 text-center dark:border-white/10">
            <Search className="mx-auto mb-4 text-[#64748B]" size={35} />

            <h3 className="text-xl font-bold text-[#0F172A] dark:text-white">
              No Tickets Found
            </h3>

            <p className="mt-2 text-[#64748B] dark:text-gray-400">
              Try searching with another destination.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};

export default AllTickets;