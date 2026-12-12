
"use client";

import { useState } from "react";
import { authClient } from "@/app/lib/auth-client";
import { useRouter } from "next/navigation";
import { Save, UserRound, Building2, Mail, Lock } from "lucide-react";

const VandorSettingsClient = ({ user }) => {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [profileMessage, setProfileMessage] = useState("");
  const [emailMessage, setEmailMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const [formData, setFormData] = useState({
    name: user.name || "",
    phone: user.phone || "",
    companyName: user.companyName || "",
    businessType: user.businessType || "",
    businessAddress: user.businessAddress || "",
  });

  const [newEmail, setNewEmail] = useState("");
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setProfileMessage("");

    try {
      const { error } = await authClient.updateUser(formData);

      if (error) {
        setProfileMessage(error.message || "Profile update failed!");
        return;
      }

      setProfileMessage("Profile updated successfully!");
      router.refresh();
    } catch (error) {
      setProfileMessage(error.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setEmailLoading(true);
    setEmailMessage("");

    try {
      const { error } = await authClient.changeEmail({
        newEmail,
        callbackURL: "/vandorDashbord/profile",
      });

      if (error) {
        setEmailMessage(error.message || "Email change failed!");
        return;
      }

      setEmailMessage("Verification link sent to your new email.");
      setNewEmail("");
    } catch (error) {
      setEmailMessage(error.message || "Something went wrong!");
    } finally {
      setEmailLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordMessage("");

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordMessage("New passwords do not match!");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      setPasswordMessage("Password must be at least 8 characters.");
      return;
    }

    setPasswordLoading(true);

    try {
      const { error } = await authClient.changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
        revokeOtherSessions: true,
      });

      if (error) {
        setPasswordMessage(error.message || "Password change failed!");
        return;
      }

      setPasswordMessage("Password changed successfully!");

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      setPasswordMessage(error.message || "Something went wrong!");
    } finally {
      setPasswordLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-transparent px-4 py-3 text-sm text-slate-800 outline-none focus:border-[#0F766E] dark:border-white/10 dark:text-white";

  const labelClass =
    "mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] dark:text-white">
          Vendor Settings
        </h1>
        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-400">
          Manage your account, email and password.
        </p>
      </div>

      {/* Profile Information */}
      <form
        onSubmit={handleProfileSubmit}
        className="space-y-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#131C2E]"
      >
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <UserRound size={20} className="text-[#0F766E]" />
          Personal Information
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Full Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Phone Number</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        <div className="border-t border-slate-200 pt-5 dark:border-white/10">
          <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <Building2 size={20} className="text-[#0F766E]" />
            Business Information
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Company Name</label>
              <input
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Business Type</label>
              <input
                name="businessType"
                value={formData.businessType}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Business Address</label>
              <textarea
                name="businessAddress"
                value={formData.businessAddress}
                onChange={handleChange}
                rows={3}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {profileMessage && (
          <p className="text-sm font-medium text-[#0F766E]">
            {profileMessage}
          </p>
        )}

        <div className="flex justify-end border-t border-slate-200 pt-5 dark:border-white/10">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#115E59] disabled:opacity-60"
          >
            <Save size={17} />
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>

      {/* Change Email */}
      <form
        onSubmit={handleEmailSubmit}
        className="space-y-5 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#131C2E]"
      >
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <Mail size={20} className="text-[#0F766E]" />
          Change Email Address
        </h2>

        <div>
          <label className={labelClass}>Current Email</label>
          <input
            value={user.email || ""}
            disabled
            className={`${inputClass} bg-slate-100 text-slate-500 dark:bg-slate-800`}
          />
        </div>

        <div>
          <label className={labelClass}>New Email Address</label>
          <input
            type="email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            placeholder="Enter your new email"
            required
            className={inputClass}
          />
        </div>

        {emailMessage && (
          <p className="text-sm font-medium text-[#0F766E]">
            {emailMessage}
          </p>
        )}

        <div className="flex justify-end border-t border-slate-200 pt-5 dark:border-white/10">
          <button
            type="submit"
            disabled={emailLoading || !newEmail}
            className="flex items-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#115E59] disabled:opacity-60"
          >
            <Mail size={17} />
            {emailLoading ? "Sending..." : "Change Email"}
          </button>
        </div>
      </form>

      {/* Change Password */}
      <form
        onSubmit={handlePasswordSubmit}
        className="space-y-5 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#131C2E]"
      >
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <Lock size={20} className="text-[#0F766E]" />
          Change Password
        </h2>

        <div>
          <label className={labelClass}>Current Password</label>
          <input
            type="password"
            value={passwordData.currentPassword}
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                currentPassword: e.target.value,
              })
            }
            required
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>New Password</label>
          <input
            type="password"
            value={passwordData.newPassword}
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                newPassword: e.target.value,
              })
            }
            minLength={8}
            required
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Confirm New Password</label>
          <input
            type="password"
            value={passwordData.confirmPassword}
            onChange={(e) =>
              setPasswordData({
                ...passwordData,
                confirmPassword: e.target.value,
              })
            }
            minLength={8}
            required
            className={inputClass}
          />
        </div>

        {passwordMessage && (
          <p className="text-sm font-medium text-[#0F766E]">
            {passwordMessage}
          </p>
        )}

        <div className="flex justify-end border-t border-slate-200 pt-5 dark:border-white/10">
          <button
            type="submit"
            disabled={passwordLoading}
            className="flex items-center gap-2 rounded-lg bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#115E59] disabled:opacity-60"
          >
            <Lock size={17} />
            {passwordLoading ? "Updating..." : "Update Password"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default VandorSettingsClient;
