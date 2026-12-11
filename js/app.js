/* =============================================================================
   CLINIC WEBSITE SCRIPT (js/app.js)

   What this file does:
     1. Fills the page with the doctor's data from js/data.js
     2. Builds the lists (career, services, clinics, FAQ, social links)
     3. Switches between Arabic and English
     4. Handles the buttons, the clinic tabs, the booking form and the email window

   What this file does NOT contain:
     - Fixed website text: it is written directly in index.html
       (Arabic as normal text, English in the data-en attribute).
     - Doctor information: it lives in js/data.js.
   ============================================================================= */

/* =============================================================================
   1. SETTINGS
   ============================================================================= */
const DEFAULT_LANGUAGE = "ar";
const PHONE_COUNTRY_CODE = "20"; // added to numbers that start with 0 (20 = Egypt)
const TEXT_DIRECTION = { ar: "rtl", en: "ltr" };
const STORAGE_KEY = "lang"; // where the visitor's language choice is remembered

// Ready-made messages (WhatsApp and email). They are built from code, so they live here.
// Words available: {doctorName} {clinic} {name} {phone} {note} {noteLine}
const MESSAGES = {
  // "Book now" buttons in the header, hero and mobile bar
  whatsappGeneral: {
    ar: "السلام عليكم ورحمة الله وبركاته\nأرغب في حجز موعد كشف مع {doctorName}.\nبرجاء إفادتي بأقرب المواعيد المتاحة.",
    en: "Hello, I would like to book a consultation with {doctorName}.\nPlease let me know the earliest available appointments.",
  },

  // "Book here" button inside a clinic card
  whatsappClinic: {
    ar: "السلام عليكم ورحمة الله وبركاته\nأرغب في حجز موعد كشف مع {doctorName} في {clinic}.\nبرجاء إفادتي بأقرب المواعيد المتاحة.",
    en: "Hello, I would like to book a consultation with {doctorName} at {clinic}.\nPlease let me know the earliest available appointments.",
  },

  // Message created by the booking form
  whatsappBooking: {
    ar: "السلام عليكم ورحمة الله وبركاته\nطلب حجز موعد جديد مع {doctorName}:\n• الاسم: {name}\n• رقم الموبايل: {phone}\n• العيادة: {clinic}{noteLine}",
    en: "Hello, new appointment request for {doctorName}:\n• Name: {name}\n• Phone: {phone}\n• Clinic: {clinic}{noteLine}",
  },

  // Added to the booking message only when the patient wrote a note
  bookingNote: {
    ar: "\n• ملاحظة: {note}",
    en: "\n• Note: {note}",
  },

  // Subject of the email opened from the email window
  emailSubject: {
    ar: "استفسار / حجز موعد - {doctorName}",
    en: "Inquiry / Appointment - {doctorName}",
  },
};

/* =============================================================================
   2. HELPERS
   ============================================================================= */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

let language = DEFAULT_LANGUAGE;

// Returns the text of the current language from { ar: "...", en: "..." }.
// Falls back to Arabic when the English text is missing.
function pick(copy) {
  if (typeof copy === "string") return copy;
  return copy?.[language] || copy?.ar || "";
}

// Replaces {words} in a message template with the given values.
function fillMessage(template, values = {}) {
  return pick(template).replace(/\{(\w+)\}/g, (_, key) => pick(values[key] ?? ""));
}

// Stores both languages on an element so applyLanguage() can switch them later.
function setCopy(element, copy) {
  element.dataset.ar = copy?.ar || "";
  element.dataset.en = copy?.en || "";
}

// Makes a fresh copy of a <template> from index.html.
function cloneTemplate(id) {
  return document.importNode($(`#${id}`).content.firstElementChild, true);
}

// Phone numbers -> international digits, e.g. "01096480315" -> "201096480315".
function internationalNumber(value) {
  const raw = String(value || "").trim();
  const digits = raw.replace(/\D/g, "");
  if (raw.startsWith("+")) return digits;
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.startsWith("0")) return PHONE_COUNTRY_CODE + digits.slice(1);
  return digits;
}

