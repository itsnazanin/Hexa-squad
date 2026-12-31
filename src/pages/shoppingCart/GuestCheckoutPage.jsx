
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { guestCheckoutApi } from "@/core/services/api/cart.api";
import { getGuestCart } from "@/features/cart/utils/guestCart";

const GuestCheckoutPage = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const isRTL = i18n.dir() === "rtl";

  const [formData, setFormData] = useState({
    guestName: "",
    guestPhone: "",
    guestEmail: "",
  });

  const guestCart = getGuestCart();
  const courseIds = guestCart.map((item) => item.courseId);

  const checkoutMutation = useMutation({
    mutationFn: guestCheckoutApi,

    onSuccess: (data) => {
      const { order, guestCheckoutToken } = data;

      sessionStorage.setItem(
        `guest-checkout-${order.id}`,
        guestCheckoutToken
      );

      sessionStorage.setItem("guest-order-id", String(order.id));

      navigate("/guest-payment");
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (courseIds.length === 0) {
      return;
    }

    checkoutMutation.mutate({
      ...formData,
      guestEmail: formData.guestEmail || undefined,
      courseIds,
    });
  };

  if (guestCart.length === 0) {
    return (
      <div
        dir={isRTL ? "rtl" : "ltr"}
        className="container mx-auto mt-20 py-20 text-center"
      >
        <p>{t("guestCheckout.emptyCart")}</p>

        <button
          onClick={() => navigate("/courses")}
          className="mt-4 rounded-lg bg-primary px-6 py-3 text-white"
        >
          {t("guestCheckout.browseCourses")}
        </button>
      </div>
    );
  }

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="container mx-auto max-w-2xl mt-20 px-4 py-16"
    >
      <h1 className="mb-3 text-2xl font-bold">
        {t("guestCheckout.title")}
      </h1>

      <p className="mb-8 text-gray-500">
        {t("guestCheckout.description")}
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label htmlFor="guestName" className="mb-2 block">
            {t("guestCheckout.fullName")}
          </label>

          <input
            id="guestName"
            type="text"
            name="guestName"
            value={formData.guestName}
            onChange={handleChange}
            required
            minLength={2}
            maxLength={100}
            placeholder={t("guestCheckout.fullNamePlaceholder")}
            className="w-full rounded-lg border p-3 outline-none"
          />
        </div>

        <div>
          <label htmlFor="guestPhone" className="mb-2 block">
            {t("guestCheckout.phone")}
          </label>

          <input
            id="guestPhone"
            type="tel"
            name="guestPhone"
            value={formData.guestPhone}
            onChange={handleChange}
            required
            pattern="09[0-9]{9}"
            placeholder="09123456789"
            className="w-full rounded-lg border p-3 outline-none"
          />
        </div>

        <div>
          <label htmlFor="guestEmail" className="mb-2 block">
            {t("guestCheckout.email")}
          </label>

          <input
            id="guestEmail"
            type="email"
            name="guestEmail"
            value={formData.guestEmail}
            onChange={handleChange}
            placeholder="example@gmail.com"
            className="w-full rounded-lg border p-3 outline-none"
          />
        </div>

        {checkoutMutation.isError && (
          <p className="text-sm text-red-500">
            {checkoutMutation.error?.response?.data?.message ||
              t("guestCheckout.checkoutError")}
          </p>
        )}

        <button
          type="submit"
          disabled={checkoutMutation.isPending}
          className="w-full rounded-lg bg-primary p-3 text-white disabled:opacity-50"
        >
          {checkoutMutation.isPending
            ? t("guestCheckout.submitting")
            : t("guestCheckout.continuePayment")}
        </button>

      </form>
    </div>
  );
};

export default GuestCheckoutPage