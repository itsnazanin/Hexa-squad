import eye from '../../../assets/images/eye.png'
import calendar from '../../../assets/images/newCalendar.png'
import { useTranslation } from 'react-i18next'

const FeaturedPostCard = ({ title, image, date, viewCount, describe }) => {
  const { t } = useTranslation()

  const safeDescribe = typeof describe === 'string' ? describe : ''

  return (
    <div className="flex w-full min-w-0 flex-col gap-4 pt-4 sm:gap-5 sm:pt-6 lg:gap-6 lg:pt-8">

      {/* Image */}
      <div className="w-full overflow-hidden rounded-2xl shadow-md">
        <img
          className="aspect-[16/10] h-auto w-full rounded-2xl object-cover transition-transform duration-500 hover:scale-105 sm:aspect-[4/3] lg:aspect-[5/4]"
          src={image}
          alt={title}
        />
      </div>

      {/* Meta Info */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-[#2196F3] sm:gap-3 sm:text-sm">

        <span className="flex items-center gap-2 rounded-full bg-[#DAEEFF] px-3 py-2">
          <img
            className="h-4 w-4 shrink-0 object-contain sm:h-5 sm:w-5"
            src={eye}
            alt="view count"
          />
          <span>{viewCount} {t("blogs.visit")}</span>
        </span>

        <span className="flex items-center gap-2 rounded-full bg-[#DAEEFF] px-3 py-2">
          <img
            className="h-4 w-4 shrink-0 object-contain sm:h-5 sm:w-5"
            src={calendar}
            alt="calendar"
          />
          <span>{date}</span>
        </span>

      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-col gap-2">

        <h2 className="break-words text-lg font-bold leading-8 text-[#263238] transition-colors hover:text-[#263238a0] sm:text-xl lg:text-2xl">
          {title}
        </h2>

        <p className="break-words text-sm leading-7 text-[#455A64] sm:text-base">
          {safeDescribe}
        </p>

      </div>

    </div>
  )
}

export default FeaturedPostCard
