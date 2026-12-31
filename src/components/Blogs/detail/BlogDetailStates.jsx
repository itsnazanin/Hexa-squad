import { useTranslation } from "react-i18next";

function BlogDetailStates({ type, isRTL, message }) {
  const { t } = useTranslation();

  const messages = {
    loading: t("blogDetail.loading"),
    error: `${t("blogDetail.error")}${message ? ` ${message}` : ""}`,
    notFound: t("blogDetail.notFound"),
    noTranslation: t("blogDetail.noTranslation"),
  };

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="flex min-h-[400px] items-center justify-center px-4 text-center"
    >
      <p className={type === "error" ? "text-red-500" : "text-gray-500"}>
        {messages[type]}
      </p>
    </div>
  );
}

export default BlogDetailStates