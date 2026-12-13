
"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = ["#0F766E", "#F97316", "#64748B", "#6366F1"];

const chartCard =
  "rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#131C2E]";

const DashboardCharts = ({
  users = [],
  vendors = [],
  tickets = [],
  advTrue = [],
}) => {
  const userData = [
    { name: "Users", value: users.length },
    { name: "Vendors", value: vendors.length },
  ];

  const ticketData = [
    {
      status: "Pending",
      total: tickets.filter((item) => item.status === "pending").length,
    },
    {
      status: "Approved",
      total: tickets.filter((item) => item.status === "approved").length,
    },
    {
      status: "Rejected",
      total: tickets.filter((item) => item.status === "rejected").length,
    },
  ];

  const advertisementData = [
    {
      name: "Advertised",
      value: advTrue.length,
    },
    {
      name: "Not Advertised",
      value: tickets.filter((item) => item.isAdvertised !== true).length,
    },
  ];

  const transportData = Object.values(
    tickets.reduce((acc, item) => {
      const type = item.transportType || "Other";

      if (!acc[type]) {
        acc[type] = { name: type, total: 0 };
      }

      acc[type].total += 1;

      return acc;
    }, {})
  );

  const monthlyData = Object.values(
    [...users, ...vendors, ...tickets].reduce((acc, item) => {
      const date = new Date(item.createdAt || item.createdAT);

      if (isNaN(date.getTime())) return acc;

      const monthKey = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;

      if (!acc[monthKey]) {
        acc[monthKey] = {
          month: date.toLocaleString("en-US", {
            month: "short",
            year: "numeric",
          }),
          users: 0,
          vendors: 0,
          tickets: 0,
          sortDate: date.getTime(),
        };
      }

      if (item.role === "user") acc[monthKey].users += 1;
      if (item.role === "vendor") acc[monthKey].vendors += 1;
      if (item.ticketTitle) acc[monthKey].tickets += 1;

      return acc;
    }, {})
  ).sort((a, b) => a.sortDate - b.sortDate);

  const totalUsers = users.length;
  const totalVendors = vendors.length;
  const totalTickets = tickets.length;
  const totalAdvertised = advTrue.length;

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-bold">Analytics Overview</h2>
        <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
          Real database statistics from TicketBari
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { title: "Total Users", value: totalUsers },
          { title: "Total Vendors", value: totalVendors },
          { title: "Total Tickets", value: totalTickets },
          { title: "Advertised Tickets", value: totalAdvertised },
        ].map((item) => (
          <div key={item.title} className={chartCard}>
            <p className="text-sm text-slate-500">{item.title}</p>
            <h3 className="text-3xl font-bold mt-2">{item.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <div className={chartCard}>
          <h3 className="mb-5 font-bold">Monthly Platform Activity</h3>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />

                <Line
                  type="monotone"
                  dataKey="users"
                  name="Users"
                  stroke="#0F766E"
                  strokeWidth={3}
                />

                <Line
                  type="monotone"
                  dataKey="vendors"
                  name="Vendors"
                  stroke="#F97316"
                  strokeWidth={3}
                />

                <Line
                  type="monotone"
                  dataKey="tickets"
                  name="Tickets"
                  stroke="#6366F1"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={chartCard}>
          <h3 className="mb-5 font-bold">Ticket Verification</h3>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ticketData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="status" />
                <YAxis allowDecimals={false} />
                <Tooltip />

                <Bar
                  dataKey="total"
                  name="Tickets"
                  fill="#0F766E"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={chartCard}>
          <h3 className="mb-5 font-bold">User & Vendor Distribution</h3>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={userData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={55}
                  paddingAngle={4}
                  label
                >
                  {userData.map((item, index) => (
                    <Cell
                      key={item.name}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={chartCard}>
          <h3 className="mb-5 font-bold">Advertisement Overview</h3>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={advertisementData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={55}
                  paddingAngle={4}
                  label
                >
                  {advertisementData.map((item, index) => (
                    <Cell
                      key={item.name}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`${chartCard} xl:col-span-2`}>
          <h3 className="mb-5 font-bold">Transport Type Distribution</h3>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={transportData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />

                <Bar
                  dataKey="total"
                  name="Total Tickets"
                  fill="#F97316"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardCharts;
