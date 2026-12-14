
import { Ticket } from "lucide-react";
import { FaBusAlt } from "react-icons/fa";

const Loading = () => {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#F8FAFC] px-5 dark:bg-[#0B1220]">
      <div className="flex flex-col items-center text-center">
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-[#CCFBF1] dark:bg-[#134E4A]">
          <FaBusAlt
            size={38}
            className="text-[#0F766E] dark:text-[#2DD4BF]"
          />

          <div className="absolute -right-1 -top-1 h-5 w-5 animate-spin rounded-full border-[3px] border-[#F97316] border-t-transparent" />
        </div>

        <h2 className="mt-6 text-xl font-bold text-[#0F172A] dark:text-white">
          Loading TicketBari...
        </h2>

        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
          Please wait while we prepare your journey.
        </p>

        <div className="mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-[#0F766E] dark:bg-[#2DD4BF]" />
        </div>
      </div>
    </main>
  );
};

export default Loading;
