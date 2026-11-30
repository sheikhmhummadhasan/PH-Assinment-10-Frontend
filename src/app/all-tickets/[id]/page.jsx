import { getTicketsById } from "@/app/lib/machin";
import TicketDetails from "@/Components/TicketDetails";

export const instant = false

const TicketsDetailsPage = async({params}) => {
  const { id } = await params;
  const ticket = await getTicketsById(id);
    console.log(ticket)
    if (!ticket) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] dark:bg-[#0B1220]">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#0F172A] dark:text-white">
            Ticket Not Found
          </h1>
          <p className="mt-3 text-[#64748B]">
            This ticket is not available.
          </p>
        </div>
      </div>
    );
  }

  return <TicketDetails ticket={ticket} />;
};

export default TicketsDetailsPage;