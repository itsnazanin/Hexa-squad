import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function ForgotPasswordModal({
  open,
  onOpenChange,
  phone,
  setPhone,
  onSubmit,
  isLoading,
  error,
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl" className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">ورود با کد تایید</DialogTitle>
          <DialogDescription className="text-center pt-4">
            شماره موبایلی که با آن در سایت ثبت‌نام کرده‌اید را وارد کنید.
            کد تأیید برای شما ارسال می‌شود.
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
            placeholder="شماره موبایل"
            autoComplete="tel"
            required
            className="w-full rounded-full border border-[#CFD8DC] bg-white px-5 py-4 outline-[#2196F3]"
          />

          {error && (
            <p className="text-sm text-red-500" role="alert">
              {error}
            </p>
          )}

          <DialogFooter className="flex gap-6 w-full justify-center text-center ml-[55px]">
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded-full border px-5 py-3"
              disabled={isLoading}
            >
              انصراف
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="rounded-full bg-[#2196F3] px-5 py-3 text-white disabled:opacity-50"
            >
              {isLoading ? "در حال ارسال..." : "ارسال کد تأیید"}
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default ForgotPasswordModal;