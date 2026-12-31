
import { useTranslation } from "react-i18next";
import noteIcon from "../../../../assets/images/note.svg";
import clockIcon from "../../../../assets/images/clock.svg";
import teacherIcon from "../../../../assets/icons/teacher.svg";
import userIcon from "../../../../assets/icons/userprofile.svg";
import LikeButton from "../../../../components/LikeButton";
import { Link } from "react-router-dom";

const CourseCard = ({ course, layout }) => {
  const { t } = useTranslation();

  const isList = layout === "list";

  return (
    <div
      className={`${
        isList
          ? "flex flex-col sm:flex-row gap-4 sm:gap-5 items-start sm:items-center"
          : "flex flex-col"
      } w-full min-w-0 h-full bg-white rounded-3xl shadow-md p-4 sm:p-5`}
    >
      {/* Image */}
      <div
        className={`${
          isList
            ? "w-full sm:w-32 sm:min-w-32"
            : "w-full shrink-0"
        } min-w-0`}
      >
        <Link to={`/courses/${course.id}`}>
          <img
            className={`${
              isList
                ? "w-full h-44 sm:w-32 sm:h-32"
                : "w-full h-40 sm:h-44"
            } object-cover rounded-2xl`}
            src={course.thumbnail}
            alt={course.title}
          />
        </Link>
      </div>

      {/* Content */}
      <div
        className={`flex flex-col flex-1 min-w-0 w-full ${
          isList ? "" : "h-full"
        }`}
      >
        {/* Title */}
        <Link
          to={`/courses/${course.id}`}
          className={`min-w-0 ${
            isList ? "" : "h-14 shrink-0 flex items-center"
          }`}
        >
          <h3 className="text-base mt-3 sm:text-lg font-bold break-words line-clamp-2 leading-6">
            {course.title}
          </h3>
        </Link>

        {isList ? (
          <div className="flex flex-col w-full min-w-0">
            {/* Description */}
            <p className="text-[#263238] text-sm leading-6 break-words line-clamp-3">
              {course.shortDescription}
            </p>

            {/* Course info */}
            <div className="flex flex-col xl:flex-row gap-3 xl:gap-5 xl:justify-between xl:items-center mt-3">
              <div className="bg-[#ECEFF1] flex flex-wrap gap-x-4 gap-y-3 rounded-2xl py-3 px-4 text-xs sm:text-sm text-[#263238] w-fit min-w-0">
                {/* Teacher */}
                <span className="flex items-center gap-1 min-w-0">
                  <img
                    className="w-5 h-4 shrink-0"
                    src={teacherIcon}
                    alt="teacher icon"
                  />
                  <span className="break-words">
                    {course.teacher?.name}
                  </span>
                </span>

                {/* Students */}
                <span className="flex items-center gap-1">
                  <img
                    className="w-5 h-4 shrink-0"
                    src={userIcon}
                    alt="user icon"
                  />
                  <span>
                    {course.studentCount} {t("courses.student")}
                  </span>
                </span>

                {/* Lessons */}
                <span className="flex items-center gap-1">
                  <img
                    className="w-5 h-4 shrink-0"
                    src={noteIcon}
                    alt="note icon"
                  />
                  <span>
                    {course.lessonCount} {t("courses.lesson")}
                  </span>
                </span>

                {/* Duration */}
                <span className="flex items-center gap-1">
                  <img
                    className="w-5 h-4 shrink-0"
                    src={clockIcon}
                    alt="clock icon"
                  />
                  <span>
                    {course.courseTime} {t("courses.hour")}
                  </span>
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-2 pt-1 xl:pt-0 shrink-0">
                <span className="text-[#2196F3] font-bold">
                  {course.price?.toLocaleString("fa-IR")}
                </span>
                <p className="text-[#263238] text-sm">
                  {t("courses.price")}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col flex-1 min-h-0 w-full">
            {/* Course info */}
            <div className="flex items-center justify-center gap-x-4 gap-y-3 mt-2 mb-3 py-2 px-4 h-12 shrink-0 w-full min-w-0 bg-[#ECEFF1] rounded-2xl text-[#263238] text-[14px]">
              {/* Lessons */}
              <div className="flex items-center gap-1">
                <img
                  className="w-4 h-4 shrink-0"
                  src={noteIcon}
                  alt="note icon"
                />
                <p>
                  {course.lessonCount} {t("courses.lesson")}
                </p>
              </div>

              {/* Duration */}
              <div className="flex items-center gap-1">
                <img
                  className="w-4 h-4 shrink-0"
                  src={clockIcon}
                  alt="clock icon"
                />
                <p>
                  {course.courseTime} {t("courses.hour")}
                </p>
              </div>
            </div>

            {/* Teacher + Students */}
            <div className="flex flex-wrap justify-between gap-2 pt-3 px-1 min-h-12 shrink-0 items-center text-[#263238] text-xs">
              <p className="font-semibold break-words">
                {t("courses.teacher")} : {course.teacher?.name}
              </p>

              <p>
                {course.studentCount} {t("courses.student")}
              </p>
            </div>

            {/* Price + Like */}
            <div className="flex flex-wrap justify-between items-center gap-3 pt-4 mt-auto shrink-0">
              <LikeButton data={course} />

              <div className="flex items-center gap-1.5">
                <span className="text-[#2196F3] font-bold text-[14px] sm:text-lg">
                  {course.price?.toLocaleString("fa-IR")}
                </span>

                <p className="text-sm">
                  {t("courses.price")}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseCard