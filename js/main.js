/*
  MAIN SCRIPT - logic only. Do NOT put doctor/clinic content here:
  everything editable lives in js/data.js (loaded first by index.html).
*/
const $ = (s, r = document) => r.querySelector(s);
const all = (s, r = document) => Array.from(r.querySelectorAll(s));
const D = SITE_DATA;
const STORAGE_KEY = "lang";

// index.html already applied the saved language to <html> before first paint.
let lang = document.documentElement.lang === "en" ? "en" : "ar";

const SOCIAL_ICONS = {
  facebook:
    "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12z",
  instagram:
    "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z",
  tiktok:
    "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z",
  email:
    "M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.24-8 5-8-5V6l8 5 8-5v2.24z",
};

/* Helpers ------------------------------------------------------------------ */
function el(tag, attrs = {}) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v !== undefined && v !== null) node.setAttribute(k, v);
  }
  return node;
}

// Store both languages on the node and show the active one.
function tr(node, copy) {
  if (!node || !copy) return node;
  node.dataset.ar = copy.ar ?? "";
  node.dataset.en = copy.en ?? copy.ar ?? "";
  node.textContent = node.dataset[lang];
  return node;
}

const fromPath = (path) => path.split(".").reduce((o, k) => o?.[k], D);

function icon(id) {
  const d = SOCIAL_ICONS[id];
  if (!d) return null;
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", d);
  svg.append(path);
  return svg;
}

/* Phone / WhatsApp / email links ------------------------------------------- */
function toIntl(raw, cc = "20") {
  const s = String(raw || "").trim();
  const digits = s.replace(/\D/g, "");
  if (!digits) return "";
  if (s.startsWith("+")) return digits;
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.startsWith("0") && cc) return cc + digits.slice(1);
  return digits;
}
const telHref = (raw) => {
  const n = toIntl(raw, D.contact.countryCode);
  return n ? "tel:+" + n : "#";
};
const wa = (text) =>
  "https://wa.me/" +
  toIntl(D.contact.whatsappNumber, D.contact.countryCode) +
  (text ? "?text=" + encodeURIComponent(text) : "");

// mailto: opens the phone's own mail app (Gmail app, Outlook...) so sending works.
function socialHref(item) {
  const raw = String(item.url || "").trim();
  if (!raw) return "";
  const isEmail = /^mailto:/i.test(raw) || (raw.includes("@") && !/^https?:/i.test(raw));
  if (!isEmail) return raw;
  const email = raw.replace(/^mailto:/i, "").split("?")[0];
  if (!email) return "";
  return `mailto:${email}?subject=${encodeURIComponent(D.contact.emailSubject[lang])}`;
}

const fill = (tpl, vars) =>
  Object.entries(vars).reduce((t, [k, v]) => t.replaceAll(`{${k}}`, v), tpl);

const EMAIL_DIALOG_CSS = `
.mail-dlg{border:0;border-radius:12px;padding:1.5rem;width:min(340px,calc(100% - 2rem));background:#fff;color:#1b2422;margin:auto;box-shadow:0 10px 40px rgba(0,0,0,.3)}
.mail-dlg[open]{display:grid;gap:.75rem;text-align:center}
.mail-dlg::backdrop{background:rgba(0,0,0,.55)}
.mail-dlg h3{font-size:1.25rem;margin:0}
.mail-dlg .btn{width:100%}
.mail-dlg .btn.out{color:#12332D}
.mail-dlg .btn.out:hover{background:#E6ECE8}
.mail-addr{font-weight:700;word-break:break-all;user-select:all;margin:0}
`;

