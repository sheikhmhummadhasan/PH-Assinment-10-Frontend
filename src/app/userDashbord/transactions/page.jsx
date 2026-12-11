export const instant = false;
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import TransactionUserPage from "@/Components/TransactionUserPage";
import { getBookingTicket } from "@/app/lib/machin";

const TransactionPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  if (session.user.role !== "user") {
    redirect("/");
  }

  const userId = session.user.id;
  const getBooking = await getBookingTicket(userId);

  const transactions = Array.isArray(getBooking)
    ? getBooking
    : getBooking?.data || [];

  return (
    <TransactionUserPage
      transactions={transactions}
      user={session.user}
    />
  );
};

export default TransactionPage;
