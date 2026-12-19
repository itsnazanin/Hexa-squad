
import { useParams } from "react-router-dom"
import { useTeacherDetail } from "@/features/teachers/useTeachersDetail"
import { useNavigate } from "react-router-dom";


const formatDate = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
  });
};

function TeachersDetail() {
  const { id } = useParams();
  const teacherId = Number(id);

  const { data, isLoading, isError } = useTeacherDetail(teacherId, {
    lang: "FA",
  })

  const navigate = useNavigate()

  if (isLoading) {
    return (
      <div className="py-32 text-center text-gray-500">
        در حال دریافت اطلاعات استاد...
      </div>
    );
  }

  if (isError || !data?.teacher) {
    return (
      <div className="py-32 text-center text-red-500">
        دریافت اطلاعات استاد با خطا مواجه شد.
      </div>
    );
  }

  const teacher = data.teacher;

  const socialLinks = [
    { label: "GitHub", url: teacher.socialLinks?.github },
    { label: "LinkedIn", url: teacher.socialLinks?.linkedin },
    { label: "وب‌سایت", url: teacher.socialLinks?.website },
    { label: "YouTube", url: teacher.socialLinks?.youtube },
  ].filter((item) => item.url);

  return (
    <div className="w-full min-h-screen bg-[#f7faff] py-12" dir="rtl">
      <div className="max-w-7xl mx-auto px-6 mt-[90px]">

        
        <section className="bg-white rounded-3xl shadow-sm p-8 flex flex-col md:flex-row gap-8 items-center">

          <div className="w-40 h-40 shrink-0">
            {teacher.avatar ? (
              <img
                src={teacher.avatar}
                alt={teacher.name}
                className="w-full h-full object-cover rounded-2xl"
              />
            ) : (
              <div className="w-full h-full rounded-2xl bg-blue-100 text-blue-500 flex items-center justify-center text-5xl font-bold">
                {teacher.name?.charAt(0)}
              </div>
            )}
          </div>

          <div className="flex-1 text-center md:text-right">
            <h1 className="text-3xl font-bold text-gray-800">
              {teacher.name}
            </h1>

            {teacher.title && (
              <p className="text-blue-600 mt-2 font-medium">
                {teacher.title}
              </p>
            )}

            <p className="text-gray-600 leading-8 mt-4">
              {teacher.bio || "توضیحاتی برای این استاد ثبت نشده است."}
            </p>
          </div>
        </section>

        
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-8">

          <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              {teacher.coursesCount}
            </p>
            <p className="text-gray-500 mt-2">دوره آموزشی</p>
          </div>

          <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              {teacher.totalStudents}
            </p>
            <p className="text-gray-500 mt-2">دانشجو</p>
          </div>

          <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
            <p className="text-3xl font-bold text-blue-600">
              {teacher.experienceYears}
            </p>
            <p className="text-gray-500 mt-2">سال تجربه کاری</p>
          </div>

        </section>

        {teacher.education && (
          <section className="bg-white rounded-3xl shadow-sm p-8 mt-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              تحصیلات
            </h2>

            <p className="text-gray-600 leading-8">
              {teacher.education}
            </p>
          </section>
        )}

       
        {teacher.skills?.length > 0 && (
          <section className="bg-white rounded-3xl shadow-sm p-8 mt-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              مهارت‌ها و تخصص‌ها
            </h2>

            <div className="flex flex-wrap gap-3">
              {teacher.skills.map((skill) => (
                <span
                  key={skill.id}
                  className="bg-blue-50 text-blue-700 px-5 py-3 rounded-xl text-sm font-medium"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        )}

        
        {teacher.experiences?.length > 0 && (
          <section className="bg-white rounded-3xl shadow-sm p-8 mt-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              سوابق کاری
            </h2>

            <div className="space-y-8">
              {teacher.experiences.map((experience) => (
                <div
                  key={experience.id}
                  className="border-r-2 border-blue-200 pr-5"
                >
                  <h3 className="font-bold text-gray-800 text-lg">
                    {experience.position}
                  </h3>

                  <p className="text-blue-600 mt-2">
                    {experience.company}
                  </p>

                  <p className="text-sm text-gray-500 mt-2">
                    {formatDate(experience.startDate)}
                    {" تا "}
                    {experience.isCurrent
                      ? "اکنون"
                      : formatDate(experience.endDate)}
                  </p>

                  {experience.description && (
                    <p className="text-gray-600 leading-8 mt-3">
                      {experience.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        
        {teacher.achievements?.length > 0 && (
          <section className="bg-white rounded-3xl shadow-sm p-8 mt-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              افتخارات و گواهینامه‌ها
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {teacher.achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="border border-gray-100 rounded-2xl p-5"
                >
                  <h3 className="font-bold text-gray-800">
                    {achievement.title}
                  </h3>

                  {achievement.organization && (
                    <p className="text-blue-600 mt-2">
                      {achievement.organization}
                    </p>
                  )}

                  {achievement.description && (
                    <p className="text-gray-500 text-sm leading-7 mt-3">
                      {achievement.description}
                    </p>
                  )}

                  {achievement.achievedAt && (
                    <p className="text-xs text-gray-400 mt-3">
                      {formatDate(achievement.achievedAt)}
                    </p>
                  )}

                  {achievement.certificateUrl && (
                    <a
                      href={achievement.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-blue-600 text-sm mt-4 hover:underline"
                    >
                      مشاهده گواهینامه
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        
        {(socialLinks.length > 0 || teacher.email || teacher.phone) && (
          <section className="bg-white rounded-3xl shadow-sm p-8 mt-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              راه‌های ارتباطی
            </h2>

            <div className="flex flex-wrap gap-4">
              {teacher.email && (
                <a
                  href={`mailto:${teacher.email}`}
                  className="text-blue-600 bg-blue-50 px-5 py-3 rounded-xl"
                >
                  ایمیل
                </a>
              )}

              {teacher.phone && (
                <a
                  href={`tel:${teacher.phone}`}
                  className="text-blue-600 bg-blue-50 px-5 py-3 rounded-xl"
                >
                  تماس تلفنی
                </a>
              )}

              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 bg-blue-50 px-5 py-3 rounded-xl"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </section>
        )}

        
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            دوره‌های تدریس‌شده توسط استاد
          </h2>

          {teacher.courses?.length === 0 ? (
            <p className="text-gray-500">
              هنوز دوره‌ای برای این استاد ثبت نشده است.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {teacher.courses.map((course) => (
                <div
                  onClick={() => navigate(`/courses/${course.id}`)}
                  key={course.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  {course.thumbnail ? (
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-48 object-cover"
                    />
                  ) : (
                    <div className="w-full h-48 bg-blue-50 flex items-center justify-center text-blue-400">
                      بدون تصویر
                    </div>
                  )}

                  <div className="p-5">
                    <h3 className="font-bold text-lg cursor-pointer text-gray-800 hover:text-gray-500 hover:transition-colors">
                      {course.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-3 line-clamp-2">
                      {course.shortDescription}
                    </p>

                    <div className="flex justify-between items-center mt-6 text-sm text-gray-600">
                      <span>
                        {course.studentCount} دانشجو
                      </span>

                      <span className="font-bold text-blue-600">
                        {course.price === 0
                          ? "رایگان"
                          : `${course.price.toLocaleString("fa-IR")} تومان`}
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
  )
}

export default TeachersDetail