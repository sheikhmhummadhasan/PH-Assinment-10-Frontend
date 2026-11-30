
"use client";

import { Search, SlidersHorizontal } from "lucide-react";

const TicketFilters = ({ search, setSearch, transport, setTransport }) => {
  return (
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
          className="w-full rounded-xl border border-[#E2E8F0] bg-white py-4 pl-12 pr-4 text-[#0F172A] outline-none transition focus:border-[#0F766E] dark:border-white/10 dark:bg-[#131C2E] dark:text-white"
        />
      </div>

      <div className="relative">
        <SlidersHorizontal
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
          size={18}
        />

        <select
          value={transport}
          onChange={(e) => setTransport(e.target.value)}
          className="w-full appearance-none rounded-xl border border-[#E2E8F0] bg-white py-4 pl-11 pr-10 text-[#0F172A] outline-none transition focus:border-[#0F766E] dark:border-white/10 dark:bg-[#131C2E] dark:text-white md:min-w-[200px]"
        >
          <option value="All">All Transport</option>
          <option value="Bus">Bus</option>
          <option value="Train">Train</option>
          <option value="Launch">Launch</option>
          <option value="Flight">Flight</option>
        </select>
      </div>
    </div>
  );
};

export default TicketFilters;
