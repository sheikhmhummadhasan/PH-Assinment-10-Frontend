export const instant = false
import { requireMentRole } from "../lib/authorizetion";
import { auth } from "../lib/auth";
import { headers } from "next/headers";
import Sidebar from "@/Components/Sidebar";

const DashboardLayout = async ({ children }) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const role = await requireMentRole("admin");

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1220] dark:text-white">
      <Sidebar user={session.user} />

      <main className="min-h-screen lg:pl-72">
        <div className="mx-auto w-full max-w-[1600px] p-4 pt-20 sm:p-6 lg:p-8 lg:pt-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
