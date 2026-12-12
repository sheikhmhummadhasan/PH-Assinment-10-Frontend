export const instance = false;
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  UserRound,
  Mail,
  Phone,
  Building2,
  ShieldCheck,
  CalendarDays,
  Clock,
  Fingerprint,
  Settings,
} from "lucide-react";

const VandorProfilePage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/login");

  if (session.user.role !== "vendor") redirect("/");

  const user = session.user;

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-BD", {
      dateStyle: "long",
      timeStyle: "short",
    });
  };

  const profileInfo = [
    { label: "Full Name", value: user.name || "Not provided", icon: UserRound },
    { label: "Email Address", value: user.email || "Not provided", icon: Mail },
    { label: "Phone Number", value: user.phone || "Not provided", icon: Phone },
    { label: "Company Name", value: user.companyName || "Not provided", icon: Building2 },
    { label: "Business Type", value: user.businessType || "Not provided", icon: Building2 },
    { label: "Business Address", value: user.businessAddress || "Not provided", icon: Building2 },
    { label: "Account Role", value: user.role || "Not assigned", icon: ShieldCheck },
    { label: "Email Verification", value: user.emailVerified ? "Verified" : "Not verified", icon: Mail },
    { label: "Account Created", value: formatDate(user.createdAt), icon: CalendarDays },
    { label: "Last Updated", value: formatDate(user.updatedAt), icon: Clock },
    { label: "User ID", value: user.id || user._id || "Not available", icon: Fingerprint },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A] dark:text-white sm:text-3xl">
            Vendor Profile
          </h1>
          <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
            View your account and business information.
          </p>
        </div>

        <Link
          href="/vandorDashbord/settings"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#115E59]"
        >
          <Settings size={18} />
          Edit Profile
        </Link>
      </div>

      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#131C2E] sm:p-8">
        <div className="flex flex-col items-center gap-5 sm:flex-row">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-[#CCFBF1] bg-[#CCFBF1] text-3xl font-bold text-[#0F766E]">
            {user.image ? (
              <Image
                src={user.image}
                alt={user.name || "Vendor"}
                width={96}
                height={96}
                unoptimized
                className="h-full w-full object-cover"
              />
            ) : (
              user.name?.charAt(0)?.toUpperCase() || "V"
            )}
          </div>

          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-bold text-[#0F172A] dark:text-white">
              {user.name || "Vendor"}
            </h2>
            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              {user.email}
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#CCFBF1] px-3 py-1 text-xs font-bold uppercase text-[#0F766E]">
              <ShieldCheck size={14} />
              Vendor Account
            </span>
          </div>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-bold text-[#0F172A] dark:text-white">
          Account Information
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {profileInfo.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#131C2E]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#CCFBF1] text-[#0F766E]">
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#64748B] dark:text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-1 break-all text-sm font-semibold text-[#0F172A] dark:text-white">
                      {item.value}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 dark:border-white/10 dark:bg-[#131C2E] sm:flex-row sm:items-center">
        <div>
          <h3 className="font-bold text-[#0F172A] dark:text-white">
            Update your information
          </h3>
          <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
            Manage your profile details and password from Settings.
          </p>
        </div>

        <Link
          href="/vandorDashbord/settings"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#0F766E] px-4 py-2.5 text-sm font-semibold text-[#0F766E] transition hover:bg-[#0F766E] hover:text-white"
        >
          <Settings size={17} />
          Go to Settings
        </Link>
      </div>
    </div>
  );
};

export default VandorProfilePage;
