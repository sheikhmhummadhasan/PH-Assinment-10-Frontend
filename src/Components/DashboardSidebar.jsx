
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  UserRound,
  Ticket,
  Settings,
  Receipt,
  PlusCircle,
  ClipboardList,
  ChartNoAxesCombined,
} from "lucide-react";

const DashboardSidebar = ({ type }) => {
  const pathname = usePathname();

  const userLinks = [
    {
      name: "Dashboard Overview",
      href: "/userDashbord",
      icon: LayoutDashboard,
    },
    {
      name: "My Profile",
      href: "/userDashbord/profile",
      icon: UserRound,
    },
    {
      name: "My Booked Tickets",
      href: "/userDashbord/bookings",
      icon: Ticket,
    },
    {
      name: "Transaction History",
      href: "/userDashbord/transactions",
      icon: Receipt,
    },
    {
      name: "Settings",
      href: "/userDashbord/settings",
      icon: Settings,
    },
  ];

  const vendorLinks = [
    {
      name: "Dashboard Overview",
      href: "/vendorDashbord",
      icon: LayoutDashboard,
    },
    {
      name: "Vendor Profile",
      href: "/vendorDashbord/profile",
      icon: UserRound,
    },
    {
      name: "Add Ticket",
      href: "/vendorDashbord/add-ticket",
      icon: PlusCircle,
    },
    {
      name: "My Added Tickets",
      href: "/vendorDashbord/my-tickets",
      icon: Ticket,
    },
    {
      name: "Requested Bookings",
      href: "/vendorDashbord/bookings",
      icon: ClipboardList,
    },
    {
      name: "Revenue Overview",
      href: "/vendorDashbord/revenue",
      icon: ChartNoAxesCombined,
    },
  ];

  const links = type === "vendor" ? vendorLinks : userLinks;

  return (
    <aside className="w-full lg:w-64 shrink-0 bg-white dark:bg-[#131C2E] border-b lg:border-b-0 lg:border-r border-[#E2E8F0] dark:border-slate-700 min-h-fit lg:min-h-screen p-4">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#0F766E] dark:text-[#2DD4BF]">
          {type === "vendor" ? "Vendor Panel" : "User Panel"}
        </h2>
        <p className="text-xs text-[#64748B] mt-1">
          Manage your account
        </p>
      </div>

      <nav className="flex lg:flex-col gap-2 overflow-x-auto">
        {links.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 text-sm font-medium whitespace-nowrap transition ${
                active
                  ? "bg-[#0F766E] text-white"
                  : "text-[#64748B] hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B] dark:text-slate-300"
              }`}
            >
              <Icon size={18} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/"
        className="hidden lg:flex mt-8 px-4 py-3 text-sm text-[#64748B] hover:text-[#0F766E]"
      >
        ← Back to Home
      </Link>
    </aside>
  );
};

export default DashboardSidebar;
