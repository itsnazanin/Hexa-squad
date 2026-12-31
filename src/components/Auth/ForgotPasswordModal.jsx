
import { useTranslation } from "react-i18next";

import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

function ForgotPasswordModal({
  open,
  onOpenChange,
  phone,
  setPhone,
  onSubmit,
  isLoading,
  error,
}) {
  const { t, i18n } = useTranslation();

  const isFa = i18n.resolvedLanguage === "fa";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir={isFa ? "rtl" : "ltr"}
        className="sm:max-w-md"
      >
        <DialogHeader>
          <DialogTitle className="text-center">
            {t("common.forgetPassword.title")}
          </DialogTitle>

          <DialogDescription className="text-center pt-4">
            {t("common.forgetPassword.description")}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
          }}
          className="flex flex-col gap-4"
        >
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder={t("common.forgetPassword.phonePlaceholder")}
            autoComplete="tel"
            required
            className="w-full rounded-full border border-[#CFD8DC] bg-white px-5 py-4 outline-[#2196F3]"
          />

          {error && (
            <p className="text-sm text-red-500" role="alert">
              {error}
            </p>
          )}

          <DialogFooter className="flex gap-5 items-center w-full justify-center text-center">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded-full border px-5 py-3"
              disabled={isLoading}
            >
              {t("common.forgetPassword.cancel")}
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="rounded-full bg-[#2196F3] px-5 py-3 text-white disabled:opacity-50"
            >
              {isLoading
                ? t("common.forgetPassword.loading")
                : t("common.forgetPassword.submit")}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default ForgotPasswordModal