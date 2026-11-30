export const instant = false
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/app/lib/auth";
import ManageVendorClient from "@/Components/ManageVendorClient";
import { getUsers } from "@/app/lib/machin";

const ManageVendorPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/login");
  if (session.user.role !== "admin") redirect("/");

  let vendors = [];

  try {
    const result = await getUsers();

    vendors = Array.isArray(result)
      ? result
      : result?.users || [];
  } catch (error) {
    console.error("Failed to load vendors:", error);
  }

  const vendorUsers = vendors.filter(
    (user) => user.role === "vendor"
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0F172A] dark:text-white sm:text-3xl">
          Manage Vendor
        </h1>

        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
          Manage vendor accounts and permissions.
        </p>
      </div>

      <ManageVendorClient initialUsers={vendorUsers} />
    </div>
  );
};

export default ManageVendorPage;
