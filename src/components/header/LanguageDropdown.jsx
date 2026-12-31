
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronDown, Languages } from "lucide-react";

const LanguageDropdown = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const currentLanguage = i18n.resolvedLanguage || "fa";

  const languages = [
    { code: "fa", label: "Farsi" },
    { code: "en", label: "English" },
  ];

  const changeLanguage = async (language) => {
    await i18n.changeLanguage(language)
    localStorage.setItem("language", language)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl
        bg-white shadow-sm border border-gray-200
        text-sm font-medium text-[#263238]
        cursor-pointer"
      >
        

        <span>
          {currentLanguage.toUpperCase()}
        </span>

        <ChevronDown
          size={16}
          className={`transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      
      {isOpen && (
        <div
          className="absolute top-full mt-2 end-0 w-36
          bg-white rounded-xl shadow-lg border border-gray-100
          overflow-hidden z-50"
        >
          {languages.map((language) => (
            <button
              key={language.code}
              type="button"
              onClick={() => changeLanguage(language.code)}
              className={`w-full flex items-center justify-between
              px-4 py-3 text-sm cursor-pointer border-none
              ${
                currentLanguage === language.code
                  ? "bg-blue-50 text-[#2196F3] font-bold"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span>{language.label}</span>

              {currentLanguage === language.code && (
                <span>✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageDropdown