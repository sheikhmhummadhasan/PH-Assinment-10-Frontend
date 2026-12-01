"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  UserRound,
  Users,
  Building2,
  Ticket,
  Megaphone,
  Settings,
  Menu,
  X,
  LogOut,
  ChevronRight,
  BusFront,
} from "lucide-react";

const navItems = [
  {
    title: "Overview",
    href: "/adminDashbord",
    icon: LayoutDashboard,
  },
  {
    title: "Admin Profile",
    href: "/adminDashbord/profile",
    icon: UserRound,
  },
  {
    title: "Manage Users",
    href: "/adminDashbord/users",
    icon: Users,
  },
  {
    title: "Manage Vendors",
    href: "/adminDashbord/vendors",
    icon: Building2,
  },
  {
    title: "Manage Tickets",
    href: "/adminDashbord/tickets",
    icon: Ticket,
  },
  {
    title: "Advertise Tickets",
    href: "/adminDashbord/advertise",
    icon: Megaphone,
  },
  {
    title: "Settings",
    href: "/adminDashbord/settings",
    icon: Settings,
  },
];

const Sidebar = ({ user }) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/adminDashbord") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-[#E2E8F0] bg-white px-4 dark:border-white/10 dark:bg-[#131C2E] lg:hidden">
        <Link
          href="/adminDashbord"
          className="flex items-center gap-2 font-bold"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F766E] text-white">
            <BusFront size={20} />
          </span>
          TicketBari
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-[#E2E8F0] p-2 dark:border-white/10"
          aria-label="Toggle sidebar"
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#E2E8F0] bg-white transition-transform duration-300 dark:border-white/10 dark:bg-[#131C2E] ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-[#E2E8F0] px-6 dark:border-white/10">
          <Link href="/adminDashbord" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F766E] text-white">
              <BusFront size={24} />
            </span>

            <span>
              <span className="block text-xl font-extrabold tracking-tight">
                TicketBari
              </span>
              <span className="text-xs font-medium text-[#64748B]">
                ADMIN PANEL
              </span>
            </span>
          </Link>

          <button
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="border-b border-[#E2E8F0] p-5 dark:border-white/10">
          <div className="flex items-center gap-3">
            {user?.image ? (
              <img
                src={user.image}
                alt={user?.name || "Administrator"}
                className="h-11 w-11 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#CCFBF1] font-bold text-[#0F766E]">
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </div>
            )}

            <div className="min-w-0">
              <p className="truncate font-semibold">
                {user?.name || "Administrator"}
              </p>
              <p className="truncate text-xs text-[#64748B]">{user?.email}</p>
            </div>
          </div>

          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#CCFBF1] px-3 py-1 text-xs font-semibold text-[#0F766E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0F766E]" />
            Super Admin
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          <p className="mb-3 px-3 text-xs font-bold uppercase tracking-widest text-[#94A3B8]">
            Workspace
          </p>

          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-[#0F766E] text-white shadow-lg shadow-[#0F766E]/20"
                    : "text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F766E] dark:text-slate-300 dark:hover:bg-white/5"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon size={19} />
                  {item.title}
                </span>

                {active && <ChevronRight size={17} />}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#E2E8F0] p-4 dark:border-white/10">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-[#64748B] transition hover:bg-[#FFF7ED] hover:text-[#F97316] dark:text-slate-300"
          >
            <LogOut size={19} />
            Back to Website
          </Link>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