function callLink(number) {
  const normalized = internationalNumber(number);
  return normalized ? `tel:+${normalized}` : "#";
}

function whatsappLink(number, text) {
  const normalized = internationalNumber(number);
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return normalized ? `https://wa.me/${normalized}${query}` : "#";
}

// Number shown and called in a clinic card.
function clinicCallNumber(clinic) {
  return clinic.phone || SITE_DATA.contact.phone;
}

// Number used for WhatsApp booking in a clinic card and in the booking form.
function clinicWhatsappNumber(clinic) {
  return clinic?.phone || SITE_DATA.contact.whatsapp || SITE_DATA.contact.phone;
}

/* =============================================================================
   3. BUILD THE PAGE FROM js/data.js
   Each function fills one part of index.html. They run once, when the page opens.
   ============================================================================= */

// Doctor name, title and bio, photo and logo.
function renderDoctor() {
  const { doctor } = SITE_DATA;
  $$("[data-doctor]").forEach((element) => setCopy(element, doctor[element.dataset.doctor]));
  $(".brand img").src = doctor.logo;
  $(".hero-photo img").src = doctor.photo;
  $('link[rel="icon"]').href = doctor.logo;
}

// Career entries -> #timeline
// function renderTimeline() {
//   $("#timeline").replaceChildren(...SITE_DATA.timeline.map((item) => {
//     const row = cloneTemplate("timeline-template");
//     $(".timeline-year", row).textContent = item.year;
//     setCopy($("span", row), item.text);
//     return row;
//   }));
// }

// Services -> #service-list
function renderServices() {
  $("#service-list").replaceChildren(...SITE_DATA.services.map((item) => {
    const row = cloneTemplate("service-template");
    setCopy($("h3", row), item.title);
    setCopy($("p", row), item.description);
    return row;
  }));
}

// FAQ -> #faq-list
function renderFaq() {
  $("#faq-list").replaceChildren(...SITE_DATA.faq.map((item) => {
    const row = cloneTemplate("faq-template");
    setCopy($("summary", row), item.question);
    setCopy($("p", row), item.answer);
    return row;
  }));
}

// Clinics -> tabs, panels (details + map) and the clinic list of the booking form.
function renderClinics() {
  const tabs = [];
  const panels = [];
  const options = [];

  SITE_DATA.clinics.forEach((clinic) => {
    // Tab button
    const tab = cloneTemplate("clinic-tab-template");
    tab.id = `tab-${clinic.id}`;
    tab.dataset.clinicTab = clinic.id;
    tab.setAttribute("aria-controls", `panel-${clinic.id}`);
    setCopy(tab, clinic.tabName);
    tabs.push(tab);

    // Panel: texts, phone, photo, directions and map
    const panel = cloneTemplate("clinic-panel-template");
    panel.id = `panel-${clinic.id}`;
    panel.setAttribute("aria-labelledby", tab.id);
    $$("[data-clinic]", panel).forEach((element) => setCopy(element, clinic[element.dataset.clinic]));
    // $(".clinic-photo", panel).src = clinic.image;

    const phone = clinicCallNumber(clinic);
    const callButton = $("[data-clinic-call]", panel);
    callButton.href = callLink(phone);
    callButton.textContent = phone;

    // Directions button and map come only from data.js.
    // When a link is empty, that element is removed from the clinic panel.
    const directionsButton = $("[data-clinic-directions]", panel);
    if (clinic.directionsUrl) directionsButton.href = clinic.directionsUrl;
    else directionsButton.remove();

    const map = $(".clinic-map", panel);
    if (clinic.mapEmbedUrl) map.src = clinic.mapEmbedUrl;
    else map.remove();
    panels.push(panel);

    // Option in the booking form
    const option = new Option("", clinic.id);
    setCopy(option, clinic.tabName);
    options.push(option);
  });

  $("#clinic-tabs").replaceChildren(...tabs);
  $("#clinic-panels").replaceChildren(...panels);
  $("#booking-clinic").replaceChildren(...options);
  selectClinic(0); // the first clinic is open when the page loads
}

