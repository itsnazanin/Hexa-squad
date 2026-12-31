
import { useState } from "react";
import { useTranslation } from "react-i18next";

const formatDuration = (minutes, isRTL) => {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  const locale = isRTL ? "fa-IR" : "en-US";

  const formattedHours = new Intl.NumberFormat(locale).format(hours);
  const formattedMinutes = new Intl.NumberFormat(locale).format(
    remainingMinutes
  );

  if (hours === 0) {
    return isRTL
      ? `${minutes} دقیقه`
      : `${minutes} mins`;
  }

  if (remainingMinutes === 0) {
    return isRTL
      ? `${formattedHours} ساعت`
      : `${formattedHours} hrs`;
  }

  return isRTL
    ? `${formattedHours} ساعت ${formattedMinutes} دقیقه`
    : `${formattedHours} hrs ${formattedMinutes} mins`;
};

const CoursePreview = ({ sections = [] }) => {
  const [openSectionIds, setOpenSectionIds] = useState([]);
  const { t, i18n } = useTranslation();

  const isRTL = (i18n.resolvedLanguage || "fa")
    .toLowerCase()
    .startsWith("fa");

  const toggleSection = (sectionId) => {
    setOpenSectionIds((current) =>
      current.includes(sectionId)
        ? current.filter((id) => id !== sectionId)
        : [...current, sectionId]
    );
  };

  if (sections.length === 0) {
    return (
      <p
        dir={isRTL ? "rtl" : "ltr"}
        className="py-8 text-center text-sm text-[#78909C]"
      >
        {t("coursePreview.noSections")}
      </p>
    );
  }

  return (
    <div dir={isRTL ? "rtl" : "ltr"} className="flex flex-col gap-2">
      {sections.map((section) => {
        const isOpen = openSectionIds.includes(section.id);

        const totalDuration = section.lessons.reduce(
          (total, lesson) => total + lesson.duration,
          0
        );

        return (
          <div key={section.id} className="flex flex-col gap-2">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggleSection(section.id)}
              className="flex w-full items-center justify-between gap-4 rounded-xl bg-[#2196F3] px-3 py-3 text-white transition-colors hover:bg-[#1688E5] sm:px-4"
            >
              <span className="flex min-w-0 items-center gap-2 text-sm">
                <span className="shrink-0 text-lg leading-none">
                  {isOpen ? "−" : "+"}
                </span>

                <span>
                  {t("coursePreview.section", {
                    order: section.order,
                    title: section.title,
                  })}
                </span>
              </span>

              <span className="flex shrink-0 items-center gap-1.5 text-xs">
                <span className="text-[16px]">◷</span>
                {formatDuration(totalDuration, isRTL)}
              </span>
            </button>

            {isOpen && (
              <div className="flex flex-col gap-2">
                {section.lessons.length > 0 ? (
                  section.lessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      className="flex items-center justify-between gap-3 rounded-lg bg-[#ECEFF1] px-3 py-3 text-sm text-[#455A64] sm:px-4"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#2196F3] text-center text-[14px] text-white">
                          {lesson.order}
                        </span>

                        <span>{lesson.title}</span>
                      </div>

                      <span className="flex shrink-0 items-center gap-1.5 text-xs">
                        <span className="text-[16px]">◷</span>
                        {formatDuration(lesson.duration, isRTL)}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="rounded-lg bg-[#ECEFF1] p-4 text-sm text-[#78909C]">
                    {t("coursePreview.noLessons")}
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default CoursePreview