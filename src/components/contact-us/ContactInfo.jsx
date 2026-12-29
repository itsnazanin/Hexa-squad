import { useTranslation } from "react-i18next";
import { Headphones, Mail, MapPin, Phone, Send } from "lucide-react";
import supportImg from "@/assets/images/supportImg.png";

function ContactInfo() {

  const { t } = useTranslation()

  const Carditems = [
    {
      id: 1,
      title: t("contactUs.phone"),
      icon: <Phone color="#2196F3" />,
      description: t("contactUs.number"),
    },
    {
      id: 2,
      title: t("contactUs.address"),
      icon: <MapPin color="#2196F3" />,
      description: t("contactUs.ourAddress"),
    },
    {
      id: 3,
      title: t("contactUs.email"),
      icon: <Mail color="#2196F3" />,
      description: t("contactUs.ourEmail"),
    },
    {
      id: 4,
      title: t("contactUs.support"),
      icon: <Headphones color="#2196F3" />,
      description: t("contactUs.ourSupport"),
    },
  ];

  return (
    <div className="w-full flex flex-col gap-6 min-w-0">
      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 px-4 sm:px-6 lg:px-10 py-8">
        {Carditems.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center gap-3 rounded-2xl cursor-pointer border bg-[#f5f9fc] w-full min-w-0 p-4 min-h-[100px]"
          >
            <div className="flex flex-col gap-2 min-w-0">
              <h2 className="font-semibold text-sm sm:text-base">
                {item.title}
              </h2>

              <p className="text-[#263238] text-xs sm:text-sm break-words">
                {item.description}
              </p>
            </div>

            <span className="shrink-0">
              {item.icon}
            </span>
          </div>
        ))}
      </div>

      {/* Message Form */}
      <div className="flex flex-col lg:flex-row mx-4 sm:mx-6 lg:mx-10 mb-10 gap-8 min-w-0">
        {/* Image + Text */}
        
          <div className="w-full hidden sm:hidden lg:w-1/3 lg:flex flex-col items-center lg:items-end min-w-0">
          <div className="w-full max-w-[400px]">
            <img
              className="w-full h-auto object-contain"
              src={supportImg}
              alt="support image"
            />
          </div>

          <div className="flex items-center flex-col w-full max-w-[400px] lg:relative lg:right-10 lg:bottom-9 px-2">
            <h2 className="flex flex-wrap justify-center text-xl sm:text-2xl font-semibold text-center">
             {t("contactUs.supportTitle")}
            </h2>

            <p className="text-[#263238] text-sm w-full sm:w-[85%] mt-2 text-center leading-7">
             {t("contactUs.supportDescription")}
            </p>
          </div>
        </div>
        
        

        {/* Form */}
        <div className="w-full lg:w-2/3 flex justify-center min-w-0">
          <div className="border w-full lg:w-[85%] rounded-2xl bg-[#f5f9fc] p-4 sm:p-6 flex flex-col h-fit mt-0 lg:mt-[70px]">
            {/* Form Header */}
            <div className="flex items-center gap-2">
              <Send className="shrink-0" />
              <p className="font-bold text-lg">
                {t("contactUs.sendText")}
              </p>
            </div>

            <p className="text-sm mt-2 mb-7 leading-6">
              {t("contactUs.ultraDescription")}
            </p>

            <form className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <input
                type="text"
                placeholder={t("contactUs.yourName")}
                className="w-full min-w-0 rounded-xl border p-3 sm:p-4 outline-none focus:border-[#2196F3]"
              />

              <input
                type="email"
                placeholder={t("contactUs.yourEmail")}
                className="w-full min-w-0 rounded-xl border p-3 sm:p-4 outline-none focus:border-[#2196F3]"
              />

              <select className="sm:col-span-2 w-full min-w-0 rounded-xl border p-3 sm:p-4 outline-none focus:border-[#2196F3]">
                <option>{t("contactUs.subject")}</option>
                <option>{t("contactUs.support")}</option>
                <option>{t("contactUs.collaboration")}</option>
              </select>

              <textarea
                placeholder={t("contactUs.message")}
                rows={5}
                className="sm:col-span-2 w-full min-w-0 rounded-xl border p-3 sm:p-4 resize-y outline-none focus:border-[#2196F3]"
              />

              <div className="sm:col-span-2 mt-2 flex justify-end">
                <button
                  type="submit"
                  className="w-full sm:w-fit text-white rounded-2xl bg-[#2196F3] px-6 py-3 sm:py-4 hover:bg-[#1976D2] transition-colors"
                >
                  {t("contactUs.message")}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactInfo;
