// Doctor-specific profile, contact, services, and clinic information.
const SITE_DATA = {
  doctor: {
    name: {
      ar: "د. خالد المنشاوي",
      en: "Dr. Khaled El-Menshawy",
    },
    title: {
      ar: "استشاري جراحة العظام والمفاصل والعمود الفقري",
      en: "Consultant Orthopedic Surgeon",
    },
    // Short text shown in the hero (top banner)
    heroBio: {
      ar: "أكثر من ٢٠ سنة في علاج آلام المفاصل والعمود الفقري وإصابات الملاعب. تشخيص واضح، ونصيحة صادقة، وخطة علاج تفهمها.",
      en: "Over 20 years of treating joint, spine and sports injuries. A clear diagnosis, honest advice, and a plan you understand.",
    },
    // Longer text shown in the "About the doctor" section
    aboutSummary: {
      ar: "أستاذ جراحة العظام بجامعة القاهرة. يؤمن أن أغلب الحالات تتحسن بدون جراحة لو التشخيص صح، ولا يلجأ للعملية إلا عند الحاجة الفعلية.",
      en: "Dr. Khaled is a professor of orthopedic surgery at Cairo University. He believes most patients can avoid surgery with the right diagnosis, and operates only when it is truly needed.",
    },
    photo: "images/doctor_image.jpg", // hero portrait
    logo: "images/logo.svg", // header logo and browser-tab icon
  },

  /* ---------------------------------------------------------------------------
     CONTACT
     Used by every Call / WhatsApp button and by the footer email button.
     Write numbers naturally, for example "0100 000 0001".
     --------------------------------------------------------------------------- */
  contact: {
    phone: "01096480315", // main number (Call buttons + default for clinics)
    whatsapp: "01096480315", // "" = use the main phone number
    email: "example@gmail.com", // "" = hide the email button in the footer
  },

  /* ---------------------------------------------------------------------------
     SOCIAL LINKS (footer)
     Supported ids: "facebook", "instagram", "tiktok".
     Leave url as "" to hide a platform. The email button is added
     automatically from contact.email above.
     --------------------------------------------------------------------------- */
  social: [
    {
      id: "facebook",
      url: "https://www.facebook.com/",
    },
    {
      id: "instagram",
      url: "https://www.instagram.com/",
    },
    {
      id: "tiktok",
      url: "https://www.tiktok.com/",
    },
  ],

  /* ---------------------------------------------------------------------------
     CAREER TIMELINE
     --------------------------------------------------------------------------- */
  timeline: [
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
  ],

  /* ---------------------------------------------------------------------------
     SERVICES
     --------------------------------------------------------------------------- */
  services: [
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
  ],

  /* ---------------------------------------------------------------------------
     CLINICS
     One object per clinic. The tabs, the map, the directions button and the
     clinic drop-down in the booking form are all built from this list.

       id          short unique name, English letters/numbers only
       phone       "" = use contact.phone
       directionsUrl   Google Maps link of the "Directions" button ("" = button hidden)
       mapEmbedUrl     Google Maps embed link of the map ("" = map hidden)
     --------------------------------------------------------------------------- */
  clinics: [
    {
      id: "mohandseen",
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
      phone: "01096480315",
      directionsUrl: "https://maps.app.goo.gl/a1RBZsdtexvUvAZL9",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27628.496887425175!2d31.183459724105443!3d30.049418092559563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14584131cac08c7d%3A0xbd00be7b9494a8f4!2sMohandessin%2C%20Giza%20Governorate!5e0!3m2!1sen!2seg!4v1796908543654!5m2!1sen!2seg",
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
      directionsUrl: "https://maps.app.goo.gl/biDT6iJoBNpn6cyT8",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.3091442832397!2d31.335557676055622!3d30.056671917990553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583e65c130f951%3A0xd2b9714b75fc3cb5!2sAbbas%20El-Akkad%2C%20Nasr%20City%2C%20Cairo%20Governorate!5e0!3m2!1sen!2seg!4v1796908255500!5m2!1sen!2seg",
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
      directionsUrl: "https://maps.app.goo.gl/gL6CvFHw1wB2GkLK6",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d32872.1116423687!2d31.38917915072856!3d30.0008305050379!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583cc75436d909%3A0x7f921d4528ec3e03!2sThe%205th%20Settlement%2C%20Industrial%20Area%2C%20New%20Cairo%201%2C%20Cairo%20Governorate!5e0!3m2!1sen!2seg!4v1796908637369!5m2!1sen!2seg",
    },
  ],

  /* ---------------------------------------------------------------------------
     FAQ
     --------------------------------------------------------------------------- */
  faq: [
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
  ]
};
