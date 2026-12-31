import ReactMarkdown from "react-markdown";

import { useTranslation } from "react-i18next";

function BlogArticleContent({ blog, translation }) {
  const { t } = useTranslation();

  return (
    <div className="mx-auto mt-12 w-full min-w-0 max-w-3xl sm:mt-16 lg:mt-24">
      <div
        className="blog-content min-w-0 break-words text-sm leading-[2] text-[#455A64] sm:text-base sm:leading-[2.2]
        [&_h1]:mb-6 [&_h1]:text-2xl [&_h1]:font-bold sm:[&_h1]:text-[28px]
        [&_h2]:mb-5 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#263238] sm:[&_h2]:mt-10 sm:[&_h2]:text-[24px]
        [&_h3]:mb-4 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-bold sm:[&_h3]:mt-7 sm:[&_h3]:text-[20px]
        [&_p]:mb-5 [&_ul]:list-disc [&_ul]:ps-6 [&_li]:mb-2 [&_strong]:font-bold
        [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-2xl
        [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto
        [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-[#ECEFF1] [&_pre]:p-4
        [&_code]:break-words"
      >
        <ReactMarkdown>
          {translation.content || ""}
        </ReactMarkdown>
      </div>

      {blog.blogImage && (
        <div className="my-8 h-56 w-full overflow-hidden rounded-2xl sm:my-12 sm:h-80 sm:rounded-[24px] lg:h-[480px]">
          <img
            className="h-full w-full object-cover"
            src={blog.blogImage}
            alt={translation.title}
          />
        </div>
      )}

      <p className="break-words text-sm leading-7 text-[#455A64] sm:text-base">
        {t("blogDetail.extraParagraph")}
      </p>
    </div>
  );
}

export default BlogArticleContent;