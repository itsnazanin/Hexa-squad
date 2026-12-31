
import { useTranslation } from "react-i18next";

import userprofile from "@/assets/icons/userprofiles.svg";
import monitor from "@/assets/icons/monitor.svg";
import calendar from "@/assets/icons/calendar-2.svg";
import calendarTick from "@/assets/icons/calendar-tick.svg";
import teacherIcon from "@/assets/icons/education.svg";

const CourseDetailsList = ({
  course,
  onAddToCart,
  isAddingToCart,
  isAddedToCart,
  addToCartError,
}) => {
  const { t, i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage || "fa";
  const isRTL = currentLanguage.toLowerCase().startsWith("fa");

  const locale = isRTL ? "fa-IR" : "en-US";

  const teacherInfo = course?.teacher;

  const formatDate = (date) => {
    if (!date) return t("courseDetailsList.unknownDate");

    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(date));
  };

  const formatPrice = (price) => {
    return Number(price ?? 0).toLocaleString(locale);
  };

  const startDate = formatDate(course?.startDate);
  const endDate = formatDate(course?.endDate);

  const courseStatus = course?.status
    ? t(`courseDetailsList.status.${course.status}`, {
        defaultValue: course.status,
      })
    : t("courseDetailsList.unknown");

  const errorMessage =
    addToCartError?.response?.data?.message ||
    addToCartError?.message;

  return (
    <>
     
      <div
        dir={isRTL ? "rtl" : "ltr"}
        className="flex flex-col rounded-3xl bg-white px-8 drop-shadow-sm"
      >
        <h2 className="pt-6 text-center text-xl font-bold">
          {t("courses.courseDetailsList.title")}
        </h2>

        <hr className="my-6 bg-[#ECEFF1]" />

       
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2196F3]">
              <img
                className="h-5 w-5"
                src={userprofile}
                alt={t("courses.courseDetailsList.studentIconAlt")}
              />
            </div>

            <p className={`text-[14px] text-[#455A64] ${isRTL ? "pr-3" : "pl-3"}`}>
              {t("courses.courseDetailsList.studentCount")}
            </p>
          </div>

          <p className="text-[14px] font-semibold">
            {course?.studentCount ?? 0}
          </p>
        </div>

        <hr className="my-4 bg-[#ECEFF1]" />

        {/* Course Status */}
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2196F3]">
              <img
                className="h-5 w-5"
                src={monitor}
                alt={t("courses.courseDetailsList.statusIconAlt")}
              />
            </div>

            <p className={`text-[14px] text-[#455A64] ${isRTL ? "pr-3" : "pl-3"}`}>
              {t("courses.courseDetailsList.courseStatus")}
            </p>
          </div>

          <p className="text-[14px] font-semibold">
            {courseStatus}
          </p>
        </div>

        <hr className="my-4 bg-[#ECEFF1]" />

        {/* Start Date */}
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2196F3]">
              <img
                className="h-5 w-5"
                src={calendar}
                alt={t("courses.ourseDetailsList.calendarIconAlt")}
              />
            </div>

            <p className={`text-[14px] text-[#455A64] ${isRTL ? "pr-3" : "pl-3"}`}>
              {t("courses.courseDetailsList.startDate")}
            </p>
          </div>

          <p className="text-[14px] font-semibold">
            {startDate}
          </p>
        </div>

        <hr className="my-4 bg-[#ECEFF1]" />

        {/* End Date */}
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2196F3]">
              <img
                className="h-5 w-5"
                src={calendarTick}
                alt={t("courses.courseDetailsList.calendarIconAlt")}
              />
            </div>

            <p className={`text-[14px] text-[#455A64] ${isRTL ? "pr-3" : "pl-3"}`}>
              {t("courses.courseDetailsList.endDate")}
            </p>
          </div>

          <p className="text-[14px] font-semibold">
            {endDate}
          </p>
        </div>

        <hr className="my-4 bg-[#ECEFF1]" />

       
        <div className="flex flex-wrap items-center justify-between gap-4 py-8">
          <button
            type="button"
            onClick={onAddToCart}
            disabled={isAddingToCart}
            className="rounded-full bg-[#2196F3] px-6 py-4 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isAddingToCart
              ? t("courses.courseDetailsList.adding")
              : isAddedToCart
                ? t("courses.courseDetailsList.added")
                : t("courses.courseDetailsList.addToCart")}
          </button>

          <span className="flex items-center gap-2">
            <p className="text-2xl font-semibold text-[#2196F3]">
              {formatPrice(course?.price)}
            </p>

            <p className="text-[#263238]">
              {t("courses.courseDetailsList.currency")}
            </p>
          </span>
        </div>

        
        {isAddedToCart && (
          <p className="text-sm text-green-600">
            {t("courses.courseDetailsList.addSuccess")}
          </p>
        )}

        
        {addToCartError && (
          <p className="text-sm text-red-500">
            {errorMessage || t("courses.courseDetailsList.addError")}
          </p>
        )}
      </div>


      <div
        dir={isRTL ? "rtl" : "ltr"}
        className="mt-8 flex w-full items-center gap-4 rounded-3xl bg-white px-6 py-6 drop-shadow-md"
      >
        <div className="relative flex h-16 w-16 shrink-0">
          <img
            className="h-full w-full rounded-2xl object-cover"
            src={teacherInfo?.avatar || userprofile}
            alt={teacherInfo?.name || t("courses.courseDetailsList.teacherImageAlt")}
          />
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <img
              src={teacherIcon}
              alt={t("courses.courseDetailsList.teacherIconAlt")}
            />

            <p className="break-words font-semibold">
              {teacherInfo?.name || t("courses.courseDetailsList.unknownTeacher")}
            </p>
          </div>

          <p className="break-words pt-2 text-[14px] text-[#455A64]">
            {teacherInfo?.bio ?? ""}
          </p>
        </div>
      </div>
    </>
  );
};

export default CourseDetailsList
