"use client";

import React, { useState } from "react";
import {
  ArrowLeftRight,
  BarChart3,
  ChevronDown,
  ClipboardCheck,
  MessageSquareText,
  Percent,
  Receipt,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import type { FeatureItem } from "@/lib/i18n";

function FeatureIcon({ kind }: { kind: FeatureItem["icon"] }) {
  const props = { className: "h-5 w-5", "aria-hidden": true as const };
  switch (kind) {
    case "wallets":
      return <Wallet {...props} />;
    case "transactions":
      return <ArrowLeftRight {...props} />;
    case "commissions":
      return <Percent {...props} />;
    case "reports":
      return <BarChart3 {...props} />;
    case "expenses":
      return <Receipt {...props} />;
    case "closing":
      return <ClipboardCheck {...props} />;
    case "sms":
      return <MessageSquareText {...props} />;
    case "offline":
      return <ShieldCheck {...props} />;
  }
}

function iconAccentClass(kind: FeatureItem["icon"]): string {
  switch (kind) {
    case "sms":
    case "closing":
      return "bg-emerald-50 text-emerald-700 border-emerald-200/70";
    case "commissions":
    case "reports":
      return "bg-sky-50 text-sky-700 border-sky-200/70";
    default:
      return "bg-blue-50 text-cf-primary border-blue-200/70";
  }
}

export function FeaturesSection() {
  const { lang, t } = useLanguage();
  const [showAllMobile, setShowAllMobile] = useState(false);

  return (
    <section id="features" className="py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-blue-50 border border-blue-200/70 px-3.5 py-1 text-xs font-semibold text-cf-primary">
            {t.features.eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            {t.features.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            {t.features.subtitle}
          </p>
        </div>

        <div className="mt-8 sm:mt-12 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.features.items.map((item, idx) => (
            <article
              key={item.id}
              className={`cf-card cf-card-interactive flex-col p-6 ${
                !showAllMobile && idx >= 4 ? "hidden sm:flex" : "flex"
              }`}
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${iconAccentClass(item.icon)}`}
              >
                <FeatureIcon kind={item.icon} />
              </div>

              <h3 className="mt-4 text-base font-bold leading-snug text-slate-950">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        {t.features.items.length > 4 && (
          <div className="mt-5 flex justify-center sm:hidden">
            <button
              type="button"
              onClick={() => setShowAllMobile((v) => !v)}
              aria-expanded={showAllMobile}
              className="cf-transition inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-xs font-semibold text-slate-800 shadow-xs hover:bg-slate-50 cursor-pointer"
            >
              <span>
                {showAllMobile
                  ? lang === "ar"
                    ? "عرض أقل"
                    : "Show less"
                  : lang === "ar"
                    ? `عرض باقي المميزات (${t.features.items.length - 4}+)`
                    : `Show more (${t.features.items.length - 4}+)`}
              </span>
              <ChevronDown
                className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${
                  showAllMobile ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
