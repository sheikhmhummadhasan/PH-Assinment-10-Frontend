
const TransactionOverviewCard = ({ transaction = {} }) => {
  const ticket =
    transaction.from && typeof transaction.from === "object"
      ? transaction.from
      : {};

  const title =
    transaction.ticketTitle ||
    ticket.ticketTitle ||
    "Travel Ticket";

  const from =
    typeof transaction.from === "string"
      ? transaction.from
      : ticket.from || "N/A";

  const to =
    typeof transaction.to === "string"
      ? transaction.to
      : ticket.to || "N/A";

  const amount =
    Number(transaction.amount ?? Number(transaction.amount_total || 0) / 100);

  const status = transaction.payment_status || "pending";

  const statusStyle = {
    paid: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    unpaid: "bg-red-100 text-red-700",
  };

  return (
    <div className="rounded-lg border border-[#E2E8F0] bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-[#131C2E]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-[#0F172A] dark:text-white">
            {title}
          </h3>

          <p className="mt-1 text-sm text-[#64748B]">
            {from} → {to}
          </p>
        </div>

        <span
          className={`shrink-0 rounded-md px-2 py-1 text-xs font-semibold capitalize ${
            statusStyle[status.toLowerCase()] ||
            "bg-gray-100 text-gray-700"
          }`}
        >
          {status}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E2E8F0] pt-3 text-sm dark:border-slate-700">
        <div>
          <p className="text-[#64748B]">Transaction Date</p>
          <p className="mt-1 font-medium text-[#0F172A] dark:text-white">
            {transaction.paymentDate
              ? new Date(transaction.paymentDate).toLocaleDateString()
              : "N/A"}
          </p>
        </div>

        <div>
          <p className="text-[#64748B]">Transport</p>
          <p className="mt-1 font-medium text-[#0F172A] dark:text-white">
            {transaction.transportType || ticket.transportType || "N/A"}
          </p>
        </div>

        <div>
          <p className="text-[#64748B]">Quantity</p>
          <p className="mt-1 font-medium text-[#0F172A] dark:text-white">
            {transaction.quantity || 1}
          </p>
        </div>

        <div>
          <p className="text-[#64748B]">Payment Method</p>
          <p className="mt-1 font-medium capitalize text-[#0F172A] dark:text-white">
            {transaction.payment_method_types?.join(", ") || "N/A"}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3 dark:border-slate-700">
        <span className="text-sm text-[#64748B]">Total Paid</span>

        <span className="text-lg font-bold text-[#293332] dark:text-[#2DD4BF]">
          ৳{amount.toLocaleString("en-BD")}
        </span>
      </div>
    </div>
  );
};

export default TransactionOverviewCard;
