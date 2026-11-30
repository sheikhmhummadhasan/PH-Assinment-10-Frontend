
import TicketSection from "./TicketSection";

const LatestTickets = ({ tickets = [] }) => {
  const latestTickets = [...tickets]
    .filter((ticket) => ticket.status === "approved")
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 8);

  return (
    <TicketSection
      title="Latest Tickets"
      subtitle="Check out the newest available travel tickets."
      tickets={latestTickets}
      viewAll
    />
  );
};

export default LatestTickets;
