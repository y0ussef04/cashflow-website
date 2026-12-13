"use client";

import React from "react";
import Link from "next/link";
import {
  ExternalLink,
  FileText,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Shield,
} from "lucide-react";
import { CashFlowLogoMark } from "@/components/BrandLogo";
import { GooglePlayBadgeIcon } from "@/components/GooglePlaySection";
import { useLanguage } from "@/components/LanguageProvider";
import { usePathname } from "next/navigation";
import { usePublicCatalog } from "@/components/PublicCatalogProvider";
import { siteConfig } from "@/lib/config";

export function FooterSection() {
  const { lang, t } = useLanguage();
  const path = usePathname();
  const anchor = (hash: string) => path === "/" ? hash : `/${hash}`;
  const { catalog, status } = usePublicCatalog();
  const signedPhone = status === "ready" && typeof catalog?.support.whatsapp_number === "string" && /^\d{8,15}$/.test(catalog.support.whatsapp_number) ? catalog.support.whatsapp_number : null;

  const navLinks = [
    { href: anchor("#top"), label: t.nav.home },
    { href: anchor("#features"), label: t.nav.features },
    { href: anchor("#how-it-works"), label: t.nav.howItWorks },
    { href: anchor("#preview"), label: t.nav.preview },
    { href: anchor("#google-play"), label: lang === "ar" ? "قريباً على Google Play" : "Google Play" },
    { href: anchor("#download"), label: t.nav.downloadCta },
    { href: anchor("#faq"), label: t.nav.faq },
  ];

  const {
    supportPhoneDisplay,
    supportPhoneHref,
    whatsappUrl,
    supportEmail,
    linkedinUrl,
  } = signedPhone ? { ...siteConfig.contact, supportPhoneDisplay: `+${signedPhone}`, supportPhoneHref: `tel:+${signedPhone}`, whatsappUrl: `https://wa.me/${signedPhone}` } : siteConfig.contact;

  return (
    <footer id="support" className="border-t border-cf-border bg-cf-surface">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid gap-7 md:gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <CashFlowLogoMark size={38} variant="light" />
                <div>
                  <div className="font-tabular text-base font-bold text-cf-on-surface">
                    {t.brand.name}
                  </div>
                  <div className="text-xs text-cf-on-surface-variant">
                    {t.brand.subtitle}
                  </div>
                </div>
              </div>
              <p className="mt-3 sm:mt-4 max-w-sm text-xs sm:text-sm leading-relaxed text-cf-on-surface-variant">
                {t.footer.description}
              </p>
              <a
                href={anchor("#google-play")}
                className="cf-transition mt-4 inline-flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-white hover:bg-slate-900"
              >
                <GooglePlayBadgeIcon className="h-5 w-5 shrink-0" />
                <div className="flex flex-col leading-tight">
                  <span className="text-[10px] font-semibold text-emerald-300">
                    {lang === "ar" ? "قريباً على" : "COMING SOON ON"}
                  </span>
                  <span className="font-tabular text-xs font-bold text-white">Google Play</span>
                </div>
              </a>
            </div>

            {/* Navigation Column */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-cf-text-muted">
                {t.footer.navigationTitle}
              </h3>
              <ul className="mt-3 sm:mt-4 grid grid-cols-2 gap-x-4 gap-y-2 md:block md:space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="cf-transition text-sm font-medium text-cf-on-surface-variant hover:text-cf-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Legal Column */}
            <div className="md:col-span-4 space-y-6">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-cf-text-muted">
                  {t.footer.contactTitle}
                </h3>
                <div className="mt-4 space-y-2.5 text-sm">
                  <a
                    href={supportPhoneHref}
                    className="cf-transition flex items-center gap-2 text-cf-on-surface-variant hover:text-cf-primary"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.footer.contactPhoneLabel}:</span>
                    <span dir="ltr" className="font-tabular font-semibold text-cf-on-surface">
                      {supportPhoneDisplay}
                    </span>
                  </a>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cf-transition flex items-center gap-2 text-cf-on-surface-variant hover:text-cf-primary"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.footer.contactWhatsappLabel}</span>
                    <span dir="ltr" className="font-tabular text-xs text-cf-text-muted">
                      ({supportPhoneDisplay})
                    </span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-cf-text-muted" aria-hidden="true" />
                  </a>

                  {supportEmail && (
                    <a
                      href={`mailto:${supportEmail}`}
                      className="cf-transition flex items-center gap-2 text-cf-on-surface-variant hover:text-cf-primary"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span dir="ltr" className="font-tabular">
                        {supportEmail}
                      </span>
                    </a>
                  )}

                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cf-transition flex items-center gap-2 text-cf-on-surface-variant hover:text-cf-primary"
                  >
                    <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.footer.contactLinkedinLabel}</span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-cf-text-muted" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-cf-text-muted">
                  {t.footer.legalTitle}
                </h3>
                <div className="mt-3 flex flex-col items-start gap-2">
                  <Link
                    href="/privacy/"
                    className="cf-transition inline-flex items-center gap-1.5 text-sm font-medium text-cf-on-surface-variant hover:text-cf-primary"
                  >
                    <Shield className="h-4 w-4" aria-hidden="true" />
                    <span>{t.footer.privacyPolicy}</span>
                  </Link>
                  <Link
                    href="/terms/"
                    className="cf-transition inline-flex items-center gap-1.5 text-sm font-medium text-cf-on-surface-variant hover:text-cf-primary"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>{lang === "ar" ? "شروط الاستخدام" : "Terms of Service"}</span>
                  </Link>
                  <p className="text-xs text-cf-text-muted pt-1">
                    {lang === "ar"
                      ? "تنبيه أمني: لن يطلب فريق CashFlow أبداً كلمات المرور أو رموز TOTP أو المفاتيح الخاصة."
                      : "Security notice: CashFlow support will never ask for passwords, TOTP codes, or private keys."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-cf-separator pt-6 text-xs text-cf-text-muted sm:flex-row">
            <p>
              <span className="font-tabular">© {new Date().getFullYear()}</span>{" "}
              {t.footer.copyright}
            </p>
            <p dir="ltr" className="font-tabular">
              com.cashflow.app • v{siteConfig.apk.version}
            </p>
          </div>
        </div>
      </footer>
  );
}
