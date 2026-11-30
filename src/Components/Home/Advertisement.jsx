
import TicketSection from "./TicketSection";

const Advertisement = ({ tickets = [] }) => {
  const advertisedTickets = tickets
    .filter((ticket) => ticket.isAdvertised === true && ticket.status === "approved")
    .slice(0, 6);

  return (
    <TicketSection
      title="Featured Tickets"
      subtitle="Discover our specially selected travel deals."
      tickets={advertisedTickets}
    />
  );
};

export default Advertisement;
