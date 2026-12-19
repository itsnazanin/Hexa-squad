
const CategoryCard = ({ image, title, offset, description }) => {
  return (
    <div
      className={`flex h-full min-h-[250px] w-full min-w-0 flex-col items-center justify-start rounded-2xl bg-white px-4 py-6 text-center shadow-lg transition-transform duration-300 sm:min-h-[280px] sm:rounded-3xl sm:px-6 sm:py-8 lg:min-h-[300px] lg:px-8 lg:py-10 ${
        offset ? 'lg:translate-y-10' : ''
      }`}
    >
      {/* Image */}
      <div className="flex h-16 w-16 shrink-0 items-center justify-center sm:h-20 sm:w-20">
        <img
          className="h-full w-full object-contain"
          src={image}
          alt={title}
        />
      </div>

      {/* Title */}
      <h3 className="mt-4 min-h-7 break-words text-base font-bold leading-7 text-[#263238] sm:mt-5 sm:text-lg lg:text-xl">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-2 w-full max-w-[230px] text-center text-xs leading-6 text-[#455A64] sm:text-sm">
        {description}
      </p>
    </div>
  )
}

export default CategoryCard
