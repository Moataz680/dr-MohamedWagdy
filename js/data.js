// Doctor-specific profile, contact, services, and clinic information.
const SITE_DATA = {
  doctor: {
    name: {
      ar: "د. محمد وجدي",
      en: "Dr. Mohamed Wagdy",
    },
    title: {
      ar: "استشاري تصحيح الإبصار وجراحات الشبكية",
      en: "Consultant in Refractive Surgery & Retinal Surgery",
    },
    heroBio: {
      ar: "متخصص في تصحيح الإبصار بالليزك والفيمتوليزك، وعلاج المياه البيضاء بالليزر، وجراحات الشبكية، مع الاهتمام بتقديم رعاية دقيقة تناسب احتياجات كل مريض.",
    en: "Specializing in LASIK and Femto-LASIK vision correction, laser cataract treatment, and retinal surgery, with a focus on personalized care tailored to each patient's needs.",
    },
    aboutSummary: {
      ar: "يقدم د. محمد وجدي خدمات متخصصة في تصحيح الإبصار بالليزك والفيمتوليزك، وعلاج المياه البيضاء بالليزر، وجراحات الشبكية، مع الحرص على تقييم كل حالة بعناية واختيار الحلول العلاجية المناسبة لتحقيق أفضل رعاية ممكنة لصحة العين.",
      en: "Dr. Mohamed Wagdy provides specialized care in LASIK and Femto-LASIK vision correction, laser cataract treatment, and retinal surgery. He emphasizes careful evaluation and individualized treatment approaches to support each patient's eye health and visual needs.",
    },
    photo: "images/doctor_image.webp", // hero portrait
    logo: "images/logo.svg", // header logo and browser-tab icon
  },

  /* ---------------------------------------------------------------------------
     CONTACT
     Used by every Call / WhatsApp button and by the footer email button.
     Write numbers naturally, for example "0100 000 0001".
     --------------------------------------------------------------------------- */
  contact: {
    phone: "010 68286277", // main number (Call buttons + default for clinics)
    whatsapp: "010 68286277", // "" = use the main phone number
    email: "dr.mohamed.wagdy1@gmail.com", // "" = hide the email button in the footer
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
      url: "https://www.facebook.com/Dr.MohamedWagdyofficial",
    },
    {
      id: "instagram",
      url: "https://www.instagram.com/dr.mohamedwagdyofficial",
    },
    {
      id: "tiktok",
      url: "https://www.tiktok.com/@dr.mohamedwagdyofficial",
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
    en: "Graduated from Cairo University Faculty of Medicine",
  },
},
{
  year: "2008",
  text: {
    ar: "حصل على درجة الماجستير في طب وجراحة العيون",
    en: "Earned a Master's Degree in Ophthalmology",
  },
},
{
  year: "2012",
  text: {
    ar: "تخصص في جراحات تصحيح الإبصار والليزك",
    en: "Specialized in Refractive Surgery and LASIK",
  },
},
{
  year: "2016",
  text: {
    ar: "توسع في تخصص جراحات الشبكية والمياه البيضاء",
    en: "Expanded expertise in Retinal and Cataract Surgery",
  },
},
{
  year: "2024",
  text: {
    ar: "يقدم خدمات متخصصة في تصحيح الإبصار وجراحات الشبكية",
    en: "Providing specialized care in refractive and retinal surgery",
  },
},
  ],

  /* ---------------------------------------------------------------------------
     SERVICES
     --------------------------------------------------------------------------- */
  services: [
  {
    title: {
      ar: "تصحيح الإبصار",
      en: "Vision Correction",
    },
    description: {
      ar: "تصحيح عيوب الإبصار باستخدام الليزك والفيمتوليزك بعد تقييم الحالة.",
      en: "Vision correction using LASIK and Femto-LASIK following a comprehensive assessment.",
    },
  },
  {
    title: {
      ar: "المياه البيضاء",
      en: "Cataract Surgery",
    },
    description: {
      ar: "تشخيص وعلاج المياه البيضاء باستخدام التقنيات الجراحية والليزر المناسبة.",
      en: "Diagnosis and treatment of cataracts using appropriate surgical and laser techniques.",
    },
  },
  {
    title: {
      ar: "جراحات الشبكية",
      en: "Retinal Surgery",
    },
    description: {
      ar: "تشخيص وعلاج أمراض الشبكية وتقييم الحالات التي تحتاج إلى تدخل جراحي.",
      en: "Diagnosis and treatment of retinal conditions and assessment of cases requiring surgical intervention.",
    },
  },
  {
    title: {
      ar: "فحص وتقييم الإبصار",
      en: "Vision Assessment",
    },
    description: {
      ar: "تقييم صحة العين وقياس عيوب الإبصار لتحديد الخيارات العلاجية المناسبة.",
      en: "Eye health and vision assessment to determine suitable treatment options.",
    },
  },
  {
    title: {
      ar: "استشارات العيون",
      en: "Eye Care Consultation",
    },
    description: {
      ar: "استشارات متخصصة لفهم مشكلات العين ومناقشة طرق العلاج المناسبة لكل حالة.",
      en: "Specialized consultations to evaluate eye conditions and discuss appropriate treatment options.",
    },
  },
  {
    title: {
      ar: "رأي طبي آخر",
      en: "Second Opinion",
    },
    description: {
      ar: "مراجعة التشخيص والفحوصات ومناقشة الخيارات العلاجية قبل اتخاذ القرار.",
      en: "Review of diagnoses and medical tests to discuss treatment options before making a decision.",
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
      id: "obour",
      tabName: { ar: "العبور", en: "Obour" },
      clinicName: { ar: "عيادة العبور", en: "Obour Clinic" },
      image: "images/clinic.svg", 
      address: {
        ar: "ميديكال ديستينيشن، محور العبور الرئيسي، العبور، القليوبية",
        en: "Medical Destination, Main Obour Axis, Obour, Qalyubia, Egypt",
      },     
      hours: {
        ar: "الاثنين 4-6م و الثلثاء 7-9م",
        en: "mon 4–6 PM, tue 7–9 PM",
      },
      phone: "010 68286277",
      directionsUrl: "https://maps.app.goo.gl/e3nEDmn5iXVt1vFR8",
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3447.7391711476007!2d31.455863!3d30.215991000000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14581b0885ceb81b%3A0xadbc91b06852a37!2z2K_Zg9iq2YjYsSDZhdit2YXYryDZiNis2K_ZiiAtINin2LPYqti02KfYsdmKINiq2LXYrdmK2K0g2KfZhNil2KjYtdin2LEg2YjYp9mE2YXZitin2Ycg2KfZhNio2YrYttin2KEg2YjYrNix2KfYrdin2Kog2KfZhNi02KjZg9mK2Kk!5e0!3m2!1sen!2seg!4v1796988865648!5m2!1sen!2seg",
    },
],

  /* ---------------------------------------------------------------------------
     FAQ
     --------------------------------------------------------------------------- */
faq: [
  {
    question: {
      ar: "إيه عمليات تصحيح الإبصار المتاحة؟",
      en: "What vision correction procedures are available?",
    },
    answer: {
      ar: "تشمل خدمات تصحيح الإبصار الليزك والفيمتوليزك، ويتم تحديد التقنية المناسبة حسب فحص العين وتقييم الحالة.",
      en: "Vision correction services include LASIK and Femto-LASIK. The suitable procedure is determined following a comprehensive eye examination.",
    },
  },
  {
    question: {
      ar: "هل المياه البيضاء بتتعالج بالليزر؟",
      en: "Can cataracts be treated with laser?",
    },
    answer: {
      ar: "تتوفر تقنيات حديثة لعلاج المياه البيضاء، ويتم تحديد الطريقة الأنسب حسب حالة العين واحتياجات المريض.",
      en: "Modern techniques are available for cataract treatment. The most suitable approach depends on the patient's eye condition and individual needs.",
    },
  },
  {
    question: {
      ar: "إمتى أحتاج أزور دكتور الشبكية؟",
      en: "When should I see a retinal specialist?",
    },
    answer: {
      ar: "لو بتعاني من تغيرات في الرؤية أو عندك مشكلة معروفة في الشبكية، يُنصح بحجز كشف لتقييم الحالة وتحديد العلاج المناسب.",
      en: "If you experience changes in vision or have a known retinal condition, an examination is recommended to assess your condition and determine appropriate treatment.",
    },
  },
  {
    question: {
      ar: "إزاي أحجز موعد؟",
      en: "How can I book an appointment?",
    },
    answer: {
      ar: "تقدر تتواصل مع العيادة عن طريق واتساب أو الهاتف للاستفسار عن المواعيد المتاحة وتأكيد حجزك.",
      en: "You can contact the clinic via WhatsApp or phone to inquire about available appointments and confirm your booking.",
    },
  },
],
};
