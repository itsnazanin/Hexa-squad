
import { useTranslation } from "react-i18next";

import CoursePreview from "@/components/course-details/CoursePreview";
import CourseComments from "@/components/course-details/comment/CourseComments";

const tabs = [
  { id: "description", labelKey: "descriptionTab" },
  { id: "preview", labelKey: "previewTab" },
  { id: "reviews", labelKey: "reviewsTab" },
];

const CourseDetailsTabs = ({
  id,
  description,
  sections,
  activeTab,
  setActiveTab,
  showCommentForm,
  onCloseCommentForm,
}) => {
  const { t, i18n } = useTranslation();

  const isRTL = (i18n.resolvedLanguage || "fa")
    .toLowerCase()
    .startsWith("fa");

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="w-full rounded-2xl bg-white p-5 shadow-sm md:p-6"
    >
      {/* Tabs Header */}
      <div className="flex items-center gap-6 border-b border-gray-100">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative -mb-px whitespace-nowrap pb-4 text-sm transition-colors ${
                isActive
                  ? "font-semibold text-[#2196F3]"
                  : "text-[#607D8B] hover:text-[#263238]"
              }`}
            >
              {t(`courses.courseDetailsTabs.${tab.labelKey}`)}

              {isActive && (
                <span className="absolute inset-x-0 -bottom-4 h-0.5 rounded-full bg-[#2196F3]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="scroll-mt-6 pt-6">
        {activeTab === "description" && (
          <div className="space-y-6 text-sm leading-7 text-[#546E7A]">
            <h3 className="mb-3 text-base font-bold text-[#263238]">
              {t("courses.courseDetailsTabs.descriptionTitle")}
            </h3>

            <p>{description}</p>
          </div>
        )}

        {activeTab === "preview" && (
          <CoursePreview sections={sections ?? []} />
        )}

        {activeTab === "reviews" && (
          <CourseComments
            courseId={id}
            showCommentForm={showCommentForm}
            onCloseCommentForm={onCloseCommentForm}
          />
        )}
      </div>
    </section>
  );
};

export default CourseDetailsTabs;
