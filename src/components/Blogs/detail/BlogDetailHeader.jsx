import { Calendar, EyeIcon, Heart } from "lucide-react";
import { useTranslation } from "react-i18next";

import { formatBlogDate } from "./BlogDetailUtils";
import BlogAuthorInfo from "./BlogAuthorInfo";

function BlogDetailHeader({ blog, translation, language }) {
  const { t } = useTranslation()

  const authorName =
  blog.author === "تیم تحریریه هگزا اسکواد"
    ? t("blogDetail.editorialTeam")
    : blog.author

  return (
    <div className="flex w-full min-w-0 flex-col gap-6 lg:w-[80%] lg:flex-row lg:gap-8">
      {/* Cover Image */}
      <div className="relative h-56 w-full overflow-hidden rounded-2xl border sm:h-80 sm:rounded-[24px] lg:h-[340px] lg:w-[40%] lg:shrink-0">
        <img
          className="h-full w-full object-cover"
          src={blog.coverImage}
          alt={translation.title}
        />

        <div className="absolute right-4 top-4 flex items-center justify-center gap-1.5 rounded-full bg-white px-3 py-2 text-lg text-[#F44336] drop-shadow-md sm:right-8 sm:top-8 sm:px-4 sm:text-2xl">
          <Heart size={20} className="sm:h-6 sm:w-6" />
          <p>{blog.likeCount}</p>
        </div>
      </div>

      {/* Blog Info */}
      <div className="flex w-full min-w-0 flex-col lg:w-[60%]">
        <h1 className="break-words text-2xl font-bold leading-relaxed sm:text-3xl lg:text-[32px]">
          {translation.title}
        </h1>

        <p className="break-words pb-6 pt-3 font-light leading-7 text-[#455A64] sm:pb-8 sm:pt-4 lg:pb-10">
          {translation.shortDescription}
        </p>

        <div className="flex w-full flex-col gap-5 xl:flex-row xl:items-center xl:justify-between xl:gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1 text-sm text-[#2196F3]">
              <EyeIcon size={14} />
              <span>
                {blog.viewCount} {t("blogDetail.views")}
              </span>
            </span>

            <span className="h-1.5 w-1.5 rounded-full bg-[#2196F3]" />

            <span className="flex items-center gap-1.5 text-sm text-[#2196F3]">
              <Calendar size={14} />
              <span>{formatBlogDate(blog.createdAt, language)}</span>
            </span>
          </div>

          <BlogAuthorInfo image={blog.authorImage} name={authorName} />
        </div>
      </div>
    </div>
  );
}

export default BlogDetailHeader