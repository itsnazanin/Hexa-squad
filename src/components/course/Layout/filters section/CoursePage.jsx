
import { useMemo, useState } from "react";

import FiltersSidebar from "../../../../components/course/Layout/filters section/FiltersSidebar";
import CoursePart from "../../../../components/course/Layout/courses sections/CoursesPart";

import { useCourses } from "@/features/courses/useCourses";
import { useTeachers } from "@/features/teachers/useTeachers";
import { useTranslation } from "react-i18next";

const initialFilters = {
  price: null,
  type: {
    free: false,
    paid: false,
  },
  teachers: [],
  search: "",
};

const CoursePage = () => {


  const { i18n } = useTranslation()

  const currentLanguage = i18n.resolvedLanguage || "fa"

  const apiLanguage = currentLanguage === "en" ? "EN" : "FA"

  const rowsOfPage = 8

  const [pageNumber, setPageNumber] = useState(1)

  const [sort, setSort] = useState({
    sortingCol: "",
    sortType: "",
  })

  const [filters, setFilters] = useState(initialFilters)

  
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const {
    data: teachersData,
    isLoading: teachersLoading,
    isError: teachersError,
  } = useTeachers({
    lang: currentLanguage
  });

  const teachers = useMemo(() => {
    return (
      teachersData?.teachers?.map((teacher) => ({
        id: teacher.id,
        name: teacher.name,
        image: teacher.avatar,
      })) ?? []
    );
  }, [teachersData]);

  const priceType = useMemo(() => {
    const { free, paid } = filters.type;

    if (free && !paid) return "FREE";
    if (paid && !free) return "PAID";

    return undefined;
  }, [filters.type]);


  const courseParams = useMemo(() => {
    return {
      page: pageNumber,
      limit: rowsOfPage,

      minPrice: filters.price?.[0],
      maxPrice: filters.price?.[1],

      search: filters.search.trim() || undefined,
      lang: apiLanguage,

      priceType,

      sortBy: sort.sortingCol || undefined,
      sortOrder: sort.sortType || undefined,

      teacherIds: filters.teachers.length
        ? filters.teachers.join(",")
        : undefined,
    };
  }, [pageNumber, filters, sort, priceType , apiLanguage]);

  const {
    data: coursesData,
    isLoading: coursesLoading,
    isError: coursesError,
    error: coursesErrorData,
  } = useCourses(courseParams);

  const priceRangeData = coursesData?.result?.priceRange;

  const minPrice = priceRangeData?.min ?? 0;
  const maxPrice = priceRangeData?.max ?? 0;

  const updateFilters = (updater) => {
    setFilters(updater);
    setPageNumber(1);
  };

  const updateSort = (updater) => {
    setSort(updater);
    setPageNumber(1);
  };

  const resetFilters = () => {
    setFilters({
      ...initialFilters,
      type: { ...initialFilters.type },
      teachers: [],
    });

    setSort({
      sortingCol: "",
      sortType: "",
    });

    setPageNumber(1);
  };

  const courses = coursesData?.result?.courses ?? [];

  const totalPages =
    coursesData?.result?.pagination?.totalPages ?? 1;

  if (coursesLoading || teachersLoading) {
    return <div className="p-6">در حال بارگذاری ...</div>;
  }

  if (coursesError) {
    return (
      <div className="p-6">
        {coursesErrorData?.message || "خطایی رخ داده است"}
      </div>
    );
  }

  if (teachersError) {
    return <div className="p-6">خطا در دریافت اطلاعات استادان</div>;
  }

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-3 py-6 sm:px-5 lg:flex-row lg:items-start lg:gap-8 lg:px-8">

      {/* Filters sidebar */}
      <FiltersSidebar
        filters={filters}
        setFilters={updateFilters}
        teachers={teachers}
        minPrice={minPrice}
        maxPrice={maxPrice}
        reset={resetFilters}
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
      />

      {/* Courses */}
      <main className="min-w-0 w-full flex-1">
        <CoursePart
          courses={courses}
          filters={filters}
          setFilters={updateFilters}
          sort={sort}
          setSort={updateSort}
          pageNumber={pageNumber}
          setPageNumber={setPageNumber}
          totalPages={totalPages}
          onOpenFilters={() => setIsFilterOpen(true)}
        />
      </main>

    </div>
  );
};

export default CoursePage