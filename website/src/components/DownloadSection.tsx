"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  Info,
  MessageCircle,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { isApkAvailable, siteConfig } from "@/lib/config";

function formatReleaseDate(iso: string | null, lang: "ar" | "en"): string | null {
  if (!iso) return null;
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return null;
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-EG-u-nu-latn" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(ms));
}

export function DownloadSection() {
  const { lang, t } = useLanguage();
  const isAr = lang === "ar";
  const { apk } = siteConfig;
  const [guidesOpen, setGuidesOpen] = useState(false);

  const formattedDate = formatReleaseDate(apk.updatedAt, lang);
  const releaseNotes =
    isAr
      ? apk.releaseNotesAr || apk.releaseNotesEn
      : apk.releaseNotesEn || apk.releaseNotesAr;

  const quickSpecs = [
    { label: t.download.metaLabels.version, value: `v${apk.version}`, isLtr: true },
    { label: t.download.metaLabels.size, value: apk.fileSize ?? t.download.metaPending, isLtr: Boolean(apk.fileSize) },
    { label: t.download.metaLabels.compatibility, value: t.download.compatibilityValue, isLtr: false },
    ...(formattedDate
      ? [{ label: t.download.metaLabels.updatedAt, value: formattedDate, isLtr: false }]
      : []),
  ];

  return (
    <section
      id="download"
      className="cf-hero-gradient border-y border-slate-800 py-14 text-white sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-slate-700/70 bg-slate-950/75 p-6 sm:p-10 backdrop-blur-xl shadow-2xl shadow-slate-950/40">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent"
          />

          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {t.download.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              {isAr
                ? "حمّل النسخة الرسمية الموقّعة وابدأ تجربتك المجانية لمدة 14 يوم على جهازين فوراً."
                : "Download the signed official Android release and start your 14-day free trial across 2 devices."}
            </p>
          </div>

          {!isApkAvailable && (
            <div className="mt-5 rounded-2xl border border-amber-400/30 bg-slate-900/80 p-4">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-bold text-white">{t.download.comingSoonHeading}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{t.download.comingSoonBody}</p>
                </div>
              </div>
            </div>
          )}

          {/* Primary Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            {isApkAvailable && apk.downloadUrl ? (
              <a
                href={apk.downloadUrl}
                download={`CashFlow-v${apk.version}.apk`}
                className="cf-btn-primary cf-transition inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-2xl px-8 py-3.5 text-sm sm:text-base font-bold text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                <span>{t.download.downloadButton}</span>
                <span dir="ltr" className="font-tabular rounded-lg bg-white/15 px-2 py-0.5 text-xs font-bold">
                  v{apk.version}
                </span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex min-h-[54px] cursor-not-allowed items-center justify-center gap-2.5 rounded-2xl border border-slate-700 bg-slate-900 px-8 py-3.5 text-sm sm:text-base font-semibold text-slate-400"
              >
                <Clock className="h-5 w-5 text-amber-400" aria-hidden="true" />
                <span>{t.download.comingSoonButton}</span>
              </button>
            )}

            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cf-transition inline-flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.07] px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/[0.12] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>{isAr ? "تواصل عبر واتساب" : "WhatsApp Support"}</span>
            </a>
          </div>

          {/* Clean Compact Specs Row */}
          <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {quickSpecs.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3"
              >
                <dt className="text-[11px] font-medium text-slate-400">{item.label}</dt>
                <dd
                  dir={item.isLtr ? "ltr" : undefined}
                  className={`mt-1 text-sm font-bold text-white ${item.isLtr ? "font-tabular inline-block" : ""}`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          {releaseNotes && (
            <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.07] p-4 sm:p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <h3>{t.download.releaseNotesHeading}</h3>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-200">
                {releaseNotes}
              </p>
            </div>
          )}

          {/* Optional Update Guide Accordion */}
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setGuidesOpen((v) => !v)}
              aria-expanded={guidesOpen}
              className="cf-transition flex w-full items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-start text-xs sm:text-sm font-semibold text-slate-200 hover:bg-white/[0.07] cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>{t.download.updateGuideHeading}</span>
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${guidesOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            {guidesOpen && (
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                  <ol className="space-y-2 text-xs leading-relaxed text-slate-300 list-decimal ps-4">
                    {t.download.updateGuideSteps.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs font-bold text-white">
                    <Wrench className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    <span>{t.download.troubleshootingHeading}</span>
                  </div>
                  <ul className="space-y-2 text-xs leading-relaxed text-slate-300 list-disc ps-4">
                    {t.download.troubleshootingItems.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
