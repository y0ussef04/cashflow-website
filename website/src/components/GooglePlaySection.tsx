"use client";

import React from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export function GooglePlayBadgeIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3.61 1.814L13.793 12 3.61 22.186a1.52 1.52 0 0 1-.61-1.225V3.039c0-.508.248-.957.61-1.225Z"
        fill="#32BBFF"
      />
      <path
        d="M17.27 8.523L13.793 12l3.477 3.477 3.927-2.244c.727-.416.727-1.466 0-1.882l-3.927-2.828Z"
        fill="#FFCE00"
      />
      <path
        d="M3.61 1.814A1.51 1.51 0 0 1 5.19 1.67l12.08 6.853L13.793 12 3.61 1.814Z"
        fill="#32D74B"
      />
      <path
        d="M13.793 12l3.477 3.477L5.19 22.33a1.51 1.51 0 0 1-1.58-.144L13.793 12Z"
        fill="#F04E45"
      />
    </svg>
  );
}

export function GooglePlaySection() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";

  const bullets = isAr
    ? [
        "نفس التطبيق الرسمي على المتجر",
        "نسختك السحابية تنتقل معك بسهولة",
        "تجربة 14 يوم مجاناً على جهازين من الآن",
      ]
    : [
        "Official Play Store release",
        "Seamless cloud backup transfer",
        "14-day free trial on 2 devices today",
      ];

  return (
    <section id="google-play" className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="cf-card relative overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                <Sparkles className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>{isAr ? "قريباً على Google Play" : "Coming Soon on Google Play"}</span>
              </div>

              <h2 className="mt-3 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
                {isAr
                  ? "ابدأ شغلك اليوم — وحسابك مكمل معاك على Google Play"
                  : "Start Today — Your Account Carries Over to Google Play"}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {isAr
                  ? "نجهّز حالياً لإطلاق التطبيق رسمياً على متجر جوجل بلاي. وحتى ظهوره، يمكنك تحميل النسخة الرسمية بالأسفل والبدء فوراً بدون انتظار."
                  : "We are finalizing our Google Play launch. Download the signed official release below and start immediately without waiting."}
              </p>

              <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-slate-700">
                {bullets.map((b) => (
                  <li key={b} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="inline-flex shrink-0 items-center gap-3 self-start lg:self-center rounded-2xl border border-slate-800 bg-slate-950 px-5 py-3.5 text-white shadow-lg shadow-slate-900/15"
              role="status"
            >
              <GooglePlayBadgeIcon className="h-7 w-7 shrink-0" />
              <div className="flex flex-col text-start leading-tight">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  {isAr ? "قريباً على" : "COMING SOON ON"}
                </span>
                <span className="font-tabular text-base font-bold text-white">
                  Google Play
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
