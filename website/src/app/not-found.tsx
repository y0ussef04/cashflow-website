"use client";

import React from "react";
import Link from "next/link";
import { CashFlowLogoMark } from "@/components/BrandLogo";
import { useLanguage } from "@/components/LanguageProvider";

export default function NotFound() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cf-bg px-4 text-center">
      <div className="cf-card max-w-md p-8">
        <div className="mx-auto flex justify-center">
          <CashFlowLogoMark size={52} variant="light" />
        </div>
        <p className="font-tabular mt-5 text-sm font-bold text-cf-primary">404</p>
        <h1 className="mt-2 text-xl font-bold text-cf-on-surface">
          {isAr ? "الصفحة غير موجودة" : "Page Not Found"}
        </h1>
        <p className="mt-2 text-sm text-cf-on-surface-variant">
          {isAr
            ? "تعذر العثور على الصفحة المطلوبة. يمكنك العودة إلى الصفحة الرئيسية لـ CashFlow."
            : "The requested page could not be found. You can return to the CashFlow home page."}
        </p>
        <Link
          href="/"
          className="cf-transition mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-cf-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-cf-primary-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cf-primary"
        >
          {isAr ? "العودة للرئيسية" : "Back to Home"}
        </Link>
      </div>
    </main>
  );
}
