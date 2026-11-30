
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const HeroBanner = () => {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] dark:bg-[#0B1220]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-10 md:py-28">

        <div>
          <span className="inline-block rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-[#0F766E] dark:bg-teal-900/30 dark:text-teal-400">
            Your Journey Starts Here
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-[#0F172A] dark:text-white md:text-6xl">
            Travel More.
            <span className="block text-[#0F766E]">Worry Less.</span>
          </h1>

          <p className="mt-6 max-w-lg leading-7 text-[#64748B] dark:text-gray-400">
            Book your bus, train, launch and flight tickets easily.
            Find your destination and enjoy a comfortable journey.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/all-tickets"
              className="flex items-center gap-2 rounded-xl bg-[#0F766E] px-6 py-4 font-semibold text-white transition hover:bg-[#115E59]"
            >
              Explore Tickets
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/about"
              className="rounded-xl border border-[#E2E8F0] px-6 py-4 font-semibold text-[#0F172A] transition hover:bg-white dark:border-white/10 dark:text-white dark:hover:bg-[#131C2E]"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-5 rounded-full bg-teal-500/10 blur-3xl" />
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000"
            alt="Beautiful travel destination"
            className="relative h-[320px] w-full rounded-3xl object-cover shadow-2xl md:h-[450px]"
          />
          <div className="absolute bottom-5 left-5 rounded-2xl bg-white/95 p-4 shadow-lg dark:bg-[#131C2E]/95">
            <p className="text-sm font-bold text-[#0F172A] dark:text-white">
              Explore Bangladesh
            </p>
            <p className="mt-1 text-xs text-[#64748B] dark:text-gray-400">
              Your next adventure awaits
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroBanner;
