"use client";

import React from "react";
import { Cloud, Download, MessageCircle, ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { isApkAvailable, siteConfig } from "@/lib/config";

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

  const highlights = isAr
    ? [
        {
          icon: ShieldCheck,
          title: "نفس التطبيق الرسمي على المتجر",
          desc: "تطبيق CashFlow الآن في المرحلة الأخيرة للرفع على Google Play Store بتحديثات تلقائية وحماية Play Protect.",
        },
        {
          icon: Cloud,
          title: "حسابك وبياناتك مكملين معاك",
          desc: "سجّل دخولك الآن في النسخة المباشرة، وكل جهاز له نسخة سحابية مستقلة بكوده تتنقل معاك لنسخة المتجر بسهولة.",
        },
        {
          icon: Smartphone,
          title: "ابدأ التجربة فوراً على جهازين",
          desc: "فترة تجربة مجانية 14 يوم مفتوح لك فيها جهازين على نفس الحساب — حمل النسخة المباشرة الرسمية بدون انتظار.",
        },
      ]
    : [
        {
          icon: ShieldCheck,
          title: "Official Google Play Release",
          desc: "CashFlow is in its final submission stage for Google Play Store with automatic updates and Play Protect verification.",
        },
        {
          icon: Cloud,
          title: "Seamless Account Continuity",
          desc: "Start with the official direct build today — per-device cloud backups carry over effortlessly when Google Play goes live.",
        },
        {
          icon: Smartphone,
          title: "14-Day Free Trial on 2 Devices",
          desc: "Try CashFlow immediately on up to 2 devices under the same account without waiting for the store rollout.",
        },
      ];

  return (
    <section id="google-play" className="py-12 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="cf-play-surface relative overflow-hidden rounded-3xl border border-slate-700/70 p-6 sm:p-10 lg:p-14 text-white shadow-2xl shadow-slate-950/25">
          {/* Subtle top luminous hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
          />

          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Copy & Badges */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-200">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <Sparkles className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                <span>
                  {isAr ? "قريباً رسمياً على متجر Google Play" : "Launching Soon on Google Play Store"}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl sm:leading-[1.2]">
                {isAr
                  ? "كاش فلو قريباً على Google Play — وابدأ شغلك من النهارده"
                  : "CashFlow is Coming Soon to Google Play — Start Today"}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {isAr
                  ? "نستعد حالياً لإطلاق CashFlow رسمياً على متجر Google Play. وحتى تفعيل رابط المتجر، يمكنك تحميل الإصدار الرسمي الموقّع مباشرةً والبدء فوراً بتجربة مجانية كاملة لمدة 14 يوم على جهازين."
                  : "We are finalizing the official Google Play Store launch for CashFlow. Until the Play Store listing goes live, download the signed official Android release directly and enjoy a full 14-day free trial across 2 devices."}
              </p>

              {/* Action Row: Google Play Coming Soon Pill + Direct Download + WhatsApp Notify */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div
                  className="inline-flex min-h-[52px] items-center gap-3 rounded-2xl border border-white/15 bg-black/45 px-5 py-2.5 backdrop-blur-md"
                  role="status"
                >
                  <GooglePlayBadgeIcon className="h-7 w-7 shrink-0" />
                  <div className="flex flex-col text-start leading-tight">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                      {isAr ? "قريباً على" : "COMING SOON ON"}
                    </span>
                    <span className="font-tabular text-sm font-bold text-white sm:text-base">
                      Google Play
                    </span>
                  </div>
                </div>

                {isApkAvailable && siteConfig.apk.downloadUrl && (
                  <a
                    href="#download"
                    className="cf-btn-primary cf-transition inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {isAr
                        ? `حمّل النسخة المباشرة (v${siteConfig.apk.version})`
                        : `Download Direct APK (v${siteConfig.apk.version})`}
                    </span>
                  </a>
                )}

                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cf-transition inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                  <span>{isAr ? "تواصل معنا عبر واتساب" : "Contact via WhatsApp"}</span>
                </a>
              </div>
            </div>

            {/* 3-Pillar Glass Cards */}
            <div className="lg:col-span-5 grid gap-3">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-md transition-colors hover:border-white/20 hover:bg-white/[0.09]"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 border border-blue-400/25 text-sky-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-white">{item.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
