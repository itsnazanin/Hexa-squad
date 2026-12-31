import { useTranslation } from 'react-i18next'
import hexa from '../../assets/images/hexa.png'
import copyRight from '../../assets/images/copyright.svg'
import Linkedin from '../../assets/icons/Linkedin'
import Whatsapp from '../../assets/icons/Whatsapp'
import Twitter from '../../assets/icons/Twitter'
import Facebook from '../../assets/icons/Facebook'
import Instagram from '../../assets/icons/Instagram'

const Footer = () => {
  const { t } = useTranslation()

  return (
    <footer className="w-full bg-[#252641] px-4 py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-14">

      {/* Main Content */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-8 sm:gap-10 lg:gap-12">

        {/* Logo & Description */}
        <div className="flex w-full flex-col items-center gap-4 text-center text-white">

          <div className="flex items-center justify-center gap-2">
            <img
              className="w-10 sm:w-12"
              src={hexa}
              alt="footer logo"
            />

            <h2 className="text-xl font-bold sm:text-2xl">
              {t("footer.logo")}
            </h2>
          </div>

          <p className="w-full max-w-2xl text-sm font-light leading-7 sm:text-base lg:text-xl">
            {t("footer.description")}
          </p>

        </div>

        {/* Newsletter */}
        <div className="flex w-full flex-col items-center gap-4 text-white">

          <p className="text-center text-sm font-light sm:text-base">
            {t("footer.text")}
          </p>

          <div className="flex w-full max-w-lg flex-col gap-3 sm:flex-row sm:items-center">

            <input
              className="h-12 w-full min-w-0 rounded-full border-none bg-white px-5 text-sm text-[#263238] shadow-md outline-none sm:h-14 sm:flex-1 sm:px-6"
              type="email"
              placeholder="Example@gmail.com"
            />

            <button
              type="button"
              className="h-12 shrink-0 rounded-full bg-[#2196F3] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1976D2] sm:h-14 sm:px-8"
            >
              {t("footer.tellMe")}
            </button>

          </div>
        </div>

        {/* Footer Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 pt-2 text-center text-sm font-light text-white opacity-60 sm:gap-x-8 sm:text-base">

          <a href='/courses' className="cursor-pointer border-l pl-5 sm:pl-8">
            {t("footer.courses")}
          </a>

          <a href='/about-us' className="cursor-pointer">
            {t("footer.aboutUs")}
          </a>

          <a href='/blogs' className="cursor-pointer border-r pr-5 sm:pr-8">
            {t("footer.blogs")}
          </a>

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="mx-auto mt-10 flex w-full max-w-[1440px] flex-col items-center justify-between gap-5 rounded-2xl bg-[#00000033] px-4 py-5 sm:mt-12 sm:px-6 lg:flex-row lg:px-10">

        {/* Copyright */}
        <div className="flex items-center justify-center gap-2 text-center text-xs leading-6 text-white sm:text-sm lg:text-right">

          <img
            className="h-4 w-4 shrink-0"
            src={copyRight}
            alt="copyRight"
          />

          <p>
           {t("footer.copyRight")}
          </p>

        </div>

        {/* Social Media */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">

          <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#263238]">
            <Linkedin className="text-white transition-colors hover:text-[#2196F3]" />
          </div>

          <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#263238]">
            <Whatsapp className="text-white transition-colors hover:text-[#2196F3]" />
          </div>

          <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#263238]">
            <Twitter className="text-white transition-colors hover:text-[#2196F3]" />
          </div>

          <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#263238]">
            <Facebook className="text-white transition-colors hover:text-[#2196F3]" />
          </div>

          <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#263238]">
            <Instagram className="text-white transition-colors hover:text-[#2196F3]" />
          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer
