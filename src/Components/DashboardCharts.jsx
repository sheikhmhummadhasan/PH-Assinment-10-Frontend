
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

const monthlyData = [
  { month: "Jan", tickets: 12 },
  { month: "Feb", tickets: 19 },
  { month: "Mar", tickets: 15 },
  { month: "Apr", tickets: 27 },
  { month: "May", tickets: 22 },
  { month: "Jun", tickets: 35 },
];

const ticketData = [
  { status: "Pending", total: 18 },
  { status: "Approved", total: 35 },
  { status: "Rejected", total: 8 },
];

const userData = [
  { name: "Users", value: 65 },
  { name: "Vendors", value: 25 },
  { name: "Admins", value: 10 },
];

const COLORS = ["#0F766E", "#F97316", "#64748B"];

const chartCard =
  "rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#131C2E]";

const DashboardCharts = () => {
  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-bold">Analytics Overview</h2>
        <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
          Visual overview of platform activities
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <div className={chartCard}>
          <h3 className="mb-5 font-bold">Monthly Ticket Activity</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="tickets"
                  stroke="#0F766E"
                  strokeWidth={3}
                  dot={{ r: 4 }}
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
                  fill="#0F766E"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`${chartCard} xl:col-span-2`}>
          <h3 className="mb-5 font-bold">User Role Distribution</h3>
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
                  {userData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <p className="text-xs text-[#64748B] dark:text-slate-400">
        Preview data only. Connect MongoDB API before using these figures as
        actual platform statistics.
      </p>
    </section>
  );
};

export default DashboardCharts;