// Footer social links, plus the email button when an email exists.
function renderSocialLinks() {
  const { social, contact } = SITE_DATA;

  // Only platforms that have a link and a template in index.html are shown.
  const links = social
    .filter((item) => item.url && $(`#social-template-${item.id}`))
    .map((item) => {
      const link = cloneTemplate(`social-template-${item.id}`);
      link.href = item.url;
      return link;
    });
  if (contact.email) links.push(cloneTemplate("social-template-email"));

  $("#social-block").hidden = links.length === 0;
  $("#social-links").replaceChildren(...links);
}

// Call links never change with the language, so they are set once.
function renderCallLinks() {
  $$("[data-call]").forEach((link) => { link.href = callLink(SITE_DATA.contact.phone); });
}

/* =============================================================================
   4. LANGUAGE
   Every element with a data-en attribute is translated here.
   ============================================================================= */

// Saves the Arabic text that is written in index.html, so we can come back to it.
function rememberArabicText() {
  $$("[data-en]").forEach((element) => {
    if (element.dataset.ar !== undefined) return;
    const firstAttribute = element.dataset.attr?.split(" ")[0];
    element.dataset.ar = (firstAttribute ? element.getAttribute(firstAttribute) : element.textContent).trim();
  });
}

// Puts the current language into one element (its text, or the attributes named in data-attr).
function translateElement(element) {
  const text = element.dataset[language] || element.dataset.ar;
  if (element.dataset.attr) {
    element.dataset.attr.split(" ").forEach((name) => element.setAttribute(name, text));
  } else {
    element.textContent = text;
  }
}

// WhatsApp links contain a message, so they must follow the language.
function updateWhatsappLinks() {
  const { doctor, contact } = SITE_DATA;

  const generalMessage = fillMessage(MESSAGES.whatsappGeneral, { doctorName: doctor.name });
  $$("[data-whatsapp]").forEach((link) => {
    link.href = whatsappLink(contact.whatsapp || contact.phone, generalMessage);
  });

  $$(".clinic-panel").forEach((panel, index) => {
    const clinic = SITE_DATA.clinics[index];
    const clinicMessage = fillMessage(MESSAGES.whatsappClinic, {
      doctorName: doctor.name,
      clinic: clinic.tabName,
    });
    $("[data-clinic-whatsapp]", panel).href = whatsappLink(clinicWhatsappNumber(clinic), clinicMessage);
  });
}

// Applies the current language to the whole page.
function applyLanguage() {
  const { doctor } = SITE_DATA;
  document.documentElement.lang = language;
  document.documentElement.dir = TEXT_DIRECTION[language];
  document.title = `${pick(doctor.name)} | ${pick(doctor.title)}`;
  $('meta[name="description"]').content = `${pick(doctor.name)}. ${pick(doctor.title)}.`;
  $$("[data-en]").forEach(translateElement);
  updateWhatsappLinks();
}

/* =============================================================================
   5. INTERACTIONS
   ============================================================================= */

// Opens one clinic tab and hides the other panels.
function selectClinic(index, focusTab = false) {
  const tabs = $$("[data-clinic-tab]");
  const panels = $$(".clinic-panel");
  tabs.forEach((tab, tabIndex) => {
    const selected = tabIndex === index;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[tabIndex].hidden = !selected;
  });
  if (focusTab) tabs[index].focus();
}

// Email window: mail app, Gmail, copy address and close.
function openEmailDialog() {
  const dialog = $(".mail-dialog");
  const address = SITE_DATA.contact.email;
  const subject = encodeURIComponent(fillMessage(MESSAGES.emailSubject, {
    doctorName: SITE_DATA.doctor.name,
  }));

  $(".mail-address", dialog).textContent = address;
  $("[data-mail-app]", dialog).href = `mailto:${address}?subject=${subject}`;
  $("[data-mail-gmail]", dialog).href =
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(address)}&su=${subject}`;
  translateElement($("[data-copy-email]", dialog)); // resets the button after an earlier copy
  dialog.showModal();
}

function bindEvents() {
  // --- Language button ---
  $("#lang-toggle").addEventListener("click", () => {
    language = language === "ar" ? "en" : "ar";
    try { localStorage.setItem(STORAGE_KEY, language); } catch {}
    applyLanguage();
  });

  // --- Mobile menu: opens with the button, closes on link click, outside click or Escape ---
  const header = $("#site-header");
  const menu = $("#main-nav");
  const menuButton = $("#menu-toggle");
  const setMenuOpen = (open) => {
    menu.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
  };
  menuButton.addEventListener("click", () => setMenuOpen(!menu.classList.contains("is-open")));
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) setMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });

  // --- Clinic tabs: click, or use the left/right arrow keys ---
  const tabList = $("#clinic-tabs");
  tabList.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-clinic-tab]");
    if (tab) selectClinic($$("[data-clinic-tab]").indexOf(tab));
  });
  tabList.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    const tabs = $$("[data-clinic-tab]");
    const current = tabs.indexOf(event.target.closest("[data-clinic-tab]"));
    if (current < 0) return;
    event.preventDefault();
    // In Arabic (right-to-left) the arrows are mirrored.
    const step = (event.key === "ArrowRight" ? 1 : -1) * (language === "ar" ? -1 : 1);
    selectClinic((current + step + tabs.length) % tabs.length, true);
  });

  // --- Booking form: opens WhatsApp with the details already written ---
  $("#booking-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const clinic = SITE_DATA.clinics.find((item) => item.id === $("#booking-clinic").value);
    const note = $("#booking-note").value.trim();
    const text = fillMessage(MESSAGES.whatsappBooking, {
      doctorName: SITE_DATA.doctor.name,
      name: $("#booking-name").value.trim(),
      phone: $("#booking-phone").value.trim(),
      clinic: clinic?.tabName || "",
      noteLine: note ? fillMessage(MESSAGES.bookingNote, { note }) : "",
    });
    const link = whatsappLink(clinicWhatsappNumber(clinic), text);
    const popup = window.open(link, "_blank");
    if (popup) popup.opener = null;
    else location.href = link; // pop-up blocked: open in the same tab
  });

  // --- Footer email button opens the email window ---
  $("#social-links").addEventListener("click", (event) => {
    if (!event.target.closest('[data-social-id="email"]')) return;
    event.preventDefault();
    openEmailDialog();
  });

  // --- Email window buttons ---
  const dialog = $(".mail-dialog");
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close(); // click on the dark backdrop
  });
  $("[data-close-email]", dialog).addEventListener("click", () => dialog.close());
  $("[data-copy-email]", dialog).addEventListener("click", async (event) => {
    const address = SITE_DATA.contact.email;
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(address);
      button.textContent = pick({ ar: button.dataset.copiedAr, en: button.dataset.copiedEn });
    } catch {
      // Clipboard blocked: select the address so the visitor can copy it by hand.
      const range = document.createRange();
      range.selectNodeContents($(".mail-address", dialog));
      getSelection().removeAllRanges();
      getSelection().addRange(range);
    }
  });
}

/* =============================================================================
   6. START THE SITE
   ============================================================================= */
function start() {
  // Use the language the visitor chose last time.
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (TEXT_DIRECTION[saved]) language = saved;
  } catch {}

  renderDoctor();
  // renderTimeline();
  renderServices();
  renderFaq();
  renderClinics();
  renderSocialLinks();
  renderCallLinks();

  rememberArabicText();
  applyLanguage();
  bindEvents();
}

start();
