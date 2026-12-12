import { auth } from "@/app/lib/auth";
import VandorSettingsClient from "@/Components/VandorSettingsClient";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
export const instance = false;

const VandorSettingsPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/login");
  if (session.user.role !== "vendor") redirect("/");

  return <VandorSettingsClient user={session.user} />;
};

export default VandorSettingsPage;