/*
  =============================================================================
  SITE DATA CONFIGURATION (ملف بيانات الموقع)
  =============================================================================
  Everything on the website comes from this file.
  Change a name, phone number, summary, clinic, service, or FAQ here once,
  and it updates across the entire website (header, hero, page title,
  WhatsApp messages, phone links, clinics, and footer).

  Rules for safe editing:
  1. Keep quotes ("...") around text and commas (,) between items.
  2. Every bilingual field has:
       ar: "Arabic text"
       en: "English text"
  =============================================================================
*/

/* ---------------------------------------------------------------------------
   1. DOCTOR INFO (Change here -> updates Header, Hero, Title, Footer, WhatsApp)
   --------------------------------------------------------------------------- */
const DOCTOR = {
  name: {
    ar: "د. خالد المنشاوي",
    en: "Dr. Khaled El-Menshawy",
  },
  title: {
    ar: "استشاري جراحة العظام والمفاصل والعمود الفقري",
    en: "Consultant Orthopedic Surgeon",
  },
  // Short bio shown in the top hero banner
  heroBio: {
    ar: "أكثر من ٢٠ سنة في علاج آلام المفاصل والعمود الفقري وإصابات الملاعب. تشخيص واضح، ونصيحة صادقة، وخطة علاج تفهمها.",
    en: "Over 20 years of treating joint, spine and sports injuries. A clear diagnosis, honest advice, and a plan you understand.",
  },
  // Detailed summary shown in the "About the doctor" section
  aboutSummary: {
    ar: "أستاذ جراحة العظام بجامعة القاهرة. يؤمن أن أغلب الحالات تتحسن بدون جراحة لو التشخيص صح، ولا يلجأ للعملية إلا عند الحاجة الفعلية.",
    en: "Dr. Khaled is a professor of orthopedic surgery at Cairo University. He believes most patients can avoid surgery with the right diagnosis, and operates only when it is truly needed.",
  },
  image: "images/doctor_image.jpg",
  logo: "images/logo.svg",
  copyrightYear: {
    ar: "٢٠٢٦",
    en: "2026",
  },
};

/* ---------------------------------------------------------------------------
   2. PHONE & WHATSAPP (Change mainPhone once -> updates all Call & WhatsApp links)
   --------------------------------------------------------------------------- */
const CONTACT = {
  // Main phone number (write it naturally, e.g. "0100 000 0001")
  mainPhone: "01096480315",

  // Optional: set a different WhatsApp number, or leave "" to use mainPhone
  whatsappNumber: "01096480315",

  // Country calling code without + (Egypt = "20")
  countryCode: "20",

  // Clinic email address (used for the Email button)
  email: "example@gmail.com",
};

/* ---------------------------------------------------------------------------
   2B. WHATSAPP MESSAGE TEMPLATES (Easy to customize)
   Placeholders:
     {clinic}   -> Clinic name
     {name}     -> Patient name (from booking form)
     {phone}    -> Patient phone (from booking form)
     {noteLine} -> Optional note line (from booking form)
   --------------------------------------------------------------------------- */
const WHATSAPP_MESSAGES = {
  // General "Book on WhatsApp" / "Book now" buttons (Header, Hero, Mobile Dock)
  general: {
    ar: `السلام عليكم ورحمة الله وبركاته\nأرغب في حجز موعد كشف مع ${DOCTOR.name.ar}.\nبرجاء إفادتي بأقرب المواعيد المتاحة.`,
    en: `Hello, I would like to book a consultation with ${DOCTOR.name.en}.\nPlease let me know the earliest available appointments.`,
  },

  // "Book here" button inside a specific clinic card
  clinic: {
    ar: `السلام عليكم ورحمة الله وبركاته\nأرغب في حجز موعد كشف مع ${DOCTOR.name.ar} في {clinic}.\nبرجاء إفادتي بأقرب المواعيد المتاحة.`,
    en: `Hello, I would like to book a consultation with ${DOCTOR.name.en} at {clinic}.\nPlease let me know the earliest available appointments.`,
  },

  // Booking form message
  bookingForm: {
    ar: `السلام عليكم ورحمة الله وبركاته\nطلب حجز موعد جديد مع ${DOCTOR.name.ar}:\n• الاسم: {name}\n• رقم الموبايل: {phone}\n• العيادة: {clinic}{noteLine}`,
    en: `Hello, new appointment request for ${DOCTOR.name.en}:\n• Name: {name}\n• Phone: {phone}\n• Clinic: {clinic}{noteLine}`,
  },

  // Prefix added before the patient's optional note
  notePrefix: {
    ar: "\n• ملاحظة: ",
    en: "\n• Note: ",
  },
};

