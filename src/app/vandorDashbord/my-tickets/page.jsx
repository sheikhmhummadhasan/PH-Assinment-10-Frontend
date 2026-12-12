import { auth } from '@/app/lib/auth';
import { getTicketsByUserId } from '@/app/lib/machin';
import { headers } from 'next/headers';
export const instant = false

const MyTicketsPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const userId = session?.user?.id;

  if (!userId) {
    return <div>Please login to continue.</div>;
  }

  const myTicket = await getTicketsByUserId(userId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Tickets</h1>
        <p className="text-sm text-slate-500">
          Manage all your submitted tickets.
        </p>
      </div>

      {!myTicket?.length ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center">
          <h2 className="text-lg font-semibold text-slate-700">
            No tickets found!
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            You have not added any tickets yet.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-4">Ticket</th>
                <th className="p-4">Route</th>
                <th className="p-4">Transport</th>
                <th className="p-4">Price</th>
                <th className="p-4">Quantity</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {myTicket.map((ticket) => (
                <tr key={ticket._id} className="text-slate-700">
                  <td className="p-4 font-medium">{ticket.ticketTitle}</td>
                  <td className="p-4">
                    {ticket.from} → {ticket.to}
                  </td>
                  <td className="p-4">{ticket.transportType}</td>
                  <td className="p-4">৳{ticket.price}</td>
                  <td className="p-4">{ticket.quantity}</td>
                  <td className="p-4">
                    <span className={`rounded-md px-2 py-1 text-xs font-medium ${
                      ticket.status === 'approved'
                        ? 'bg-green-100 text-green-700'
                        : ticket.status === 'rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {ticket.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyTicketsPage;