import { formatDate } from '@/core/utils/formatDate';
import BlogCard from '@/components/Blogs/items/BlogCard';

const BlogsGrid = ({ data = [], isError, isLoading }) => {
  if (isLoading) {
    return (
      <p className="text-sm text-gray-500 text-center py-10">
        در حال بارگذاری...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="text-sm text-red-500 text-center py-6">
        خطا در دریافت اطلاعات
      </p>
    );
  }

  if (!data.length) {
    return (
      <p className="text-sm text-gray-500 text-center py-6">
        مقاله‌ای یافت نشد
      </p>
    );
  }

  return (
    <div className="w-full mb-8 min-w-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6 sm:pt-8">
      {data.map((item) => (
        <div key={item.id} className="w-full min-w-0">
          <BlogCard
            id={item.id}
            image={item.coverImage}
            title={item.title}
            description={item.shortDescription}
            date={formatDate(item.createdAt)}
            viewCount={item.viewCount}
          />
        </div>
      ))}
    </div>
  );
};

export default BlogsGrid;