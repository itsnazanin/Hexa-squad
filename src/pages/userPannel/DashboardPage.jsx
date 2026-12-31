
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Bell, BookOpen, Headset, MessageCircle, ShoppingBag, WalletMinimal } from "lucide-react";

import { useTranslation } from "react-i18next";
import { getMyCoursesApi } from "@/core/services/api/users.api";
import { getDashboardApi } from "@/core/services/api/dashboard.api";

import logo from "@/assets/icons/logo.png";
import computerImg from "@/assets/images/computer.png";

import { Link } from "react-router-dom";
import { useAuth } from "@/components/Auth/AuthContext";

function DashboardPage() {
  const { user } = useAuth();
  const { t, i18n } = useTranslation();

  const isRTL = i18n.dir() === "rtl";
  const currentLanguage = i18n.resolvedLanguage?.toLowerCase().startsWith("en")
    ? "EN"
    : "FA";

  const locale = currentLanguage === "EN" ? "en-US" : "fa-IR";
  const BackArrow = isRTL ? ArrowLeft : ArrowRight;

  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [myCourses, setMyCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [coursesError, setCoursesError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getDashboardApi();
        setDashboard(result.data);
      } catch (error) {
        console.error("Dashboard error:", error);
        setError(t("dashboard.home.fetchError"));
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [t]);

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        setCoursesLoading(true);
        setCoursesError("");

        const result = await getMyCoursesApi(1, 3);
        const coursesData = result.data;

        const courses = Array.isArray(coursesData)
          ? coursesData
          : coursesData?.courses || [];

        setMyCourses(courses);
      } catch (error) {
        console.error("My courses error:", error);
        setCoursesError(t("dashboard.home.coursesError"));
      } finally {
        setCoursesLoading(false);
      }
    };

    fetchMyCourses();
  }, [t]);

  const stats = dashboard?.stats;

  const dashboardCards = [
    {
      id: 1,
      title: t("dashboard.home.walletBalance"),
      value:
        stats?.walletBalance?.toLocaleString(locale) ?? "0",
      icon: <WalletMinimal size={22} />,
      color: "text-blue-500",
      bgColor: "bg-blue-100",
    },
    {
      id: 2,
      title: t("dashboard.home.purchasedCourses"),
      value: stats?.purchasedCoursesCount?.toLocaleString(locale) ?? "0",
      icon: <BookOpen size={22} />,
      color: "text-purple-500",
      bgColor: "bg-purple-100",
    },
    {
      id: 3,
      title: t("dashboard.home.commentsCount"),
      value: stats?.commentsCount?.toLocaleString(locale) ?? "0",
      icon: <MessageCircle size={22} />,
      color: "text-blue-500",
      bgColor: "bg-blue-100",
    },
    {
      id: 4,
      title: t("dashboard.home.supportTickets"),
      value: "0",
      icon: <Headset size={22} />,
      color: "text-purple-500",
      bgColor: "bg-purple-100",
    },
  ];

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="flex flex-col items-center flex-1 w-full min-w-0 h-full"
    >
      {/* Header */}
      <header className="flex justify-between items-center w-full py-3 sm:py-4 px-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-1">
          <p className="font-semibold text-sm sm:text-base">
            HexaSquad
          </p>

          <div className="w-7 sm:w-8">
            <img src={logo} alt="HexaSquad logo" className="w-full" />
          </div>
        </Link>

        <div className="flex items-center gap-3 sm:gap-6">
          <Link to="/cart" aria-label={t("dashboard.home.cart")}>
            <ShoppingBag
              size={20}
              className="hover:text-[#6b6b6bae] cursor-pointer"
            />
          </Link>

          <button
            type="button"
            aria-label={t("dashboard.home.notifications")}
          >
            <Bell
              size={20}
              className="hover:text-[#6b6b6bae] cursor-pointer"
            />
          </button>
        </div>
      </header>

      <hr className="w-full" />

      {/* Welcome Banner */}
      <div className="w-[94%] my-4 sm:my-6 lg:my-8 rounded-2xl sm:rounded-[24px] bg-gradient-to-tr from-[#cbb4fd] to-[#e4f3fd] flex flex-col-reverse sm:flex-row justify-between items-center gap-4 sm:gap-6 lg:gap-8 px-4 sm:px-6 lg:px-10 xl:px-[70px] py-6 sm:py-7 lg:py-8 min-h-[190px] sm:min-h-[220px] lg:min-h-[250px]">
        <div className={`min-w-0 ${isRTL ? "text-center sm:text-right" : "text-center sm:text-left"}`}>
          <h1 className="font-bold text-xl sm:text-2xl lg:text-[30px]">
            {t("dashboard.home.welcome", {
              name: user?.name || t("dashboard.home.user"),
            })}
          </h1>

          <p className="text-[#5d5c5c] pt-3 sm:pt-4 text-xs sm:text-sm lg:text-base leading-7">
            {t("dashboard.home.welcomeDescription")}
          </p>
        </div>

        <div className="w-[120px] sm:w-[150px] md:w-[180px] lg:w-[210px] shrink-0">
          <img
            src={computerImg}
            alt={t("dashboard.home.illustrationAlt")}
            className="w-full h-auto object-contain"
          />
        </div>
      </div>

      {/* Dashboard Stats */}
      {loading ? (
        <p className="py-10 text-sm sm:text-base text-center">
          {t("dashboard.home.loadingDashboard")}
        </p>
      ) : error ? (
        <p className="text-red-500 py-10 text-sm sm:text-base text-center px-4">
          {error}
        </p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 w-[94%]">
          {dashboardCards.map((card) => (
            <div
              key={card.id}
              className="flex flex-col sm:flex-row-reverse sm:justify-between sm:items-center gap-3 sm:gap-2 rounded-xl sm:rounded-2xl border p-3 sm:p-4 lg:p-5 xl:p-6 w-full min-w-0"
            >
              <div
                className={`p-2 sm:p-2.5 lg:p-3 rounded-full self-start sm:self-auto shrink-0 ${card.bgColor} ${card.color}`}
              >
                {card.icon}
              </div>

              <div className="flex flex-col gap-1.5 min-w-0">
                <p className="font-bold text-base sm:text-lg lg:text-xl break-words">
                  {card.value}
                </p>

                <p className="text-[11px] sm:text-xs lg:text-sm leading-5 sm:leading-6 text-gray-600 break-words">
                  {card.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* My Courses */}
      <div className="border w-[94%] mt-5 sm:mt-6 lg:mt-8 h-fit rounded-xl sm:rounded-2xl p-3 sm:p-5 lg:p-6 flex flex-col mb-6 gap-5 min-w-0">
        {/* Header */}
        <div className="flex justify-between gap-2 sm:gap-3 items-center">
          <div className="flex gap-2 items-center min-w-0">
            <BookOpen
              className="text-[#2096f3] shrink-0"
              size={20}
            />

            <p className="text-sm sm:text-base font-medium">
              {t("dashboard.home.myCourses")}
            </p>
          </div>

          <Link
            to="/dashboard/courses"
            className="flex gap-1 sm:gap-2 items-center text-purple-700 text-xs sm:text-sm shrink-0"
          >
            <span>{t("dashboard.home.viewAll")}</span>
            <BackArrow size={17} />
          </Link>
        </div>

        {/* Loading */}
        {coursesLoading ? (
          <div className="py-10 text-center text-gray-500 text-sm">
            {t("dashboard.home.loadingCourses")}
          </div>
        ) : coursesError ? (
          <div className="py-8 text-center text-red-500 text-sm">
            {coursesError}
          </div>
        ) : myCourses.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center py-8 sm:py-10 gap-4">
            <div className="bg-purple-50 text-purple-500 p-4 sm:p-5 rounded-full">
              <BookOpen size={35} />
            </div>

            <p className="text-gray-600 text-xs sm:text-sm text-center">
              {t("dashboard.home.noCourses")}
            </p>

            <Link
              to="/courses"
              className="bg-[#2096f3] hover:bg-purple-700 transition text-white px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm"
            >
              {t("dashboard.home.browseCourses")}
            </Link>
          </div>
        ) : (
          /* Courses */
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
            {myCourses.map((item) => {
              const course = item.course || item;

              const translation =
                course.translations?.find(
                  (translation) => translation.language === currentLanguage
                ) || course.translations?.[0];

              return (
                <div
                  key={item.id || course.id}
                  className="border rounded-xl sm:rounded-2xl overflow-hidden flex flex-col hover:shadow-md transition min-w-0"
                >
                  {/* Thumbnail */}
                  <div className="w-full aspect-video bg-gray-100 overflow-hidden">
                    {course.thumbnail ? (
                      <img
                        src={course.thumbnail}
                        alt={translation?.title || t("dashboard.home.course")}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <BookOpen size={35} />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-3 sm:p-4 flex flex-col flex-1 gap-3">
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-[11px] sm:text-xs bg-green-50 text-green-600 px-3 py-1 rounded-full">
                        {t("dashboard.home.purchased")}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm sm:text-base line-clamp-1">
                      {translation?.title || t("dashboard.home.untitledCourse")}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-500 leading-6 line-clamp-2">
                      {translation?.shortDescription ||
                        t("dashboard.home.courseDescriptionFallback")}
                    </p>

                    <Link
                      to={`/courses/${course.id}`}
                      className="mt-auto flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 transition text-white rounded-xl py-2.5 text-xs sm:text-sm"
                    >
                      {t("dashboard.home.viewCourse")}
                      <BackArrow size={16} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default DashboardPage