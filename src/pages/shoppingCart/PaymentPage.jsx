
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { usePayOrder } from "@/features/courses/useCart";

const PaymentPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const { t, i18n } = useTranslation();

  const isRTL = i18n.dir() === "rtl";

  const payMutation = usePayOrder();

  const numericOrderId = Number(orderId);

  const isValidOrderId =
    Number.isInteger(numericOrderId) && numericOrderId > 0;

  const handlePayment = () => {
    if (!isValidOrderId) return;

    payMutation.mutate(numericOrderId);
  };

  if (!isValidOrderId) {
    return (
      <div
        dir={isRTL ? "rtl" : "ltr"}
        className="min-h-screen flex flex-col justify-center items-center gap-4"
      >
        <p>{t("payment.invalidOrderId")}</p>

        <button
          onClick={() => navigate("/cart")}
          className="rounded-lg bg-[#2196F3] px-6 py-3 text-white"
        >
          {t("payment.backToCart")}
        </button>
      </div>
    );
  }

  if (payMutation.isSuccess) {
    return (
      <div
        dir={isRTL ? "rtl" : "ltr"}
        className="min-h-screen flex flex-col justify-center items-center px-4 text-center"
      >
        <div className="text-5xl text-green-500 mb-5">✓</div>

        <h1 className="text-2xl font-bold text-[#263238] mb-3">
          {t("payment.successTitle")}
        </h1>

        <p className="text-gray-500 mb-3">
          {t("payment.successDescription")}
        </p>

        <p className="text-sm text-gray-500 mb-7">
          {t("payment.orderNumber")}: {numericOrderId}
        </p>

        <button
          onClick={() => navigate("/courses")}
          className="rounded-xl bg-[#2196F3] px-7 py-3 text-white"
        >
          {t("payment.backToCourses")}
        </button>
      </div>
    );
  }

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="min-h-screen bg-[#F7F9FC] flex justify-center items-center px-4"
    >
      <div className="bg-white rounded-2xl shadow-sm p-7 w-full max-w-md">
        <h1 className="text-2xl font-bold text-[#263238] mb-6">
          {t("payment.title")}
        </h1>

        <div className="flex justify-between text-sm mb-6">
          <span className="text-gray-500">
            {t("payment.orderNumber")}
          </span>

          <span className="font-semibold">{numericOrderId}</span>
        </div>

        <p className="text-sm text-gray-500 leading-7 mb-6">
          {t("payment.description")}
        </p>

        {payMutation.isError && (
          <p className="text-sm text-red-500 mb-4">
            {payMutation.error?.response?.data?.message ||
              t("payment.paymentError")}
          </p>
        )}

        <button
          onClick={handlePayment}
          disabled={payMutation.isPending}
          className="w-full rounded-xl bg-[#2196F3] text-white py-3 font-bold disabled:opacity-50"
        >
          {payMutation.isPending
            ? t("payment.processing")
            : t("payment.confirmPayment")}
        </button>
      </div>
    </div>
  );
};

export default PaymentPage