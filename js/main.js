/*
  Contact details used by every WhatsApp and telephone link.
  WhatsApp requires international digits only: no +, spaces, or starting zero.
*/
const CONFIG = { whatsapp: "201000000001", phone: "+201000000001" };

// Short helpers for selecting one element or all matching elements in the page.
const $ = (s, r = document) => r.querySelector(s);
const all = (s) => Array.from(document.querySelectorAll(s));

/* Language switcher ------------------------------------------------------- */
// Bilingual elements start with Arabic text in HTML and English in data-en.
// Save the original Arabic text once so both languages are available later.
const nodes = all("[data-en]");
nodes.forEach((el) => {
  el.dataset.ar = el.textContent;
});

// Arabic is the default language until a saved preference says otherwise.
let lang = "ar";

// Change page text, reading direction, button label, title, and saved choice.
function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.documentElement.dir = l === "ar" ? "rtl" : "ltr";

  // Each marked element receives either its saved Arabic or English text.
  nodes.forEach((el) => {
    el.textContent = el.dataset[l];
  });

  // Show the language that clicking the button will switch to.
  $("#lang").textContent = l === "ar" ? "EN" : "عربي";

  // Keep the browser tab title in the active language.
  document.title =
    l === "ar"
      ? "د. خالد المنشاوي | استشاري جراحة العظام والمفاصل"
      : "Dr. Khaled El-Menshawy | Orthopedic Surgeon";

  // localStorage can be unavailable in privacy-restricted browsers, so fail safely.
  try {
    localStorage.setItem("lang", l);
  } catch (e) {}
}

// Toggle between Arabic and English when the header button is clicked.
$("#lang").addEventListener("click", () =>
  setLang(lang === "ar" ? "en" : "ar"),
);

// Restore English if that was the visitor's choice during an earlier visit.
try {
  if (localStorage.getItem("lang") === "en") setLang("en");
} catch (e) {}

/* Contact links ---------------------------------------------------------- */
// Build a WhatsApp URL. encodeURIComponent makes message text safe for a URL.
const wa = (t) =>
  "https://wa.me/" +
  CONFIG.whatsapp +
  (t ? "?text=" + encodeURIComponent(t) : "");

// Set the same introductory WhatsApp link on every button marked data-wa.
all("[data-wa]").forEach((a) => {
  a.href = wa(
    lang === "ar"
      ? "السلام عليكم، عايز أحجز كشف عند د. خالد المنشاوي"
      : "Hello, I would like to book a consultation with Dr. Khaled El-Menshawy",
  );
  a.target = "_blank";
  a.rel = "noopener";
});

// Convert every data-tel link into a dialable telephone URL.
all("[data-tel]").forEach((a) => {
  a.href = "tel:" + CONFIG.phone;
});

/* Mobile navigation ------------------------------------------------------ */
// On small screens CSS hides the navigation until this "open" class is added.
const nav = $("#nav");
$("#menu").addEventListener("click", () => nav.classList.toggle("open"));

// Close the mobile menu after a visitor chooses one of its anchor links.
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") nav.classList.remove("open");
});

/* Booking form ----------------------------------------------------------- */
// This form intentionally sends no data to a server. It opens WhatsApp instead.
$("#form").addEventListener("submit", (e) => {
  // Stop the browser from reloading the page and submitting the form normally.
  e.preventDefault();

  // Use Arabic option values or the English data-en labels in the outgoing message.
  const sel = $("#c");
  const clinic = lang === "ar" ? sel.value : sel.selectedOptions[0].dataset.en;

  // Build a clear message with the visitor's values. The note is optional.
  const msg =
    lang === "ar"
      ? `السلام عليكم، أنا ${$("#n").value.trim()}، رقمي ${$("#p").value.trim()}. عايز أحجز في عيادة ${clinic}.${$("#m").value.trim() ? "\nملاحظة: " + $("#m").value.trim() : ""}`
      : `Hello, I am ${$("#n").value.trim()}, phone ${$("#p").value.trim()}. I would like to book at the ${clinic} clinic.${$("#m").value.trim() ? "\nNote: " + $("#m").value.trim() : ""}`;

  // Open WhatsApp in a separate tab so the website remains available to the visitor.
  window.open(wa(msg), "_blank", "noopener");
});

/* Clinic tabs ------------------------------------------------------------ */
// Each tab's aria-controls attribute points to the id of its clinic panel.
const tabs = all(".tab");
tabs.forEach((t) =>
  t.addEventListener("click", () => {
    tabs.forEach((x) => {
      // Update the accessible selected state and hide every non-selected panel.
      x.setAttribute("aria-selected", x === t);
      $("#" + x.getAttribute("aria-controls")).hidden = x !== t;
    });
  }),
);
