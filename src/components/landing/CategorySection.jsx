
import dots from '../../assets/images/dots.png'
import circle from '../../assets/images/circle.png'
import datapic from '../../assets/images/data.png'
import game from '../../assets/images/game.png'
import network from '../../assets/images/network.png'
import design from '../../assets/images/design.png'
import CategoryCard from './CategoryCard'

const CategorySection = () => {
  return (
    <section className="relative isolate w-full max-w-[1440px] mx-auto py-16 sm:py-20 lg:py-28 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">

        {/* Blue Background */}
        <div className="absolute top-20 sm:top-24 lg:top-32 right-0 w-[94%] sm:w-[85%] lg:w-[72%] h-[calc(100%-5rem)] min-h-[650px] sm:min-h-[700px] lg:min-h-[620px] bg-[#E3F2FD] rounded-tr-[80px] sm:rounded-tr-[120px] lg:rounded-tr-[150px]" />

        {/* Yellow Shape */}
        <div className="absolute top-44 sm:top-52 lg:top-[300px] left-0 sm:left-8 lg:left-12 w-16 h-16 sm:w-24 sm:h-24 lg:w-40 lg:h-40 rounded-tr-[70px] lg:rounded-tr-[100px] bg-[#FFF5DB]" />

      </div>

      {/* Decorations */}
      <img
        src={dots}
        alt=""
        aria-hidden="true"
        className="hidden xl:block absolute top-[480px] left-[52%] w-auto pointer-events-none opacity-80"
      />

      <img
        src={circle}
        alt=""
        aria-hidden="true"
        className="hidden xl:block absolute top-[540px] right-[48%] w-auto pointer-events-none opacity-80"
      />

      {/* Main Content */}
      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] gap-10 sm:gap-14 lg:gap-16 items-start px-4 sm:px-8 lg:px-12 xl:px-[90px]">

        {/* Text */}
        <div className="w-full max-w-[600px] lg:max-w-[420px] mx-auto flex flex-col gap-4 sm:gap-5 pt-4 sm:pt-8 lg:pt-20 text-center lg:text-right">

          <h2 className="text-[#263238] font-bold text-2xl sm:text-[28px] lg:text-[30px] leading-relaxed">
            دسته بندی دوره ها
          </h2>

          <p className="text-[#455A64] text-sm sm:text-base leading-7 sm:leading-8">
            علاقه‌ات را پیدا کن، مسیر یادگیری‌ات را انتخاب کن و قدم‌به‌قدم به یک متخصص تبدیل شو.
          </p>

        </div>

        {/* Category Cards */}
        <div className="w-full max-w-[720px] mx-auto lg:max-w-none grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-7 items-stretch">

          {/* Card 1 */}
          <div className="w-full min-w-0">
            <CategoryCard
              image={datapic}
              title="تحلیل داده"
              description="استخراج، بررسی و تحلیل داده‌ها برای کشف الگوها و کمک به تصمیم‌گیری‌های هوشمندانه"
            />
          </div>

          {/* Card 2 */}
          <div className="w-full min-w-0 sm:translate-y-8 lg:translate-y-10">
            <CategoryCard
              image={game}
              title="بازی"
              offset={true}
              description="طراحی و توسعه بازی‌های تعاملی، آشنایی با موتورهای بازی‌سازی و خلق تجربه‌های سرگرم‌کننده"
            />
          </div>

          {/* Card 3 */}
          <div className="w-full min-w-0">
            <CategoryCard
              image={network}
              title="امنیت شبکه"
              description="آشنایی با مفاهیم امنیت سایبری، شناسایی آسیب‌پذیری‌ها و محافظت از شبکه‌ها و اطلاعات"
            />
          </div>

          {/* Card 4 */}
          <div className="w-full min-w-0 sm:translate-y-8 lg:translate-y-10">
            <CategoryCard
              image={design}
              title="وب دیزاین"
              offset={true}
              description="یادگیری طراحی رابط کاربری مدرن، اصول تجربه کاربری و ساخت صفحات جذاب و واکنش‌گرا"
            />
          </div>

        </div>

      </div>

    </section>
  )
}

export default CategorySection
