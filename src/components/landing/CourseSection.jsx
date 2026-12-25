
import vector from '../../assets/images/vector.png';
import noteIcon from '../../assets/images/note.svg';
import clockIcon from '../../assets/images/clock.svg';
import calendarIcon from '../../assets/images/calendar.svg';

import { useCourses } from '@/features/courses/useCourses';
import LikeButton from '../LikeButton';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const CourseSection = () => {

  const { t , i18n } = useTranslation()

  const currentLanguage = i18n.resolvedLanguage || "fa"

  const { data, isLoading, isError } = useCourses({
    page: 1,
    limit: 12, 
    lang: currentLanguage
  });

  if (isLoading) return <p className='text-center py-10'>در حال بارگذاری...</p>;
  if (isError) return <p className='text-center py-10'>ارور وجود دارد</p>;

  const courses = (data?.result?.courses ?? []).slice(0, 4);

  return (
    <div className='w-full max-w-[1200px] mx-auto pb-10 sm:pb-16 pt-10 sm:pt-12 px-4 sm:px-6 lg:px-8'>

      <div className="w-full flex flex-col items-center gap-8 sm:gap-10">

        {/* Title */}
        <div className='flex items-center flex-col'>
          <h2 className="text-[#263238] text-xl sm:text-2xl font-extrabold">
            {t("courses.sectionTitle")}
          </h2>

          <img
            className='pt-2'
            src={vector}
            alt="vector"
          />
        </div>

        {/* Courses Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 justify-items-center gap-5 sm:gap-6 mt-2">

          {courses.map((course) => (

            <Link
              key={course.id}
              to={`/courses/${course.id}`}
              className="w-full max-w-[350px] lg:max-w-none no-underline"
            >

              <div className="w-full shadow bg-white transition-transform duration-300 hover:scale-[1.02] rounded-2xl p-3 cursor-pointer">

                {/* Thumbnail */}
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-[160px] sm:h-[170px] lg:h-[150px] rounded-xl object-cover"
                />

                {/* Title */}
                <h3 className="mt-3 font-bold text-[#263238] text-sm sm:text-base line-clamp-2 min-h-[44px]">
                  {course.title}
                </h3>

                {/* Course Info */}
                <div className='flex flex-wrap gap-2 sm:gap-3 py-3 px-2 mt-3 bg-[#ECEFF1] rounded-2xl text-[#263238] text-[10px] sm:text-xs justify-center items-center'>

                  <div className='flex justify-center items-center gap-1'>
                    <img className='w-3 h-3' src={noteIcon} alt="note icon" />
                    <p>{`${course.studentCount} ${t("courses.lesson")}`}</p>
                  </div>

                  <div className='flex justify-center items-center gap-1'>
                    <img className='w-3 h-3' src={clockIcon} alt="clock icon" />
                    <p>{`${course.courseTime} ${t("courses.hour")}`}</p>
                  </div>

                  <div className='flex justify-center items-center gap-1'>
                    <img className='w-3 h-3' src={calendarIcon} alt="calendar icon" />
                    <p>{new Date(course.startDate).toLocaleDateString(
                      currentLanguage === "fa" ? "fa-IR" : "en-US"
                    )}</p>
                  </div>

                </div>

                {/* Teacher + Students */}
                <div className='flex justify-between items-center gap-2 pt-3 px-1 text-[#263238] text-[11px] sm:text-xs'>

                  <p className='font-semibold truncate'>
                    {`${t("courses.teacher")} : ${course.teacher?.name}`}
                  </p>

                  <p className='whitespace-nowrap'>
                    {`${course.studentCount} ${t("courses.student")}`}
                  </p>

                </div>

                {/* Like + Price */}
                <div className='flex justify-between items-center pt-4 px-1 gap-2'>

                  <LikeButton data={course} />

                  <div className='flex items-center gap-1 sm:gap-2 text-[#263238] whitespace-nowrap'>
                    <span className='text-[#2196F3] font-bold text-base sm:text-lg'>
                      {course.price?.toLocaleString(
                        currentLanguage === "fa" ? "fa-IR" : "en-US"
                      )}
                    </span>

                    <p className='text-xs sm:text-sm'>
                      تومان
                    </p>
                  </div>

                </div>

              </div>

            </Link>

          ))}

        </div>

        {/* View All */}
        <Link to="/courses" className='no-underline'>
          <button className='py-3 px-5 sm:px-6 rounded-full bg-[#2196F3] text-white font-semibold cursor-pointer text-sm sm:text-base'>
            {t("courses.viewAll")}
          </button>
        </Link>

      </div>

    </div>
  );
};

export default CourseSection;
