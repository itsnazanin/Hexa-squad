
import blogImg from '@/assets/images/objects.png'
import dotImg from '@/assets/images/Dot.png'
import dotsImg from '@/assets/images/dots.png'
import circleImg from '@/assets/images/circle.png'

const BlogsTopSection = () => {
  return (
    <section className="w-full min-w-0 overflow-hidden">
      <div className="w-full min-w-0 flex flex-col lg:flex-row items-center lg:items-stretch">

        {/* Right Section - Text */}
        <div className="relative order-2 lg:order-1 w-full lg:flex-1 min-w-0 min-h-[340px] sm:min-h-[400px] lg:h-[600px] lg:min-h-0">

          {/* Blue Background Shape */}
          <div
            className="absolute z-0 top-8 right-0 sm:top-12 lg:top-[110px] w-[180px] h-[180px] sm:w-[250px] sm:h-[250px] lg:w-[320px] lg:h-[320px] rounded-tl-[100px] sm:rounded-tl-[130px] lg:rounded-tl-[150px] bg-[#E3F2FD]"
          />

          {/* Text Content */}
          <div
            className="relative z-20 items-center w-full pr-5 pl-5 sm:pr-10 sm:pl-8 lg:pr-0 lg:pl-0 pt-16 sm:pt-20 lg:pt-0 lg:absolute lg:top-[220px] lg:right-[80px] lg:w-[80%] flex flex-col gap-4 sm:gap-5">
            <h1 className="text-[#263238] text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-relaxed">
              اخبار و مقالات هگزا اسکواد
            </h1>

            <p className="text-[#455A64] text-center text-sm sm:text-base leading-7 max-w-2xl">
              آموزش برنامه نویسی یکی از دوره‌های محبوب در حوزه فناوری اطلاعات است.
              برنامه نویسی مهارتی است که به افراد امکان می‌دهد تا نرم‌افزارهای
              کامپیوتری را ایجاد و توسعه دهند.
            </p>
          </div>

          {/* Decorative Images */}
          <img
            className="absolute z-10 top-8 left-5 sm:top-12 sm:left-12 lg:top-[330px] lg:right-[380px] lg:left-auto w-6 sm:w-8 lg:w-auto"
            src={dotImg}
            alt="top dot image"
          />

          <img
            className="absolute z-10 bottom-5 left-8 sm:bottom-10 sm:left-16 lg:bottom-auto lg:top-[370px] lg:right-[440px] lg:left-auto w-8 sm:w-12 lg:w-auto"
            src={dotsImg}
            alt="down dot image"
          />

          <img
            className="absolute z-10 lg:top-[370px] right-[35%] sm:top-8 sm:right-[40%] lg:right-[260px] w-6 sm:w-8 lg:w-auto"
            src={circleImg}
            alt="pink circle image"
          />
        </div>

        {/* Left Section - Main Image */}
        <div
          className="relative z-10 order-1 lg:order-2 w-full lg:flex-1 min-w-0 flex items-center justify-center px-5 sm:pt-8 lg:py-16 lg:pr-14 lg:pl-0"
        >
          <img
            src={blogImg}
            alt="blog hero image"
            className="w-[65%] max-w-[260px] sm:max-w-[320px] lg:w-[80%] lg:max-w-none h-auto object-contain"
          />
        </div>

      </div>
    </section>
  )
}

export default BlogsTopSection
