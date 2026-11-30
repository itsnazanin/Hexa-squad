
import { useState } from "react";

import SerachBox from "@/components/Blogs/features/SerachBox";
import FiltersTabs from "@/components/Blogs/features/FiltersTabs";
import BlogsGrid from "@/components/Blogs/items/BlogsGrid";
import BlogsPagination from "@/components/Blogs/features/BlogsPagination";

import { useBlogs } from "@/features/courses/hooks/useBlogs";
import useDebounce from "@/features/blogs/hooks/useDebounce";

const BlogBottomSection = () => {
  const [pageNumber, setPageNumber] = useState(1);
  const [search, setSearch] = useState("");

  const [selectedSort, setSelectedSort] = useState("all");

  const rowsOfPage = 10;

  const debouncedSearch = useDebounce(search, 500);

  const [sortBy, setSortBy] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const {
    data,
    isLoading,
    isError,
    error,
  } = useBlogs({
    page: pageNumber,
    limit: rowsOfPage,
    search: debouncedSearch || undefined,
    sortBy: sortBy || undefined,
    sortOrder: sortOrder || undefined,
  });

  const blogs = data?.result?.blogs ?? [];

  const totalPage =
    data?.result?.pagination?.totalPages ?? 1;

  const sortingOptions =
    data?.result?.sortingOptions ?? [];

  const handleSortChange = (option) => {
    setSelectedSort(option.id);

    setSortBy(option.params?.sortBy ?? "");
    setSortOrder(option.params?.sortOrder ?? "");

    setPageNumber(1);
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setPageNumber(1);
  };

  return (
    <div>
      <div className="flex justify-center gap-6">
        <SerachBox
          value={search}
          onChange={handleSearchChange}
        />

        <FiltersTabs
          options={sortingOptions}
          value={selectedSort}
          onChange={handleSortChange}
        />
      </div>

      <BlogsGrid
        data={blogs}
        isLoading={isLoading}
        isError={isError}
        error={error}
      />

      <BlogsPagination
        pageNumber={pageNumber}
        setPageNumber={setPageNumber}
        totalPage={totalPage}
      />
    </div>
  );
};

export default BlogBottomSection;
