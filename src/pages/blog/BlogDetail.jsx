
import ReactMarkdown from "react-markdown";
import share from "@/assets/icons/share.svg";
import stars from "@/assets/images/Stars.png";
import { Calendar, EyeIcon, ThumbsDown, ThumbsUp, Heart, Send } from "lucide-react";
import Twitter from "@/assets/icons/Twitter";
import Facebook from "@/assets/icons/Facebook";
import Instagram from "@/assets/icons/Instagram";
import { useParams } from "react-router-dom";
import BlogComments from "@/components/Blogs/comment/BlogComments";
import { useBlogDetail } from "@/features/blogs/hooks/useBlogDetail";
import { useBlogReaction } from "@/features/blogs/hooks/useBlogReaction";
import { useAuthModal } from "@/components/Auth/AuthModalContext";

const formatBlogDate = (date, language = "fa") => {
  return new Intl.DateTimeFormat(
    language === "fa" ? "fa-IR" : "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  ).format(new Date(date));
};

function BlogDetail() {
  const { blogId } = useParams();

  const {
    data: blog,
    isLoading,
    isError,
    error,
  } = useBlogDetail(blogId);

  const { reactMutation, removeMutation } = useBlogReaction(blogId);

  const { openAuthModal } = useAuthModal();

  const handleReaction = (type) => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      openAuthModal("login");
      return;
    }

    if (blog.userReaction === type) {
      removeMutation.mutate();
      return;
    }

    reactMutation.mutate(type);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px] px-4">
        <p>در حال دریافت اطلاعات مقاله ...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center items-center min-h-[400px] px-4 text-center">
        <p>خطا در دریافت مقاله: {error.message}</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="flex justify-center items-center min-h-[400px] px-4">
        <p>مقاله مورد نظر پیدا نشد</p>
      </div>
    );
  }

  const translation = blog.translations?.[0];

  if (!translation) {
    return (
      <div className="flex justify-center items-center min-h-[400px] px-4">
        <p>ترجمه مقاله برای این زبان موجود نیست</p>
      </div>
    );
  }

  const articleUrl = window.location.href;
  const articleTitle = translation?.title || "HexaSquad Blog";

  const encodedUrl = encodeURIComponent(articleUrl);
  const encodedTitle = encodeURIComponent(articleTitle);

  return (
    <div className="w-full min-w-0 flex flex-col items-center mt-8 sm:mt-12 lg:mt-20 px-4 sm:px-6 lg:px-10">

      {/* Top Section */}
      <div className="w-[80%] min-w-0 flex flex-col lg:flex-row gap-6 lg:gap-8">

        {/* Cover Image */}
        <div className="w-full lg:w-[40%] lg:shrink-0 h-56 sm:h-80 lg:h-[340px] rounded-2xl sm:rounded-[24px] border relative overflow-hidden">
          <img
            className="object-cover w-full h-full"
            src={blog.coverImage}
            alt="blog image"
          />

          <div className="bg-white rounded-full absolute top-4 right-4 sm:top-8 sm:right-8 drop-shadow-md text-lg sm:text-2xl flex gap-1.5 justify-center items-center py-2 px-3 sm:px-4 text-[#F44336]">
            <Heart size={20} className="sm:w-6 sm:h-6" />
            <p className="text-center">
              {blog.likeCount}
            </p>
          </div>
        </div>

        {/* Blog Info */}
        <div className="flex flex-col w-full lg:w-[60%] min-w-0">

          <h1 className="text-2xl sm:text-3xl lg:text-[32px] font-bold leading-relaxed break-words">
            {translation.title}
          </h1>

          <p className="pt-3 sm:pt-4 pb-6 sm:pb-8 lg:pb-10 text-[#455A64] font-light leading-7 break-words">
            {translation.shortDescription}
          </p>

          {/* Date + Views + Author */}
          <div className="flex flex-col xl:flex-row gap-5 xl:gap-6 xl:justify-between xl:items-center w-full">

            {/* Views + Date */}
            <div className="flex flex-wrap gap-4 items-center">

              <span className="text-sm flex items-center gap-1 text-[#2196F3]">
                <EyeIcon size={14} />
                <span>{blog.viewCount} بازدید</span>
              </span>

              <span className="w-1.5 h-1.5 rounded-full bg-[#2196F3]" />

              <span className="flex gap-1.5 items-center text-[#2196F3] text-sm">
                <Calendar size={14} />
                <span>{formatBlogDate(blog.createdAt)}</span>
              </span>

            </div>

            {/* Author */}
            <div className="bg-white shadow-md rounded-2xl p-3 flex gap-3 items-center w-fit max-w-full">

              <div className="w-10 h-10 shrink-0 rounded-xl relative overflow-hidden">
                <img
                  className="object-cover h-full w-full"
                  src={blog.authorImage}
                  alt={blog.author}
                />
              </div>

              <p className="text-sm sm:text-base text-[#263238] font-bold break-words">
                {blog.author}
              </p>

            </div>

          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="w-full max-w-3xl mx-auto mt-12 sm:mt-16 lg:mt-24 min-w-0">

        <div className="blog-content min-w-0 text-sm sm:text-base leading-[2] sm:leading-[2.2] text-[#455A64] break-words
          [&_h1]:text-2xl sm:[&_h1]:text-[28px] [&_h1]:font-bold [&_h1]:mb-6
          [&_h2]:text-xl sm:[&_h2]:text-[24px] [&_h2]:font-bold [&_h2]:text-[#263238] [&_h2]:mt-8 sm:[&_h2]:mt-10 [&_h2]:mb-5
          [&_h3]:text-lg sm:[&_h3]:text-[20px] [&_h3]:font-bold [&_h3]:mt-6 sm:[&_h3]:mt-7 [&_h3]:mb-4
          [&_p]:mb-5 [&_ul]:list-disc [&_ul]:pr-6 [&_li]:mb-2 [&_strong]:font-bold
          [&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-2xl
          [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto
          [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:p-4 [&_pre]:bg-[#ECEFF1]
          [&_code]:break-words">

          <ReactMarkdown>
            {translation?.content || ""}
          </ReactMarkdown>

        </div>

        {/* Article Image */}
        <div className="w-full h-56 sm:h-80 lg:h-[480px] rounded-2xl sm:rounded-[24px] relative overflow-hidden my-8 sm:my-12">
          <img
            className="h-full w-full object-cover"
            src={blog.blogImage}
            alt={translation.title}
          />
        </div>

        <p className="text-sm sm:text-base text-[#455A64] leading-7 break-words">
          این مثال برای آموزش از روی کتاب بود ولی برای ویدئو یا پادکست یا هر آنچه که میتوانید از آن مطلبی یاد بگیرید هم صدق میکند. شما در مثال بالا با هر بار از نو آموزش دیدن، هم مطلب را مرور میکنید و هم نکته هایی مهم که در طول آموزش متوجه نشده بودین را متوجه میشوید و این اصل قضیه است.
        </p>

      </div>

      {/* Share Section */}
      <div className="w-full max-w-3xl mx-auto bg-[#ECEFF1] flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 rounded-2xl py-4 sm:py-5 px-4 sm:px-6 mt-8 sm:mt-10 mb-8">

        <span className="flex gap-2 items-center">
          <img src={share} alt="share icon" />
          <p className="text-[#263238] font-bold">
            اشتراک گذاری
          </p>
        </span>

        <div className="flex gap-3 items-center">

          {/* Twitter */}
          <div className="flex items-center justify-center cursor-pointer w-9 h-9 bg-[#B0BEC5] hover:bg-[#2196F3] rounded-full transition-colors">
            <a
              href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Twitter"
            >
              <Twitter className="text-white" />
            </a>
          </div>

          {/* Facebook */}
          <div className="flex items-center justify-center cursor-pointer w-9 h-9 bg-[#B0BEC5] hover:bg-[#2196F3] rounded-full transition-colors">
            <a
              href={`https://www.facebook.com/sharer.php?u=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Facebook"
            >
              <Facebook className="text-white" />
            </a>
          </div>

          {/* Copy Link */}
          <div className="flex items-center justify-center cursor-pointer w-9 h-9 bg-[#B0BEC5] hover:bg-[#2196F3] rounded-full transition-colors">
            <button
              type="button"
              aria-label="Copy article link"
              onClick={() => {
                navigator.clipboard.writeText(articleUrl);
                alert("لینک مقاله کپی شد");
              }}
            >
              <Instagram className="text-white" />
            </button>
          </div>

        </div>
      </div>

      {/* Rating + Reactions */}
      <div className="w-full max-w-3xl mx-auto flex flex-col gap-6">

        {/* Rating */}
        <div className="flex flex-wrap justify-between items-center gap-4">

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">

            <img
              className="max-w-[120px] sm:max-w-none"
              src={stars}
              alt="stars rate"
            />

            <p className="text-sm text-[#263238]">
              امتیاز ۲۰ نفر
            </p>

            <button
              type="button"
              onClick={() => {
                document.getElementById("blog-comments")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className="bg-[#2196F3] rounded-full text-xs py-2.5 px-4 text-white cursor-pointer whitespace-nowrap"
            >
              ثبت دیدگاه
            </button>

          </div>

        </div>

        {/* Reactions */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">

          <p className="text-sm sm:text-base text-[#455A64]">
            آیا از این مقاله راضی بودید؟
          </p>

          <div className="flex flex-wrap items-center gap-3">

            {/* Like */}
            <button
              type="button"
              onClick={() => handleReaction("LIKE")}
              className={`flex items-center rounded-full py-2.5 sm:py-3 px-4 gap-2 transition-colors
                ${
                  blog.userReaction === "LIKE"
                    ? "bg-[#2196F3] text-white"
                    : "bg-[#ECEFF1] text-[#263238]"
                }`}
            >
              <ThumbsUp size={20} />
              <span className="text-lg sm:text-xl">
                {blog.likeCount}
              </span>
            </button>

            {/* Dislike */}
            <button
              type="button"
              onClick={() => handleReaction("DISLIKE")}
              className={`flex items-center rounded-full py-2.5 sm:py-3 px-4 gap-2 transition-colors
                ${
                  blog.userReaction === "DISLIKE"
                    ? "bg-[#2196F3] text-white"
                    : "bg-[#ECEFF1] text-[#263238]"
                }`}
            >
              <ThumbsDown size={20} />
              <span className="text-lg sm:text-xl">
                {blog.dislikeCount}
              </span>
            </button>

          </div>
        </div>

      </div>

      {/* Comments */}
      <div className="w-full max-w-3xl mx-auto mt-10 sm:mt-12 mb-10 min-w-0">
        <BlogComments blogId={blogId} />
      </div>

    </div>
  );
}

export default BlogDetail