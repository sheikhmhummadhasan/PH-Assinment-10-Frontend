export const instant = false

import AllTickets from "@/Components/Tickets/AllTickets";
import { getTickets } from "../lib/machin";

const AllTicketsPage = async () => {
  const tickets = await getTickets();
  
  return (
    <main>
      <AllTickets tickets={tickets} />
    </main>
  );
};

export default AllTicketsPage;