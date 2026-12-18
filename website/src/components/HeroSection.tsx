"use client";

import React from "react";
import {
  CheckCircle2,
  Clock,
  Download,
  ShieldCheck,
  Sparkles,
  WifiOff,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { WalletProviderStrip } from "@/components/BrandLogo";
import { GooglePlayBadgeIcon } from "@/components/GooglePlaySection";
import { PhoneFrame } from "@/components/PhoneFrame";
import { isApkAvailable, siteConfig } from "@/lib/config";

export function HeroSection() {
  const { lang, t } = useLanguage();
  const isAr = lang === "ar";

  return (
    <section
      id="top"
      className="cf-ambient-bg relative overflow-hidden border-b border-cf-separator bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Copy Column — Calm, Focused, High-Contrast Hierarchy */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <a
              href="#google-play"
              className="cf-transition inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-3.5 py-1.5 text-xs font-semibold text-cf-on-primary-container hover:bg-blue-100/70"
            >
              <Sparkles className="h-3.5 w-3.5 text-cf-primary" aria-hidden="true" />
              <span>{t.hero.badge}</span>
              <span className="text-blue-300" aria-hidden="true">•</span>
              <span className="font-bold text-emerald-700">
                {isAr ? "قريباً على Google Play" : "Google Play Soon"}
              </span>
            </a>

            <h1 className="mt-5 text-[1.95rem] leading-[1.24] font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.16]">
              {t.hero.headline}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {t.hero.subheadline}
            </p>

            {/* Focused 2-Action Row */}
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              {isApkAvailable && siteConfig.apk.downloadUrl ? (
                <a
                  href={siteConfig.apk.downloadUrl}
                  download
                  className="cf-btn-primary cf-transition inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-7 py-3.5 text-sm sm:text-base font-bold text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cf-primary"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.primaryCtaAvailable}</span>
                  <span
                    dir="ltr"
                    className="font-tabular rounded-lg bg-white/15 px-2 py-0.5 text-[11px] font-bold"
                  >
                    v{siteConfig.apk.version}
                  </span>
                </a>
              ) : (
                <a
                  href="#download"
                  className="cf-btn-primary cf-transition inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-7 py-3.5 text-sm sm:text-base font-bold text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cf-primary"
                >
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.primaryCtaComingSoon}</span>
                </a>
              )}

              <a
                href="#google-play"
                className="cf-transition inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl border border-slate-800 bg-slate-950 px-5 py-2.5 text-white shadow-sm hover:bg-slate-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cf-primary"
              >
                <GooglePlayBadgeIcon className="h-6 w-6 shrink-0" />
                <div className="flex flex-col text-start leading-tight">
                  <span className="text-[10px] font-semibold text-emerald-300">
                    {isAr ? "قريباً على" : "COMING SOON ON"}
                  </span>
                  <span className="font-tabular text-xs font-bold text-white sm:text-sm">
                    Google Play
                  </span>
                </div>
              </a>
            </div>

            {/* Clean Inline Trust Signals (Replaces 3 Bulky Boxes) */}
            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-slate-600">
              <li className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>{t.hero.trustPoints.android}</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <WifiOff className="h-4 w-4 text-cf-primary shrink-0" aria-hidden="true" />
                <span>{t.hero.trustPoints.offline}</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-cf-primary shrink-0" aria-hidden="true" />
                <span>{t.hero.trustPoints.localData}</span>
              </li>
            </ul>

            {/* Supported Egyptian E-Wallet Providers */}
            <div className="mt-7 pt-6 w-full border-t border-slate-200/80">
              <p className="mb-3 text-xs font-semibold text-slate-500">
                {t.hero.supportedProvidersLabel}
              </p>
              <WalletProviderStrip lang={lang} />
            </div>
          </div>

          {/* Authentic App Preview Column */}
          <div className="lg:col-span-5">
            <div className="cf-hero-gradient relative overflow-hidden rounded-[28px] border border-slate-700/70 p-6 sm:p-8 ring-1 ring-white/10 shadow-2xl shadow-slate-900/20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent"
              />
              <PhoneFrame
                src="/screenshots/dashboard.png"
                alt={t.hero.screenCaption}
                priority
              />
              <p className="mt-4 text-center text-xs font-medium text-slate-300">
                {t.hero.screenCaption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
