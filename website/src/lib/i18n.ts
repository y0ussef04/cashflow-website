export type Language = "ar" | "en";

export interface FeatureItem {
  id: string;
  icon: "wallets" | "transactions" | "commissions" | "reports" | "expenses" | "closing" | "sms" | "offline";
  title: string;
  description: string;
  badge: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
  screenId: string;
}

export interface PreviewScreen {
  id: string;
  src: string;
  title: string;
  caption: string;
  tag: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TranslationContent {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    name: string;
    subtitle: string;
    logoAlt: string;
  };
  nav: {
    home: string;
    features: string;
    howItWorks: string;
    preview: string;
    faq: string;
    downloadCta: string;
    comingSoonCta: string;
    switchLanguageLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    primaryCtaAvailable: string;
    primaryCtaComingSoon: string;
    secondaryCta: string;
    supportedProvidersLabel: string;
    trustPoints: {
      offline: string;
      android: string;
      localData: string;
    };
    screenCaption: string;
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FeatureItem[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: WorkflowStep[];
  };
  preview: {
    eyebrow: string;
    title: string;
    subtitle: string;
    note: string;
    screens: PreviewScreen[];
  };
  download: {
    title: string;
    subtitle: string;
    trialNotice: string;
    comingSoonHeading: string;
    comingSoonBody: string;
    downloadButton: string;
    comingSoonButton: string;
    compatibilityValue: string;
    metaLabels: {
      version: string;
      size: string;
      updatedAt: string;
      compatibility: string;
      minSupported: string;
    };
    metaPending: string;
    releaseNotesHeading: string;
    updateGuideHeading: string;
    updateGuideSteps: string[];
    troubleshootingHeading: string;
    troubleshootingItems: string[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  developer: {
    eyebrow: string;
    name: string;
    role: string;
    education: string;
    linkedinLabel: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
    contactTitle: string;
    legalTitle: string;
    contactPhoneLabel: string;
    contactEmailLabel: string;
    contactWhatsappLabel: string;
    contactLinkedinLabel: string;
    privacyPolicy: string;
    copyright: string;
  };
  privacyModal: {
    title: string;
    lastUpdated: string;
    close: string;
    sections: {
      heading: string;
      body: string;
    }[];
  };
}

export const translations: Record<Language, TranslationContent> = {
  ar: {
    meta: {
      title: "CashFlow — إدارة المحافظ الإلكترونية والعمولات لمكاتب الكاش",
      description:
        "تطبيق أندرويد متخصص لإدارة معاملات المحافظ الإلكترونية (فودافون كاش، أورنج كاش، إي آند كاش، وي باي)، حساب العمولات، متابعة الأرباح، والتقفيل اليومي.",
    },
    brand: {
      name: "CashFlow",
      subtitle: "إدارة المحافظ والعمولات",
      logoAlt: "شعار تطبيق CashFlow",
    },
    nav: {
      home: "الرئيسية",
      features: "المميزات",
      howItWorks: "كيف يعمل",
      preview: "معاينة التطبيق",
      faq: "الأسئلة الشائعة",
      downloadCta: "تحميل APK",
      comingSoonCta: "التحميل قريباً",
      switchLanguageLabel: "Switch to English",
      openMenuLabel: "فتح القائمة",
      closeMenuLabel: "إغلاق القائمة",
    },
    hero: {
      badge: "لأصحاب مكاتب المحافظ الإلكترونية في مصر",
      headline: "حسابات محلك.. واضحة بالقرش وبدون كشكول.",
      subheadline:
        "أدر كل محافظك والخزنة والعمولات والتقفيل اليومي من موبايلك — بسرعة وأمان وبدون تعقيد.",
      primaryCtaAvailable: "تحميل التطبيق مجاناً",
      primaryCtaComingSoon: "قريباً — تفاصيل الإصدار",
      secondaryCta: "كيف يعمل؟",
      supportedProvidersLabel: "يدعم جميع المحافظ في مصر:",
      trustPoints: {
        offline: "يعمل بدون إنترنت",
        android: "تجربة 14 يوم على جهازين",
        localData: "نسخ سحابي مستقل لكل جهاز",
      },
      screenCaption: "لقطة حقيقية من الشاشة الرئيسية لتطبيق CashFlow",
    },
    features: {
      eyebrow: "ليه أصحاب المكاتب بيختاروا CashFlow؟",
      title: "كل شغلك اليومي في مكان واحد",
      subtitle:
        "مميزات عملية صُممت على مقاس شغل مكاتب التحويل — بدون أي خطوات زائدة.",
      items: [
        {
          id: "wallets",
          icon: "wallets",
          badge: "المحافظ والخزنة",
          title: "كل محافظك والخزنة في شاشة واحدة",
          description:
            "تابع رصيد كل خط (فودافون، أورنج، إي آند، وي باي) ورصيد درج الكاش لحظة بلحظة.",
        },
        {
          id: "sms",
          icon: "sms",
          badge: "تلقائي",
          title: "تسجيل تلقائي من رسائل المحافظ",
          description:
            "يلتقط رسائل التحويلات الواضحة ويسجّلها تلقائياً بدون كتابة يدوية وقت الزحمة.",
        },
        {
          id: "commissions",
          icon: "commissions",
          badge: "العمولات",
          title: "حساب عمولتك تلقائياً بدقة",
          description:
            "اضبط عمولتك لكل 500 ج.م أو بشرائح مخصصة مع هامش سماح مرن وفصل رسوم الشركة.",
        },
        {
          id: "closing",
          icon: "closing",
          badge: "التقفيل اليومي",
          title: "تقفيل يومي يكشف أي عجز فوراً",
          description:
            "طابق الكاش الفعلي وأرصدة المحافظ بنهاية اليوم واعرف إذا كان الدرج مطابقاً في ثوانٍ.",
        },
        {
          id: "reports",
          icon: "reports",
          badge: "الأرباح والتقارير",
          title: "اعرف صافي ربحك الحقيقي",
          description:
            "تقارير يومية وشهرية واضحة لصافي الربح والمصروفات مع إمكانية التصدير إلى Excel.",
        },
        {
          id: "expenses",
          icon: "expenses",
          badge: "المصروفات",
          title: "مصروفات المحل منفصلة ومنظمة",
          description:
            "سجّل الإيجار والكهرباء والمرتبات من الخزنة أو المحفظة لتُخصم تلقائياً من الأرباح.",
        },
        {
          id: "transactions",
          icon: "transactions",
          badge: "مرونة كاملة",
          title: "تعديل أو عكس أي عملية بسهولة",
          description:
            "عدّل سيناريو أي عملية أو اعكسها بأمان قبل تقفيل اليومية مع الحفاظ على دقة الرصيد.",
        },
        {
          id: "offline",
          icon: "offline",
          badge: "أمان وخصوصية",
          title: "أوفلاين + نسخ سحابي وبصمة",
          description:
            "يعمل بدون نت وبياناتك على جهازك فقط، مع قفل بالبصمة ونسخ سحابي مستقل لكل جهاز.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "في دقائق",
      title: "ابدأ شغلك في 4 خطوات بسيطة",
      subtitle:
        "من أول فتح للتطبيق لحد أول تقفيل يومي — كل خطوة واضحة وسريعة.",
      steps: [
        {
          number: "01",
          title: "أضف محافظك ورصيد الخزنة",
          description:
            "سجّل خطوطك الأربعة وأدخل الرصيد الحالي لكل محفظة وللخزنة النقدية.",
          screenId: "wallets",
        },
        {
          number: "02",
          title: "اضبط نظام عمولتك مرة واحدة",
          description:
            "حدّد عمولة الإيداع والسحب أو الشرائح المخصصة لتُحسب تلقائياً في كل عملية.",
          screenId: "commissions",
        },
        {
          number: "03",
          title: "سجّل تلقائياً أو بضغطة واحدة",
          description:
            "التطبيق يلتقط رسائل المحافظ تلقائياً أو تسجّل العملية يدوياً في ثوانٍ.",
          screenId: "transactions",
        },
        {
          number: "04",
          title: "اقفل يومك واعرف صافي ربحك",
          description:
            "راجع أرباحك ومصروفاتك وطابق الخزنة والمحافظ بنهاية اليوم بدون أي لخبطة.",
          screenId: "reports",
        },
      ],
    },
    preview: {
      eyebrow: "معاينة حقيقية للتطبيق",
      title: "شاشات فعلية من تطبيق CashFlow على أندرويد",
      subtitle:
        "لقطات حقيقية مأخوذة مباشرة من التطبيق لتتعرف على التصميم الواضح وتنظيم الأرقام قبل التثبيت.",
      note: "جميع الشاشات المعروضة هي لقطات فعلية من واجهة CashFlow لنظام أندرويد بالوضع الفاتح واللغة العربية.",
      screens: [
        {
          id: "dashboard",
          src: "/screenshots/dashboard.png",
          title: "الشاشة الرئيسية والملخص اليومي",
          caption: "متابعة إجمالي الرصيد (الخزنة + المحافظ)، صافي الربح اليومي، والإجراءات السريعة.",
          tag: "الرئيسية",
        },
        {
          id: "transactions",
          src: "/screenshots/transactions.png",
          title: "سجل العمليات والمعاملات",
          caption: "عرض منظم لجميع عمليات الإيداع والسحب مع تفاصيل العمولة ورسوم الشركة والمصدر.",
          tag: "العمليات",
        },
        {
          id: "sms",
          src: "/screenshots/sms.png",
          title: "قائمة مراجعة رسائل المحافظ",
          caption: "فحص رسائل شركات المحافظ الواردة ومراجعتها وتأكيدها قبل الترحيل للدفتر.",
          tag: "الرسائل",
        },
        {
          id: "reports",
          src: "/screenshots/reports.png",
          title: "التقارير المالية وتصدير CSV",
          caption: "تقارير يومية وأسبوعية وشهرية وفترات مخصصة مع مقارنة المحافظ وتصدير ملف Excel (CSV).",
          tag: "التقارير",
        },
        {
          id: "wallets",
          src: "/screenshots/wallets.png",
          title: "المحافظ الإلكترونية والخزنة",
          caption: "إدارة جميع خطوط المحافظ ورصيد الخزنة النقدية وتسويات الأرصدة من مكان واحد.",
          tag: "المحافظ والخزنة",
        },
        {
          id: "commissions",
          src: "/screenshots/commissions.png",
          title: "إعدادات نظام العمولات",
          caption: "تحديد عمولة الإيداع والسحب لكل 500 ج.م وإضافة شرائح أسعار مخصصة للمبالغ المختلفة.",
          tag: "العمولات",
        },
      ],
    },
    download: {
      title: "ابدأ نظّم حسابات محلك مع CashFlow",
      subtitle:
        "تطبيق يساعدك على إدارة المحافظ الإلكترونية، تسجيل المعاملات اليومية، وحساب العمولات والأرباح بسهولة.",
      trialNotice:
        "تظهر أهلية التجربة ومدتها داخل التطبيق وفق الترخيص الحالي.",
      comingSoonHeading: "ملف التحميل الرسمي قيد التجهيز",
      comingSoonBody:
        "لم يتم رفع النسخة الرسمية بعد. بمجرد توفرها سيظهر زر التحميل المباشر هنا.",
      downloadButton: "تحميل تطبيق CashFlow",
      comingSoonButton: "قريباً — التحميل غير متاح بعد",
      compatibilityValue: "Android 8.0 فأحدث",
      metaLabels: {
        version: "الإصدار الحالي",
        size: "حجم الملف",
        updatedAt: "آخر تحديث",
        compatibility: "التوافق",
        minSupported: "الحد الأدنى المدعوم للتحديث",
      },
      metaPending: "يُحدَّد عند النشر",
      releaseNotesHeading: "أبرز التحسينات في هذا الإصدار",
      updateGuideHeading: "طريقة التحديث للعملاء الحاليين (مع الحفاظ الكامل على بياناتك)",
      updateGuideSteps: [
        "نزّل ملف التحديث الرسمي من زر التحميل بالأعلى أو عبر «الإعدادات ← تحديثات التطبيق الرسمية» داخل CashFlow دون حذف النسخة الحالية.",
        "افتح ملف الـ APK واضغط «تحديث» عند ظهور نافذة تأكيد التثبيت في أندرويد (يُطلب السماح بالتثبيت من هذا المصدر عند التحديث لأول مرة فقط).",
        "تبقى جميع المحافظ، الخزنة، المعاملات، التقارير، والإعدادات محفوظة بالكامل على جهازك بدون أي مسح أو إعادة إعداد.",
      ],
      troubleshootingHeading: "إذا تعذر إتمام التحديث",
      troubleshootingItems: [
        "تأكد من توفر مساحة تخزين خالية كافية على الهاتف (50 ميجابايت على الأقل) ومن اتصال إنترنت مستقر أثناء التنزيل.",
        "أعد تنزيل الملف من هذه الصفحة الرسمية فقط إذا انقطع التحميل أو ظهر خطأ في الحزمة.",
        "احتفظ بنسخة احتياطية محلية (.cashflowbak) من «الإعدادات ← النسخ الاحتياطي» قبل التواصل مع الدعم — لا تقم بإلغاء تثبيت التطبيق كتحديث اعتيادي.",
      ],
    },
    faq: {
      eyebrow: "أسئلة سريعة",
      title: "كل اللي محتاج تعرفه",
      subtitle: "إجابات مباشرة وواضحة قبل ما تبدأ.",
      items: [
        {
          question: "ما هو تطبيق CashFlow؟",
          answer:
            "دفتر محاسبة ذكي لمكاتب المحافظ الإلكترونية في مصر — يدير خطوطك والخزنة والعمولات والمصروفات والتقفيل اليومي بدقة من موبايلك.",
        },
        {
          question: "هل يدعم كل المحافظ في مصر؟",
          answer:
            "نعم، يدعم فودافون كاش وأورنج كاش وإي آند كاش ووي باي، وتقدر تضيف أكتر من خط لنفس الشركة وتتابع رصيد وحدود كل خط لوحده.",
        },
        {
          question: "هل بيسجّل العمليات تلقائياً؟",
          answer:
            "نعم، يقدر يقرأ إشعارات رسائل المحافظ محلياً على جهازك ويسجّل العمليات الواضحة تلقائياً بدون الحاجة لصلاحية قراءة صندوق الـ SMS، مع إمكانية مراجعة أو تعديل أي عملية قبل التقفيل.",
        },
        {
          question: "هل التطبيق شغال بدون إنترنت؟",
          answer:
            "نعم، كل شغلك اليومي شغال أوفلاين بالكامل. النت مطلوب بس لتفعيل التجربة أو مزامنة الاشتراك أو رفع النسخة السحابية الاختيارية.",
        },
        {
          question: "هل بياناتي المالية بأمان؟",
          answer:
            "أكيد — كل حساباتك محفوظة محلياً على جهازك فقط ومحمية بقفل البصمة، مع خيار نسخ احتياطي سحابي مستقل لكل جهاز بكوده.",
        },
        {
          question: "إزاي أبدأ التجربة المجانية؟",
          answer:
            "حمّل التطبيق من زر التحميل بالأعلى، وثبّته على أي هاتف أندرويد 8.0 فأحدث — بتبدأ معاك تجربة مجانية 14 يوم على جهازين فوراً.",
        },
      ],
    },
    developer: {
      eyebrow: "عن المطوّر",
      name: "يوسف محمد رفعت",
      role: "مؤسس ومطوّر تطبيق CashFlow",
      education: "خريج كلية الحاسبات والذكاء الاصطناعي.",
      linkedinLabel: "الملف الشخصي على LinkedIn",
    },
    footer: {
      description:
        "تطبيق أندرويد متخصص لإدارة معاملات المحافظ الإلكترونية، العمولات، الخزنة النقدية، والتقفيل اليومي لمكاتب الكاش في مصر.",
      navigationTitle: "روابط سريعة",
      contactTitle: "الدعم الفني والتواصل",
      legalTitle: "الخصوصية والمعلومات",
      contactPhoneLabel: "هاتف الدعم الفني",
      contactEmailLabel: "البريد الإلكتروني للدعم",
      contactWhatsappLabel: "واتساب الدعم الفني",
      contactLinkedinLabel: "LinkedIn — يوسف محمد رفعت",
      privacyPolicy: "سياسة الخصوصية",
      copyright: "جميع الحقوق محفوظة لـ CashFlow.",
    },
    privacyModal: {
      title: "سياسة الخصوصية — CashFlow",
      lastUpdated: "تعكس البنية الفعلية لتطبيق CashFlow لنظام أندرويد",
      close: "إغلاق",
      sections: [
        {
          heading: "1. البيانات المالية المحلية على جهازك",
          body: "تُخزَّن جميع السجلات المحاسبية للمكتب (المحافظ الإلكترونية، أرصدة الخزنة، عمليات الإيداع والسحب، العمولات، المصروفات، والتقفيلات اليومية) محلياً داخل قاعدة بيانات SQLite (Room) على هاتفك ولا يتم رفعها إلى خوادم خارجية. النسخ الاحتياطي وتصدير ملفات CSV يتم محلياً بناءً على طلبك.",
        },
        {
          heading: "2. صلاحية إشعارات رسائل المحافظ (اختيارية)",
          body: "لا يطلب التطبيق صلاحيات قراءة أو استقبال رسائل SMS (READ_SMS / RECEIVE_SMS). في حال منحك صلاحية قراءة الإشعارات اختيارياً (أو مشاركة نص الرسالة يدوياً)، يقوم التطبيق بتحليل إشعارات شركات المحافظ محلياً على جهازك فقط لإضافتها إلى قائمة المراجعة قبل الترحيل للدفتر. يمكنك استخدام التطبيق يدوياً بالكامل بدون منح هذه الصلاحية.",
        },
        {
          heading: "3. مزامنة الترخيص والاشتراك",
          body: "للتحقق من حالة الترخيص أو تفعيل الاشتراك، يرسل التطبيق فقط معرفاً مشفراً للجهاز (Device Hash)، رمزاً مختصراً، وإصدار التطبيق إلى خدمة التراخيص، دون إرسال أي بيانات معاملات أو أرصدة أو تفاصيل عملاء.",
        },
        {
          heading: "4. الأمان وحماية الوصول",
          body: "يوفر التطبيق قفلاً اختيارياً بالبصمة أو رمز قفل الهاتف لحماية الوصول إلى سجلاتك، مع إخفاء معاينة الشاشة في قائمة التطبيقات الأخيرة عند تفعيل القفل.",
        },
      ],
    },
  },
  en: {
    meta: {
      title: "CashFlow — E-Wallet & Commission Ledger for Egyptian Cash Offices",
      description:
        "Android app built for Egyptian e-wallet cash offices to manage Vodafone Cash, Orange Cash, e& Cash, and WE Pay transactions, commissions, expenses, and daily closing.",
    },
    brand: {
      name: "CashFlow",
      subtitle: "Wallet & Commission Ledger",
      logoAlt: "CashFlow app logo",
    },
    nav: {
      home: "Home",
      features: "Features",
      howItWorks: "How It Works",
      preview: "App Preview",
      faq: "FAQ",
      downloadCta: "Download APK",
      comingSoonCta: "Coming Soon",
      switchLanguageLabel: "التبديل إلى العربية",
      openMenuLabel: "Open menu",
      closeMenuLabel: "Close menu",
    },
    hero: {
      badge: "Android App for Egyptian E-Wallet Cash Offices",
      headline: "Manage your cash office — clearly and without complexity.",
      subheadline:
        "CashFlow helps you manage e-wallet transactions, track commissions, and reconcile your accounts from one place.",
      primaryCtaAvailable: "Download Android APK",
      primaryCtaComingSoon: "Coming Soon — Release Details",
      secondaryCta: "Explore Features",
      supportedProvidersLabel: "Supports Egyptian e-wallet providers:",
      trustPoints: {
        offline: "Works offline without constant internet",
        android: "Compatible with Android 8.0 or higher",
        localData: "Financial ledger stored locally on your device",
      },
      screenCaption: "Real screenshot from the CashFlow Android Home screen",
    },
    features: {
      eyebrow: "Implemented Capabilities",
      title: "Everything a cash office needs in one accurate ledger",
      subtitle:
        "Built around real daily cash-office workflows with piastre-accurate accounting, clean hierarchy, and zero clutter.",
      items: [
        {
          id: "wallets",
          icon: "wallets",
          badge: "Wallets & Cashbox",
          title: "Multi-Wallet & Physical Cashbox Management",
          description:
            "Manage multiple Vodafone Cash, Orange Cash, e& Cash, and WE Pay lines alongside your physical cashbox balance in real time.",
        },
        {
          id: "transactions",
          icon: "transactions",
          badge: "Cash In & Out",
          title: "Accurate Cash In & Cash Out Recording",
          description:
            "Log Cash In and Cash Out operations with automatic cashbox and wallet ledger updates, provider fees, and proper accounting reversals.",
        },
        {
          id: "commissions",
          icon: "commissions",
          badge: "Commission Rules",
          title: "Customizable Commission Rules & Tiers",
          description:
            "Set Cash In and Cash Out rates per 500 EGP or define custom amount tiers, with flexible collection methods (included, deducted, separate, or wallet transfer).",
        },
        {
          id: "reports",
          icon: "reports",
          badge: "Reports & Profit",
          title: "Daily, Weekly, Monthly & Custom Period Reports",
          description:
            "Review net profit, total commissions, transaction volume, and per-wallet statements for any date range, with offline CSV export.",
        },
        {
          id: "expenses",
          icon: "expenses",
          badge: "Expenses",
          title: "Operating Expense Tracking",
          description:
            "Record rent, electricity, internet, salaries, and shop supplies paid from cashbox or wallet so net profit stays accurate.",
        },
        {
          id: "closing",
          icon: "closing",
          badge: "Daily Closing",
          title: "Daily Closing & Balance Reconciliation",
          description:
            "Compare actual counted cash and wallet balances against expected ledger balances at day's end, flagging shortages or overages immediately.",
        },
        {
          id: "sms",
          icon: "sms",
          badge: "Wallet SMS",
          title: "On-Device Wallet SMS Review Queue",
          description:
            "Optionally parse incoming Egyptian wallet SMS alerts on-device into a review queue with duplicate detection before posting to the ledger.",
        },
        {
          id: "offline",
          icon: "offline",
          badge: "Offline-First",
          title: "Offline Accounting, Local Backup & App Lock",
          description:
            "Run daily accounting offline with local SQLite storage, full device backup/restore, and optional biometric or device PIN app lock.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "How It Works",
      title: "Organize your daily workflow in 4 clear steps",
      subtitle:
        "A guided setup inside the app moves you from paper notebooks to a structured digital ledger in minutes.",
      steps: [
        {
          number: "01",
          title: "Add Your Wallets & Opening Cashbox Balance",
          description:
            "Register your Vodafone Cash, Orange Cash, e& Cash, and WE Pay lines and set starting balances for each wallet and your cashbox.",
          screenId: "wallets",
        },
        {
          number: "02",
          title: "Configure Your Commission Rules",
          description:
            "Set your per-500 EGP rates or custom tiers for Cash In and Cash Out so commissions are calculated automatically on every entry.",
          screenId: "commissions",
        },
        {
          number: "03",
          title: "Record Cash In & Cash Out Operations",
          description:
            "Log transactions manually in seconds or confirm parsed wallet SMS entries to update balances and profit instantly.",
          screenId: "transactions",
        },
        {
          number: "04",
          title: "Review Reports & Finalize Daily Closing",
          description:
            "Track net profit and expenses across any period, reconcile physical cash and wallets at day's end, and export CSV statements.",
          screenId: "reports",
        },
      ],
    },
    preview: {
      eyebrow: "App Preview",
      title: "Authentic screens from CashFlow for Android",
      subtitle:
        "Real screenshots captured directly from the Android application so you can inspect the interface before installing.",
      note: "All screenshots shown are captured directly from the actual CashFlow Android application.",
      screens: [
        {
          id: "dashboard",
          src: "/screenshots/dashboard.png",
          title: "Home Dashboard & Daily Summary",
          caption: "Total balance (cashbox + wallets), daily net profit, and quick Cash In / Cash Out actions.",
          tag: "Home",
        },
        {
          id: "transactions",
          src: "/screenshots/transactions.png",
          title: "Transactions Ledger",
          caption: "Structured list of Cash In and Cash Out operations with commissions, provider fees, and sources.",
          tag: "Ledger",
        },
        {
          id: "sms",
          src: "/screenshots/sms.png",
          title: "Wallet SMS Review Queue",
          caption: "Inspect incoming wallet SMS messages and confirm them before posting to your ledger.",
          tag: "SMS Queue",
        },
        {
          id: "reports",
          src: "/screenshots/reports.png",
          title: "Financial Reports & CSV Export",
          caption: "Daily, weekly, monthly, and custom-range reports with per-wallet statements and CSV export.",
          tag: "Reports",
        },
        {
          id: "wallets",
          src: "/screenshots/wallets.png",
          title: "Wallets & Physical Cashbox",
          caption: "Manage all e-wallet lines, physical cashbox balance, and balance adjustments in one view.",
          tag: "Wallets",
        },
        {
          id: "commissions",
          src: "/screenshots/commissions.png",
          title: "Commission Rules & Tiers",
          caption: "Configure per-500 EGP rates for Cash In and Cash Out and add custom amount tiers.",
          tag: "Commissions",
        },
      ],
    },
    download: {
      title: "Start organizing your shop's accounts with CashFlow",
      subtitle:
        "An Android app that helps you manage e-wallets, record daily transactions, and track commissions and profits with ease.",
      trialNotice:
        "Trial eligibility and duration are shown in the app under your current license.",
      comingSoonHeading: "Official Release Is Being Prepared",
      comingSoonBody:
        "The official release has not been published yet. Once available, the direct download button will appear here automatically.",
      downloadButton: "Download CashFlow App",
      comingSoonButton: "Coming Soon — Download Not Available Yet",
      compatibilityValue: "Android 8.0 or newer",
      metaLabels: {
        version: "Current Version",
        size: "File Size",
        updatedAt: "Last Updated",
        compatibility: "Compatibility",
        minSupported: "Min Supported Update",
      },
      metaPending: "Published upon release",
      releaseNotesHeading: "What's New in This Release",
      updateGuideHeading: "Updating an Existing Installation (Zero Data Loss)",
      updateGuideSteps: [
        "Download the official APK above or check Settings → Official App Updates inside CashFlow without uninstalling your existing app.",
        "Open the APK and confirm Android's Update prompt (enable “Allow from this source” if prompted on first update).",
        "All wallets, cashbox balances, transactions, settings, and license state remain completely intact on your device.",
      ],
      troubleshootingHeading: "If an Update Fails to Install",
      troubleshootingItems: [
        "Verify at least 50 MB of free device storage and a stable internet connection during download.",
        "Re-download directly from this official page if the APK file was interrupted or corrupted.",
        "Export a local backup (.cashflowbak) from Settings → Backup before contacting support — never uninstall CashFlow as a routine update step.",
      ],
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "Clear answers about CashFlow",
      subtitle: "Accurate information based directly on the Android application's architecture.",
      items: [
        {
          question: "What is CashFlow?",
          answer:
            "CashFlow is an Android accounting app built for e-wallet cash offices. It records Cash In and Cash Out transactions, calculates commissions and provider fees, tracks operating expenses, generates period financial reports, and supports daily cashbox reconciliation.",
        },
        {
          question: "Who is it designed for?",
          answer:
            "It is designed specifically for Egyptian e-wallet cash offices and agents operating Vodafone Cash, Orange Cash, e& Cash, and WE Pay lines who want accurate daily balances and profit tracking without paper notebooks.",
        },
        {
          question: "Does it support multiple wallets?",
          answer:
            "Yes. You can create and manage multiple wallet lines across Vodafone Cash, Orange Cash, e& Cash, and WE Pay alongside your physical cashbox, with individual balance tracking and per-wallet statements.",
        },
        {
          question: "Can it work offline?",
          answer:
            "Yes. All daily accounting features — recording transactions, managing wallets and cashbox, commission rules, expenses, daily closing, period reports, CSV export, and local backup — run locally on your device without requiring a continuous internet connection. Internet access is only needed periodically for license/subscription verification.",
        },
        {
          question: "How do I install the APK?",
          answer:
            "Download the official APK from the Download section on this page, open it from your Downloads folder, grant Android's “Allow from this source” permission if prompted, and tap Install. CashFlow requires Android 8.0 (API 26) or higher.",
        },
        {
          question: "Is my financial data stored on an external server?",
          answer:
            "No. Your complete business ledger — wallets, transactions, balances, expenses, daily closings, and SMS review entries — is stored locally on your device in an SQLite (Room) database, with local backup and restore under your control. Only minimal device license metadata (device hash, short code, and app version) is synced periodically for subscription verification.",
        },
      ],
    },
    developer: {
      eyebrow: "About the Developer",
      name: "Youssef Mohamed Refaat",
      role: "Founder & Developer of CashFlow",
      education: "Faculty of Computers and Artificial Intelligence graduate.",
      linkedinLabel: "LinkedIn Profile",
    },
    footer: {
      description:
        "Dedicated Android ledger for Egyptian e-wallet cash offices — managing multi-wallet transactions, commissions, expenses, and daily closing.",
      navigationTitle: "Navigation",
      contactTitle: "Technical Support & Contact",
      legalTitle: "Legal & Privacy",
      contactPhoneLabel: "Support Phone",
      contactEmailLabel: "Support Email",
      contactWhatsappLabel: "WhatsApp Support",
      contactLinkedinLabel: "LinkedIn — Youssef Mohamed Refaat",
      privacyPolicy: "Privacy Policy",
      copyright: "All rights reserved — CashFlow.",
    },
    privacyModal: {
      title: "Privacy Policy — CashFlow",
      lastUpdated: "Reflects the actual architecture of CashFlow for Android",
      close: "Close",
      sections: [
        {
          heading: "1. Local On-Device Financial Data",
          body: "All business accounting records (e-wallets, cashbox balances, Cash In and Cash Out transactions, commissions, operating expenses, and daily closing snapshots) are stored locally in an SQLite (Room) database on your Android device and are not uploaded to external servers. Local backups and CSV exports are generated on-device only when you initiate them.",
        },
        {
          heading: "2. Optional Wallet Notification Access",
          body: "CashFlow does not request Android READ_SMS or RECEIVE_SMS inbox permissions. If you optionally grant Notification Listener access (or share a message manually), CashFlow parses Egyptian wallet provider alerts locally on your device to populate the review queue. You can skip this permission and record all transactions manually.",
        },
        {
          heading: "3. License & Subscription Sync",
          body: "To verify license status or activate a subscription, the app sends only a hashed device identifier, short device code, and app version to the licensing service. No financial transactions, balances, or customer ledger records are transmitted.",
        },
        {
          heading: "4. Device Security",
          body: "CashFlow supports optional biometric or device screen-lock protection and hides app previews in Android Recent Apps when App Lock is enabled.",
        },
      ],
    },
  },
};
