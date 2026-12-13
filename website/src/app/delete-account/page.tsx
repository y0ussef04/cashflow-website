"use client";

import Link from "next/link";
import { Trash2, ArrowRight, ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FooterSection } from "@/components/FooterSection";
import { useLanguage } from "@/components/LanguageProvider";
import { siteConfig } from "@/lib/config";

export default function DeleteAccountPage() {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const BackIcon = isAr ? ArrowRight : ArrowLeft;

  return (
    <div className="min-h-screen flex flex-col bg-cf-bg text-cf-on-surface">
      <Navbar />
      <main id="main-content" className="flex-1 mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-cf-primary hover:underline mb-8"
        >
          <BackIcon className="h-4 w-4" aria-hidden="true" />
          <span>{isAr ? "العودة إلى الصفحة الرئيسية" : "Back to Home"}</span>
        </Link>

        <div className="rounded-2xl border border-cf-separator bg-cf-surface p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
              <Trash2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">
                {isAr ? "حذف الحساب وبياناته — CashFlow" : "Delete Account & Data — CashFlow"}
              </h1>
              <p className="text-sm text-cf-on-surface-variant">
                {isAr
                  ? "إرشادات الحذف النهائي لحسابك السحابي ونسختك الاحتياطية"
                  : "Instructions to permanently delete your cloud account and backup data"}
              </p>
            </div>
          </div>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">
              {isAr ? "1. الحذف الفوري من داخل التطبيق" : "1. Instant In-App Deletion"}
            </h2>
            <p className="text-sm leading-relaxed text-cf-on-surface-variant">
              {isAr
                ? "افتح تطبيق CashFlow ← الإعدادات ← «حسابي والنسخ السحابي» ← اضغط «حذف الحساب نهائياً» وأكّد الطلب. يتم حذف الحساب وجميع بياناته السحابية فوراً."
                : "Open CashFlow → Settings → Account & Cloud Backup → tap \"Delete Account Permanently\" and confirm. Your account and cloud data are deleted immediately."}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">
              {isAr ? "2. البيانات التي يتم حذفها نهائياً" : "2. Data Permanently Deleted"}
            </h2>
            <ul className="list-disc ps-5 text-sm space-y-1 text-cf-on-surface-variant">
              <li>
                {isAr
                  ? "بيانات الحساب (البريد الإلكتروني والاسم ومعرّف المستخدم)."
                  : "Account credentials and profile (email address, display name, user ID)."}
              </li>
              <li>
                {isAr
                  ? "ملف النسخة الاحتياطية السحابية (.cashflowbak) وبياناته الوصفية."
                  : "Cloud backup archive (.cashflowbak) and its metadata."}
              </li>
              <li>
                {isAr
                  ? "سجل الأجهزة المربوطة بالحساب وبيانات الترخيص المرتبطة به."
                  : "Linked device records and associated account license metadata."}
              </li>
            </ul>
            <p className="text-xs text-cf-on-surface-variant pt-1">
              {isAr
                ? "ملاحظة: البيانات المخزنة محلياً على هاتفك فقط تبقى على جهازك حتى تقوم بحذف التطبيق أو مسح بياناته من إعدادات أندرويد."
                : "Note: Local financial records stored strictly on your device remain on-device until you clear app data or uninstall CashFlow."}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">
              {isAr ? "3. طلب الحذف بدون تثبيت التطبيق" : "3. Request Deletion Without the App"}
            </h2>
            <p className="text-sm leading-relaxed text-cf-on-surface-variant">
              {isAr
                ? "إذا لم يعد التطبيق مثبتاً على جهازك، يمكنك مراسلة الدعم الفني من البريد الإلكتروني المسجّل لدينا لطلب حذف الحساب خلال 48 ساعة:"
                : "If you no longer have the app installed, contact our support team from your registered email address and we will permanently delete your account within 48 hours:"}
            </p>
            <p className="text-sm font-semibold text-cf-primary">{siteConfig.contact.supportEmail}</p>
          </section>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
