
import { Heart, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

function CommentItem({ comment }) {
  const { t, i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage || "fa";
  const isRTL = currentLanguage.toLowerCase().startsWith("fa");

  const formattedDate = comment.createdAt
    ? new Intl.DateTimeFormat(
        isRTL ? "fa-IR" : "en-US",
        {
          year: "numeric",
          month: "long",
          day: "numeric",
        }
      ).format(new Date(comment.createdAt))
    : "";

  const userName = comment.user?.name || t("blogComments.defaultUser");

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="flex flex-col gap-3"
    >
      {/* Comment Information */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          {/* User Avatar */}
          <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#ECEFF1]">
            {comment.user?.avatar ? (
              <img
                src={comment.user.avatar}
                alt={userName}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-sm font-bold text-[#455A64]">
                {userName.charAt(0)}
              </span>
            )}
          </div>

          <span className="break-words text-sm font-bold text-[#263238]">
            {userName}
          </span>
        </div>

        <span className="shrink-0 text-xs text-[#90A4AE]">
          {formattedDate}
        </span>
      </div>

      {/* Comment Content */}
      <p
        className={`break-words text-sm leading-7 text-[#455A64] ${
          isRTL ? "pr-11" : "pl-11"
        }`}
      >
        {comment.content}
      </p>

      {/* Comment Actions */}
      <div
        className={`flex items-center gap-4 ${
          isRTL ? "pr-11" : "pl-11"
        }`}
      >
        <button
          type="button"
          className="flex items-center gap-1 text-xs text-[#78909C] transition hover:text-red-500"
        >
          <Heart size={15} />
          <span>{comment.likes?.length ?? 0}</span>
        </button>

        <button
          type="button"
          className="flex items-center gap-1 text-xs text-[#78909C] transition hover:text-[#2196F3]"
        >
          <MessageCircle size={15} />
          <span>{t("blogComments.reply")}</span>
        </button>
      </div>

      {/* Replies */}
      {comment.replies?.length > 0 && (
        <div
          className={`flex flex-col gap-5 border-[#ECEFF1] ${
            isRTL
              ? "mr-5 border-r-2 pr-4"
              : "ml-5 border-l-2 pl-4"
          }`}
        >
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              isReply
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default CommentItem;