// Email options window: works whether or not the device has a mail app set up.
let emailDlg;
function openEmailDialog() {
  const item = D.footer.socialLinks.find((i) => i.id === "email");
  const email = String(item?.url || "").replace(/^mailto:/i, "").split("?")[0];
  if (!email) return;
  const T = D.emailDialog;
  const subject = encodeURIComponent(D.contact.emailSubject[lang]);
  if (!emailDlg) {
    const style = document.createElement("style");
    style.textContent = EMAIL_DIALOG_CSS;
    document.head.append(style);
    emailDlg = el("dialog", { class: "mail-dlg" });
    document.body.append(emailDlg);
    emailDlg.addEventListener("click", (e) => {
      if (e.target === emailDlg) emailDlg.close();
    });
  }
  const text = (node, t) => ((node.textContent = t), node);
  const addr = text(el("p", { class: "mail-addr", dir: "ltr" }), email);
  const app = text(el("a", { class: "btn", href: `mailto:${email}?subject=${subject}` }), T.openApp[lang]);
  const gmail = text(
    el("a", {
      class: "btn",
      target: "_blank",
      rel: "noopener",
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${subject}`,
    }),
    T.openGmail[lang],
  );
  const copy = text(el("button", { class: "btn out", type: "button" }), T.copy[lang]);
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      copy.textContent = T.copied[lang];
    } catch (e) {
      const r = document.createRange(); // clipboard blocked: select the text instead
      r.selectNodeContents(addr);
      getSelection().removeAllRanges();
      getSelection().addRange(r);
    }
  });
  const close = text(el("button", { class: "btn out", type: "button" }), T.close[lang]);
  close.addEventListener("click", () => emailDlg.close());
  emailDlg.replaceChildren(text(el("h3"), T.title[lang]), addr, app, gmail, copy, close);
  if (emailDlg.showModal) emailDlg.showModal();
  else emailDlg.setAttribute("open", "");
}

function openWhatsApp(url) {
  const w = window.open(url, "_blank");
  if (w) w.opener = null;
  else location.href = url; // popup blocked: open in the same tab
}

/* Render everything from SITE_DATA ----------------------------------------- */
function renderSite() {
  $(".brand img").src = D.header.logo;
  const favicon = $('link[rel="icon"]');
  if (favicon) favicon.href = D.header.logo;

  all("[data-i18n]").forEach((n) => tr(n, fromPath(n.dataset.i18n)));

  const heroImg = $(".hero .arch img");
  heroImg.src = D.hero.image;

  $("#nav").replaceChildren(
    ...D.header.navLinks.map((i) => tr(el("a", { href: i.href }), i.label)),
  );

  $("#timeline").replaceChildren(
    ...D.about.timeline.map((i) => {
      const li = el("li");
      const year = el("b");
      year.textContent = i.year;
      li.append(year, tr(el("span"), i.text));
      return li;
    }),
  );

  $("#service-list").replaceChildren(
    ...D.services.items.map((i) => {
      const row = el("div", { class: "row" });
      row.append(tr(el("h3"), i.title), tr(el("p"), i.description));
      return row;
    }),
  );

  renderClinics();

  $("#steps").replaceChildren(...D.booking.steps.map((s) => tr(el("li"), s)));

  $("#c").replaceChildren(
    ...D.clinics.items.map((c) => tr(el("option", { value: c.id }), c.tabName)),
  );

  $("#faq-list").replaceChildren(
    ...D.faq.items.map((i) => {
      const d = el("details");
      d.append(tr(el("summary"), i.question), tr(el("p"), i.answer));
      return d;
    }),
  );

  const links = (D.footer.socialLinks || []).filter((i) => socialHref(i));
  $(".social-wrap").hidden = links.length === 0;
  $("#social").replaceChildren(
    ...links.map((item) => {
      const href = socialHref(item);
      const ext = /^https?:/i.test(href);
      const a = el("a", {
        class: "social-link",
        href,
        "data-social-id": item.id,
        ...(ext ? { target: "_blank", rel: "noopener" } : {}),
      });
      const ic = icon(item.id);
      if (ic) a.append(ic);
      a.append(tr(el("span"), item.label));
      return a;
    }),
  );
}

function renderClinics() {
  const L = D.clinics.labels;
  const tabs = [];
  const panels = [];

  D.clinics.items.forEach((c, i) => {
    const first = i === 0;
    const q = encodeURIComponent(c.mapQuery || c.address.en);
    const directions = c.directionsUrl || `https://www.google.com/maps/search/?api=1&query=${q}`;
    const embed = c.mapEmbedUrl || `https://maps.google.com/maps?q=${q}&output=embed`;
    const phone = c.phone || D.contact.mainPhone;

    tabs.push(
      tr(
        el("button", {
          class: "tab",
          type: "button",
          role: "tab",
          id: `tab-${c.id}`,
          "aria-selected": String(first),
          "aria-controls": `panel-${c.id}`,
          tabindex: first ? "0" : "-1",
        }),
        c.tabName,
      ),
    );

    const panel = el("div", {
      class: "panel",
      role: "tabpanel",
      id: `panel-${c.id}`,
      "aria-labelledby": `tab-${c.id}`,
    });
    panel.hidden = !first;

    const info = el("div", { class: "info" });
    const img = el("img", { src: c.image, alt: "", loading: "lazy", width: "640", height: "320" });

    const row = (label, valueNode) => {
      const wrap = el("div");
      wrap.append(tr(el("dt"), label), valueNode);
      return wrap;
    };
    const phoneDd = el("dd", { dir: "ltr" });
    const phoneLink = el("a", { href: telHref(phone) });
    phoneLink.textContent = phone;
    phoneDd.append(phoneLink);
    const dl = el("dl");
    dl.append(row(L.address, tr(el("dd"), c.address)), row(L.hours, tr(el("dd"), c.hours)), row(L.phone, phoneDd));

    const cta = el("div", { class: "cta" });
    cta.append(
      tr(
        el("a", {
          class: "btn",
          href: "#",
          "data-wa": "",
          "data-clinic-ar": c.tabName.ar,
          "data-clinic-en": c.tabName.en,
        }),
        L.bookHere,
      ),
      tr(
        el("a", { class: "btn out", style: "color: var(--g)", target: "_blank", rel: "noopener", href: directions }),
        L.directions,
      ),
    );
    info.append(img, tr(el("h3"), c.clinicName), dl, cta);

    const iframe = el("iframe", {
      loading: "lazy",
      src: embed,
      "data-title-ar": c.clinicName.ar,
      "data-title-en": c.clinicName.en,
    });
    panel.append(info, iframe);
    panels.push(panel);
  });

  $("#tabs").replaceChildren(...tabs);
  $("#panels").replaceChildren(...panels);

  const activate = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => activate(t));
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const step = (e.key === "ArrowRight" ? 1 : -1) * (lang === "ar" ? -1 : 1);
      activate(tabs[(i + step + tabs.length) % tabs.length], true);
    });
  });
}

