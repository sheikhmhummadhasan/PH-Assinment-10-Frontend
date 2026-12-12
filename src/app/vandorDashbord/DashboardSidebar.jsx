
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaBars,
  FaTimes,
  FaHome,
  FaTicketAlt,
  FaPlus,
  FaClipboardList,
  FaMoneyBillWave,
  FaUser,
  FaSignOutAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { authClient } from "@/app/lib/auth-client";

const DashboardSidebar = ({
  type = "user",
  menuItems: customMenuItems,
  user: customUser,
  dashboardTitle,
}) => {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { data: session } = authClient.useSession();
  const user = customUser || session?.user;

  const menus = {
    vendor: [
      { name: "Overview", href: "/vandorDashbord", icon: FaHome },
      { name: "Add Ticket", href: "/vandorDashbord/add-ticket", icon: FaPlus },
      { name: "My Tickets", href: "/vandorDashbord/my-tickets", icon: FaTicketAlt },
      { name: "Bookings", href: "/vandorDashbord/bookings", icon: FaClipboardList },
      { name: "Revenue", href: "/vandorDashbord/revenue", icon: FaMoneyBillWave },
      { name: "My Profile", href: "/vandorDashbord/profile", icon: FaUser },
    ],
  };

  const titles = {
    user: "User Dashboard",
    vendor: "Vendor Dashboard",
    admin: "Admin Dashboard",
  };

  const menuItems = customMenuItems || menus[type] || [];
  const title = dashboardTitle || titles[type] || titles.user;

  const dashboardHref = menuItems[0]?.href;

  const isActive = (href) => {
    if (href === dashboardHref) {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleLogout = async () => {
    await authClient.signOut();
    window.location.href = "/login";
  };

  const sidebarContent = (
    <>
      <div className="flex h-[76px] items-center justify-between border-b border-[#E2E8F0] px-4 dark:border-slate-700">
        {!collapsed && (
          <Link href="/" className="text-xl font-extrabold text-[#0F172A] dark:text-white">
            Ticket<span className="text-[#0F766E] dark:text-[#2DD4BF]">Bari</span>
          </Link>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden rounded-md p-2 text-[#64748B] hover:bg-[#F1F5F9] dark:hover:bg-slate-800 lg:block"
        >
          {collapsed ? <FaChevronRight /> : <FaChevronLeft />}
        </button>

        <button
          onClick={() => setMobileOpen(false)}
          className="rounded-md p-2 text-[#64748B] lg:hidden"
        >
          <FaTimes />
        </button>
      </div>

      <div className="border-b border-[#E2E8F0] p-4 dark:border-slate-700">
        <div className="flex items-center gap-3">
          {user?.image ? (
            <img
              src={user.image}
              alt="Profile"
              className="h-10 w-10 rounded-md object-cover"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#CCFBF1] font-bold text-[#0F766E] dark:bg-[#134E4A] dark:text-[#2DD4BF]">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
          )}

          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#0F172A] dark:text-white">
                {user?.name || "My Account"}
              </p>
              <p className="text-xs capitalize text-[#64748B] dark:text-[#94A3B8]">
                {type}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="px-3 py-5">
        {!collapsed && (
          <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
            {title}
          </p>
        )}

        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon || FaTicketAlt;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.name : ""}
                className={`flex items-center gap-3 rounded-md px-3 py-3 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#CCFBF1] text-[#0F766E] dark:bg-[#134E4A] dark:text-[#2DD4BF]"
                    : "text-[#475569] hover:bg-[#F1F5F9] dark:text-[#CBD5E1] dark:hover:bg-slate-800"
                }`}
              >
                <Icon size={18} className="shrink-0" />
                {!collapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto border-t border-[#E2E8F0] p-3 dark:border-slate-700">
        <button
          onClick={handleLogout}
          title={collapsed ? "Logout" : ""}
          className="flex w-full items-center gap-3 rounded-md px-3 py-3 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 dark:hover:bg-red-950/30"
        >
          <FaSignOutAlt size={18} />
          {!collapsed && "Logout"}
        </button>
      </div>
    </>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-5 z-[60] rounded-md bg-[#0F766E] p-3 text-white shadow-md dark:bg-[#2DD4BF] dark:text-[#0B1220] lg:hidden"
      >
        <FaBars />
      </button>

      <aside
        className={`sticky top-0 hidden h-screen shrink-0 flex-col border-r border-[#E2E8F0] bg-white transition-all duration-300 dark:border-slate-700 dark:bg-[#131C2E] lg:flex ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/50"
          />

          <aside className="relative flex h-full w-72 flex-col bg-white shadow-xl dark:bg-[#131C2E]">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};

export default DashboardSidebar;
