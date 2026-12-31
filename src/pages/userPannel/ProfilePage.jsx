import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/components/Auth/AuthContext";
import { getMyProfileApi, updateMyProfileApi } from "@/core/services/api/users.api";

function ProfilePage() {
  const { t, i18n } = useTranslation();
  const { refreshProfile } = useAuth();

  const isRTL = i18n.dir() === "rtl";

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getMyProfileApi();
        const profile = result.data;

        const nameParts = (profile.name || "").trim().split(/\s+/);

        setFormData({
          firstName: nameParts[0] || "",
          lastName: nameParts.slice(1).join(" "),
          email: profile.email || "",
          phone: profile.phone || "",
        });
      } catch (err) {
        console.error("Profile error:", err);
        setError(t("dashboard.editProfile.fetchError"));
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [t]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const fullName = `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();

      await updateMyProfileApi({
        name: fullName,
        email: formData.email.trim(),
        phone: formData.phone.trim(),
      });

      await refreshProfile();

      setSuccess(t("dashboard.editProfile.success"));
    } catch (err) {
      console.error("Update profile error:", err);

      setError(
        err.response?.data?.message ||
          t("dashboard.editProfile.saveError")
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "border p-3 rounded-[16px] outline-none focus:border-blue-400 transition-colors placeholder:text-[14px] w-full";

  if (loading) {
    return (
      <section
        dir={isRTL ? "rtl" : "ltr"}
        className="w-full flex justify-center py-16"
      >
        <p>{t("dashboard.editProfile.loading")}</p>
      </section>
    );
  }

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="flex flex-col gap-10 sm:gap-14 lg:gap-[90px] mt-10 sm:mt-16 lg:mt-[100px] items-center w-full px-4 sm:px-6"
    >
      <h2 className="font-bold text-xl">
        {t("dashboard.editProfile.title")}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-[60px] w-full max-w-5xl relative"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="firstName">
            {t("dashboard.editProfile.firstName")}
          </label>

          <input
            id="firstName"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className={inputClass}
            type="text"
            placeholder={t("dashboard.editProfile.firstNamePlaceholder")}
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="lastName">
            {t("dashboard.editProfile.lastName")}
          </label>

          <input
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className={inputClass}
            type="text"
            placeholder={t("dashboard.editProfile.lastNamePlaceholder")}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email">
            {t("dashboard.editProfile.email")}
          </label>

          <input
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
            type="email"
            placeholder={t("dashboard.editProfile.emailPlaceholder")}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="phone">
            {t("dashboard.editProfile.phone")}
          </label>

          <input
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={inputClass}
            type="tel"
            placeholder={t("dashboard.editProfile.phonePlaceholder")}
          />
        </div>

        {error && (
          <p className="col-span-1 sm:col-span-2 text-red-500 text-sm">
            {error}
          </p>
        )}

        {success && (
          <p className="col-span-1 sm:col-span-2 text-green-600 text-sm">
            {success}
          </p>
        )}

        <div
          className={`w-full col-span-1 sm:col-span-2 ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          <button
            disabled={saving}
            className="bg-[#2096f3] hover:bg-[#1685dc] disabled:opacity-60 disabled:cursor-not-allowed w-full sm:w-fit px-10 sm:px-12 py-3 sm:py-4 text-white font-semibold rounded-[16px] transition-colors"
            type="submit"
          >
            {saving
              ? t("dashboard.editProfile.saving")
              : t("dashboard.editProfile.submit")}
          </button>
        </div>
      </form>
    </section>
  );
}

export default ProfilePage