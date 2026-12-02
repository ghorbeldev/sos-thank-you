export const DEMO_TOTAL_TARGET = 2000;
export const DEMO_BASE_TOTAL = 1180;
export const DEMO_BASE_SCANS = 872;

export const DEFAULT_LANGUAGE = 'ar';
export const LANGUAGE_STORAGE_KEY = 'merci-sos-lang-v1';

export const LANGUAGE_OPTIONS = [
  { code: 'ar', short: 'ع', label: 'العربية', dir: 'rtl' },
  { code: 'fr', short: 'FR', label: 'Français', dir: 'ltr' },
];

export const SITE = {
  ar: {
    meta: {
      title: 'شكرًا SOS — قرى الأطفال تونس',
      description:
        'وصلُك فيه قلب. امسح «التبرع الطوعي SOS» واكتشف أثر لفتتك على تعليم الأطفال المرافقين من قرى SOS للأطفال تونس. نموذج أولي للهاكاثون — لا يُجمع أي دفع.',
      ogLocale: 'ar_TN',
    },
    skipLink: 'انتقل إلى المسح',
    spaceHint: {
      key: 'Space',
      label: 'للمشهد التالي',
      aria: 'اضغط مسافة للانتقال إلى المشهد التالي',
    },
    header: {
      ribbon: 'نموذج أولي للهاكاثون · Code for a Cause — SOS SUP\'COM',
      brandName: 'شكرًا SOS',
      brandSub: 'قرى الأطفال تونس',
      homeLabel: 'شكرًا SOS — العودة إلى الصفحة الرئيسية',
      navLabel: 'التنقل الرئيسي',
      nav: [
        { href: '#operation', label: 'الفكرة' },
        { href: '#scanner', label: 'المسح' },
        { href: '#impact', label: 'الأثر الجماعي' },
        { href: '#apropos', label: 'الجمعية' },
      ],
      install: 'ثبّت التطبيق',
      installed: 'التطبيق مثبّت',
      langLabel: 'اختيار اللغة',
    },
    hero: {
      titleLead: 'خطوة صغيرة',
      titleAccent: 'تفتح طريقًا نحو النجاح.',
      lead: 'في المحاسبة، أضفت تبرعًا طوعيًا بدينار أو أكثر. هنا تكتشف ما يصنعه: أقلامًا ودفاتر، كتبًا وحقائب، وحافلة تُبقي الأطفال على طريق المدرسة.',
      primary: 'امسح وصل التبرع',
      secondary: 'اكتشف المسار الجماعي',
      trust: ['الصور تُقرأ على جهازك', 'لا يُجمع أي دفع', 'الأرقام تجريبية'],
      journeyAria: 'طريق متعرج نحو مدرسة، مع محطات تعليمية على طول المسار',
      journeyStart: 'بداية الطريق',
      journeyEnd: 'مدرستنا',
      statsNote: 'أرقام منشورة على sosve.tn · تم الاطلاع عليها في 2 ديسمبر 2026',
    },
    stats: [
      { value: '40+', label: 'عامًا من العمل في تونس' },
      { value: '4', label: 'قرى SOS' },
      { value: '14 000+', label: 'طفلًا وعائلة مرافقة' },
      { value: '60 000', label: 'طفل مهدد بترك الدراسة سنويًا' },
    ],
    steps: {
      title: 'دينار واحد. ثلاث خطوات. أثر حقيقي.',
      description:
        'تبرع اختياري عند المحاسبة، وصل تمسحه، وأطفال يبقون على طريق المدرسة. هكذا تصبح لفتتك ملموسة.',
      items: [
        {
          number: '01',
          icon: 'ShoppingCart',
          title: 'عند المحاسبة',
          text: 'أضف طوعًا دينارًا أو أكثر لدى المتاجر الشريكة. يظهر السطر على وصلِك بعبارة «تبرع طوعي SOS».',
          chip: 'دينار أو أكثر',
        },
        {
          number: '02',
          icon: 'ScanLine',
          title: 'امسح وصلِك',
          text: 'صوّر وصلك هنا. تتم القراءة بالكامل داخل متصفحك: لا تُرسل أي صورة ولا تُحفظ.',
          chip: '100% على جهازك',
        },
        {
          number: '03',
          icon: 'GraduationCap',
          title: 'ساهم في مكافحة الانقطاع المدرسي',
          text: 'معًا، هذه اللفتات الصغيرة تمول أقلامًا ودفاتر وكتبًا والنقل المدرسي للأطفال المرافقين.',
          chip: 'أثر جماعي',
        },
      ],
      assuranceStrong: 'لا يوجد أي دفع على هذا الموقع.',
      assuranceText: 'شكرًا SOS يشكر ويعرض الأثر، وهذا كل شيء.',
    },
    scanner: {
      title: 'امسح. اشكر. أعد التجربة.',
      description:
        'اختر صورة وصلِك أو جرّب وصلًا تجريبيًا. كل شيء يحدث داخل متصفحك.',
      demoBadge: 'المبالغ والمراحل محاكاة (بيانات تجريبية)',
      cardTitle: 'امسح وصلك',
      cardSub: 'يكفي سطر «تبرع طوعي SOS».',
      demoChip: 'بيانات تجريبية',
      dropTitle: 'أسقط صورة وصلِك هنا',
      dropMeta: 'JPG أو PNG أو HEIC · 15 ميغابايت كحد أقصى · قراءة محلية',
      choose: 'اختر صورة',
      camera: 'التقط صورة',
      demoTitle: 'أوصلات تجريبية',
      demoHint: 'للعرض المباشر: مسح في 0.8 ثانية، ثم بطاقة شكرك.',
      demoButton: 'وصل تجريبي — {amount} د.ت',
      manualQuestion: 'هل تعرف المبلغ؟',
      manualButton: 'أدخل المبلغ يدويًا',
      scanningAria: 'تقدم قراءة الوصل',
      scanNote: 'تحليل محلي. صورتك لا تغادر هذا الجهاز.',
      cancel: 'إلغاء',
      confirmTitle: 'تحقق من المبلغ',
      confirmDetected: 'المبلغ المكتشف: {amount}',
      amountLabel: 'مبلغ التبرع (د.ت)',
      amountPlaceholder: '1، 5، 15…',
      quickLabel: 'مبالغ سريعة',
      confirmCta: 'تأكيد تبرعي',
      verifying: 'جارٍ التحقق…',
      confirmPrivacy:
        'يُحفظ المبلغ فقط، ولا تُحفظ الصورة. تُرسل بصمة رقمية مجهولة للوصل لمنع الاحتساب المزدوج.',
      footnote:
        'لا تُرفع أي صورة: تُرسل بصمة رقمية مجهولة فقط، ويُحتسب كل وصل مرة واحدة.',
      previewAlt: 'معاينة وصلِك أثناء التحليل',
      demoReceipt: {
        merchant: 'متجر شريك',
        line: 'تبرع طوعي SOS',
        amount: '+1,000 د.ت',
      },
      notes: {
        detected: 'تم اكتشاف مبلغ. تحقق منه قبل التأكيد.',
        uncertain: 'تعذّرت قراءة المبلغ بثقة. ابحث عن سطر «تبرع طوعي SOS».',
        failed: 'لم تكتمل القراءة التلقائية. أدخل المبلغ المكتوب على وصلِك.',
        manual: 'أدخل مبلغ سطر «تبرع طوعي SOS» الموجود على وصلِك.',
      },
      errors: {
        noFile: 'لم يتم اختيار أي ملف.',
        notImage: 'هذا الملف ليس صورة. اختر صورة وصل (JPG، PNG…).',
        tooLarge: 'الصورة تتجاوز 15 ميغابايت. جرّب صورة أخف.',
        min: 'أدخل مبلغًا لا يقل عن 1 د.ت (مثل 1 أو 5 أو 15).',
        max: 'يبدو هذا المبلغ مرتفعًا جدًا. تحقق من سطر «تبرع طوعي SOS».',
        duplicate: 'هذا الوصل محتسب مسبقًا. كل وصل يحتسب مرة واحدة فقط.',
        rateLimited: 'محاولات كثيرة في وقت قصير. انتظر قليلًا ثم أعد المحاولة.',
      },
      stages: {
        demoStart: 'محاكاة وصل تجريبي…',
        demoRead: 'قراءة سطر «تبرع طوعي SOS»…',
        demoCalc: 'حساب أثرك…',
        demoCard: 'تجهيز بطاقة شكرك…',
        prep: 'تجهيز وصلِك…',
        ocrLoad: 'تحميل قارئ النصوص…',
        dict: 'تحميل القاموس الفرنسي…',
        ocrInit: 'تهيئة محرك القراءة…',
        api: 'تجهيز القراءة…',
        core: 'تحميل محرك القراءة…',
        reading: 'قراءة وصلِك…',
        verify: 'التحقق من سطر «تبرع طوعي SOS»…',
        saving: 'التحقق من الوصل ومنع الاحتساب المزدوج…',
      },
    },
    thanks: {
      stamp: {
        fr: 'MERCI D\'AVOIR FAIT UN BOUT DE CHEMIN AVEC NOUS.',
        ar: 'مساهمتك تصنع الفرق. شكرًا لك.',
      },
      photoNotStored: 'الصورة غير محفوظة',
      demoData: 'بيانات تجريبية',
      collectiveTotal: 'المجموع الجماعي التجريبي: {total}',
      scanAgain: 'امسح وصلًا آخر',
      viewCounter: 'شاهد العدّاد الجماعي',
      cardTitle: 'بطاقة شكرك',
      cardAria: 'بطاقة شكر لتبرع بقيمة {amount}',
      cardLoading: 'جارٍ إنشاء بطاقتك…',
      download: 'تحميل',
      share: 'مشاركة',
      cardNote: 'المقاس 1080 × 1350، جاهزة لإنستغرام وواتساب.',
      ticket: {
        brand: 'شكرًا SOS',
        campaign: 'لفتة من القلب',
        title: 'شكرًا على تبرعك.',
        message: 'تنضم لفتتك إلى حركة جماعية من أجل التعليم.',
        amountLabel: 'تبرعك',
        departureLabel: 'الانطلاق',
        departure: 'لفتتك',
        destinationLabel: 'الوجهة',
        destination: 'نحو النجاح',
        tagline: 'خطوة صغيرة تفتح طريقًا نحو النجاح.',
        signature: 'كل لفتة تُحسب.',
      },
      toasts: {
        downloaded: 'تم تحميل البطاقة. شاركها على واتساب أو إنستغرام!',
        shared: 'تمت مشاركة البطاقة. شكرًا على لفتتك!',
        shareFallback: 'المشاركة غير متاحة هنا: تم تحميل بطاقتك.',
      },
    },
    impact: {
      title: 'كل وصل يقرّبنا من المرحلة التالية.',
      description:
        'اللفتات الصغيرة عند المحاسبة تتراكم. هذا عرض توضيحي لعدّاد جماعي يتقدم مع كل وصل يُمسح.',
      demoBadge: 'بيانات تجريبية',
      mosaicTitle: 'معًا، نتقدم.',
      mosaicSub: 'كل مساهمة جزء من حركة جماعية.',
      progressCaption: 'مسارنا الجماعي (عرض توضيحي)',
      demoNote: 'تقدم توضيحي، بانتظار بيانات معتمدة من SOS.',
      totalLabel: 'المجموع الجماعي',
      goalLabel: 'هدف العرض التجريبي',
      pctOfGoal: '{pct}% من الهدف',
      participants: '{n} مشارك (تجريبي)',
      unlocked: '{n} من {total} مراحل مفتوحة (تجريبي)',
      milestoneThreshold: 'المرحلة {amount} · تجريبي',
      unlockedLabel: 'مفتوحة',
      milestonePct: '{pct}% من المرحلة',
      refresh: 'تحديث العدّاد',
      live: 'مباشر',
      honesty:
        'كل المبالغ والعدادات والمراحل في هذه الصفحة محاكاة للعرض التجريبي (بيانات تجريبية). شكرًا SOS لا يجمع أي دفع وليس الموقع الرسمي للجمعية.',
      cta: 'وصل واحد، شكر واحد: أضف وصلَك إلى العدّاد.',
      ctaButton: 'امسح وصلًا',
      joinMessage: 'لفتتك انضمت إلى المسار الجماعي.',
      joinNote: 'لمحة توضيحية: تظهر مساهمتك هنا.',
      mosaicAria: 'فسيفساء مدرسة تمثل التقدم الجماعي: {pct}%',
      mosaicHotspots: {
        hint: 'اسحب اللوحة واختر محطة لتقرأ معناها في الرحلة.',
        supplies: {
          title: 'أدوات المدرسة',
          tag: 'بداية الأسبوع',
          text: 'أقلام ودفاتر تصل إلى القسم قبل الحصص الأولى.',
        },
        books: {
          title: 'كتب وحقائب',
          tag: 'حقيبة كاملة',
          text: 'كتب وكراسات ترافق الطفل خلال السنة الدراسية.',
        },
        bus: {
          title: 'الحافلة المدرسية',
          tag: 'طريق المدرسة',
          text: 'الرحلة اليومية التي تُبقي الأطفال على مقاعد الدراسة.',
        },
        school: {
          title: 'الوجهة: المدرسة',
          tag: 'حيث يكتمل المسار',
          text: 'كل وصلة على هذا الطريق تمهّد الوصول إلى القسم.',
        },
      },
      progressAria: 'تقدم المجموع الجماعي المحاكى (بيانات تجريبية)',
      milestones: [
        {
          id: 'pens',
          title: 'أقلام ودفاتر',
          threshold: 100,
          icon: 'PenLine',
          description: 'ما يكفي لبداية الأسبوع بالأدوات المناسبة.',
        },
        {
          id: 'books',
          title: 'كتب وحقائب مدرسية',
          threshold: 500,
          icon: 'BookOpen',
          description: 'حقيبة كاملة للتعلّم بثقة.',
        },
        {
          id: 'bus',
          title: 'مساهمة في الحافلة المدرسية',
          threshold: 1500,
          icon: 'Bus',
          description: 'الرحلة التي تُبقي الأطفال على طريق المدرسة.',
        },
      ],
    },
    about: {
      title: 'منذ أكثر من 40 عامًا، بيتٌ للنمو.',
      p1: '«SOS قرى الأطفال تونس» منظمة غير حكومية، غير سياسية وغير دينية، وغير ربحية. ترافق الأطفال المحرومين من الدعم العائلي في تعليمهم ومستقبلهم، عبر 4 قرى SOS وبرامج الاستقبال العائلي وتقوية الأسر والعمل الإنساني.',
      p2: 'يمتد هذا النموذج الأولي إلى حملتها في المتاجر الكبرى: جعل لفتة المتبرعين مرئية وشكر من يضيف دينارًا أو أكثر عند المحاسبة.',
      cta: 'اكتشف على sosve.tn',
      secondary: 'أعد مشاهدة الفكرة',
      source: 'معلومات موثقة على sosve.tn · تم الاطلاع عليها في 2 ديسمبر 2026.',
      facts: [
        {
          icon: 'Landmark',
          title: '4 قرى SOS',
          text: 'قمرت · أكودة · المهراس · سليانة',
        },
        {
          icon: 'Users',
          title: 'أكثر من 14\u202F000',
          text: 'طفل وعائلة مستفيدة',
        },
        {
          icon: 'School',
          title: 'أكثر من 60\u202F000',
          text: 'طفل معرضون لخطر الانقطاع الدراسي كل عام',
        },
        {
          icon: 'CalendarHeart',
          title: 'منذ أكثر من 40 عامًا',
          text: 'مرافقة في خدمة الأطفال في تونس',
        },
      ],
    },
    footer: {
      brandName: 'شكرًا SOS',
      brandSub: 'قرى الأطفال تونس',
      note: 'شكرٌ مرئي لكل تبرع عند المحاسبة، وأثرٌ ملموس لتعليم الأطفال.',
      navTitle: 'استكشف',
      nav: [
        { href: '#operation', label: 'الفكرة' },
        { href: '#scanner', label: 'امسح وصلًا' },
        { href: '#impact', label: 'الأثر الجماعي' },
        { href: '#apropos', label: 'الجمعية' },
      ],
      disclaimerTitle: 'حول هذا النموذج',
      disclaimer:
        'نموذج أولي للهاكاثون — هذا ليس الموقع الرسمي لقرى SOS للأطفال تونس.',
      legal: 'لا يُجمع أي دفع · لا تُحفظ أي صورة · المبالغ تجريبية.',
      bottom: [
        'Code for a Cause · SOS SUP\'COM',
        'شكرًا SOS · نموذج 2026',
        'الشعارات الرسمية: قرى SOS للأطفال تونس',
      ],
    },
    chat: {
      fab: 'لديك سؤال؟',
      open: 'افتح مساعد SOS',
      close: 'أغلق مساعد SOS',
      title: 'مساعد SOS',
      status: 'إجابات موثقة · تجريبي',
      quickTitle: 'أسئلة سريعة',
      placeholder: 'اطرح سؤالك…',
      inputLabel: 'سؤالك',
      send: 'أرسل السؤال',
      typing: 'المساعد يكتب',
      foot: 'مساعد تجريبي · معلومات من sosve.tn · بدون أي دفع',
      intro:
        'مرحبًا! أنا المساعد التجريبي لـ«شكرًا SOS». اسألني عن عملية الدينار الواحد، أو أثر تبرعك، أو عن «SOS قرى الأطفال تونس».',
      fallback:
        'لا أملك هذه المعلومة في مصادري الموثقة. يعتمد هذا النموذج فقط على ما تنشره «SOS قرى الأطفال تونس» على sosve.tn. للأسئلة الرسمية، تواصل مع الجمعية مباشرة عبر موقعها.',
      faq: [
        {
          question: 'ما هي عملية الدينار الواحد؟',
          keywords: ['دينار', 'عملية', 'محاسبة', 'سوبر', 'متجر', 'وصل', '1 dt', 'dinar'],
          answer:
            'في المتاجر الشريكة، يمكنك إضافة تبرع طوعي بدينار أو أكثر عند المحاسبة. يظهر السطر على وصلِك بعبارة «تبرع طوعي SOS». تدعم هذه الحملة تعليم الأطفال المرافقين من «SOS قرى الأطفال تونس». هنا لا يُجمع أي دفع: نشكرك ونعرض لك الأثر.',
        },
        {
          question: 'أين يذهب تبرعي؟',
          keywords: ['أين', 'تبرعي', 'مال', 'أثر', 'تعليم', 'مدرسة', 'كتب', 'حافلة'],
          answer:
            'تدعم حملة «دينارك… يساهم في تعليمهم» تعليم الأطفال: أقلام ودفاتر، كتب وحقائب مدرسية، ونقل مدرسي. وتذكّر «SOS قرى الأطفال تونس» بأن أكثر من 60,000 طفل معرضون لخطر الانقطاع الدراسي كل عام. المصدر: sosve.tn.',
        },
        {
          question: 'هل تُحفظ صوري؟',
          keywords: ['صورة', 'صور', 'بيانات', 'خصوصية', 'حفظ', 'تخزين', 'رفع'],
          answer:
            'لا. تُقرأ صورتك مباشرة داخل متصفحك (قراءة محلية)، ثم تُنسى. لا تُرفع أبدًا ولا تُحفظ أي صورة. يبقى المبلغ المُدخل فقط في التخزين المحلي على جهازك، لأغراض العرض.',
        },
        {
          question: 'من هي «SOS قرى الأطفال تونس»؟',
          keywords: ['من', 'جمعية', 'منظمة', 'قرية', 'sos', 'تونس', 'مهمة'],
          answer:
            'منظمة غير حكومية، غير سياسية وغير دينية، وغير ربحية، نشطة في تونس منذ أكثر من 40 عامًا. ترافق الأطفال المحرومين من الدعم العائلي في تعليمهم ومستقبلهم، عبر 4 قرى SOS في قمرت وأكودة والمهراس وسليانة. يستفيد منها أكثر من 14,000 طفل وعائلة. المصدر: sosve.tn.',
        },
        {
          question: 'لماذا لا يوجد زر «تبرع»؟',
          keywords: ['تبرع', 'دفع', 'لماذا', 'شراء', 'زر', 'مال'],
          answer:
            'لأن هذا الموقع نموذج أولي للهاكاثون (Code for a Cause · SOS SUP\'COM). مهمته الوحيدة شكر متبرعي العملية في المتاجر وجعل أثرهم مرئيًا. لا يوجد هنا أي دفع أو استمارة تبرع أو رابط جمع تبرعات.',
        },
        {
          question: 'كيف أثبّت التطبيق؟',
          keywords: ['تثبيت', 'تطبيق', 'هاتف', 'شاشة', 'pwa', 'تحميل'],
          answer:
            'اضغط «ثبّت التطبيق» في الأعلى. على Android/Chrome يقترح المتصفح التثبيت. على iPhone، افتح زر المشاركة في Safari ثم «إضافة إلى الشاشة الرئيسية». يُفتح التطبيق بعدها بملء الشاشة.',
        },
      ],
    },
    install: {
      title: 'ثبّت شكرًا SOS',
      close: 'إغلاق',
      iosIntro:
        'على iPhone وiPad، يتم التثبيت من Safari. لا حاجة إلى App Store.',
      iosSteps: [
        {
          title: 'افتح هذا الموقع في Safari',
          text: 'لا يظهر خيار التثبيت دائمًا في المتصفحات الأخرى.',
        },
        {
          title: 'اضغط على زر المشاركة',
          text: 'المربع مع السهم إلى الأعلى، أسفل الشاشة.',
        },
        {
          title: 'اختر «إضافة إلى الشاشة الرئيسية»',
          text: 'ثم اضغط «إضافة».',
        },
      ],
      androidIntro:
        'يمكن لمتصفحك إضافة «شكرًا SOS» إلى الشاشة الرئيسية، كتطبيق.',
      androidSteps: [
        {
          title: 'افتح قائمة المتصفح',
          text: 'قائمة ⋮ على Android، أو أيقونة التثبيت في شريط العنوان على الحاسوب.',
        },
        {
          title: 'اختر «تثبيت التطبيق»',
          text: 'أو «إضافة إلى الشاشة الرئيسية».',
        },
        {
          title: 'أكّد',
          text: 'يُفتح «شكرًا SOS» بعدها بملء الشاشة، كتطبيق.',
        },
      ],
      note: 'التثبيت اختياري: يبقى الموقع متاحًا في متصفحك.',
      cta: 'فهمت',
      disclaimer:
        'نموذج أولي للهاكاثون — هذا ليس الموقع الرسمي لقرى SOS للأطفال تونس.',
    },
    toast: {
      installed: 'تم تثبيت «شكرًا SOS». ستجدها على شاشتك الرئيسية.',
      installStarted: 'بدأ التثبيت. شكرًا!',
      added: 'أُضيف {amount} إلى العدّاد الجماعي (تجريبي).',
      offline: 'تعذّر الاتصال بالخادم: أُضيف المبلغ محليًا فقط (تجريبي).',
      reset: 'تمت إعادة ضبط العرض: استُعيد المجموع الأولي.',
    },
    canvas: {
      eyebrow: 'بطاقة أثرك',
      thanks: 'شكرًا',
      donorPrefix: 'تبرعك: ',
      destinationLabel: 'الوجهة',
      destination: 'نحو النجاح',
      signature: 'كل لفتة تُحسب.',
      demo: 'بيانات تجريبية',
      disclaimer:
        'نموذج أولي للهاكاثون — هذا ليس الموقع الرسمي لقرى SOS للأطفال تونس.',
      footer: 'شكرًا SOS · Code for a Cause · {amount}',
      shareTitle: 'شكرًا SOS',
      shareText:
        'تبرعي بقيمة {amount} فيه قلب. {message} — نموذج شكرًا SOS (بيانات تجريبية).',
    },
    tiers: {
      pens: {
        label: 'أقلام ودفاتر',
        message:
          'شكرًا! تبرعك بقيمة {amount} يساهم في توفير أقلام ودفاتر لبداية أسبوع دراسي جيدة.',
      },
      kit: {
        label: 'حقيبة مدرسية كاملة',
        message:
          'لفتة رائعة! تبرعك بقيمة {amount} يساهم في تجهيز طفل بحقيبة مدرسية كاملة.',
      },
      bus: {
        label: 'النقل والكتب',
        message:
          'أثر استثنائي! تبرعك بقيمة {amount} يساعد في تمويل النقل بالحافلة المدرسية والكتب.',
      },
    },
  },
  fr: {
    meta: {
      title: 'Merci SOS — Villages d\'Enfants Tunisie',
      description:
        'Votre ticket a du cœur. Scannez votre « Don volontaire SOS » et découvrez l\'impact de votre geste pour la scolarité des enfants accompagnés par SOS Villages d\'Enfants Tunisie. Prototype de hackathon — aucun paiement collecté.',
      ogLocale: 'fr_FR',
    },
    skipLink: 'Aller au scanner',
    spaceHint: {
      key: 'Espace',
      label: 'scène suivante',
      aria: 'Appuyez sur Espace pour passer à la scène suivante',
    },
    header: {
      ribbon: 'Prototype de hackathon · Code for a Cause — SOS SUP\'COM',
      brandName: 'Merci SOS',
      brandSub: 'Villages d\'Enfants Tunisie',
      homeLabel: 'Merci SOS — retour à l\'accueil',
      navLabel: 'Navigation principale',
      nav: [
        { href: '#operation', label: 'Le principe' },
        { href: '#scanner', label: 'Scanner' },
        { href: '#impact', label: 'Impact collectif' },
        { href: '#apropos', label: 'L\'association' },
      ],
      install: 'Installer l\'app',
      installed: 'App installée',
      langLabel: 'Choix de la langue',
    },
    hero: {
      titleLead: 'Un petit geste',
      titleAccent: 'ouvre un grand chemin.',
      lead: 'En caisse, vous avez ajouté un don volontaire de 1 DT ou plus. Ici, vous découvrez enfin ce qu\'il permet : des stylos et des cahiers, des livres et des kits, et un bus qui garde les enfants sur le chemin de l\'école.',
      primary: 'Scanner mon ticket',
      secondary: 'Découvrir notre parcours collectif',
      trust: ['Photos lues sur votre appareil', 'Aucun paiement collecté', 'Totaux de démonstration'],
      journeyAria: 'Une route sinueuse vers une école, avec des étapes éducatives le long du chemin',
      journeyStart: 'Le début du chemin',
      journeyEnd: 'Notre destination',
      statsNote: 'Chiffres publiés sur sosve.tn · consultés le 2 décembre 2026',
    },
    stats: [
      { value: '40+', label: 'années d\'action en Tunisie' },
      { value: '4', label: 'villages SOS' },
      { value: '14 000+', label: 'enfants & familles accompagnés' },
      { value: '60 000', label: 'enfants à risque de décrochage chaque année' },
    ],
    steps: {
      title: 'Un dinar. Trois étapes. Un vrai impact.',
      description:
        'Un don facultatif en caisse, un ticket à scanner, et des enfants qui restent sur le chemin de l\'école. Voici comment votre geste devient concret.',
      items: [
        {
          number: '01',
          icon: 'ShoppingCart',
          title: 'En caisse',
          text: 'Ajoutez volontairement 1 DT ou plus chez les supermarchés partenaires. Sur votre ticket, la ligne apparaît comme « Don volontaire SOS ».',
          chip: '1 DT ou plus',
        },
        {
          number: '02',
          icon: 'ScanLine',
          title: 'Scannez votre ticket',
          text: 'Prenez votre ticket en photo ici. La lecture se fait entièrement dans votre navigateur : aucune image n\'est envoyée ni conservée.',
          chip: '100 % sur votre appareil',
        },
        {
          number: '03',
          icon: 'GraduationCap',
          title: 'Luttez contre le décrochage scolaire',
          text: 'Ensemble, ces petits gestes financent des stylos, des cahiers, des livres et le transport scolaire des enfants accompagnés.',
          chip: 'Impact collectif',
        },
      ],
      assuranceStrong: 'Aucun paiement sur ce site.',
      assuranceText: 'Merci SOS remercie et visualise l\'impact, point final.',
    },
    scanner: {
      title: 'Scannez. Merci. Recommencez.',
      description:
        'Choisissez la photo de votre ticket ou essayez un ticket de démonstration. Tout se passe dans votre navigateur.',
      demoBadge: 'Montants et paliers simulés (Données démo)',
      cardTitle: 'Scanner votre ticket',
      cardSub: 'La ligne « Don volontaire SOS » suffit.',
      demoChip: 'Données démo',
      dropTitle: 'Déposez la photo de votre ticket',
      dropMeta: 'JPG, PNG ou HEIC · 15 Mo max · lecture locale',
      choose: 'Choisir une photo',
      camera: 'Prendre une photo',
      demoTitle: 'Tickets de démonstration',
      demoHint: 'Pour la démo live : un scan de 0,8 s, puis votre carte de merci.',
      demoButton: 'Ticket Démo — {amount} DT',
      manualQuestion: 'Vous connaissez déjà le montant ?',
      manualButton: 'Saisir le montant manuellement',
      scanningAria: 'Progression de la lecture du ticket',
      scanNote: 'Analyse locale. Votre photo ne quitte pas cet appareil.',
      cancel: 'Annuler',
      confirmTitle: 'Vérifiez votre montant',
      confirmDetected: 'Montant détecté : {amount}',
      amountLabel: 'Montant du don (DT)',
      amountPlaceholder: '1, 5, 15…',
      quickLabel: 'Montants rapides',
      confirmCta: 'Valider mon don',
      verifying: 'Vérification…',
      confirmPrivacy:
        'Seul le montant est conservé, jamais la photo. Une empreinte anonyme empêche le double comptage.',
      footnote:
        'Aucune photo n\'est téléversée : seule une empreinte anonyme est envoyée, et chaque ticket ne compte qu\'une fois.',
      previewAlt: 'Aperçu de votre ticket en cours d\'analyse',
      demoReceipt: {
        merchant: 'SUPERMARCHÉ PARTENAIRE',
        line: 'Don volontaire SOS',
        amount: '+1,000 DT',
      },
      notes: {
        detected: 'Un montant a été détecté. Vérifiez-le avant de valider.',
        uncertain: 'Le montant n\'a pas pu être lu avec certitude. Cherchez la ligne « Don volontaire SOS ».',
        failed: 'La lecture automatique n\'a pas abouti. Saisissez le montant inscrit sur votre ticket.',
        manual: 'Saisissez le montant de la ligne « Don volontaire SOS » figurant sur votre ticket.',
      },
      errors: {
        noFile: 'Aucun fichier sélectionné.',
        notImage: 'Ce fichier n\'est pas une image. Choisissez une photo de ticket (JPG, PNG…).',
        tooLarge: 'La photo dépasse 15 Mo. Essayez une image plus légère.',
        min: 'Saisissez un montant d\'au moins 1 DT (par exemple 1, 5 ou 15).',
        max: 'Ce montant semble trop élevé. Vérifiez la ligne « Don volontaire SOS ».',
        duplicate: 'Ce ticket a déjà été compté. Chaque ticket ne compte qu\'une seule fois.',
        rateLimited: 'Trop de tentatives en peu de temps. Patientez un instant puis réessayez.',
      },
      stages: {
        demoStart: 'Simulation du ticket de démonstration…',
        demoRead: 'Lecture de la ligne « Don volontaire SOS »…',
        demoCalc: 'Calcul de votre impact…',
        demoCard: 'Préparation de votre carte de merci…',
        prep: 'Préparation de votre ticket…',
        ocrLoad: 'Chargement du lecteur OCR…',
        dict: 'Chargement du dictionnaire français…',
        ocrInit: 'Initialisation du moteur OCR…',
        api: 'Préparation de la lecture…',
        core: 'Chargement du lecteur OCR…',
        reading: 'Lecture de votre ticket…',
        verify: 'Vérification de la ligne « Don volontaire SOS »…',
        saving: 'Vérification anti-doublon…',
      },
    },
    thanks: {
      stamp: {
        fr: 'MERCI D\'AVOIR FAIT UN BOUT DE CHEMIN AVEC NOUS.',
        ar: 'مساهمتك تصنع الفرق. شكرًا لك.',
      },
      photoNotStored: 'Photo non conservée',
      demoData: 'Données démo',
      collectiveTotal: 'Total collectif simulé : {total}',
      scanAgain: 'Scanner un autre ticket',
      viewCounter: 'Voir le compteur collectif',
      cardTitle: 'Votre carte de merci',
      cardAria: 'Carte de merci pour un don de {amount}',
      cardLoading: 'Création de votre carte…',
      download: 'Télécharger',
      share: 'Partager',
      cardNote: 'Format 1080 × 1350, prêt pour Instagram et WhatsApp.',
      ticket: {
        brand: 'Merci SOS',
        campaign: 'Un geste qui compte',
        title: 'Merci pour votre contribution.',
        message: 'Votre geste rejoint un mouvement collectif en faveur de l\'éducation.',
        amountLabel: 'Votre contribution',
        departureLabel: 'Départ',
        departure: 'Votre geste',
        destinationLabel: 'Destination',
        destination: 'Vers la réussite',
        tagline: 'Un petit geste ouvre un grand chemin.',
        signature: 'Chaque geste compte.',
      },
      toasts: {
        downloaded: 'Carte téléchargée. Partagez-la sur WhatsApp ou Instagram !',
        shared: 'Carte partagée. Merci pour votre geste !',
        shareFallback: 'Partage non disponible ici : votre carte a été téléchargée.',
      },
    },
    impact: {
      title: 'Chaque ticket rapproche du prochain palier.',
      description:
        'Les petits gestes en caisse s\'additionnent. Voici la démonstration d\'un compteur communautaire qui avance à chaque ticket scanné.',
      demoBadge: 'Données démo',
      mosaicTitle: 'Ensemble, nous avançons.',
      mosaicSub: 'Chaque contribution fait partie d\'un mouvement collectif.',
      progressCaption: 'Notre parcours collectif (démonstration)',
      demoNote: 'Progression illustrative, dans l\'attente de données validées par SOS.',
      totalLabel: 'Total collectif',
      goalLabel: 'Objectif de la démo',
      pctOfGoal: '{pct} % de l\'objectif',
      participants: '{n} participants (démo)',
      unlocked: '{n} / {total} paliers débloqués (démo)',
      milestoneThreshold: 'Palier {amount} · démo',
      unlockedLabel: 'Débloqué',
      milestonePct: '{pct} % du palier',
      refresh: 'Actualiser le compteur',
      live: 'En direct',
      honesty:
        'Tous les montants, compteurs et paliers de cette page sont simulés pour la démonstration (Données démo). Merci SOS ne collecte aucun paiement et n\'est pas le site officiel de l\'association.',
      cta: 'Un ticket, un merci : ajoutez le vôtre au compteur.',
      ctaButton: 'Scanner un ticket',
      joinMessage: 'Votre geste rejoint le chemin collectif.',
      joinNote: 'Aperçu illustratif : votre contribution apparaît ici.',
      mosaicAria: 'Mosaïque d\'une école représentant la progression collective : {pct} %',
      mosaicHotspots: {
        hint: 'Faites glisser la fresque et choisissez une étape pour en lire le sens.',
        supplies: {
          title: 'Fournitures',
          tag: 'Début de semaine',
          text: 'Stylos et cahiers qui arrivent en classe avant le premier cours.',
        },
        books: {
          title: 'Livres & cartables',
          tag: 'Kit complet',
          text: 'Livres et cahiers qui accompagnent l\'enfant toute l\'année.',
        },
        bus: {
          title: 'Bus scolaire',
          tag: 'Le chemin de l\'école',
          text: 'Le trajet quotidien qui garde les enfants en classe.',
        },
        school: {
          title: 'Destination : l\'école',
          tag: 'Là où le parcours se termine',
          text: 'Chaque étape de ce chemin prépare l\'arrivée en classe.',
        },
      },
      progressAria: 'Progression du total collectif simulé (données démo)',
      milestones: [
        {
          id: 'pens',
          title: 'Stylos & Cahiers',
          threshold: 100,
          icon: 'PenLine',
          description: 'De quoi démarrer la semaine avec le bon matériel.',
        },
        {
          id: 'books',
          title: 'Livres & Kits Scolaires',
          threshold: 500,
          icon: 'BookOpen',
          description: 'Un kit complet pour apprendre sereinement.',
        },
        {
          id: 'bus',
          title: 'Contribution Bus Scolaire',
          threshold: 1500,
          icon: 'Bus',
          description: 'Le trajet qui garde les enfants sur le chemin de l\'école.',
        },
      ],
    },
    about: {
      title: 'Depuis plus de 40 ans, un foyer pour grandir.',
      p1: 'SOS Villages d\'Enfants Tunisie est une ONG apolitique, non religieuse et à but non lucratif. Elle accompagne les enfants sans soutien familial dans leur éducation et leur avenir, au sein de 4 villages SOS et de programmes d\'accueil familial, de renforcement des familles et d\'action humanitaire.',
      p2: 'Ce prototype prolonge sa campagne en supermarchés : rendre visible le geste des donateurs et remercier celles et ceux qui ajoutent 1 DT ou plus en caisse.',
      cta: 'Découvrir sur sosve.tn',
      secondary: 'Revoir le principe',
      source: 'Informations vérifiées sur sosve.tn · consultées le 2 décembre 2026.',
      facts: [
        {
          icon: 'Landmark',
          title: '4 villages SOS',
          text: 'Gammarth · Akouda · Mahrès · Siliana',
        },
        {
          icon: 'Users',
          title: 'Plus de 14 000',
          text: 'enfants et familles bénéficiaires',
        },
        {
          icon: 'School',
          title: 'Plus de 60 000',
          text: 'enfants exposés au risque de décrochage scolaire chaque année',
        },
        {
          icon: 'CalendarHeart',
          title: 'Depuis plus de 40 ans',
          text: 'un accompagnement au service des enfants en Tunisie',
        },
      ],
    },
    footer: {
      brandName: 'Merci SOS',
      brandSub: 'Villages d\'Enfants Tunisie',
      note: 'Un merci visible pour chaque don en caisse, et un impact rendu concret pour la scolarité des enfants.',
      navTitle: 'Explorer',
      nav: [
        { href: '#operation', label: 'Le principe' },
        { href: '#scanner', label: 'Scanner un ticket' },
        { href: '#impact', label: 'Impact collectif' },
        { href: '#apropos', label: 'L\'association' },
      ],
      disclaimerTitle: 'À propos de ce prototype',
      disclaimer:
        'Prototype de hackathon — Ceci n\'est pas le site officiel de SOS Villages d\'Enfants Tunisie.',
      legal: 'Aucun paiement collecté · Aucune photo conservée · Montants de démonstration.',
      bottom: [
        'Code for a Cause · SOS SUP\'COM',
        'Merci SOS · Prototype 2026',
        'Logos officiels : SOS Villages d\'Enfants Tunisie',
      ],
    },
    chat: {
      fab: 'Une question ?',
      open: 'Ouvrir l\'assistant SOS',
      close: 'Fermer l\'assistant SOS',
      title: 'Assistant SOS',
      status: 'Réponses vérifiées · démo',
      quickTitle: 'Questions rapides',
      placeholder: 'Posez votre question…',
      inputLabel: 'Votre question',
      send: 'Envoyer la question',
      typing: 'L\'assistant écrit',
      foot: 'Assistant démo · informations issues de sosve.tn · aucun paiement',
      intro:
        'Bonjour ! Je suis l\'assistant démo de Merci SOS. Posez-moi une question sur l\'opération 1 Dinar, l\'impact de votre don ou SOS Villages d\'Enfants Tunisie.',
      fallback:
        'Je n\'ai pas cette information dans mes sources vérifiées. Ce prototype s\'appuie uniquement sur les informations publiées par SOS Villages d\'Enfants Tunisie sur sosve.tn. Pour une question officielle, contactez directement l\'association via son site.',
      faq: [
        {
          question: 'C\'est quoi l\'opération 1 Dinar ?',
          keywords: ['1 dinar', 'dinar', 'operation', 'caisse', 'supermarche', 'ticket', 'دينار', 'عملية'],
          answer:
            'Dans les supermarchés partenaires, vous pouvez ajouter volontairement 1 DT ou plus en caisse. Sur votre ticket, la ligne apparaît comme « Don volontaire SOS ». Cette campagne soutient la scolarité des enfants accompagnés par SOS Villages d\'Enfants Tunisie. Ici, aucun paiement n\'est collecté : on vous remercie et on vous montre l\'impact.',
        },
        {
          question: 'Où va mon don ?',
          keywords: ['ou va', 'argent', 'utilise', 'impact', 'sert', 'scolarite', 'ecole', 'أين', 'تبرعي'],
          answer:
            'La campagne officielle « Votre dinar… contribue à leur scolarité » soutient la scolarité des enfants : stylos et cahiers, livres et kits scolaires, et transport scolaire. SOS Villages d\'Enfants Tunisie rappelle que plus de 60 000 enfants sont exposés au risque de décrochage scolaire chaque année. Source : sosve.tn.',
        },
        {
          question: 'Mes photos sont-elles enregistrées ?',
          keywords: ['photo', 'image', 'donnee', 'confidentiel', 'privacy', 'enregistre', 'conserve', 'stocke', 'صورة', 'خصوصية'],
          answer:
            'Non. Votre photo est lue directement dans votre navigateur (OCR local), puis oubliée. Elle n\'est jamais téléversée et aucune image n\'est conservée. Seul le montant saisi reste dans le stockage local de votre appareil, pour la démonstration.',
        },
        {
          question: 'Qui est SOS Villages d\'Enfants Tunisie ?',
          keywords: ['qui', 'association', 'ong', 'village', 'sos', 'mission', 'tunisie', 'جمعية', 'منظمة'],
          answer:
            'Une ONG apolitique, non religieuse et à but non lucratif, active en Tunisie depuis plus de 40 ans. Elle accompagne les enfants sans soutien familial dans leur éducation et leur avenir, avec 4 villages SOS à Gammarth, Akouda, Mahrès et Siliana. Plus de 14 000 enfants et familles sont bénéficiaires. Source : sosve.tn.',
        },
        {
          question: 'Pourquoi aucun bouton « Faire un don » ?',
          keywords: ['don', 'payer', 'paiement', 'pourquoi', 'acheter', 'bouton', 'تبرع', 'دفع'],
          answer:
            'Parce que ce site est un prototype de hackathon (Code for a Cause · SOS SUP\'COM). Sa seule mission est de remercier les donateurs de l\'opération en caisse et de rendre leur impact visible. Aucun paiement, formulaire de don ou lien de don n\'est présent ici.',
        },
        {
          question: 'Comment installer l\'application ?',
          keywords: ['installer', 'application', 'app', 'telephone', 'ecran accueil', 'pwa', 'تثبيت', 'تطبيق'],
          answer:
            'Touchez « Installer l\'app » dans l\'en-tête. Sur Android/Chrome, le navigateur propose l\'installation. Sur iPhone, ouvrez le bouton Partager de Safari, puis « Sur l\'écran d\'accueil ». L\'application s\'ouvre ensuite en plein écran, comme une application.',
        },
      ],
    },
    install: {
      title: 'Installer Merci SOS',
      close: 'Fermer',
      iosIntro:
        'Sur iPhone et iPad, l\'installation se fait depuis Safari. Aucune App Store nécessaire.',
      iosSteps: [
        {
          title: 'Ouvrez ce site dans Safari',
          text: 'L\'option d\'installation n\'apparaît pas toujours dans les autres navigateurs.',
        },
        {
          title: 'Touchez Partager',
          text: 'Le carré avec la flèche vers le haut, en bas de l\'écran.',
        },
        {
          title: 'Choisissez « Sur l\'écran d\'accueil »',
          text: 'Puis touchez « Ajouter ».',
        },
      ],
      androidIntro:
        'Votre navigateur peut ajouter Merci SOS à l\'écran d\'accueil, comme une application.',
      androidSteps: [
        {
          title: 'Ouvrez le menu du navigateur',
          text: 'Menu ⋮ sur Android, ou icône d\'installation dans la barre d\'adresse sur ordinateur.',
        },
        {
          title: 'Choisissez « Installer l\'application »',
          text: 'Ou « Ajouter à l\'écran d\'accueil ».',
        },
        {
          title: 'Confirmez',
          text: 'Merci SOS s\'ouvre ensuite en plein écran, comme une app.',
        },
      ],
      note: 'L\'installation est facultative : le site reste utilisable dans votre navigateur.',
      cta: 'J\'ai compris',
      disclaimer:
        'Prototype de hackathon — Ceci n\'est pas le site officiel de SOS Villages d\'Enfants Tunisie.',
    },
    toast: {
      installed: 'Merci SOS est installée. Retrouvez-la sur votre écran d\'accueil.',
      installStarted: 'Installation lancée. Merci !',
      added: '{amount} ajoutés au compteur collectif (démo).',
      offline: 'Serveur injoignable : le montant a été ajouté localement (démo).',
      reset: 'Démo réinitialisée : le total de départ est restauré.',
    },
    canvas: {
      eyebrow: 'VOTRE CARTE D\'IMPACT',
      thanks: 'MERCI',
      donorPrefix: 'Votre don de ',
      destinationLabel: 'DESTINATION',
      destination: 'Vers la réussite',
      signature: 'Chaque geste compte.',
      demo: 'Données démo',
      disclaimer:
        'Prototype de hackathon — Ceci n\'est pas le site officiel de SOS Villages d\'Enfants Tunisie.',
      footer: 'Merci SOS · Code for a Cause · {amount}',
      shareTitle: 'Merci SOS',
      shareText:
        'Mon don de {amount} a du cœur. {message} — Prototype Merci SOS (données démo).',
    },
    tiers: {
      pens: {
        label: 'Stylos & cahiers',
        message:
          'Merci ! Votre don de {amount} contribue à offrir des stylos et cahiers pour bien démarrer la semaine.',
      },
      kit: {
        label: 'Kit scolaire complet',
        message:
          'Magnifique geste ! Votre don de {amount} participe à équiper un enfant d\'un kit scolaire complet.',
      },
      bus: {
        label: 'Transport & livres',
        message:
          'Impact exceptionnel ! Votre don de {amount} aide à financer le transport en bus scolaire et des livres.',
      },
    },
  },
};

export function getSiteCopy(lang) {
  return SITE[lang] || SITE[DEFAULT_LANGUAGE];
}

export function normalizeSearch(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function answerFor(input, lang = DEFAULT_LANGUAGE) {
  const copy = getSiteCopy(lang);
  const text = normalizeSearch(input);
  let best = null;
  let bestScore = 0;

  for (const item of copy.chat.faq) {
    const score = item.keywords.reduce(
      (total, keyword) => (text.includes(normalizeSearch(keyword)) ? total + 1 : total),
      0,
    );
    if (score > bestScore) {
      best = item;
      bestScore = score;
    }
  }

  if (best && bestScore > 0) return best.answer;
  return copy.chat.fallback;
}
