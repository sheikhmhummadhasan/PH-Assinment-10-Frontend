export const instance = false;
import Link from "next/link";
import {
  Users,
  Building2,
  Ticket,
  Megaphone,
  ArrowUpRight,
  ShieldCheck,
  Activity,
  Clock3,
} from "lucide-react";
import DashboardCharts from "@/Components/DashboardCharts";
import { getAdvTickets, getTickets, getUsers, userRole } from "../lib/machin";




const DashboardPage = async() => {

  const users = await userRole('user')
  const vendors = await userRole('vendor')
  const tickets = await getTickets()
  const advTrue = await getAdvTickets()

  const stats = [
  {
    title: "Total Users",
    value: users.length,
    description: "Registered platform users",
    icon: Users,
  },
  {
    title: "Total Vendors",
    value: vendors.length,
    description: "Registered vendors",
    icon: Building2,
  },
  {
    title: "Total Tickets",
    value: tickets.length,
    description: "Tickets submitted",
    icon: Ticket,
  },
  {
    title: "Advertised Tickets",
    value: advTrue.length,
    description: "Maximum 6 allowed",
    icon: Megaphone,
  },
];

const actions = [
  {
    title: "Manage Users",
    description: "Control roles and user permissions",
    href: "/dashboard/users",
    icon: Users,
  },
  {
    title: "Manage Vendors",
    description: "Verify vendors and manage access",
    href: "/dashboard/vendors",
    icon: Building2,
  },
  {
    title: "Manage Tickets",
    description: "Approve or reject submitted tickets",
    href: "/dashboard/tickets",
    icon: Ticket,
  },
  {
    title: "Advertise Tickets",
    description: "Choose up to six homepage tickets",
    href: "/dashboard/advertise",
    icon: Megaphone,
  },
];

const responsibilities = [
  "Verify or reject user accounts",
  "Approve vendor permissions",
  "Control vendor access",
  "Review submitted tickets",
  "Manage homepage advertisements",
];

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-[#0F766E] p-6 text-white sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold">
            <ShieldCheck size={14} />
            ADMIN CONTROL CENTER
          </span>

          <h1 className="mt-5 text-2xl font-extrabold tracking-tight sm:text-4xl">
            Welcome to Admin Dashboard
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-teal-50 sm:text-base">
            Manage users, control vendor permissions, verify accounts and
            monitor all ticket activities from one place.
          </p>

          <Link
            href="/dashboard/users"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0F766E] transition hover:bg-[#FFF7ED] hover:text-[#F97316]"
          >
            Manage Permissions
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-32 right-32 h-64 w-64 rounded-full border-[30px] border-white/10" />
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">Platform Overview</h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              Summary of your platform activities
            </p>
          </div>

          <span className="rounded-lg bg-[#CCFBF1] px-3 py-1.5 text-xs font-semibold text-[#0F766E]">
            Live data connection pending
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#131C2E]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#CCFBF1] text-[#0F766E]">
                    <Icon size={21} />
                  </div>
                  <Activity size={17} className="text-[#94A3B8]" />
                </div>

                <p className="mt-5 text-sm font-medium text-[#64748B] dark:text-slate-400">
                  {item.title}
                </p>

                <h3 className="mt-1 text-3xl font-extrabold">
                  {item.value}
                </h3>

                <p className="mt-2 text-xs text-[#94A3B8]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <DashboardCharts users={users} vendors={vendors} tickets={tickets} advTrue={advTrue} />

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#131C2E] xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold">Admin Quick Actions</h2>
              <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
                Frequently used management tools
              </p>
            </div>
            <Clock3 size={20} className="text-[#64748B]" />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {actions.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-4 rounded-xl border border-[#E2E8F0] p-4 transition hover:border-[#0F766E] hover:bg-[#F0FDFA] dark:border-white/10 dark:hover:bg-white/5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#CCFBF1] text-[#0F766E]">
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold">{item.title}</h3>
                    <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-[#94A3B8] transition group-hover:text-[#F97316]"
                  />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#131C2E]">
          <h2 className="font-bold">Admin Responsibilities</h2>
          <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
            Important platform controls
          </p>

          <div className="mt-5 space-y-4">
            {responsibilities.map((item, index) => (
              <div key={item} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFF7ED] text-xs font-bold text-[#F97316]">
                  {index + 1}
                </span>

                <p className="text-sm text-[#475569] dark:text-slate-300">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
