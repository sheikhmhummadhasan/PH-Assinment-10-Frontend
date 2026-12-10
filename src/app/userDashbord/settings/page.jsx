
export const instant = false;

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import UserProfileForm from "@/Components/UserProfileForm";

const SettingPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  if (session.user.role !== "user") {
    redirect("/");
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0F172A] dark:text-white sm:text-3xl">
          User Settings
        </h1>

        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
          Manage your personal information and account security.
        </p>
      </div>

      <UserProfileForm user={session.user} />
    </div>
  );
};

export default SettingPage;