/* Language ----------------------------------------------------------------- */
function updateContactLinks() {
  const msgs = D.contact.whatsappMessages;
  all("[data-wa]").forEach((a) => {
    const clinic = lang === "ar" ? a.dataset.clinicAr : a.dataset.clinicEn;
    a.href = wa(clinic ? fill(msgs.clinic[lang], { clinic }) : msgs.general[lang]);
    a.target = "_blank";
    a.rel = "noopener";
  });
  all("[data-tel]").forEach((a) => (a.href = telHref(D.contact.mainPhone)));
}

function setLang(l) {
  lang = l === "en" ? "en" : "ar";
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";

  all("[data-ar]").forEach((n) => (n.textContent = n.dataset[lang] ?? n.dataset.ar));
  all("iframe[data-title-ar]").forEach((f) => (f.title = f.dataset[lang === "ar" ? "titleAr" : "titleEn"]));

  $("#lang").textContent = lang === "ar" ? D.header.langButton.switchToEn : D.header.langButton.switchToAr;
  $("#menu").setAttribute("aria-label", D.header.menuAriaLabel[lang]);
  $(".hero .arch img").alt = D.hero.imageAlt[lang];

  document.title = D.meta.title[lang];
  $('meta[name="description"]')?.setAttribute("content", D.meta.description[lang]);

  all(".social-link").forEach((a) => {
    const item = D.footer.socialLinks.find((i) => i.id === a.dataset.socialId);
    if (!item) return;
    const label = item.label[lang];
    a.setAttribute("aria-label", label);
    a.title = label;
    const href = socialHref(item);
    if (href) a.href = href;
  });

  updateContactLinks();
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch (e) {}
}

/* Start -------------------------------------------------------------------- */
{
  renderSite();
  setLang(lang);

  $("#social").addEventListener("click", (e) => {
    if (!e.target.closest('[data-social-id="email"]')) return;
    e.preventDefault();
    openEmailDialog();
  });

  $("#lang").addEventListener("click", () => setLang(lang === "ar" ? "en" : "ar"));

  // Mobile menu
  const nav = $("#nav");
  const menu = $("#menu");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
  };
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
  document.addEventListener("click", (e) => {
    if (!e.target.closest("header")) setMenu(false);
  });

  // Booking form -> WhatsApp message in the active language
  $("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    const clinic = D.clinics.items.find((c) => c.id === $("#c").value);
    const note = $("#m").value.trim();
    const msgs = D.contact.whatsappMessages;
    const text = fill(msgs.bookingForm[lang], {
      name: $("#n").value.trim(),
      phone: $("#p").value.trim(),
      clinic: clinic ? clinic.tabName[lang] : "",
      noteLine: note ? msgs.notePrefix[lang] + note : "",
    });
    openWhatsApp(wa(text));
  });
}
