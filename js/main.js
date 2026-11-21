/* غيّر الأرقام هنا فقط (بدون + وبدون صفر في الأول): */
const CONFIG = { whatsapp: "201000000001", phone: "+201000000001" };

const $ = (s, r = document) => r.querySelector(s);
const all = (s) => Array.from(document.querySelectorAll(s));

/* اللغة */
const nodes = all("[data-en]");
nodes.forEach((el) => {
  el.dataset.ar = el.textContent;
});
let lang = "ar";
function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  nodes.forEach((el) => {
    el.textContent = el.dataset[l];
  });
  $("#lang").textContent = l === "ar" ? "EN" : "عربي";
  document.title =
    l === "ar"
      ? "د. خالد المنشاوي | استشاري جراحة العظام والمفاصل"
      : "Dr. Khaled El-Menshawy | Orthopedic Surgeon";
  try {
    localStorage.setItem("lang", l);
  } catch (e) {}
}
$("#lang").addEventListener("click", () =>
  setLang(lang === "ar" ? "en" : "ar"),
);
try {
  if (localStorage.getItem("lang") === "en") setLang("en");
} catch (e) {}

/* روابط واتساب والاتصال */
const wa = (t) =>
  "https://wa.me/" +
  CONFIG.whatsapp +
  (t ? "?text=" + encodeURIComponent(t) : "");
all("[data-wa]").forEach((a) => {
  a.href = wa(
    lang === "ar"
      ? "السلام عليكم، عايز أحجز كشف عند د. خالد المنشاوي"
      : "Hello, I would like to book a consultation with Dr. Khaled El-Menshawy",
  );
  a.target = "_blank";
  a.rel = "noopener";
});
all("[data-tel]").forEach((a) => {
  a.href = "tel:" + CONFIG.phone;
});

/* القائمة في الموبايل */
const nav = $("#nav");
$("#menu").addEventListener("click", () => nav.classList.toggle("open"));
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") nav.classList.remove("open");
});

/* نموذج الحجز */
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const sel = $("#c");
  const clinic = lang === "ar" ? sel.value : sel.selectedOptions[0].dataset.en;
  const msg =
    lang === "ar"
      ? `السلام عليكم، أنا ${$("#n").value.trim()}، رقمي ${$("#p").value.trim()}. عايز أحجز في عيادة ${clinic}.${$("#m").value.trim() ? "\nملاحظة: " + $("#m").value.trim() : ""}`
      : `Hello, I am ${$("#n").value.trim()}, phone ${$("#p").value.trim()}. I would like to book at the ${clinic} clinic.${$("#m").value.trim() ? "\nNote: " + $("#m").value.trim() : ""}`;
  window.open(wa(msg), "_blank", "noopener");
});

/* تبويبات العيادات */
const tabs = all(".tab");
tabs.forEach((t) =>
  t.addEventListener("click", () => {
    tabs.forEach((x) => {
      x.setAttribute("aria-selected", x === t);
      $("#" + x.getAttribute("aria-controls")).hidden = x !== t;
    });
  }),
);
