import { useTranslation } from "react-i18next"
import BookIcon from "@/assets/images/teachersPng.png"
import { GraduationCap } from "lucide-react"

function TeachersTopSection() {

  const { t } = useTranslation()

  return (
    <section className="w-full overflow-hidden px-4 pt-16 sm:px-6 sm:pt-20 lg:pt-28">

      <div className="mx-auto flex max-w-7xl items-center justify-center gap-8 sm:gap-10 lg:flex-row lg:gap-12">

        <div className="relative w-40 hidden sm:hidden md:block lg:block shrink-0 sm:w-56 right-[110px] lg:top-5 lg:w-64 xl:w-[290px]">

          <img
            src={BookIcon}
            alt="book icon"
            className="h-auto w-full object-contain"
          />

        </div>
        
        
        {/* Text Content */}
        <div className="flex w-full min-w-0 flex-col items-center gap-3 text-center lg:flex-1">

          {/* Badge */}
          <div className="flex sm:mt-8 items-center gap-1.5 rounded-full border bg-white/70 px-4 py-2">
            <GraduationCap size={20} color="#2096f3" />

            <p className="text-xs font-bold text-[#263238] sm:text-sm">
             {t("teachers.topSection.subHeading")}
            </p>
          </div>

          {/* Title */}
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">

            <h1 className="text-2xl font-bold leading-relaxed text-[#263238] sm:text-3xl lg:text-4xl xl:text-[45px]">
              {t("teachers.topSection.title")}
            </h1>

            <p className="text-2xl font-bold leading-relaxed text-[#2096f3] sm:text-3xl lg:text-4xl xl:text-[45px]">
              {/* currently nothing */}
            </p>

          </div>

          {/* Description */}
          <p className="max-w-xl text-sm font-semibold leading-7 mb-8 text-[#263238] sm:text-base">
          {t("teachers.topSection.description")}
          </p>

        </div>


      </div>

    </section>
  )
}

export default TeachersTopSection
