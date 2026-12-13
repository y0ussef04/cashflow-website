"use client";

import React from "react";
import {
  ArrowDown,
  Clock,
  Download,
  ShieldCheck,
  Smartphone,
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
      className="cf-ambient-bg relative overflow-hidden border-b border-cf-border/80 bg-cf-surface"
    >
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Copy Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-cf-primary-container/80 px-3.5 py-1.5 text-xs font-semibold text-cf-on-primary-container shadow-xs">
                <span
                  className="h-2 w-2 rounded-full bg-cf-primary"
                  aria-hidden="true"
                />
                <span>{t.hero.badge}</span>
              </div>

              <a
                href="#google-play"
                className="cf-transition inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
              >
                <Sparkles className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>{isAr ? "قريباً على Google Play" : "Coming Soon on Google Play"}</span>
              </a>
            </div>

            <h1 className="mt-5 text-[1.75rem] leading-[1.28] font-extrabold tracking-tight text-cf-on-surface sm:text-4xl lg:text-[2.9rem] lg:leading-[1.18]">
              {t.hero.headline}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-cf-on-surface-variant sm:text-lg">
              {t.hero.subheadline}
            </p>

            {/* Primary Download CTA + Google Play Coming Soon Pill */}
            <div className="mt-7 sm:mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              {isApkAvailable && siteConfig.apk.downloadUrl ? (
                <a
                  href={siteConfig.apk.downloadUrl}
                  download
                  className="cf-btn-primary cf-transition inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl px-7 py-3.5 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cf-primary"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.primaryCtaAvailable}</span>
                  <span dir="ltr" className="font-tabular rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-bold">
                    v{siteConfig.apk.version}
                  </span>
                </a>
              ) : (
                <a
                  href="#download"
                  className="cf-btn-primary cf-transition inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl px-7 py-3.5 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cf-primary"
                >
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.primaryCtaComingSoon}</span>
                </a>
              )}

              <a
                href="#google-play"
                className="cf-transition inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl border border-slate-800 bg-slate-950 px-5 py-2.5 text-white shadow-md shadow-slate-900/15 hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cf-primary"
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

              <a
                href="#features"
                className="cf-transition inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-cf-border bg-white/90 px-5 py-3 text-sm font-semibold text-cf-on-surface hover:bg-cf-surface-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cf-primary"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDown className="h-4 w-4 text-cf-on-surface-variant" aria-hidden="true" />
              </a>
            </div>

            {/* Verified 14-day Free Trial Notice */}
            <p className="mt-4 max-w-xl text-xs font-medium leading-relaxed text-cf-on-surface-variant sm:text-sm">
              {isAr
                ? "جرّب CashFlow مجاناً لمدة 14 يوم على جهازين بكامل المميزات — وكل جهاز له نسخة سحابية مستقلة بكوده."
                : "Try CashFlow free for 14 days on up to 2 devices with full features — including independent per-device cloud backups."}
            </p>

            {/* Verified Trust Strip */}
            <div className="mt-6 sm:mt-8 grid w-full max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
              <div className="cf-card cf-card-interactive flex items-center gap-2.5 px-3.5 py-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cf-primary-container">
                  <WifiOff className="h-4 w-4 text-cf-primary" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-cf-on-surface leading-snug">
                  {t.hero.trustPoints.offline}
                </span>
              </div>
              <div className="cf-card cf-card-interactive flex items-center gap-2.5 px-3.5 py-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cf-primary-container">
                  <Smartphone className="h-4 w-4 text-cf-primary" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-cf-on-surface leading-snug">
                  {t.hero.trustPoints.android}
                </span>
              </div>
              <div className="cf-card cf-card-interactive flex items-center gap-2.5 px-3.5 py-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
                  <ShieldCheck className="h-4 w-4 text-cf-profit" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-cf-on-surface leading-snug">
                  {t.hero.trustPoints.localData}
                </span>
              </div>
            </div>

            {/* Supported Egyptian E-Wallet Providers */}
            <div className="mt-6 pt-5 sm:mt-7 sm:pt-6 w-full border-t border-cf-separator">
              <p className="mb-3 text-xs font-semibold text-cf-text-muted">
                {t.hero.supportedProvidersLabel}
              </p>
              <WalletProviderStrip lang={lang} />
            </div>
          </div>

          {/* Authentic App Preview Column (Deep Cobalt-Slate Luxury Showcase Panel) */}
          <div className="lg:col-span-5">
            <div className="cf-hero-gradient relative overflow-hidden rounded-3xl border border-slate-700/70 p-5 sm:p-8 ring-1 ring-white/10 shadow-2xl shadow-blue-950/25">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/50 to-transparent"
              />
              <PhoneFrame
                src="/screenshots/dashboard.png"
                alt={t.hero.screenCaption}
                priority
              />
              <p className="mt-4 sm:mt-5 text-center text-xs font-medium text-slate-200">
                {t.hero.screenCaption}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold text-sky-200">
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-tabular">
                  v{siteConfig.apk.version}
                </span>
                <span className="rounded-full border border-emerald-400/25 bg-emerald-500/15 px-2.5 py-1 text-emerald-200">
                  {isAr ? "جهازين في التجربة" : "2 Devices Trial"}
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1">
                  {isAr ? "100% أوفلاين" : "Offline-First"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
