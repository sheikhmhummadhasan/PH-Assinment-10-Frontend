export const instant = false
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import DashboardSidebar from "@/app/component/DashboardSidebar";
import { auth } from "../lib/auth";

const VendorDashboardLayout = async ({ children }) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/login");

  if (session.user.role === "admin") redirect("/admin");

  if (session.user.accountType !== "vendor") {
    redirect("/userDashbord");
  }

  if (session.user.status === "fraud") {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1220]">
      <div className="flex flex-col lg:flex-row">
        <DashboardSidebar type="vendor" />

        <main className="flex-1 min-w-0 p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default VendorDashboardLayout;
