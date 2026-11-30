
import searchIcon from '@/assets/images/search.png'

const SearchBox = ({ value, onChange }) => {
  return (
    <div className="relative w-[50%]">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full outline-none h-14 rounded-2xl shadow-lg pr-4 pl-12"
        placeholder="دنبال چی میگردی"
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
