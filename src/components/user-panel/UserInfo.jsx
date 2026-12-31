
import { useEffect, useState } from "react";
import { Camera } from "lucide-react";
import { useTranslation } from "react-i18next";

import userProfile from "@/assets/images/author1.jpg";

import { getMyProfileApi, uploadMyAvatarApi } from "@/core/services/api/users.api";

import AvatarUploadModal from "@/components/user-panel/AvatarUploadModal";

function UserInfo() {
  const { t, i18n } = useTranslation();

  const isRTL = i18n.dir() === "rtl";

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getMyProfileApi();
      setUser(result.data);
    } catch (err) {
      console.error("UserInfo profile error:", err);
      setError(t("dashboard.userInfo.fetchError"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleUploadAvatar = async (file) => {
    try {
      setUploading(true);
      setError("");

      const formData = new FormData();
      formData.append("avatar", file);

      const response = await uploadMyAvatarApi(formData);
      const updatedUser = response.data.data;

      setUser((prev) => ({
        ...prev,
        ...updatedUser,
      }));

      setIsModalOpen(false);
    } catch (err) {
      console.error("Avatar upload error:", err);

      setError(
        err.response?.data?.message ||
          t("dashboard.userInfo.uploadError")
      );
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center md:flex-col gap-3 md:gap-4 animate-pulse">
        <div className="w-12 h-12 md:w-20 md:h-20 rounded-full bg-gray-200 shrink-0" />

        <div className="flex flex-col gap-2 md:items-center">
          <div className="w-28 h-4 rounded bg-gray-200" />
          <div className="w-36 h-3 rounded bg-gray-200" />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <p className="text-sm text-red-500">
        {error || t("dashboard.userInfo.unavailable")}
      </p>
    );
  }

  const apiUrl = import.meta.env.VITE_API_URL || "";
  const serverUrl = apiUrl.replace(/\/api\/?$/, "");

  const avatar = user?.avatar
    ? user.avatar.startsWith("http")
      ? user.avatar
      : `${serverUrl}${user.avatar}`
    : userProfile;

  return (
    <>
      <div className="flex flex-row md:flex-col items-center gap-3 md:gap-4">

        {/* Avatar */}
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="relative w-12 h-12 md:w-20 md:h-20 rounded-full overflow-hidden group shrink-0"
          title={t("dashboard.userInfo.changeAvatar")}
          aria-label={t("dashboard.userInfo.changeAvatar")}
        >
          <img
            src={avatar}
            alt={user.name || t("dashboard.userInfo.user")}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = userProfile;
            }}
            className="rounded-full object-cover w-full h-full"
          />

          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs">
            <Camera size={18} />
          </div>
        </button>

        {/* User Details */}
        <div
          className={`flex flex-col min-w-0 ${
            isRTL ? "text-right" : "text-left"
          } md:text-center`}
        >
          <h3 className="font-semibold text-sm md:text-base truncate">
            {user.name || t("dashboard.userInfo.hexasquadUser")}
          </h3>

          <p className="text-xs md:text-sm text-[#2e2e2ec7] truncate max-w-[220px] md:max-w-full">
            {user.email || ""}
          </p>
        </div>

        {error && (
          <p className="text-xs text-red-500 text-center md:hidden">
            {error}
          </p>
        )}
      </div>

      {/* Desktop Divider */}
      <hr className="hidden md:block h-1 bg-[#fafeff] w-full my-4" />

      {isModalOpen && (
        <AvatarUploadModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onUpload={handleUploadAvatar}
          loading={uploading}
        />
      )}
    </>
  );
}

export default UserInfo