
import React from 'react'
import CourseImg from '../../assets/images/courseImg.png'
import Dots2 from '../../assets/images/Dots2.png'
import Dots1 from '../../assets/images/Dots1.png'

const CourseTopSection = () => {
  return (
    <section className="mx-auto w-full max-w-[1440px] overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-24">

      <div className="flex flex-col-reverse items-center justify-between gap-10 lg:flex-row lg:gap-8">

        {/* Right Side - Text */}
        <div className="relative flex w-full min-w-0 flex-col items-center text-center lg:w-[55%] lg:items-start lg:text-right">

          {/* Decorative Shape */}
          <span className="absolute right-0 top-0 hidden h-16 w-16 rounded-bl-[64px] bg-[#E7F0FC] sm:block lg:right-8 lg:top-8 lg:h-24 lg:w-24 lg:rounded-bl-[100px]" />

          {/* Subtitle */}
          <p className="relative z-10 mt-4 text-lg font-bold text-[#2196F3] sm:text-xl lg:mt-16 lg:text-2xl">
            مهمه از کی یاد می گیری!!
          </p>

          {/* Title */}
          <h1 className="relative z-10 mt-3 max-w-2xl text-2xl font-bold leading-relaxed text-[#263238] sm:text-3xl lg:mt-4 lg:text-4xl xl:text-[40px]">
            آموزش برنامه نویسی با بهترین ها
          </h1>

          {/* Description */}
          <p className="relative z-10 mt-4 max-w-2xl text-sm leading-7 text-[#455A64] sm:text-base sm:leading-8 lg:mt-6">
            آموزش برنامه نویسی یکی از دوره‌های محبوب در حوزه فناوری اطلاعات است. برنامه نویسی مهارتی است که به افراد امکان می‌دهد تا نرم‌افزارهای کامپیوتری را ایجاد و توسعه دهند.
          </p>

          {/* Decorative Dots */}
          <img
            src={Dots2}
            alt=""
            aria-hidden="true"
            className="absolute -bottom-6 left-0 hidden w-8 sm:block lg:-bottom-12 lg:left-10 lg:w-10"
          />

          <img
            src={Dots1}
            alt=""
            aria-hidden="true"
            className="absolute -bottom-8 right-0 hidden w-20 sm:block lg:-bottom-10 lg:right-16 lg:w-28"
          />

        </div>

        {/* Left Side - Image */}
        <div className="flex w-full shrink-0 justify-center lg:w-[40%]">

          <div className="w-full max-w-[280px] mt-10 sm:mt-[50px] sm:max-w-[320px] lg:max-w-[500px]">
            <img
              src={CourseImg}
              alt="Course Image"
              className="h-auto w-full object-contain"
            />
          </div>

        </div>

      </div>

    </section>
  )
}

export default CourseTopSection
