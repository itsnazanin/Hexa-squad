import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import vector from "../../assets/images/vector.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { useTeachers } from "@/features/teachers/useTeachers";
import { useTranslation } from "react-i18next";
import "swiper/css";
import "swiper/css/pagination";
import { useNavigate } from "react-router-dom";

const SliderSection = () => {
  const swiperRef = useRef(null);
  const navigate = useNavigate();

  const { t, i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage || "fa";
  const isRTL = currentLanguage === "fa";
  const direction = isRTL ? "rtl" : "ltr";

  const { data, isLoading, error } = useTeachers({
    lang: currentLanguage
  });

  if (isLoading) {
    return (
      <p className="py-10 text-center text-sm sm:text-base">
        {t("teachers.loading")}
      </p>
    );
  }

  if (error) {
    return (
      <p className="py-10 text-center text-sm sm:text-base">
        {t("teachers.error")}
      </p>
    );
  }

  const teachers = data?.teachers ?? [];

  return (
    <section
      dir={direction}
      className="w-full overflow-hidden py-8 sm:py-12 lg:py-16"
    >
      <div className="relative bg-[#E3F2FD] py-10 sm:py-14 lg:py-16">

        {/* Title */}
        <div className="flex flex-col items-center gap-2 px-4 text-center">
          <h2 className="text-xl font-extrabold text-[#263238] sm:text-2xl lg:text-3xl">
            {t("teachers.sectionTitle")}
          </h2>

          <img
            src={vector}
            alt=""
            className="w-20 max-w-full sm:w-24"
          />
        </div>

        {/* Slider */}
        <div className="relative mx-auto mt-8 max-w-6xl px-10 sm:mt-10 sm:px-14 lg:mt-12 lg:px-12">

          <Swiper
            key={direction}
            dir={direction}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            modules={[Pagination]}
            spaceBetween={16}
            slidesPerView={1}
            pagination={{
              clickable: true,
            }}
            className="!pb-14"
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 16,
              },
              480: {
                slidesPerView: 2,
                spaceBetween: 16,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 24,
              },
            }}
          >
            {teachers.map((teacher, index) => (
              <SwiperSlide key={teacher.id}>
                <div
                  onClick={() => navigate(`/teachers/${teacher.id}`)}
                  className={`cursor-pointer px-1 text-center transition-transform duration-300 sm:px-2 ${
                    index % 2 !== 0
                      ? "sm:mt-8 lg:mt-10"
                      : "mt-0"
                  }`}
                >
                  <div className="overflow-hidden rounded-2xl shadow-md sm:rounded-3xl">
                    <img
                      src={teacher.avatar}
                      alt={teacher.name}
                      className="h-48 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-52 lg:h-56"
                    />
                  </div>

                  <h3 className="mt-3 break-words text-base font-bold text-[#263238] transition-colors hover:text-[#26323891] sm:mt-4 sm:text-lg">
                    {teacher.name}
                  </h3>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Right Button */}
          <button
            type="button"
            onClick={() =>
              isRTL
                ? swiperRef.current?.slidePrev()
                : swiperRef.current?.slideNext()
            }
            className="absolute right-0 top-[40%] z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-blue-100 bg-white text-[#2196F3] shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#2196F3] hover:text-white sm:-right-1 sm:h-10 sm:w-10 lg:-right-2 lg:h-12 lg:w-12"
          >
            <ChevronRight size={20} />
          </button>

          {/* Left Button */}
          <button
            type="button"
            onClick={() =>
              isRTL
                ? swiperRef.current?.slideNext()
                : swiperRef.current?.slidePrev()
            }
            className="absolute left-0 top-[40%] z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-blue-100 bg-white text-[#2196F3] shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#2196F3] hover:text-white sm:-left-1 sm:h-10 sm:w-10 lg:-left-2 lg:h-12 lg:w-12"
          >
            <ChevronLeft size={20} />
          </button>

        </div>
      </div>
    </section>
  );
};

export default SliderSection;