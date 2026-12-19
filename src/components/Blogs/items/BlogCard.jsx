
import { Link } from 'react-router-dom'
import eye from '@/assets/images/eye.png'
import calendar from '@/assets/images/NewCalendar.png'

const BlogCard = ({ id, image, title, description, date, viewCount }) => {
  return (
    <div className="w-full min-w-0 bg-white shadow-md rounded-2xl sm:rounded-[24px] p-3 sm:p-4 flex flex-col gap-3">

      <div className="w-full h-[180px] sm:h-[220px] shrink-0 overflow-hidden relative rounded-2xl">
        <img
          className="w-full h-full object-cover"
          src={image}
          alt="blog card image"
        />
      </div>

      <Link to={`/blogs/${id}`}>
        <h2 className="font-bold text-[#263238] hover:text-[#2632389d] text-base sm:text-lg line-clamp-2">
          {title}
        </h2>
      </Link>

      <p className="text-[#455A64] text-sm sm:text-base line-clamp-3 break-words">
        {description}
      </p>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-[#2196F3]">

        <span className="flex items-center gap-2 py-2 px-1 sm:px-2">
          <img className="w-4 h-4 sm:w-5 sm:h-5 object-contain" src={eye} alt="view count" />
          <span>{viewCount} بازدید</span>
        </span>

        <span className="flex items-center gap-2 py-2 px-1 sm:px-2">
          <img className="w-4 h-4 sm:w-5 sm:h-5 object-contain" src={calendar} alt="calendar" />
          <span>{date}</span>
        </span>

      </div>
    </div>
  )
}

export default BlogCard
