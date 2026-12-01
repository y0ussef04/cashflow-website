"use client";

import { Check } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { usePublicCatalog } from "@/components/PublicCatalogProvider";

export function PricingSection() {
  const { lang } = useLanguage();
  const { status, catalog, retry } = usePublicCatalog();
  const ar = lang === "ar";
  const plans = catalog?.plans.filter(p => p.is_active === true && p.is_visible === true) ?? [];
  const selling = catalog?.checkout_policy.sales_enabled === true && plans.length > 0;
  const messages = {
    loading: ar ? "جاري التحقق من الباقات الرسمية…" : "Checking official plans…",
    unconfigured: ar ? "الأسعار والباقات متاحة داخل تطبيق CashFlow." : "Plans and prices are available inside the CashFlow app.",
    unavailable: ar ? "تعذر تحميل الباقات. حاول مرة أخرى." : "Could not load plans. Please try again.",
    invalid: ar ? "تعذر التحقق من الباقات الرسمية. الأسعار غير متاحة حالياً." : "Official plans could not be verified. Prices are currently unavailable.",
    expired: ar ? "انتهت صلاحية الباقات المعروضة. حدّث للحصول على الأسعار الحالية." : "The published plans have expired. Refresh for current prices.",
    ready: selling ? (ar ? "الباقات والأسعار الرسمية الحالية" : "Current official plans and prices") : (ar ? "الاشتراكات الجديدة متوقفة مؤقتاً." : "New subscriptions are temporarily paused."),
  };
  return (
    <section id="plans" className="border-t border-cf-border bg-cf-bg py-10 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-lg bg-cf-primary-container px-3 py-1 text-xs font-semibold text-cf-primary">
            {ar ? "الباقات والاشتراكات" : "Plans & Subscriptions"}
          </span>
          <h2 className="mt-3 text-xl font-bold tracking-tight text-cf-on-surface sm:text-3xl">
            {ar ? "الباقات والأسعار" : "Plans and pricing"}
          </h2>
          <p className="mt-2.5 sm:mt-3 text-sm leading-relaxed text-cf-on-surface-variant sm:text-base">
            {ar
              ? "اختر الباقة داخل تطبيق CashFlow. يُثبّت السعر ووسيلة الدفع عند قبول طلب الاشتراك."
              : "Choose your plan in the CashFlow app. The price and payment destination are confirmed when your order is accepted."}
          </p>
        </div>

        <p
          role="status"
          className={
            status === "ready" && selling
              ? "sr-only"
              : "mt-4 sm:mt-6 rounded-xl border border-cf-border bg-cf-surface p-3.5 sm:p-4 text-xs sm:text-sm text-cf-on-surface-variant"
          }
        >
          {messages[status]}
        </p>

        {status === "loading" && (
          <div aria-hidden="true" className="mt-5 sm:mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => (
              <div key={item} className="cf-card flex flex-col p-5 sm:p-6 animate-pulse">
                <div className="h-5 w-1/2 rounded-md bg-cf-surface-low" />
                <div className="mt-4 h-8 w-2/5 rounded-md bg-cf-surface-low" />
                <div className="mt-2 h-4 w-1/4 rounded-md bg-cf-surface-low" />
                <div className="mt-5 space-y-2.5">
                  <div className="h-3.5 w-full rounded bg-cf-surface-low" />
                  <div className="h-3.5 w-5/6 rounded bg-cf-surface-low" />
                  <div className="h-3.5 w-2/3 rounded bg-cf-surface-low" />
                </div>
                <div className="mt-6 h-11 w-full rounded-xl bg-cf-surface-low" />
              </div>
            ))}
          </div>
        )}

        {status === "unconfigured" && (
          <a
            href="#download"
            className="cf-transition mt-4 inline-flex min-h-11 w-full justify-center sm:w-auto items-center rounded-xl bg-cf-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-cf-primary-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cf-primary cursor-pointer"
          >
            {ar ? "حمّل التطبيق لعرض الباقات" : "Download the app to view plans"}
          </a>
        )}

        {["unavailable", "invalid", "expired"].includes(status) && (
          <button
            type="button"
            onClick={retry}
            className="cf-transition mt-3 min-h-11 rounded-xl bg-cf-primary px-5 py-2 text-sm font-semibold text-white hover:bg-cf-primary-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cf-primary cursor-pointer"
          >
            {ar ? "حاول مرة أخرى" : "Try again"}
          </button>
        )}

        {status === "ready" && selling && (
          <div className="mt-6 sm:mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {plans.map(p => {
              const minor = BigInt(String(p.price_minor));
              const price = `${minor / 100n}.${(minor % 100n).toString().padStart(2, "0")}`;
              const benefits = p[ar ? "benefits_ar" : "benefits_en"];
              const description = typeof p[ar ? "description_ar" : "description_en"] === "string"
                ? String(p[ar ? "description_ar" : "description_en"])
                : "";
              return (
                <article key={String(p.plan_code)} className="cf-card cf-transition flex min-w-0 flex-col p-5 sm:p-6 hover:border-cf-primary/40">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base sm:text-lg font-bold text-cf-on-surface">
                      {String(p[ar ? "title_ar" : "title_en"])}
                    </h3>
                    <span className="font-tabular shrink-0 rounded-md bg-cf-surface-low px-2.5 py-1 text-[11px] font-semibold text-cf-text-muted border border-cf-separator">
                      {String(p.duration_days)} {ar ? "يوم" : "days"}
                    </span>
                  </div>
                  <p className="mt-3 sm:mt-4 text-2xl sm:text-3xl font-bold text-cf-primary">
                    <bdi className="font-tabular">{price}</bdi>{" "}
                    <span className="text-sm font-semibold text-cf-on-surface-variant">
                      {ar ? "ج.م" : "EGP"}
                    </span>
                  </p>
                  {description && (
                    <p className="mt-2.5 sm:mt-3 break-words text-xs sm:text-sm leading-relaxed text-cf-on-surface-variant">
                      {description}
                    </p>
                  )}
                  {Array.isArray(benefits) && (
                    <ul className="mt-4 space-y-2 text-xs sm:text-sm text-cf-on-surface-variant">
                      {benefits.filter(b => typeof b === "string").map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-cf-profit" aria-hidden="true" />
                          <span>{String(b)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <a
                    href="#download"
                    className="cf-transition mt-auto pt-5 inline-flex w-full justify-center items-center"
                  >
                    <span className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-cf-primary px-4 text-sm font-semibold text-white hover:bg-cf-primary-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cf-primary">
                      {ar ? "افتح التطبيق للاشتراك" : "Subscribe in the app"}
                    </span>
                  </a>
                </article>
              );
            })}
          </div>
        )}

        {status === "ready" && selling && (
          <p className="mt-4 sm:mt-5 text-xs text-cf-text-muted">
            {ar
              ? "تُطبق أهلية العروض داخل التطبيق عند إنشاء الطلب. التفعيل بعد التحقق من الدفع."
              : "Offer eligibility is checked in the app when an order is created. Activation follows payment verification."}
          </p>
        )}
      </div>
    </section>
  );
}
