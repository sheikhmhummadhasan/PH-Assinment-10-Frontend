
export const instant = false;

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import ManageUsersClient from "@/Components/ManageUsersClient";
import { getUsers } from "@/app/lib/machin";


const ManageUsersPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers()
  });
  if (!session) redirect("/login");
  if (session.user.role !== "admin") redirect("/");

  let users = await getUsers();
  console.log(users)

  try {
    const result = await auth.api.listUsers({
      headers: await headers(),
      query: {
        limit: 100,
        offset: 0,
      },
    });

    users = result?.users || [];
  } catch (error) {
    console.error("Failed to load users:", error);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0F172A] dark:text-white sm:text-3xl">
          Manage Users
        </h1>
        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
          Manage user accounts, roles and vendor permissions.
        </p>
      </div>

      <ManageUsersClient
      initialUsers={users} 
       />
    </div>
  );
};

export default ManageUsersPage;
