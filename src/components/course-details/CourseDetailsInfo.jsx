import { useTranslation } from "react-i18next";
import rating from "../../assets/images/Stars.png";
import like from "../../assets/icons/like.svg";
import dislike from "../../assets/icons/dislike.svg";

const CourseDetailsInfo = ({ course, onWriteComment }) => {
  const { t, i18n } = useTranslation();

  const isRTL = (i18n.resolvedLanguage || "fa")
    .toLowerCase()
    .startsWith("fa");

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="flex flex-col gap-4"
    >
      <h1 className="text-3xl font-bold text-[#263238]">
        {course.title}
      </h1>

      <p className="text-[#455A64]">
        {course.shortDescription}
      </p>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-4">
          <img
            className="w-[110px]"
            src={rating}
            alt={t("courses.courseDetails.ratingAlt")}
          />

          <p className="text-[#263238]">
            {t("courses.courseDetails.ratingCount", { count: 20 })}
          </p>

          <button
            type="button"
            onClick={onWriteComment}
            className="rounded-full bg-[#2196F3] px-4 py-2.5 text-sm text-white"
          >
            {t("courses.courseDetails.writeComment")}
          </button>
        </div>

        <div className="flex w-fit flex-row items-center gap-3">
          <p className="cursor-pointer text-sm text-[#455A64]">
            {t("courses.courseDetails.reactionQuestion")}
          </p>

          <span className="flex items-center gap-2 rounded-full bg-[#ECEFF1] px-3 py-3 text-[#263238]">
            <img
              className="w-5"
              src={like}
              alt={t("courses.courseDetails.likeAlt")}
            />
            <p>22</p>
          </span>

          <span className="flex items-center gap-2 rounded-full bg-[#ECEFF1] px-3 py-3 text-[#263238]">
            <img
              className="w-5"
              src={dislike}
              alt={t("courses.courseDetails.dislikeAlt")}
            />
            <p>0</p>
          </span>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailsInfo