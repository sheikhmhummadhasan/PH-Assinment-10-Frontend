import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import TransactionUserPage from "@/Components/TransactionUserPage";
import { getBookingTicket } from "@/app/lib/machin";


export const instant = false;

const TransactionPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
   const userId = session?.user?.id;
   const getBooking = await getBookingTicket(userId);
  if (!session) {
    redirect("/login");
  }

  if (session.user.role !== "user") {
    redirect("/");
  }

  return <TransactionUserPage  transactions={getBooking} user={session.user}/>;
};

export default TransactionPage;