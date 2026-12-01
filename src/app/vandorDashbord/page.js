
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  PlusCircle,
  Ticket,
  ClipboardList,
  ChartNoAxesCombined,
  ArrowUpRight,
} from "lucide-react";

const VendorDashboard = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/login");

  const vendor = session.user;

  const cards = [
    {
      title: "Add Ticket",
      description: "Create a new ticket",
      href: "/vendorDashbord/add-ticket",
      icon: PlusCircle,
    },
    {
      title: "My Added Tickets",
      description: "Manage your tickets",
      href: "/vendorDashbord/my-tickets",
      icon: Ticket,
    },
    {
      title: "Requested Bookings",
      description: "Manage customer booking requests",
      href: "/vendorDashbord/bookings",
      icon: ClipboardList,
    },
    {
      title: "Revenue Overview",
      description: "Check your sales and revenue",
      href: "/vendorDashbord/revenue",
      icon: ChartNoAxesCombined,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-[#64748B]">
          Welcome to your vendor dashboard
        </p>

        <h1 className="text-2xl md:text-3xl font-bold text-[#0F172A] dark:text-white mt-2">
          Hello, {vendor.name}!
        </h1>

        <p className="text-sm text-[#64748B] mt-2">
          Manage your tickets, bookings and business.
        </p>
      </div>

      <div className="bg-white dark:bg-[#131C2E] border border-[#E2E8F0] dark:border-slate-700 p-6">
        <div className="flex items-center gap-4">
          {vendor.image ? (
            <img
              src={vendor.image}
              alt={vendor.name}
              className="w-16 h-16 rounded-full object-cover"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-[#CCFBF1] text-[#0F766E] flex items-center justify-center text-2xl font-bold">
              {vendor.name?.charAt(0)?.toUpperCase()}
            </div>
          )}

          <div>
            <h2 className="font-bold text-lg text-[#0F172A] dark:text-white">
              {vendor.name}
            </h2>

            <p className="text-sm text-[#64748B]">{vendor.email}</p>

            <span className="inline-block mt-2 text-xs px-3 py-1 bg-[#CCFBF1] text-[#0F766E]">
              Vendor
            </span>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-[#0F172A] dark:text-white mb-4">
          Manage Your Business
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.href}
                href={card.href}
                className="bg-white dark:bg-[#131C2E] border border-[#E2E8F0] dark:border-slate-700 p-6 hover:border-[#0F766E] transition group"
              >
                <div className="flex justify-between items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#CCFBF1] text-[#0F766E]">
                    <Icon size={24} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-[#64748B] group-hover:text-[#0F766E]"
                  />
                </div>

                <h3 className="font-bold text-lg text-[#0F172A] dark:text-white mt-5">
                  {card.title}
                </h3>

                <p className="text-sm text-[#64748B] mt-2">
                  {card.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
