
import Link from "next/link";
import { Ticket, Home, ArrowLeft, Search } from "lucide-react";
import { FaBusAlt } from "react-icons/fa";

const NotFound = () => {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#F8FAFC] px-5 py-16 dark:bg-[#0B1220]">
      <div className="w-full max-w-2xl text-center">
        <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#CCFBF1] text-[#0F766E] dark:bg-[#134E4A] dark:text-[#2DD4BF]">
          <FaBusAlt size={38} />
        </div>

        <h1 className="text-8xl font-extrabold tracking-tight text-[#0F766E] dark:text-[#2DD4BF] sm:text-9xl">
          404
        </h1>

        <h2 className="mt-5 text-2xl font-bold text-[#0F172A] dark:text-white sm:text-3xl">
          Oops! Ticket Not Found
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#64748B] dark:text-slate-400 sm:text-base">
          Looks like you have taken a wrong route! The page you are looking for
          does not exist or may have been moved.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3 font-semibold text-white transition hover:bg-[#115E59]"
          >
            <Home size={18} />
            Back to Home
          </Link>

          <Link
            href="/allTickets"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] px-6 py-3 font-semibold text-[#0F172A] transition hover:border-[#0F766E] hover:text-[#0F766E] dark:border-white/10 dark:text-white dark:hover:text-[#2DD4BF]"
          >
            <Search size={18} />
            Explore Tickets
          </Link>
        </div>

        <div className="mt-12 border-t border-[#E2E8F0] pt-6 dark:border-white/10">
          <p className="text-sm text-[#64748B] dark:text-slate-400">
            Need help? Welcome to{" "}
            <span className="font-bold text-[#0F766E] dark:text-[#2DD4BF]">
              TicketBari
            </span>
            .
          </p>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
