
import { authModalConfig } from "@/core/constants/authModalConfig";
import { useAuthModal } from "./AuthModalContext";
import CloseIcon from "@/assets/icons/close-circle.svg";
import { useTranslation } from "react-i18next";

const AuthModal = ({
  children,
  onSubmit,
  onClose,
  isLoading = false,
}) => {
  const { isOpen, step, switchStep } = useAuthModal();
  const { t, i18n } = useTranslation("auth");

  if (!isOpen) return null;

  const config = authModalConfig[step];

  if (!config) {
    console.error("auth modal config not found for step:", step);
    return null;
  }

  const content = t(config.translateKey, {
    returnObjects: true,
  });

  const handleFooterAction = () => {
    if (isLoading) return;

    if (config.footerAction === "login") {
      switchStep("login");
    } else if (config.footerAction === "register") {
      switchStep("register");
    }
  };

  return (
    <div
      dir={i18n.dir()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 sm:p-4 backdrop-blur-sm overflow-y-auto"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isLoading) {
          onClose();
        }
      }}
    >
      <section className="w-full max-w-[480px] max-h-[calc(100dvh-24px)] sm:max-h-[calc(100dvh-32px)] overflow-y-auto min-w-0 flex flex-col gap-5 rounded-2xl sm:rounded-[24px] p-4 sm:p-6 md:p-8 bg-white shadow-xl my-auto">

        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-[#263238] text-xl sm:text-2xl md:text-[32px] font-bold leading-relaxed">
            {content.title}
          </h1>

          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="shrink-0 bg-[#F1F7FF] rounded-xl sm:rounded-[16px] p-2 sm:p-3 disabled:opacity-60"
          >
            <img
              src={CloseIcon}
              alt="close icon"
              className="w-5 h-5 sm:w-6 sm:h-6"
            />
          </button>
        </div>

        {/* Form */}
        <form
          className="w-full min-w-0"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
          }}
        >
          {children}

          <div className="w-full flex justify-center mt-8 sm:mt-12">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto bg-[#2196F3] rounded-full text-white py-3 sm:py-4 px-6 sm:px-14 text-sm sm:text-base disabled:opacity-60 transition"
            >
              {isLoading
                ? "در حال پردازش..."
                : content.buttonText || "تأیید و ورود"}
            </button>
          </div>
        </form>

        
        {config.footerAction && content.footerText && (
          <div className="flex flex-wrap justify-center items-center gap-2 text-center">
            <p className="text-[#c8dee8] text-xs sm:text-sm">
              {content.footerText}
            </p>

            <button
              type="button"
              onClick={handleFooterAction}
              disabled={isLoading}
              className="text-[#2196F3] underline text-xs sm:text-sm disabled:opacity-60"
            >
              {content.footerAction}
            </button>
          </div>
        )}

      </section>
    </div>
  );
};

export default AuthModal