
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

const routes = [
  { from: "Dhaka", to: "Cox's Bazar", type: "Popular Destination" },
  { from: "Dhaka", to: "Sylhet", type: "Nature & Adventure" },
  { from: "Dhaka", to: "Chittagong", type: "City Travel" },
  { from: "Dhaka", to: "Rajshahi", type: "Explore Bangladesh" },
];

const PopularRoutes = () => {
  return (
    <section className="bg-white px-6 py-16 dark:bg-[#131C2E] md:px-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-[#0F172A] dark:text-white">
            Popular Routes
          </h2>
          <p className="mt-2 text-[#64748B] dark:text-gray-400">
            Explore popular destinations across Bangladesh.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((route, index) => (
            <Link
              href="/all-tickets"
              key={index}
              className="group rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition hover:-translate-y-1 hover:border-[#0F766E] dark:border-white/10 dark:bg-[#0B1220]"
            >
              <MapPin className="mb-6 text-[#0F766E]" size={28} />

              <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
                {route.type}
              </p>

              <h3 className="mt-3 text-lg font-bold text-[#0F172A] dark:text-white">
                {route.from}
                <span className="mx-2 text-[#0F766E]">→</span>
                {route.to}
              </h3>

              <div className="mt-5 flex items-center justify-between text-sm text-[#64748B] dark:text-gray-400">
                Explore Tickets
                <ArrowUpRight size={18} className="transition group-hover:text-[#0F766E]" />
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PopularRoutes;
