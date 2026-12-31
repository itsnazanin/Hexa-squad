export const formatBlogDate = (date, language = "FA") => {
  if (!date) return "";

  return new Intl.DateTimeFormat(
    language === "FA" ? "fa-IR" : "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  ).format(new Date(date));
};