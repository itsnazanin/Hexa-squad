
import react from '../../assets/images/React.png';
import angular from '../../assets/images/Angular.png';
import html from '../../assets/images/Html.png';
import css from '../../assets/images/Css.png';
import searchIcon from '../../assets/images/search.png';
import heroIcon1 from '../../assets/images/heroIcon1.png';
import heroIcon2 from '../../assets/images/heroIcon2.png';
import heroIcon3 from '../../assets/images/heroIcon3.png';
import sass from '../../assets/images/Sass.png';
import nodejs from '../../assets/images/Nodejs.png';
import vue from "../../assets/images/Vue.png";
import figma from "../../assets/images/Figma.png";

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCourses } from '@/features/courses/useCourses';
import useDebounce from '@/features/blogs/hooks/useDebounce';

const HeroSection = () => {

  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  const { data, isLoading } = useCourses({
    page: 1,
    limit: 5,
    search: debouncedSearch.trim() || undefined
  });

  const courses = data?.result?.courses ?? [];

  return (
    <section
      className="w-full min-h-[650px] md:min-h-0 md:h-[780px] pt-[100px] bg-gradient-to-t from-[#E3F2FD] overflow-hidden"
    >

      <div className="flex flex-col md:flex-row items-center justify-center max-w-[1440px] mx-auto px-4 sm:px-6 md:px-0 md:pl-[40px] lg:pl-[140px]">

        {/* Tech Icons Left */}
        <div className="hidden md:flex flex-col justify-center items-center md:px-6 lg:px-[100px] gap-12 lg:gap-16 pt-[118px] overflow-hidden shrink-0">

          <div className="w-[52px] h-[45px] lg:w-[74px] lg:h-[64px]">
            <img
              src={react}
              alt="react pics"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="mr-[80px] lg:mr-[140px] w-[62px] h-[65px] lg:w-[74px] lg:h-[64px]">
            <img
              src={angular}
              alt="angular pics"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="w-[42px] h-[45px] lg:w-[64px] lg:h-[64px]">
            <img
              src={html}
              alt="html pics"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="w-[42px] h-[45px] lg:w-[64px] lg:h-[64px] relative right-[40px] lg:right-[58px]">
            <img
              src={css}
              alt="css pics"
              className="w-full h-full object-contain"
            />
          </div>

        </div>

        {/* Main Content */}
        <div className="w-full md:flex-1 flex flex-col items-center justify-center gap-8 sm:gap-10 lg:gap-12 relative md:pl-6 lg:pl-[80px] pt-6 md:pt-0">

          {/* Title */}
          <div className="w-full flex flex-col gap-4 lg:gap-8 items-center text-[#263238] text-center">

            <p className="text-sm sm:text-base">
              پلتفرم آموزش طراحی وب
            </p>

            <h1 className="font-bold text-[25px] sm:text-[32px] md:text-[37px] lg:text-[50px] leading-relaxed whitespace-nowrap">
              مرجع آموزش برنامه نویسی
            </h1>

            <p className="w-full max-w-[600px] px-2 text-sm sm:text-base md:text-[96%] lg:text-[100%] font-semibold leading-8">
              مرجع آموزش زنده و تعاملی دسترسی به بیش از هفت هزار ویدیوی آموزشی به زبان فارسی.
            </p>

          </div>

          {/* Search */}
          <div className="w-full flex justify-center items-center">

            <div className="relative w-full max-w-[600px]">

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl bg-white shadow-lg pr-10 pl-12 text-sm sm:text-base outline-none"
                placeholder="چی میخوای یاد بگیری؟"
              />

              {/* Search Icon */}
              <img
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5"
                src={searchIcon}
                alt="search icon"
              />

              {/* Search Results */}
              {search.trim().length > 0 && (
                <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-xl z-50 overflow-hidden">

                  {isLoading ? (

                    <p className="p-4 text-sm text-gray-500 text-center">
                      در حال جست‌وجوی دوره‌ها...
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
                        className="w-full flex items-center justify-between gap-3 p-3 sm:p-4 text-right hover:bg-blue-50 transition"
                      >
                        <span className="font-medium text-sm sm:text-base text-gray-700">
                          {course.title}
                        </span>

                        <span className="text-xs sm:text-sm text-blue-600 whitespace-nowrap">
                          مشاهده دوره
                        </span>
                      </button>
                    ))

                  ) : (

                    <p className="p-4 text-sm text-gray-500 text-center">
                      دوره‌ای با این عنوان پیدا نشد.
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
                alt="hero icon 1"
              />

              <p className="text-lg sm:text-xl lg:text-2xl font-bold">
                ۱۴۷
              </p>

              <p className="text-[#455A64] text-xs sm:text-sm lg:text-[18px] text-center">
                مدرس مجرب
              </p>

            </div>

            {/* Box 2 */}
            <div className="flex-1 min-w-0 py-4 sm:py-5 border-2 sm:border-4 rounded-xl sm:rounded-2xl border-white bg-white/60 backdrop-blur-md flex flex-col items-center justify-center gap-2 sm:gap-4">

              <img
                className="w-8 h-8 sm:w-12 sm:h-12 lg:w-14 lg:h-14 object-contain"
                src={heroIcon2}
                alt="hero icon 2"
              />

              <p className="text-lg sm:text-xl lg:text-2xl font-bold">
                ۴۰۸.۲۰۸
              </p>

              <p className="text-[#455A64] text-xs sm:text-sm lg:text-[18px] text-center">
                دقیقه آموزش
              </p>

            </div>

            {/* Box 3 */}
            <div className="flex-1 min-w-0 py-4 sm:py-5 border-2 sm:border-4 rounded-xl sm:rounded-2xl border-white bg-white/60 backdrop-blur-md flex flex-col items-center justify-center gap-2 sm:gap-4">

              <img
                className="w-8 h-8 sm:w-12 sm:h-12 lg:w-14 lg:h-14 object-contain"
                src={heroIcon3}
                alt="hero icon 3"
              />

              <p className="text-lg sm:text-xl lg:text-2xl font-bold">
                ۴۶۰.۷۸۹
              </p>

              <p className="text-[#455A64] text-xs sm:text-sm lg:text-[18px] text-center">
                نفر دانشجو
              </p>

            </div>

          </div>

        </div>

        {/* Tech Icons Right */}
        <div className="hidden md:flex flex-col items-center lg:items-center gap-12 lg:gap-16 pt-[118px] md:px-6 lg:pl-10 relative lg:right-[40px] shrink-0">

          <div className="w-[52px] h-[55px] lg:w-[64px] lg:h-[64px]">
            <img
              src={sass}
              alt="sass icon"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="w-[52px] h-[55px] lg:w-[64px] lg:h-[64px] relative left-[40px] lg:left-[80px]">
            <img
              src={nodejs}
              alt="nodejs icon"
              className="w-full h-full object-contain"
            />
          </div>

          <img
            className="w-[42px] h-[45px] lg:w-[64px] lg:h-[64px] object-contain"
            src={vue}
            alt="vue icon"
          />

          <img
            className="w-[42px] h-[45px] lg:w-[64px] lg:h-[64px] object-contain relative left-[40px] lg:left-[80px]"
            src={figma}
            alt="figma icon"
          />

        </div>

      </div>

    </section>
  );
};

export default HeroSection;
