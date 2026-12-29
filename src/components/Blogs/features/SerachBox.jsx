import { useTranslation } from 'react-i18next'
import searchIcon from '@/assets/images/search.png'

const SearchBox = ({ value, onChange }) => {

  const { t } = useTranslation()

  return (
    <div className="relative w-full min-w-0 md:w-1/2">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full outline-none h-12 sm:h-14 rounded-2xl shadow-lg pr-4 pl-12 text-sm sm:text-base"
        placeholder={t("blogs.search")}
      />

      <img
        src={searchIcon}
        alt="search icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5"
      />
    </div>
  )
}

export default SearchBox
