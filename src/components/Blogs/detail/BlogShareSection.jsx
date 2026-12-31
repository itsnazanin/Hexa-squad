import share from "@/assets/icons/share.svg";

import Twitter from "@/assets/icons/Twitter";
import Facebook from "@/assets/icons/Facebook";
import Instagram from "@/assets/icons/Instagram";

import { useTranslation } from "react-i18next";

function BlogShareSection({ articleUrl, articleTitle }) {
  const { t } = useTranslation();

  const encodedUrl = encodeURIComponent(articleUrl);
  const encodedTitle = encodeURIComponent(articleTitle);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      alert(t("blogDetail.linkCopied"));
    } catch {
      alert(t("blogDetail.copyFailed"));
    }
  };

  return (
    <div className="mx-auto mb-8 mt-8 flex w-full max-w-3xl flex-col gap-4 rounded-2xl bg-[#ECEFF1] px-4 py-4 sm:mb-10 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
      <span className="flex items-center gap-2">
        <img src={share} alt={t("blogDetail.shareIconAlt")} />
        <p className="font-bold text-[#263238]">
          {t("blogDetail.share")}
        </p>
      </span>

      <div className="flex items-center gap-3">
        <a
          href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("blogDetail.shareTwitter")}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B0BEC5] transition-colors hover:bg-[#2196F3]"
        >
          <Twitter className="text-white" />
        </a>

        <a
          href={`https://www.facebook.com/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("blogDetail.shareFacebook")}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B0BEC5] transition-colors hover:bg-[#2196F3]"
        >
          <Facebook className="text-white" />
        </a>

        <button
          type="button"
          onClick={handleCopyLink}
          aria-label={t("blogDetail.copyLink")}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B0BEC5] transition-colors hover:bg-[#2196F3]"
        >
          <Instagram className="text-white" />
        </button>
      </div>
    </div>
  );
}

export default BlogShareSection