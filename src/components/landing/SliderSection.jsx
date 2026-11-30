
import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import vector from "../../assets/images/vector.png";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import { useTeachers } from "@/features/courses/hooks/useTeachers";

import "swiper/css";
import "swiper/css/pagination";

const SliderSection = () => {
  const swiperRef = useRef(null);

  const { data, isLoading, error } = useTeachers();

  if (isLoading) {
    return (
      <p className="py-10 text-center">
        در حال بارگذاری...
      </p>
    );
  }

  if (error) {
    return (
      <p className="py-10 text-center">
        خطا در دریافت اطلاعات اساتید
      </p>
    );
  }

  const teachers = data?.teachers ?? [];

  return (
    <section className="w-full overflow-hidden py-16">

      {/* Background */}
      <div className="relative bg-[#E3F2FD] py-16">

        {/* Title */}
        <div className="flex flex-col items-center gap-2">
          <h2 className="text-2xl font-extrabold text-[#263238]">
            اساتید برتر
          </h2>

          <img src={vector} alt="vector" />
        </div>

        {/* Slider Container */}
        <div className="relative mx-auto mt-12 max-w-6xl px-12 sm:px-14">

          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            modules={[Pagination]}
            spaceBetween={24}
            slidesPerView={4}
            pagination={{
              clickable: true,
            }}
            className="!pb-14"
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 2,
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
                  className={`px-3 text-center transition-transform duration-300 ${
                    index % 2 !== 0
                      ? "mt-10"
                      : "mt-0"
                  }`}
                >
                  {/* Teacher Image */}
                  <div className="overflow-hidden rounded-3xl shadow-md">
                    <img
                      src={teacher.avatar}
                      alt={teacher.name}
                      className="h-56 w-full rounded-3xl object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  {/* Teacher Name */}
                  <h3 className="mt-4 text-lg font-bold text-[#263238]">
                    {teacher.name}
                  </h3>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Previous Button */}
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="اسلاید قبلی"
            className="absolute right-0 top-[40%] z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-blue-100 bg-white text-[#2196F3] shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#2196F3] hover:text-white hover:shadow-lg sm:-right-2 sm:h-12 sm:w-12"
          >
            <ChevronRight size={22} />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="اسلاید بعدی"
            className="absolute left-0 top-[40%] z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-blue-100 bg-white text-[#2196F3] shadow-md transition-all duration-300 hover:scale-110 hover:bg-[#2196F3] hover:text-white hover:shadow-lg sm:-left-2 sm:h-12 sm:w-12"
          >
            <ChevronLeft size={22} />
          </button>

        </div>
      </div>

    </section>
  );
};

export default SliderSection;
