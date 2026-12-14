
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  UserRound,
  Mail,
  Phone,
  LockKeyhole,
  Save,
  X,
  Upload,
} from "lucide-react";
import { authClient } from "@/app/lib/auth-client";

const AdminProfileForm = ({ user }) => {
  const router = useRouter();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [image, setImage] = useState(user?.image || "");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(user?.image || "");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // useEffect(() => {
  //   setName(user?.name || "");
  //   setEmail(user?.email || "");
  //   setPhone(user?.phone || "");
  //   setImage(user?.image || "");
  //   setImagePreview(user?.image || "");
  // }, [user]);

  useEffect(() => {
    if (!imagePreview?.startsWith("blob:")) return;

    return () => URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setError("");
    setMessage("");

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Only JPG, PNG and WEBP images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Image size must be smaller than 2MB.");
      e.target.value = "";
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const newName = name.trim();
      const newEmail = email.trim().toLowerCase();
      const newPhone = phone.trim();

      if (!newName || !newEmail) {
        throw new Error("Name and email are required.");
      }

      let imageUrl = image;

      if (imageFile) {
        const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

        if (!apiKey) {
          throw new Error("ImageBB API key is missing.");
        }

        const formData = new FormData();
        formData.append("image", imageFile);

        const uploadResponse = await fetch(
          `https://api.imgbb.com/1/upload?key=${apiKey}`,
          {
            method: "POST",
            body: formData,
          }
        );

        const uploadData = await uploadResponse.json();

        if (!uploadResponse.ok || !uploadData.success) {
          throw new Error("Image upload failed.");
        }

        imageUrl = uploadData.data.url;
      }

      const profileResult = await authClient.updateUser({
        name: newName,
        image: imageUrl,
        phone: newPhone,
      });

      if (profileResult.error) {
        throw new Error(profileResult.error.message);
      }

      setImage(imageUrl);
      setImagePreview(imageUrl);
      setImageFile(null);

      let emailMessage = "";

      if (newEmail !== user?.email?.toLowerCase()) {
        const emailResult = await authClient.changeEmail({
          newEmail,
          callbackURL: "/admin/settings",
        });

        if (emailResult.error) {
          throw new Error(emailResult.error.message);
        }

        emailMessage =
          " Verification email sent. Check your new email inbox.";
      }

      setMessage("Profile updated successfully." + emailMessage);

      router.refresh();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();

    setPasswordLoading(true);
    setMessage("");
    setError("");

    try {
      if (newPassword.length < 8) {
        throw new Error("New password must be at least 8 characters.");
      }

      const result = await authClient.changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions: true,
      });

      if (result.error) {
        throw new Error(result.error.message);
      }

      setCurrentPassword("");
      setNewPassword("");
      setMessage("Password changed successfully.");
    } catch (err) {
      setError(err.message || "Password change failed.");
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleCancel = () => {
    setName(user?.name || "");
    setEmail(user?.email || "");
    setPhone(user?.phone || "");
    setImage(user?.image || "");
    setImageFile(null);
    setImagePreview(user?.image || "");
    setMessage("");
    setError("");
  };

  return (
    <div className="space-y-6">
      {message && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          {message}
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <form
        onSubmit={handleProfileUpdate}
        className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#131C2E] sm:p-7"
      >
        <div className="flex flex-col gap-5 border-b border-[#E2E8F0] pb-6 dark:border-white/10 sm:flex-row sm:items-center">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-[#CCFBF1] bg-[#CCFBF1] text-3xl font-bold text-[#0F766E]">
            {imagePreview ? (
              <Image
                src={imagePreview}
                alt="Admin profile"
                width={96}
                height={96}
                unoptimized
                className="h-full w-full object-cover"
              />
            ) : (
              name?.charAt(0)?.toUpperCase() || "A"
            )}
          </div>

          <div>
            <h2 className="text-lg font-bold">
              {name || "Administrator"}
            </h2>

            <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
              {user?.email}
            </p>

            <span className="mt-2 inline-flex rounded-lg bg-[#CCFBF1] px-3 py-1 text-xs font-bold text-[#0F766E]">
              ADMINISTRATOR
            </span>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-lg font-bold">Personal Information</h2>
          <p className="mt-1 text-sm text-[#64748B] dark:text-slate-400">
            Update your profile details.
          </p>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Full Name
            </label>

            <div className="relative">
              <UserRound className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={18} />

              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-lg border border-[#E2E8F0] bg-transparent py-3 pl-10 pr-4 outline-none focus:border-[#0F766E] dark:border-white/10"
                placeholder="Your name"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={18} />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-[#E2E8F0] bg-transparent py-3 pl-10 pr-4 outline-none focus:border-[#0F766E] dark:border-white/10"
                placeholder="Your email address"
              />
            </div>

            <p className="mt-1 text-xs text-[#94A3B8]">
              A verification email is required to change your email.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Phone Number
            </label>

            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={18} />

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-[#E2E8F0] bg-transparent py-3 pl-10 pr-4 outline-none focus:border-[#0F766E] dark:border-white/10"
                placeholder="Enter phone number"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Profile Picture
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#E2E8F0] px-4 py-3 text-sm font-semibold hover:border-[#0F766E] hover:text-[#0F766E] dark:border-white/10">
              <Upload size={17} />
              Choose Image

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

            <p className="mt-2 text-xs text-[#94A3B8]">
              JPG, PNG or WEBP. Maximum 2MB.
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={handleCancel}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] px-5 py-3 text-sm font-semibold hover:bg-[#F1F5F9] dark:border-white/10 dark:hover:bg-white/5"
          >
            <X size={17} />
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#115E59] disabled:opacity-60"
          >
            <Save size={17} />
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>

      <form
        onSubmit={handlePasswordUpdate}
        className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#131C2E] sm:p-7"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF7ED] text-[#F97316]">
            <LockKeyhole size={21} />
          </div>

          <div>
            <h2 className="text-lg font-bold">Change Password</h2>
            <p className="text-sm text-[#64748B] dark:text-slate-400">
              Keep your administrator account secure.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Current Password
            </label>

            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full rounded-lg border border-[#E2E8F0] bg-transparent px-4 py-3 outline-none focus:border-[#0F766E] dark:border-white/10"
              placeholder="Enter current password"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              New Password
            </label>

            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
              className="w-full rounded-lg border border-[#E2E8F0] bg-transparent px-4 py-3 outline-none focus:border-[#0F766E] dark:border-white/10"
              placeholder="Enter new password"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={passwordLoading}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#115E59] disabled:opacity-60"
          >
            <LockKeyhole size={17} />
            {passwordLoading ? "Updating..." : "Update Password"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminProfileForm;
