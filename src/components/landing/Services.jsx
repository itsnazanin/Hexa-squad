import { useTranslation } from 'react-i18next'
import vector from '../../assets/images/vector.png'
import favoriteChart from '../../assets/images/favorite-chart.png'
import briefcase from '../../assets/images/briefcase.png'

const Services = () => {

  const { t } = useTranslation()

  return (
    <div className='w-full max-w-[1200px] mx-auto pb-10 sm:pb-16 pt-10 sm:pt-16'>

      <div className="w-full flex flex-col items-center gap-8 sm:gap-10 px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <div className='flex items-center flex-col'>
          <h2 className="text-[#263238] text-xl sm:text-2xl font-extrabold">
            {t("home.service.title")}
          </h2>

          <img
            className='pt-2'
            src={vector}
            alt="vector"
          />
        </div>

        {/* Services Cards */}
        <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6'>

          {/* Service 1 */}
          <div className='flex flex-col items-center justify-center px-5 sm:px-6 lg:px-8 py-8 sm:py-10 rounded-2xl sm:rounded-3xl bg-[#FAFBFC] border border-[#ECEFF1] transition duration-300 cursor-pointer hover:shadow-lg hover:bg-white hover:border-transparent'>

            <img
              className='w-14 sm:w-16 md:w-20'
              src={favoriteChart}
              alt="favorite chart"
            />

            <p className='font-bold pt-4 text-lg sm:text-xl text-[#263238] text-center'>
              {t("home.service.simplicityOfServices")}
            </p>

            <p className='text-xs pt-2 text-center leading-6 max-w-[280px]'>
              {t("home.service.serviceText")}
            </p>

          </div>

          {/* Service 2 */}
          <div className='flex flex-col items-center justify-center px-5 sm:px-6 lg:px-8 py-8 sm:py-10 rounded-2xl sm:rounded-3xl bg-[#FAFBFC] border border-[#ECEFF1] transition duration-300 cursor-pointer hover:shadow-lg hover:bg-white hover:border-transparent'>

            <img
              className='w-14 sm:w-16 md:w-20'
              src={briefcase}
              alt="briefcase icon"
            />

            <p className='font-bold pt-4 text-lg sm:text-xl text-[#263238] text-center'>
              {t("home.service.JobOpportunity")}
            </p>

            <p className='text-xs pt-2 text-center leading-6 max-w-[280px]'>
              {t("home.service.JobText")}
            </p>

          </div>

          {/* Service 3 */}
          <div className='flex flex-col items-center justify-center px-5 sm:px-6 lg:px-8 py-8 sm:py-10 rounded-2xl sm:rounded-3xl bg-[#FAFBFC] border border-[#ECEFF1] transition duration-300 cursor-pointer hover:shadow-lg hover:bg-white hover:border-transparent sm:col-span-2 lg:col-span-1'>

            <img
              className='w-14 sm:w-16 md:w-20'
              src={briefcase}
              alt="briefcase icon"
            />

            <p className='font-bold pt-4 text-lg sm:text-xl text-[#263238] text-center'>
              {t("home.service.ValidCertificate")}
            </p>

            <p className='text-xs pt-2 text-center leading-6 max-w-[280px]'>
              {t("home.service.CertificateText")}
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Services
