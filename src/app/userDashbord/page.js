import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Ticket, Receipt, UserRound, ArrowUpRight } from "lucide-react";
import BookingTicketCard from "@/Components/BookingTicketCard";
import { getBookingTicket } from "../lib/machin";
import TransactionOverviewCard from "@/Components/TransactionOverviewCard";
export const instant = false;

const UserDashboard = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/login");

  const user = session?.user;
  const userId = session?.user?.id;
  const booking = await getBookingTicket(userId);

  const cards = [
    {
      title: "My Booked Tickets",
      description: "View and manage your bookings",
      href: "/userDashbord/bookings",
      icon: Ticket,
    },
    {
      title: "Transaction History",
      description: "Check your payment records",
      href: "/userDashbord/transactions",
      icon: Receipt,
    },
    {
      title: "My Profile",
      description: "Manage your personal information",
      href: "/userDashbord/profile",
      icon: UserRound,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-[#64748B]">Welcome to your dashboard</p>
        <h1 className="text-2xl md:text-3xl font-bold text-[#0F172A] dark:text-white mt-2">
          Hello, {user.name}!
        </h1>
        <p className="text-sm text-[#64748B] mt-2">
          Manage your tickets, bookings and transactions.
        </p>
      </div>

      <div className="bg-white dark:bg-[#131C2E] border rounded-xl border-[#E2E8F0] dark:border-slate-700 p-6">
        <div className="flex items-center gap-4">
          {user.image ? (
            <img
              src={user.image}
              alt={user.name}
              className="w-16 h-16 rounded-full object-cover"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-[#CCFBF1] text-[#0F766E] flex items-center justify-center text-2xl font-bold">
              {user.name?.charAt(0)?.toUpperCase()}
            </div>
          )}

          <div>
            <h2 className="font-bold text-lg text-[#0F172A] dark:text-white">
              {user.name}
            </h2>
            <p className="text-sm text-[#64748B]">{user.email}</p>
            <span className="inline-block mt-2 rounded text-xs px-3 py-1 bg-[#CCFBF1] text-[#0F766E]">
              {user.role}
            </span>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-[#0F172A] dark:text-white mb-4">
          Quick Access
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.href}
                href={card.href}
                className="bg-white rounded-2xl dark:bg-[#131C2E] border border-[#E2E8F0] dark:border-slate-700 p-6 hover:border-[#0F766E] transition group"
              >
                <div className="flex justify-between items-center">
                  <div className="w-12 rounded h-12 flex items-center justify-center bg-[#CCFBF1] text-[#0F766E]">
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

      {/* short ticket over view */}

      <div>
        <h1 className="font-bold text-5xl mb-8">Booking Tickets</h1>
        <Link href={"/userDashbord/bookings"}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {booking.map((item) => (
              <BookingTicketCard
                key={item._id || item.sessionId}
                booking={item}
              />
            ))}
          </div>
        </Link>
      </div>

      {/* short trx over view */}

      <div>
        <h1 className="font-bold text-5xl mb-8">Transactions Historys</h1>
        <Link href={"/userDashbord/transactions"}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {booking.map((item) => (
              <TransactionOverviewCard
                key={item._id || item.sessionId}
                booking={item}
              />
            ))}
          </div>
        </Link>
      </div>
    </div>
  );
};

export default UserDashboard;
