import { useTranslation } from 'react-i18next'
import eye from '../../../assets/images/eye.png'
import calendar from '../../../assets/images/newCalendar.png'

const SmallPostCard = ({ title, image, date, viewCount, describe }) => {

  const { t } = useTranslation()


  return (
    <div className="flex w-full min-w-0 flex-col gap-4 rounded-2xl pt-4 sm:flex-row sm:items-start sm:gap-4 sm:pt-6 lg:gap-5 lg:pt-8">

      {/* Image */}
      <div className="w-full border shrink-0 overflow-hidden rounded-2xl sm:w-36 md:w-40 lg:w-44 xl:w-52">
        <img
          className="aspect-[16/10] h-auto w-full object-cover shadow-md transition-transform duration-300 hover:scale-105 sm:aspect-[4/3]"
          src={image}
          alt={title}
        />
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col justify-start sm:pt-1 lg:pt-2">

        <h2 className="break-words text-base font-bold leading-7 text-[#263238] transition-colors hover:text-[#263238a0] sm:text-lg lg:text-xl">
          {title}
        </h2>

        <p className="mt-2 line-clamp-3 break-words text-sm leading-6 text-[#455A64] sm:text-base">
          {describe}
        </p>

        {/* Meta Info */}
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#2196F3] sm:mt-4 sm:gap-x-4 sm:text-sm">

          <span className="flex items-center gap-2">
            <img
              className="h-4 w-4 shrink-0 object-contain sm:h-5 sm:w-5"
              src={eye}
              alt="view count"
            />
            <span>{viewCount} {t("blogs.visit")}</span>
          </span>

          <span className="flex items-center gap-2">
            <img
              className="h-4 w-4 shrink-0 object-contain sm:h-5 sm:w-5"
              src={calendar}
              alt="calendar"
            />
            <span>{date}</span>
          </span>

        </div>
      </div>
    </div>
  )
}

export default SmallPostCard
