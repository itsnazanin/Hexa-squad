
import { ArrowRight, Search } from "lucide-react"
import Linkedin from "@/assets/icons/linkedin.svg"
import Github from "@/assets/icons/Github.svg"
import Youtube from "@/assets/icons/youtube.svg"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext } from "@/components/ui/pagination"
import { useTeachers } from "@/features/teachers/useTeachers"
import { useCategories } from "@/features/category/useCategories"
import { useTranslation } from "react-i18next"

const ITEMS_PER_PAGE = 8

function TeachersBottomSection() {

    const [search, setSearch] = useState("")
    const [debouncedSearch, setDebouncedSearch] = useState("")
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedCategoryId, setSelectedCategoryId] = useState(null)

    const { t , i18n } = useTranslation()
    const currentLanguage = i18n.resolvedLanguage || "fa"

    const navigate = useNavigate()

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search.trim())
        }, 500)

        return () => clearTimeout(timer)
    }, [search])

    const {
        data: categoriesData,
        isLoading: categoriesLoading,
        isError: categoriesError,
    } = useCategories({
        lang: currentLanguage
    })

    const {
        data: teachersData,
        isLoading: teachersLoading,
        isFetching: teachersFetching,
        isError: teachersError,
    } = useTeachers({
        lang: currentLanguage,
        search: debouncedSearch,
        categoryId: selectedCategoryId ?? undefined,
    })

    const teachers = teachersData?.teachers ?? []
    const categories = categoriesData?.categories ?? []

    const totalPages = Math.ceil(
        teachers.length / ITEMS_PER_PAGE
    )

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE

    const currentTeachers = teachers.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    )

    if (categoriesError) {
        return (
            <div className="w-full px-4 py-20 text-center text-red-500">
                دریافت اطلاعات دسته‌بندی‌ها با خطا مواجه شد.
            </div>
        )
    }

    return (
        <section className="flex w-full flex-col items-center gap-6 px-4 sm:px-6 lg:px-8">

            {/* Search & Categories */}
            <div className="flex w-full max-w-4xl flex-col items-center gap-5">

                {/* Search */}
                <div className="relative w-full">
                    <input
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value)
                            setCurrentPage(1)
                        }}
                        className="h-12 w-full rounded-full bg-white px-5 pl-12 text-sm shadow-md outline-none transition-shadow focus:ring-2 focus:ring-blue-300 sm:h-14 sm:px-6 sm:pl-14 sm:text-base"
                        type="text"
                        placeholder={t("teachers.search")}
                    />

                    <Search
                        size={20}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#2096f3] sm:left-5"
                    />
                </div>

                {/* Category Filters */}
                <div className="flex w-full flex-wrap items-center justify-center gap-2 sm:gap-3">

                    <button
                        type="button"
                        onClick={() => {
                            setSelectedCategoryId(null)
                            setCurrentPage(1)
                        }}
                        className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-6 sm:py-3 sm:text-base ${
                            selectedCategoryId === null
                                ? "bg-blue-500 text-white"
                                : "bg-white text-gray-700 hover:bg-blue-100 hover:text-blue-500"
                        }`}
                    >
                        {t("teachers.allTeacher")}
                    </button>

                    {categoriesLoading ? (
                        <span className="text-sm text-gray-500">
                            در حال دریافت دسته‌بندی‌ها...
                        </span>
                    ) : (
                        categories.map((category) => (
                            <button
                                type="button"
                                key={category.id}
                                onClick={() => {
                                    setSelectedCategoryId(category.id)
                                    setCurrentPage(1)
                                }}
                                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-6 sm:py-3 sm:text-base ${
                                    selectedCategoryId === category.id
                                        ? "bg-blue-500 text-white"
                                        : "bg-white text-gray-700 shadow-sm hover:bg-blue-100 hover:text-blue-500"
                                }`}
                            >
                                {category.name}
                            </button>
                        ))
                    )}

                </div>
            </div>

            {/* Teachers Grid */}
            {teachersError ? (
                <div className="w-full py-20 text-center text-red-500">
                    دریافت اطلاعات اساتید با خطا مواجه شد.
                </div>
            ) : teachersLoading || teachersFetching ? (
                <div className="w-full py-20 text-center text-gray-500">
                    در حال جستجوی استادها...
                </div>
            ) : currentTeachers.length > 0 ? (

                <div className="mx-auto mt-6 mb-10 grid w-full max-w-7xl grid-cols-1 items-stretch gap-4 sm:gap-6 md:grid-cols-2 lg:gap-8">

                    {currentTeachers.map((teacher) => (
                        <div
                            key={teacher.id}
                            className="flex min-w-0 flex-col gap-4 rounded-2xl bg-white p-4 shadow-md transition-shadow hover:shadow-lg sm:flex-row sm:items-stretch sm:gap-5 sm:p-5 lg:rounded-3xl lg:p-6"
                        >

                            {/* Teacher Image */}
                            <div className="h-48 w-full shrink-0 overflow-hidden rounded-xl bg-blue-50 sm:h-auto sm:min-h-[180px] sm:w-28 md:w-32 lg:w-36">
                                {teacher.avatar ? (
                                    <img
                                        src={teacher.avatar}
                                        className="h-full w-full object-cover"
                                        alt={teacher.name}
                                    />
                                ) : (
                                    <div className="flex h-full min-h-[180px] items-center justify-center text-3xl font-bold text-blue-500">
                                        {teacher.name.charAt(0)}
                                    </div>
                                )}
                            </div>

                            {/* Teacher Content */}
                            <div className="flex min-w-0 flex-1 flex-col gap-3">

                                {/* Name & Courses */}
                                <div className="flex flex-wrap items-start justify-between gap-2">

                                    <h2 className="break-words text-lg font-bold leading-7 text-[#263238] sm:text-xl">
                                        {teacher.name}
                                    </h2>

                                    <span className="shrink-0 rounded-full bg-blue-100 px-3 py-1.5 text-xs font-semibold text-blue-500 sm:text-sm">
                                        {teacher.coursesCount} {t("teachers.course")}
                                    </span>

                                </div>

                                <p className="text-sm text-[#263238]">
                                    {t("teachers.teacher")}
                                </p>

                                <p className="line-clamp-3 break-words text-sm leading-6 text-[#3f515a] sm:text-base">
                                    {teacher.bio}
                                </p>

                                {/* Socials & Profile Button */}
                                <div className="mt-auto flex flex-col gap-4 pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">

                                    <div className="flex items-center gap-3">

                                        <img
                                            src={Youtube}
                                            alt="youtube icon"
                                            className="h-9 w-9 cursor-pointer rounded-full bg-gray-200 p-2 transition-colors hover:bg-gray-300 sm:h-10 sm:w-10"
                                        />

                                        <img
                                            src={Github}
                                            alt="github icon"
                                            className="h-9 w-9 cursor-pointer rounded-full bg-gray-200 p-2 transition-colors hover:bg-gray-300 sm:h-10 sm:w-10"
                                        />

                                        <img
                                            src={Linkedin}
                                            alt="linkedin icon"
                                            className="h-9 w-9 cursor-pointer rounded-full bg-gray-200 p-2 transition-colors hover:bg-gray-300 sm:h-10 sm:w-10"
                                        />

                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => navigate(`/teachers/${teacher.id}`)}
                                        className="flex w-full items-center justify-center gap-2 rounded-full border border-blue-200 px-4 py-2.5 text-sm text-blue-500 transition-colors hover:bg-blue-100 sm:w-auto sm:text-base"
                                    >
                                        {t("teachers.profile")}
                                        <ArrowRight size={16} />
                                    </button>

                                </div>
                            </div>
                        </div>
                    ))}

                </div>

            ) : (
                <div className="w-full py-20 text-center text-gray-500">
                    استادی با این مشخصات پیدا نشد.
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <Pagination dir="rtl" className="mb-10 w-full">
                    <PaginationContent className="flex-wrap justify-center gap-1.5 sm:gap-2">

                        <PaginationItem>
                            <PaginationPrevious
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault()

                                    if (currentPage > 1) {
                                        setCurrentPage((prev) => prev - 1)
                                    }
                                }}
                                className={
                                    currentPage === 1
                                        ? "pointer-events-none opacity-40"
                                        : ""
                                }
                            />
                        </PaginationItem>

                        {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1
                        ).map((page) => (
                            <PaginationItem key={page}>
                                <PaginationLink
                                    href="#"
                                    isActive={currentPage === page}
                                    onClick={(e) => {
                                        e.preventDefault()
                                        setCurrentPage(page)
                                    }}
                                >
                                    {page}
                                </PaginationLink>
                            </PaginationItem>
                        ))}

                        <PaginationItem>
                            <PaginationNext
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault()

                                    if (currentPage < totalPages) {
                                        setCurrentPage((prev) => prev + 1)
                                    }
                                }}
                                className={
                                    currentPage === totalPages
                                        ? "pointer-events-none opacity-40"
                                        : ""
                                }
                            />
                        </PaginationItem>

                    </PaginationContent>
                </Pagination>
            )}

        </section>
    )
}

export default TeachersBottomSection
