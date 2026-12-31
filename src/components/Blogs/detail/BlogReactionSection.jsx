import { ThumbsDown, ThumbsUp } from "lucide-react";
import { useTranslation } from "react-i18next";

function BlogReactionSection({ blog, onReaction }) {
  const { t } = useTranslation();

  const getReactionClass = (type) =>
    blog.userReaction === type
      ? "bg-[#2196F3] text-white"
      : "bg-[#ECEFF1] text-[#263238]";

  return (
    <div className="flex w-full max-w-3xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-[#455A64] sm:text-base">
        {t("blogDetail.reactionQuestion")}
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onReaction("LIKE")}
          className={`flex items-center gap-2 rounded-full px-4 py-2.5 transition-colors sm:py-3 ${getReactionClass("LIKE")}`}
        >
          <ThumbsUp size={20} />
          <span className="text-lg sm:text-xl">{blog.likeCount}</span>
        </button>

        <button
          type="button"
          onClick={() => onReaction("DISLIKE")}
          className={`flex items-center gap-2 rounded-full px-4 py-2.5 transition-colors sm:py-3 ${getReactionClass("DISLIKE")}`}
        >
          <ThumbsDown size={20} />
          <span className="text-lg sm:text-xl">{blog.dislikeCount}</span>
        </button>
      </div>
    </div>
  );
}

export default BlogReactionSection