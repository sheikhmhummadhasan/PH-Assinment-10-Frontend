
export const instant = false;

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import DashboardSidebar from "./DashboardSidebar";

const VendorDashboardLayout = async ({ children }) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/login");

  const user = session.user;

  if (user.status === "fraud") redirect("/");
  if (user.role === "admin") redirect("/adminDashbord");
  if (user.accountType !== "vendor") redirect("/userDashbord");

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1220]">
      <div className="mx-auto flex max-w-[screen]">
        <DashboardSidebar
          type="vendor"
          user={user}
          dashboardTitle="Vendor Dashboard"
        />

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default VendorDashboardLayout;
