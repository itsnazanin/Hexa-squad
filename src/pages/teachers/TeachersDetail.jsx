import { useParams, useNavigate } from "react-router-dom";
import { useTeacherDetail } from "@/features/teachers/useTeachersDetail";
import { useTranslation } from "react-i18next";

const formatDate = (date, locale) => {
  if (!date) return "";

  return new Date(date).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
  });
};

function TeachersDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { t, i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage || "fa";
  const isRTL = currentLanguage.toLowerCase().startsWith("fa");

  const apiLanguage = isRTL ? "FA" : "EN";
  const locale = isRTL ? "fa-IR" : "en-US";

  const teacherId = Number(id);

  const { data, isLoading, isError } = useTeacherDetail(teacherId, {
    lang: apiLanguage,
  });

  if (isLoading) {
    return (
      <div
        dir={isRTL ? "rtl" : "ltr"}
        className="py-32 text-center text-gray-500"
      >
        {t("teacherDetail.loading")}
      </div>
    );
  }

  if (isError || !data?.teacher) {
    return (
      <div
        dir={isRTL ? "rtl" : "ltr"}
        className="py-32 text-center text-red-500"
      >
        {t("teacherDetail.error")}
      </div>
    );
  }

  const teacher = data.teacher;

  const socialLinks = [
    { label: "GitHub", url: teacher.socialLinks?.github },
    { label: "LinkedIn", url: teacher.socialLinks?.linkedin },
    { label: t("teacherDetail.website"), url: teacher.socialLinks?.website },
    { label: "YouTube", url: teacher.socialLinks?.youtube },
  ].filter((item) => item.url);

  return (
    <div
      className="min-h-screen w-full bg-[#f7faff] py-12"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="mx-auto mt-[90px] max-w-7xl px-6">
        {/* Teacher Profile */}
        <section className="flex flex-col items-center gap-8 rounded-3xl bg-white p-8 shadow-sm md:flex-row">
          <div className="h-40 w-40 shrink-0">
            {teacher.avatar ? (
              <img
                src={teacher.avatar}
                alt={teacher.name}
                className="h-full w-full rounded-2xl object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-2xl bg-blue-100 text-5xl font-bold text-blue-500">
                {teacher.name?.charAt(0)}
              </div>
            )}
          </div>

          <div className="flex-1 text-center md:text-start">
            <h1 className="text-3xl font-bold text-gray-800">
              {teacher.name}
            </h1>

            {teacher.title && (
              <p className="mt-2 font-medium text-blue-600">
                {teacher.title}
              </p>
            )}

            <p className="mt-4 leading-8 text-gray-600">
              {teacher.bio || t("teacherDetail.noBio")}
            </p>
          </div>
        </section>

        {/* Statistics */}
        <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              {teacher.coursesCount}
            </p>
            <p className="mt-2 text-gray-500">
              {t("teacherDetail.courses")}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              {teacher.totalStudents}
            </p>
            <p className="mt-2 text-gray-500">
              {t("teacherDetail.students")}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              {teacher.experienceYears}
            </p>
            <p className="mt-2 text-gray-500">
              {t("teacherDetail.experience")}
            </p>
          </div>
        </section>

        {/* Education */}
        {teacher.education && (
          <section className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-gray-800">
              {t("teacherDetail.education")}
            </h2>

            <p className="leading-8 text-gray-600">
              {teacher.education}
            </p>
          </section>
        )}

        {/* Skills */}
        {teacher.skills?.length > 0 && (
          <section className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-gray-800">
              {t("teacherDetail.skills")}
            </h2>

            <div className="flex flex-wrap gap-3">
              {teacher.skills.map((skill) => (
                <span
                  key={skill.id}
                  className="rounded-xl bg-blue-50 px-5 py-3 text-sm font-medium text-blue-700"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Experiences */}
        {teacher.experiences?.length > 0 && (
          <section className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-gray-800">
              {t("teacherDetail.experiences")}
            </h2>

            <div className="space-y-8">
              {teacher.experiences.map((experience) => (
                <div
                  key={experience.id}
                  className={`border-blue-200 ${
                    isRTL
                      ? "border-r-2 pr-5"
                      : "border-l-2 pl-5"
                  }`}
                >
                  <h3 className="text-lg font-bold text-gray-800">
                    {experience.position}
                  </h3>

                  <p className="mt-2 text-blue-600">
                    {experience.company}
                  </p>

                  <p className="mt-2 text-sm text-gray-500">
                    {formatDate(experience.startDate, locale)}
                    {" "}
                    {t("teacherDetail.to")}
                    {" "}
                    {experience.isCurrent
                      ? t("teacherDetail.present")
                      : formatDate(experience.endDate, locale)}
                  </p>

                  {experience.description && (
                    <p className="mt-3 leading-8 text-gray-600">
                      {experience.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Achievements */}
        {teacher.achievements?.length > 0 && (
          <section className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-gray-800">
              {t("teacherDetail.achievements")}
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {teacher.achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="rounded-2xl border border-gray-100 p-5"
                >
                  <h3 className="font-bold text-gray-800">
                    {achievement.title}
                  </h3>

                  {achievement.organization && (
                    <p className="mt-2 text-blue-600">
                      {achievement.organization}
                    </p>
                  )}

                  {achievement.description && (
                    <p className="mt-3 text-sm leading-7 text-gray-500">
                      {achievement.description}
                    </p>
                  )}

                  {achievement.achievedAt && (
                    <p className="mt-3 text-xs text-gray-400">
                      {formatDate(achievement.achievedAt, locale)}
                    </p>
                  )}

                  {achievement.certificateUrl && (
                    <a
                      href={achievement.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-block text-sm text-blue-600 hover:underline"
                    >
                      {t("teacherDetail.viewCertificate")}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact */}
        {(socialLinks.length > 0 || teacher.email || teacher.phone) && (
          <section className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-gray-800">
              {t("teacherDetail.contact")}
            </h2>

            <div className="flex flex-wrap gap-4">
              {teacher.email && (
                <a
                  href={`mailto:${teacher.email}`}
                  className="rounded-xl bg-blue-50 px-5 py-3 text-blue-600"
                >
                  {t("teacherDetail.email")}
                </a>
              )}

              {teacher.phone && (
                <a
                  href={`tel:${teacher.phone}`}
                  className="rounded-xl bg-blue-50 px-5 py-3 text-blue-600"
                >
                  {t("teacherDetail.phone")}
                </a>
              )}

              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-blue-50 px-5 py-3 text-blue-600"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Courses */}
        <section className="mt-12">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            {t("teacherDetail.taughtCourses")}
          </h2>

          {!teacher.courses?.length ? (
            <p className="text-gray-500">
              {t("teacherDetail.noCourses")}
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {teacher.courses.map((course) => (
                <div
                  onClick={() => navigate(`/courses/${course.id}`)}
                  key={course.id}
                  className="cursor-pointer overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  {course.thumbnail ? (
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="h-48 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-48 items-center justify-center bg-blue-50 text-blue-400">
                      {t("teacherDetail.noImage")}
                    </div>
                  )}

                  <div className="p-5">
                    <h3 className="cursor-pointer text-lg font-bold text-gray-800 transition-colors hover:text-gray-500">
                      {course.title}
                    </h3>

                    <p className="mt-3 line-clamp-2 text-sm text-gray-500">
                      {course.shortDescription}
                    </p>

                    <div className="mt-6 flex items-center justify-between text-sm text-gray-600">
                      <span>
                        {course.studentCount} {t("teacherDetail.students")}
                      </span>

                      <span className="font-bold text-blue-600">
                        {course.price === 0
                          ? t("teacherDetail.free")
                          : `${course.price.toLocaleString(locale)} ${t("teacherDetail.currency")}`}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default TeachersDetail