/* ---------------------------------------------------------------------------
   2C. EMAIL MESSAGE (opens the visitor's own mail app with this subject)
   --------------------------------------------------------------------------- */
const EMAIL_MESSAGES = {
  subject: {
    ar: `استفسار / حجز موعد - ${DOCTOR.name.ar}`,
    en: `Inquiry / Appointment - ${DOCTOR.name.en}`,
  },
};

/* ---------------------------------------------------------------------------
   2D. SOCIAL MEDIA LINKS (Leave url as "" to hide any platform)
   For email just write "name@gmail.com" (it opens the phone's mail app).
   --------------------------------------------------------------------------- */
const SOCIAL_LINKS = [
  {
    id: "facebook",
    label: { ar: "فيسبوك", en: "Facebook" },
    url: "https://www.facebook.com/",
  },
  {
    id: "instagram",
    label: { ar: "إنستجرام", en: "Instagram" },
    url: "https://www.instagram.com/",
  },
  {
    id: "tiktok",
    label: { ar: "تيك توك", en: "TikTok" },
    url: "https://www.tiktok.com/",
  },
  {
    id: "email",
    label: { ar: "ايميل", en: "Email" },
    url: CONTACT.email,
  },
];

/* ---------------------------------------------------------------------------
   3. CAREER TIMELINE
   --------------------------------------------------------------------------- */
const TIMELINE = [
  {
    year: "2003",
    text: {
      ar: "تخرج في كلية الطب جامعة القاهرة",
      en: "Graduated, Cairo University Faculty of Medicine",
    },
  },
  {
    year: "2008",
    text: {
      ar: "دكتوراه جراحة العظام",
      en: "MD in Orthopedic Surgery",
    },
  },
  {
    year: "2012",
    text: {
      ar: "زمالة تبديل المفاصل في إدنبرة (المملكة المتحدة)",
      en: "Joint replacement fellowship, Edinburgh (UK)",
    },
  },
  {
    year: "2016",
    text: {
      ar: "أستاذ جراحة العظام بجامعة القاهرة",
      en: "Professor of Orthopedics, Cairo University",
    },
  },
  {
    year: "2024",
    text: {
      ar: "افتتاح العيادة الثالثة وأكثر من ٣٥٬٠٠٠ مريض",
      en: "Opened the third clinic, 35,000+ patients treated",
    },
  },
];

/* ---------------------------------------------------------------------------
   4. SERVICES
   --------------------------------------------------------------------------- */
const SERVICES = [
  {
    title: { ar: "الركبة والحوض", en: "Knee & hip" },
    description: {
      ar: "تشخيص وحقن وتبديل المفاصل.",
      en: "Diagnosis, injections and joint replacement.",
    },
  },
  {
    title: { ar: "العمود الفقري", en: "Spine & back pain" },
    description: {
      ar: "الانزلاق الغضروفي وآلام الرقبة والظهر.",
      en: "Disc problems, neck and lower back pain.",
    },
  },
  {
    title: { ar: "إصابات الملاعب", en: "Sports injuries" },
    description: {
      ar: "قطع الرباط الصليبي والغضروف بالمنظار.",
      en: "Ligament and meniscus tears, arthroscopy.",
    },
  },
  {
    title: { ar: "الكسور", en: "Fractures" },
    description: {
      ar: "علاج سريع ودقيق للكبار والأطفال.",
      en: "Fast, careful treatment for adults and children.",
    },
  },
  {
    title: { ar: "الكتف واليد", en: "Shoulder & hand" },
    description: {
      ar: "الكتف المتجمد وعصب اليد وغيرها.",
      en: "Frozen shoulder, carpal tunnel and more.",
    },
  },
  {
    title: { ar: "استشارة ثانية", en: "Second opinion" },
    description: {
      ar: "هات أشعتك واسمع رأي واضح قبل أي قرار.",
      en: "Bring your scans and get a clear opinion before any decision.",
    },
  },
];

/* ---------------------------------------------------------------------------
   5. CLINICS (Locations, Hours, Phones, Maps)
   Leave clinic phone as "" to automatically use CONTACT.mainPhone
   mapQuery = address text for Google Maps (add directionsUrl / mapEmbedUrl
   only if you want to override the automatic links)
   --------------------------------------------------------------------------- */
