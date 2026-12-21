
import react from "../../assets/images/React.png";
import angular from "../../assets/images/Angular.png";
import html from "../../assets/images/Html.png";
import css from "../../assets/images/Css.png";
import searchIcon from "../../assets/images/search.png";
import heroIcon1 from "../../assets/images/heroIcon1.png";
import heroIcon2 from "../../assets/images/heroIcon2.png";
import heroIcon3 from "../../assets/images/heroIcon3.png";
import sass from "../../assets/images/Sass.png";
import nodejs from "../../assets/images/Nodejs.png";
import vue from "../../assets/images/Vue.png";
import figma from "../../assets/images/Figma.png";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { useCourses } from "@/features/courses/useCourses";
import useDebounce from "@/features/blogs/hooks/useDebounce";

const HeroSection = () => {
  const navigate = useNavigate();

  const { t, i18n } = useTranslation();

  const [search, setSearch] = useState("");

  const currentLanguage = i18n.resolvedLanguage || "fa";

  const numberLocale =
    currentLanguage === "fa" ? "fa-IR" : "en-US";

  const debouncedSearch = useDebounce(search, 500);

  const { data, isLoading } = useCourses({
    page: 1,
    limit: 5,
    search: debouncedSearch.trim() || undefined,
  });

  const courses = data?.result?.courses ?? [];

  const formatNumber = (value) =>
    new Intl.NumberFormat(numberLocale).format(value);

  return (
    <section className="w-full min-h-[650px] md:min-h-0 md:h-[780px] pt-[100px] bg-gradient-to-t from-[#E3F2FD] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col md:grid md:grid-cols-[minmax(100px,1fr)_minmax(0,3fr)_minmax(100px,1fr)] items-center gap-6 md:gap-0">

          {/* Tech Icons Left */}
          <div className="hidden md:flex flex-col justify-center items-center gap-12 lg:gap-16 pt-[118px] overflow-hidden w-full">

            <div className="w-[52px] h-[45px] lg:w-[74px] lg:h-[64px]">
              <img
                src={react}
                alt="React"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="mr-[80px] lg:mr-[140px] w-[62px] h-[65px] lg:w-[74px] lg:h-[64px]">
              <img
                src={angular}
                alt="Angular"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="w-[42px] h-[45px] lg:w-[64px] lg:h-[64px]">
              <img
                src={html}
                alt="HTML"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="w-[42px] h-[45px] lg:w-[64px] lg:h-[64px] relative right-[40px] lg:right-[58px]">
              <img
                src={css}
                alt="CSS"
                className="w-full h-full object-contain"
              />
            </div>

          </div>

          {/* Main Content */}
          <div className="w-full min-w-0 flex flex-col items-center justify-center gap-8 sm:gap-10 lg:gap-12 relative pt-6 md:pt-0">

            {/* Title */}
            <div className="w-full flex flex-col gap-4 lg:gap-8 items-center text-[#263238] text-center">

              <p className="text-sm sm:text-base">
                {t("home.hero.subtitle")}
              </p>

              <h1 className="font-bold text-[25px] sm:text-[32px] md:text-[37px] lg:text-[50px] leading-relaxed">
                {t("home.hero.title")}
              </h1>

              <p className="w-full max-w-[600px] px-2 text-sm sm:text-base md:text-[96%] lg:text-[100%] font-semibold leading-8">
                {t("home.hero.description")}
              </p>

            </div>

            {/* Search */}
            <div className="w-full flex justify-center items-center">

              <div className="relative w-full max-w-[600px]">

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl bg-white shadow-lg ps-10 pe-12 text-sm sm:text-base text-center outline-none"
                  placeholder={t("home.hero.searchPlaceholder")}
                />

                {/* Search Icon */}
                <img
                  className="absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5"
                  src={searchIcon}
                  alt=""
                />

                {/* Search Results */}
                {search.trim().length > 0 && (
                  <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-xl z-50 overflow-hidden">

                    {isLoading ? (

                      <p className="p-4 text-sm text-gray-500 text-center">
                        {t("home.hero.searchLoading")}
                      </p>

                    ) : courses.length > 0 ? (

                      courses.map((course) => (
                        <button
                          key={course.id}
                          type="button"
                          onClick={() => {
                            navigate(`/courses/${course.id}`);
                            setSearch("");
                          }}
                          className="w-full flex items-center justify-between gap-3 p-3 sm:p-4 text-center hover:bg-blue-50 transition"
                        >
                          <span className="font-medium text-sm sm:text-base text-gray-700">
                            {course.title}
                          </span>

                          <span className="text-xs sm:text-sm text-blue-600 whitespace-nowrap">
                            {t("home.hero.viewCourse")}
                          </span>
                        </button>
                      ))

                    ) : (

                      <p className="p-4 text-sm text-gray-500 text-center">
                        {t("home.hero.noCoursesFound")}
                      </p>

                    )}

                  </div>
                )}

              </div>

            </div>

            {/* Statistics */}
            <div className="flex gap-2 sm:gap-4 w-full max-w-[600px] justify-center">

              {/* Box 1 */}
              <div className="flex-1 min-w-0 py-4 sm:py-5 border-2 sm:border-4 rounded-xl sm:rounded-2xl border-white bg-white/60 backdrop-blur-md flex flex-col items-center justify-center gap-2 sm:gap-4">

                <img
                  className="w-8 h-8 sm:w-12 sm:h-12 lg:w-14 lg:h-14 object-contain"
                  src={heroIcon1}
                  alt=""
                />

                <p className="text-lg sm:text-xl lg:text-2xl font-bold">
                  {formatNumber(147)}
                </p>

                <p className="text-[#455A64] text-xs sm:text-sm lg:text-[18px] text-center">
                  {t("home.hero.experiencedTeachers")}
                </p>

              </div>

              {/* Box 2 */}
              <div className="flex-1 min-w-0 py-4 sm:py-5 border-2 sm:border-4 rounded-xl sm:rounded-2xl border-white bg-white/60 backdrop-blur-md flex flex-col items-center justify-center gap-2 sm:gap-4">

                <img
                  className="w-8 h-8 sm:w-12 sm:h-12 lg:w-14 lg:h-14 object-contain"
                  src={heroIcon2}
                  alt=""
                />

                <p className="text-lg sm:text-xl lg:text-2xl font-bold">
                  {formatNumber(408208)}
                </p>

                <p className="text-[#455A64] text-xs sm:text-sm lg:text-[18px] text-center">
                  {t("home.hero.trainingMinutes")}
                </p>

              </div>

              {/* Box 3 */}
              <div className="flex-1 min-w-0 py-4 sm:py-5 border-2 sm:border-4 rounded-xl sm:rounded-2xl border-white bg-white/60 backdrop-blur-md flex flex-col items-center justify-center gap-2 sm:gap-4">

                <img
                  className="w-8 h-8 sm:w-12 sm:h-12 lg:w-14 lg:h-14 object-contain"
                  src={heroIcon3}
                  alt=""
                />

                <p className="text-lg sm:text-xl lg:text-2xl font-bold">
                  {formatNumber(460789)}
                </p>

                <p className="text-[#455A64] text-xs sm:text-sm lg:text-[18px] text-center">
                  {t("home.hero.students")}
                </p>

              </div>

            </div>

          </div>

          {/* Tech Icons Right */}
          <div className="hidden md:flex flex-col items-center gap-12 lg:gap-16 pt-[118px] w-full relative overflow-hidden">

            <div className="w-[52px] h-[55px] lg:w-[64px] lg:h-[64px]">
              <img
                src={sass}
                alt="Sass"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="w-[52px] h-[55px] lg:w-[64px] lg:h-[64px] relative left-[40px] lg:left-[80px]">
              <img
                src={nodejs}
                alt="Node.js"
                className="w-full h-full object-contain"
              />
            </div>

            <img
              className="w-[42px] h-[45px] lg:w-[64px] lg:h-[64px] object-contain"
              src={vue}
              alt="Vue"
            />

            <img
              className="w-[42px] h-[45px] lg:w-[64px] lg:h-[64px] object-contain relative left-[40px] lg:left-[80px]"
              src={figma}
              alt="Figma"
            />

          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection