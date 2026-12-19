
import { useEffect, useState } from "react";

import userProfile from "@/assets/images/author1.jpg";

import { getMyProfileApi, uploadMyAvatarApi } from "@/core/services/api/users.api";

import AvatarUploadModal from "@/components/user-panel/AvatarUploadModal";

function UserInfo() {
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

      const profile = result.data;

      console.log("PROFILE RESPONSE:", result);
      console.log("USER AVATAR:", profile?.avatar);

      setUser(profile);
    } catch (err) {
      console.error("UserInfo profile error:", err);
      setError("دریافت اطلاعات کاربر با مشکل مواجه شد.");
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

    console.log("UPLOAD RESPONSE:", response.data);
    console.log("UPDATED AVATAR:", updatedUser?.avatar);

    console.log("Updated user:", updatedUser);

    setUser((prev) => ({
      ...prev,
      ...updatedUser,
    }));

    
    setIsModalOpen(false);
  } catch (err) {
    console.error("Avatar upload error:", err);

    setError(
      err.response?.data?.message ||
      "آپلود عکس پروفایل ناموفق بود."
    );
  } finally {
    setUploading(false);
  }
};
  
  if (loading) {
    return (
      <div className="flex flex-col items-center gap-4 animate-pulse">
        <div className="w-20 h-20 rounded-full bg-gray-200" />
        <div className="w-32 h-4 rounded bg-gray-200" />
        <div className="w-40 h-3 rounded bg-gray-200" />
      </div>
    );
  }


  if (!user) {
    return (
      <p className="text-sm text-red-500">
        {error || "اطلاعات کاربر در دسترس نیست."}
      </p>
    );
  }

  const apiUrl = import.meta.env.VITE_API_URL || ""

  const serverUrl = apiUrl.replace(/\/api\/?$/, "")


  const avatar = user?.avatar
    ? user.avatar.startsWith("http")
      ? user.avatar
      : `${serverUrl}${user.avatar}`
    : userProfile

    console.log("FINAL AVATAR URL:", avatar);

  return (
    <>
      <div className="flex flex-col gap-4 items-center">

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="relative w-[80px] h-[80px] rounded-full overflow-hidden group"
          title="تغییر عکس پروفایل"
        >
          <img
            src={avatar}
            alt={user.name || "کاربر"}
            onError={(e) => {
              e.currentTarget.onerror = null
              e.currentTarget.src = userProfile
            }}
            className="rounded-full object-cover w-full h-full"
          />

          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs">
            تغییر عکس
          </div>
        </button>

        
        <div className="text-center">
          <h3 className="font-semibold text-[16px]">
            {user.name || "کاربر هگزا اسکواد"}
          </h3>

          <p className="text-[#2e2e2ec7]">
            {user.email || ""}
          </p>
        </div>
        
        {error && (
          <p className="text-sm text-red-500 text-center">
            {error}
          </p>
        )}

        <hr className="h-1 bg-[#fafeff] w-full" />
      </div>

      {/* مودال آپلود عکس */}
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

export default UserInfo;