const CLINICS = [
  {
    id: "mohandseen", // Unique short ID (English letters/numbers only)
    tabName: { ar: "المهندسين", en: "Mohandseen" },
    clinicName: { ar: "عيادة المهندسين", en: "Mohandseen Clinic" },
    image: "images/clinic-mohandseen.svg",
    address: {
      ar: "١٢ شارع جامعة الدول العربية، المهندسين، الجيزة",
      en: "12 Gamet El-Dowal El-Arabia St., Mohandseen, Giza",
    },
    hours: {
      ar: "السبت والإثنين والأربعاء · ٥–١٠ مساءً",
      en: "Sat, Mon, Wed · 5–10 PM",
    },
    phone: "01096480315", // Empty = automatically uses CONTACT.mainPhone
    mapQuery: "Gamet El Dowal El Arabia Mohandseen Giza", // Google Maps searches for this text (directions + embedded map)
  },
  {
    id: "nasrcity",
    tabName: { ar: "مدينة نصر", en: "Nasr City" },
    clinicName: { ar: "عيادة مدينة نصر", en: "Nasr City Clinic" },
    image: "images/clinic-nasrcity.svg",
    address: {
      ar: "٤٥ شارع عباس العقاد، مدينة نصر، القاهرة",
      en: "45 Abbas El-Akkad St., Nasr City, Cairo",
    },
    hours: {
      ar: "الأحد والثلاثاء · ٤–٩ مساءً",
      en: "Sun, Tue · 4–9 PM",
    },
    phone: "01096480315",
    mapQuery: "Abbas El Akkad Nasr City Cairo", // Google Maps searches for this text (directions + embedded map)
  },
  {
    id: "newcairo",
    tabName: { ar: "التجمع الخامس", en: "Fifth Settlement" },
    clinicName: { ar: "عيادة التجمع الخامس", en: "Fifth Settlement Clinic" },
    image: "images/clinic-newcairo.svg",
    address: {
      ar: "شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة",
      en: "North 90th St., Fifth Settlement, New Cairo",
    },
    hours: {
      ar: "الخميس والجمعة · ٢–٨ مساءً",
      en: "Thu, Fri · 2–8 PM",
    },
    phone: "01096480315",
    mapQuery: "North 90th Street Fifth Settlement New Cairo", // Google Maps searches for this text (directions + embedded map)
  },
];

/* ---------------------------------------------------------------------------
   6. FAQ (Frequently Asked Questions)
   --------------------------------------------------------------------------- */
const FAQ = [
  {
    question: {
      ar: "كام سعر الكشف؟",
      en: "How much is the consultation?",
    },
    answer: {
      ar: "الكشف ٥٠٠ جنيه ويشمل متابعة مجانية خلال ١٤ يوم.",
      en: "The fee is 500 EGP and includes one free follow-up within 14 days.",
    },
  },
  {
    question: {
      ar: "أجيب إيه معايا؟",
      en: "What should I bring?",
    },
    answer: {
      ar: "أي أشعة أو رنين أو تحاليل قديمة، وأسماء الأدوية اللي بتاخدها.",
      en: "Any previous X-rays, MRI scans, lab results and your medication list.",
    },
  },
  {
    question: {
      ar: "هل هحتاج عملية؟",
      en: "Will I need surgery?",
    },
    answer: {
      ar: "أغلب الحالات بتتحسن بدون جراحة، والدكتور هيقولك بصراحة بعد الكشف.",
      en: "Most cases improve without surgery. The doctor will tell you honestly after the examination.",
    },
  },
  {
    question: {
      ar: "ينفع أغيّر ميعادي؟",
      en: "Can I change my appointment?",
    },
    answer: {
      ar: "أيوه، ابعتلنا على واتساب قبلها بيوم على الأقل.",
      en: "Yes, just message us on WhatsApp at least a day before.",
    },
  },
];

/* ---------------------------------------------------------------------------
   7. ASSEMBLED SITE DATA & UI LABELS (Automatically linked to sections 1-6)
   --------------------------------------------------------------------------- */
