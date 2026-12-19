
import React, { useState, useEffect } from 'react'

import gridIcon from '../../../../assets/icons/grid.svg'
import listIcon from '../../../../assets/icons/list.svg'
import filterIcon from '../../../../assets/images/filter.svg'
import searchIcon from '../../../../assets/images/search.png'

import CourseCard from './CourseCard'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import CoursePagination from '../CoursePagination'

const CoursesPart = ({
  courses = [],
  filters,
  setFilters,
  sort,
  setSort,
  pageNumber,
  totalPages,
  setPageNumber,
  onOpenFilters,
}) => {
  const [layout, setLayout] = useState('grid')
  const [searchText, setSearchText] = useState(filters.search || '')
  const [showSuggestions, setShowSuggestions] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((prev) => ({
        ...prev,
        search: searchText
      }))

      setPageNumber(1)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchText])

  const handleSortChange = (value) => {
    if (value === 'all') {
      setSort({
        sortingCol: '',
        sortType: '',
      })
      return
    }

    const sortOrders = {
      popular: "desc",
      newest: "desc",
      cheapest: "asc",
      expensive: "desc",
    }

    setSort({
      sortingCol: value,
      sortType: sortOrders[value]
    })
  }

  return (
    <div className="w-full min-w-0">

      {/* Toolbar */}
      <div className="flex w-full flex-wrap items-center gap-2 sm:gap-3">

        {/* Mobile Filter Button */}
        <button
          type="button"
          onClick={onOpenFilters}
          className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border bg-white px-3 shadow-sm lg:hidden"
        >
          <img src={filterIcon} alt="" className="h-5 w-5" />
          <span className="text-sm">فیلترها</span>
        </button>

        {/* Grid / List */}
        <div className="flex h-11 shrink-0 items-center gap-1 rounded-xl bg-[#ECEFF1] p-1">
          <button
            type="button"
            onClick={() => setLayout('grid')}
            className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
              layout === 'grid' ? 'bg-white shadow' : 'hover:bg-white/60'
            }`}
          >
            <img src={gridIcon} alt="Grid layout" className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setLayout('list')}
            className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
              layout === 'list' ? 'bg-white shadow' : 'hover:bg-white/60'
            }`}
          >
            <img src={listIcon} alt="List layout" className="h-5 w-5" />
          </button>
        </div>

        {/* Search */}
        <div className="relative min-w-0 flex-1 basis-[140px]">
          <input
            type="text"
            className="h-11 w-full rounded-xl border-2 py-2 pl-10 pr-3 text-sm outline-[#2196F3] sm:text-base"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value)
              setShowSuggestions(true)
            }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => {
              setTimeout(() => setShowSuggestions(false), 150)
            }}
            placeholder="جستجو کنید ..."
          />

          <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
            <img src={searchIcon} alt="" className="h-5 w-5" />
          </div>

          {showSuggestions && searchText.trim() && (
            <div className="absolute right-0 top-full z-50 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border bg-white shadow-lg">
              {courses.length > 0 ? (
                courses.map((course) => (
                  <div
                    key={course.id}
                    onMouseDown={() => {
                      setSearchText(course.title)
                      setShowSuggestions(false)
                    }}
                    className="cursor-pointer px-4 py-3 transition hover:bg-gray-100"
                  >
                    {course.title}
                  </div>
                ))
              ) : (
                <div className="px-4 py-3 text-sm text-gray-500">
                  دوره‌ای با این عنوان پیدا نشد.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sort */}
        <div className="w-[110px] shrink-0 sm:w-44">
          <Select
            onValueChange={handleSortChange}
            value={sort.sortingCol || 'all'}
          >
            <SelectTrigger className="h-11 w-full rounded-xl">
              <SelectValue placeholder="مرتب‌سازی" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">نمایش همه</SelectItem>
              <SelectItem value="popular">محبوب‌ترین</SelectItem>
              <SelectItem value="newest">جدیدترین</SelectItem>
              <SelectItem value="cheapest">ارزان‌ترین</SelectItem>
              <SelectItem value="expensive">گران‌ترین</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Courses */}
      <div
        className={
          layout === 'grid'
            ? 'grid w-full min-w-0 grid-cols-1 gap-4 pt-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4'
            : 'flex w-full min-w-0 flex-col gap-4 pt-6'
        }
      >
        {courses.length > 0 ? (
          courses.map((course) => (
            <div key={course.id} className="w-full min-w-0">
              <CourseCard
                course={course}
                layout={layout}
              />
            </div>
          ))
        ) : (
          <div className="col-span-full py-10 text-center text-gray-500">
            دوره‌ای با این مشخصات یافت نشد.
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="mt-8 flex w-full min-w-0 justify-center overflow-x-auto">
        <CoursePagination
          pageNumber={pageNumber}
          totalPages={totalPages}
          setPageNumber={setPageNumber}
        />
      </div>

    </div>
  )
}

export default CoursesPart
