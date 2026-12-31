import stars from "@/assets/images/Stars.png";
import { useTranslation } from "react-i18next";

function BlogRatingSection() {
  const { t } = useTranslation();

  const handleScrollToComments = () => {
    document.getElementById("blog-comments")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="flex w-full max-w-3xl flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        <img
          className="max-w-[120px] sm:max-w-none"
          src={stars}
          alt={t("blogDetail.starsAlt")}
        />

        <p className="text-sm text-[#263238]">
          {t("blogDetail.ratingCount", { count: 20 })}
        </p>

        <button
          type="button"
          onClick={handleScrollToComments}
          className="cursor-pointer whitespace-nowrap rounded-full bg-[#2196F3] px-4 py-2.5 text-xs text-white"
        >
          {t("blogDetail.addComment")}
        </button>
      </div>
    </div>
  );
}

export default BlogRatingSection