const SITE_DATA = {
  defaultLang: "ar", // "ar" for Arabic (default), "en" for English

  contact: {
    mainPhone: CONTACT.mainPhone,
    whatsappNumber: CONTACT.whatsappNumber || CONTACT.mainPhone,
    countryCode: CONTACT.countryCode,
    whatsappMessages: WHATSAPP_MESSAGES,
    emailSubject: EMAIL_MESSAGES.subject,
  },

  meta: {
    title: {
      ar: `${DOCTOR.name.ar} | ${DOCTOR.title.ar}`,
      en: `${DOCTOR.name.en} | ${DOCTOR.title.en}`,
    },
    description: {
      ar: `${DOCTOR.name.ar} ${DOCTOR.title.ar}. احجز في ${CLINICS.map((c) => c.tabName.ar).join(" أو ")}.`,
      en: `${DOCTOR.name.en}, ${DOCTOR.title.en}. Book in ${CLINICS.map((c) => c.tabName.en).join(", ")}.`,
    },
  },

  header: {
    logo: DOCTOR.logo,
    brandName: DOCTOR.name,
    navLinks: [
      { href: "#about", label: { ar: "عن الدكتور", en: "About" } },
      { href: "#services", label: { ar: "الخدمات", en: "Services" } },
      { href: "#clinics", label: { ar: "العيادات", en: "Clinics" } },
      { href: "#booking", label: { ar: "الحجز", en: "Book" } },
      { href: "#faq", label: { ar: "أسئلة شائعة", en: "FAQ" } },
    ],
    bookButton: { ar: "احجز الآن", en: "Book now" },
    menuAriaLabel: { ar: "القائمة", en: "Menu" },
    langButton: { switchToEn: "EN", switchToAr: "عربي" },
  },

  hero: {
    image: DOCTOR.image,
    imageAlt: DOCTOR.name,
    name: DOCTOR.name,
    title: DOCTOR.title,
    bio: DOCTOR.heroBio,
    whatsappCta: { ar: "احجز على واتساب", en: "Book on WhatsApp" },
    callCta: { ar: "اتصل بالعيادة", en: "Call the clinic" },
  },

  about: {
    heading: { ar: "عن الدكتور", en: "About the doctor" },
    summary: DOCTOR.aboutSummary,
    timeline: TIMELINE,
  },

  services: {
    heading: { ar: "الخدمات", en: "Services" },
    subtitle: {
      ar: "كل اللي ممكن تحتاجه في مكان واحد.",
      en: "Everything you may need, in one place.",
    },
    items: SERVICES,
  },

  clinics: {
    heading: { ar: "العيادات", en: "Clinics" },
    subtitle: {
      ar: "اختار أقرب عيادة ليك.",
      en: "Pick the clinic nearest to you.",
    },
    labels: {
      address: { ar: "العنوان", en: "Address" },
      hours: { ar: "المواعيد", en: "Days and hours" },
      phone: { ar: "التليفون", en: "Phone" },
      bookHere: { ar: "احجز هنا", en: "Book here" },
      directions: { ar: "الاتجاهات", en: "Directions" },
    },
    items: CLINICS,
  },

  booking: {
    heading: { ar: "إزاي تحجز؟", en: "How to book" },
    subtitle: {
      ar: "٣ خطوات بسيطة",
      en: "Three simple steps",
    },
    steps: [
      { ar: "املأ البيانات في النموذج.", en: "Fill in the form." },
      {
        ar: "اضغط الزر وهيفتح واتساب برسالتك جاهزة.",
        en: "Press the button. WhatsApp opens with your message ready.",
      },
      {
        ar: "هنرد عليك بميعاد الكشف المؤكد.",
        en: "We reply with the exact time of your visit.",
      },
    ],
    form: {
      nameLabel: { ar: "الاسم", en: "Your name" },
      phoneLabel: { ar: "رقم الموبايل", en: "Phone number" },
      clinicLabel: { ar: "العيادة", en: "Clinic" },
      noteLabel: { ar: "ملاحظة (اختياري)", en: "Short note (optional)" },
      submitButton: { ar: "أرسل على واتساب", en: "Send on WhatsApp" },
    },
  },

  faq: {
    heading: { ar: "أسئلة شائعة", en: "Common questions" },
    items: FAQ,
  },

  footer: {
    socialLabel: {
      ar: "ابق علي تواصل",
      en: "Stay connected",
    },
    socialSubtitle: {
      ar: "تابعنا للحصول على نصائح صحية وأخبار وتحديثات العيادة.",
      en: "Follow for health tips, news, and clinic updates.",
    },
    socialLinks: SOCIAL_LINKS,
    copyright: {
      ar: `© ${DOCTOR.copyrightYear.ar} ${DOCTOR.name.ar}. جميع الحقوق محفوظة.`,
      en: `© ${DOCTOR.copyrightYear.en} ${DOCTOR.name.en}. All rights reserved.`,
    },
  },

  // Small window shown when a visitor taps the Email button
  emailDialog: {
    title: { ar: "تواصل عبر الإيميل", en: "Contact by email" },
    openApp: { ar: "فتح تطبيق البريد", en: "Open mail app" },
    openGmail: { ar: "فتح Gmail", en: "Open Gmail" },
    copy: { ar: "نسخ العنوان", en: "Copy address" },
    copied: { ar: "تم النسخ ✓", en: "Copied ✓" },
    close: { ar: "إغلاق", en: "Close" },
  },

  dock: {
    call: { ar: "اتصل", en: "Call" },
    whatsapp: { ar: "واتساب", en: "WhatsApp" },
  },
};
