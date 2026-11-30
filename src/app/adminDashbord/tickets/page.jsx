export const instant = false
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import ManageTicketClient from "@/Components/ManageTicketClient";
import { getTickets } from "@/app/lib/machin";

const ManageTicketPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/login");
  if (session.user.role !== "admin") redirect("/");

  let tickets = [];

  try {
    tickets = await getTickets();
  } catch (error) {
    console.error("Failed to load tickets:", error);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0F172A] dark:text-white sm:text-3xl">
          Manage Tickets
        </h1>

        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
          Manage tickets, approve or reject ticket submissions.
        </p>
      </div>

      <ManageTicketClient initialTickets={tickets} />
    </div>
  );
};

export default ManageTicketPage;
