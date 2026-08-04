"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreditCard, QrCode, Landmark, Truck, Zap } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ProductVisual } from "@/components/site/product-visual";
import { useCart } from "@/context/cart-context";
import { formatTHB, cn } from "@/lib/utils";
import { productName } from "@/lib/products";
import { checkoutSchema, CheckoutFormData, provinces } from "@/lib/checkout-schema";
import { setPendingOrder } from "@/lib/order-storage";
import { t } from "@/lib/ui";

const FREE_SHIPPING_THRESHOLD = 1000;

export default function CheckoutPage() {
  const locale = useLocale();
  const router = useRouter();
  const { lines, subtotal, discount, coupon } = useCart();

  const DELIVERY_OPTIONS = [
    { value: "standard", label: t(locale, "checkout", "standardDelivery"), desc: t(locale, "checkout", "standardDesc"), price: 0, icon: Truck },
    { value: "express", label: t(locale, "checkout", "expressDelivery"), desc: t(locale, "checkout", "expressDesc"), price: 90, icon: Zap },
  ] as const;

  const PAYMENT_OPTIONS = [
    { value: "card", label: t(locale, "checkout", "payCard"), icon: CreditCard },
    { value: "qr", label: t(locale, "checkout", "payQr"), icon: QrCode },
    { value: "transfer", label: t(locale, "checkout", "payTransfer"), icon: Landmark },
  ] as const;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { deliveryMethod: "standard", paymentMethod: "card" },
  });

  const deliveryMethod = watch("deliveryMethod");
  const paymentMethod = watch("paymentMethod");

  const baseShipping = subtotal - discount >= FREE_SHIPPING_THRESHOLD ? 0 : 50;
  const shipping = baseShipping + (deliveryMethod === "express" ? 90 : 0);
  const total = subtotal - discount + shipping;

  const onSubmit = (data: CheckoutFormData) => {
    if (lines.length === 0) return;
    setPendingOrder({
      customer: data,
      items: lines.map((l) => ({ productId: l.product.id, name: l.product.name, price: l.product.price, quantity: l.quantity })),
      subtotal,
      discount,
      shipping,
      total,
      coupon,
    });
    router.push("/payment");
  };

  if (lines.length === 0) {
    return (
      <div className="container-page py-24 text-center">
        <p className="text-lg font-medium text-ink-900">{t(locale, "checkout", "emptyCart")}</p>
        <p className="mt-2 text-sm text-ink-500">{t(locale, "checkout", "emptyCartSubtitle")}</p>
        <Button className="mt-6" onClick={() => router.push("/products")}>{t(locale, "common", "shopNow")}</Button>
      </div>
    );
  }

  return (
    <div className="container-page py-12 lg:py-16">
      <Breadcrumb items={[{ label: t(locale, "common", "home"), href: "/" }, { label: t(locale, "cart", "title"), href: "/cart" }, { label: t(locale, "common", "checkout") }]} />
      <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">{t(locale, "checkout", "title")}</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-10">
          <section>
            <h2 className="text-lg font-semibold text-ink-900">{t(locale, "checkout", "customerInfo")}</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="fullName">{t(locale, "checkout", "fullName")}</Label>
                <Input id="fullName" {...register("fullName")} placeholder={t(locale, "checkout", "fullNamePlaceholder")} />
                {errors.fullName && <p className="mt-1.5 text-xs text-error">{errors.fullName.message}</p>}
              </div>
              <div>
                <Label htmlFor="phone">{t(locale, "checkout", "phone")}</Label>
                <Input id="phone" {...register("phone")} placeholder="0812345678" />
                {errors.phone && <p className="mt-1.5 text-xs text-error">{errors.phone.message}</p>}
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="email">{t(locale, "checkout", "email")}</Label>
                <Input id="email" type="email" {...register("email")} placeholder="you@example.com" />
                {errors.email && <p className="mt-1.5 text-xs text-error">{errors.email.message}</p>}
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink-900">{t(locale, "checkout", "shippingAddress")}</h2>
            <div className="mt-5 grid grid-cols-1 gap-5">
              <div>
                <Label htmlFor="address">{t(locale, "checkout", "address")}</Label>
                <Textarea id="address" rows={3} {...register("address")} placeholder={t(locale, "checkout", "addressPlaceholder")} />
                {errors.address && <p className="mt-1.5 text-xs text-error">{errors.address.message}</p>}
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="province">{t(locale, "checkout", "province")}</Label>
                  <Select id="province" {...register("province")} defaultValue="">
                    <option value="" disabled>{t(locale, "checkout", "selectProvince")}</option>
                    {provinces.map((p) => <option key={p} value={p}>{p}</option>)}
                  </Select>
                  {errors.province && <p className="mt-1.5 text-xs text-error">{errors.province.message}</p>}
                </div>
                <div>
                  <Label htmlFor="postalCode">{t(locale, "checkout", "postalCode")}</Label>
                  <Input id="postalCode" {...register("postalCode")} placeholder="10110" />
                  {errors.postalCode && <p className="mt-1.5 text-xs text-error">{errors.postalCode.message}</p>}
                </div>
              </div>
              <div>
                <Label htmlFor="note">{t(locale, "checkout", "noteLabel")}</Label>
                <Textarea id="note" rows={2} {...register("note")} placeholder={t(locale, "checkout", "notePlaceholder")} />
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink-900">{t(locale, "checkout", "deliveryMethod")}</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {DELIVERY_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={cn(
                    "focus-ring flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors",
                    deliveryMethod === opt.value ? "border-brand-600 bg-brand-50/50" : "border-border hover:border-ink-300"
                  )}
                >
                  <input type="radio" value={opt.value} {...register("deliveryMethod")} className="sr-only" />
                  <opt.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-ink-900">{opt.label}</span>
                      <span className="text-sm text-ink-600">{opt.price === 0 ? t(locale, "checkout", "includedInShipping") : `+${formatTHB(opt.price)}`}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-ink-500">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink-900">{t(locale, "checkout", "paymentMethod")}</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PAYMENT_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={cn(
                    "focus-ring flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-5 text-center transition-colors",
                    paymentMethod === opt.value ? "border-brand-600 bg-brand-50/50" : "border-border hover:border-ink-300"
                  )}
                >
                  <input type="radio" value={opt.value} {...register("paymentMethod")} className="sr-only" />
                  <opt.icon className="h-6 w-6 text-brand-600" />
                  <span className="text-xs font-medium text-ink-900">{opt.label}</span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-ink-400">{t(locale, "checkout", "simulatedNote")}</p>
          </section>
        </div>

        <div className="h-fit rounded-2xl border border-border bg-surface-muted/60 p-6">
          <h2 className="text-lg font-semibold text-ink-900">{t(locale, "checkout", "orderSummary")}</h2>
          <div className="mt-5 max-h-64 space-y-4 overflow-y-auto pr-1">
            {lines.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-3">
                <div className="w-14 shrink-0">
                  <ProductVisual icon={product.icon} image={product.image} alt={productName(product, locale)} category={product.categorySlug} />
                </div>
                <div className="flex-1">
                  <p className="line-clamp-2 text-xs font-medium text-ink-900">{productName(product, locale)}</p>
                  <p className="mt-1 text-xs text-ink-400">x{quantity}</p>
                </div>
                <p className="shrink-0 text-xs font-medium text-ink-900">{formatTHB(product.price * quantity)}</p>
              </div>
            ))}
          </div>

          <dl className="mt-5 space-y-3 border-t border-border pt-5 text-sm">
            <div className="flex justify-between text-ink-600"><dt>{t(locale, "checkout", "subtotal")}</dt><dd>{formatTHB(subtotal)}</dd></div>
            {discount > 0 && <div className="flex justify-between text-brand-700"><dt>{t(locale, "checkout", "discount")}</dt><dd>-{formatTHB(discount)}</dd></div>}
            <div className="flex justify-between text-ink-600"><dt>{t(locale, "checkout", "shipping")}</dt><dd>{shipping === 0 ? t(locale, "common", "free") : formatTHB(shipping)}</dd></div>
          </dl>
          <div className="mt-5 flex justify-between border-t border-border pt-5">
            <span className="text-base font-semibold text-ink-900">{t(locale, "checkout", "grandTotal")}</span>
            <span className="text-xl font-semibold text-ink-900">{formatTHB(total)}</span>
          </div>

          <Button type="submit" size="lg" className="mt-6 w-full" loading={isSubmitting}>
            {t(locale, "checkout", "confirmOrder")}
          </Button>
        </div>
      </form>
    </div>
  );
}
