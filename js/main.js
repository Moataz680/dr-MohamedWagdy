/*
  =============================================================================
  MAIN INTERACTIVE SCRIPT
  =============================================================================
  Reads all content and contact details from SITE_DATA (defined in js/data.js),
  renders dynamic sections, handles Arabic/English switching with localStorage,
  manages clinic tabs, mobile menu, telephone links, and WhatsApp booking.
  =============================================================================
*/

// Short DOM helpers.
const $ = (s, r = document) => r.querySelector(s);
const all = (s, r = document) => Array.from(r.querySelectorAll(s));

const SOCIAL_ICONS = {
  facebook:
    "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12z",
  instagram:
    "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z",
  tiktok:
    "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z",
  gmail:
    "M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.24-8 5-8-5V6l8 5 8-5v2.24z",
};

function createSocialIcon(id) {
  const pathData = SOCIAL_ICONS[id];
  if (!pathData) return null;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", pathData);
  svg.append(path);
  return svg;
}

function formatSocialUrl(item, activeLang = "ar") {
  const raw = String(item.url || "").trim();
  if (!raw) return "";
  const isEmail =
    item.id === "gmail" ||
    raw.toLowerCase().startsWith("mailto:") ||
    (raw.includes("@") && !raw.startsWith("http"));
  if (isEmail) {
    const email = raw.replace(/^mailto:/i, "").split("?")[0];
    if (!email) return "";
    const subject =
      activeLang === "ar"
        ? `استفسار / حجز موعد - ${SITE_DATA.hero.name.ar}`
        : `Inquiry / Appointment - ${SITE_DATA.hero.name.en}`;
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}`;
  }
  return raw;
}

// Create an element with optional attributes and text.
function el(tag, attrs = {}, text = "") {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      node.setAttribute(key, value);
    }
  });
  if (text) node.textContent = text;
  return node;
}

// Attach bilingual dataset attributes (ar / en) and set initial Arabic text.
function setBilingual(node, copy) {
  if (!node || !copy) return node;
  node.dataset.ar = copy.ar;
  node.dataset.en = copy.en;
  node.textContent = copy.ar;
  return node;
}

/* Render content from SITE_DATA -------------------------------------------- */
function renderSite() {
  if (typeof SITE_DATA === "undefined") return;

  // Header
  const brandImg = $(".brand img");
  if (brandImg) brandImg.src = SITE_DATA.header.logo;
  setBilingual($(".brand span"), SITE_DATA.header.brandName);
  setBilingual($("header .bar > .btn[data-wa]"), SITE_DATA.header.bookButton);

  const nav = $("#nav");
  if (nav) {
    nav.replaceChildren(
      ...SITE_DATA.header.navLinks.map((item) =>
        setBilingual(el("a", { href: item.href }), item.label),
      ),
    );
  }

  // Hero
  const heroImg = $(".hero .arch img");
  if (heroImg) {
    heroImg.src = SITE_DATA.hero.image;
    heroImg.alt = SITE_DATA.hero.imageAlt.ar;
  }
  setBilingual($(".hero h1"), SITE_DATA.hero.name);
  setBilingual($(".hero .kick"), SITE_DATA.hero.title);
  setBilingual($(".hero .txt > p:not(.kick)"), SITE_DATA.hero.bio);
  setBilingual($(".hero .cta [data-wa]"), SITE_DATA.hero.whatsappCta);
  setBilingual($(".hero .cta [data-tel]"), SITE_DATA.hero.callCta);

  // About & Timeline
  setBilingual($("#about h2"), SITE_DATA.about.heading);
  setBilingual($("#about .sub"), SITE_DATA.about.summary);
  const timeline = $("#about .tl");
  if (timeline) {
    timeline.replaceChildren(
      ...SITE_DATA.about.timeline.map((item) => {
        const li = el("li");
        li.append(el("b", {}, item.year), setBilingual(el("span"), item.text));
        return li;
      }),
    );
  }

  // Services
  setBilingual($("#services h2"), SITE_DATA.services.heading);
  setBilingual($("#services .sub"), SITE_DATA.services.subtitle);
  const rows = $("#services .rows");
  if (rows) {
    rows.replaceChildren(
      ...SITE_DATA.services.items.map((item) => {
        const row = el("div", { class: "row" });
        row.append(
          setBilingual(el("h3"), item.title),
          setBilingual(el("p"), item.description),
        );
        return row;
      }),
    );
  }

  // Clinics
  setBilingual($("#clinics h2"), SITE_DATA.clinics.heading);
  setBilingual($("#clinics .sub"), SITE_DATA.clinics.subtitle);
  const clinicsWrap = $("#clinics .wrap");
  const tabsContainer = $("#clinics .tabs");
  if (clinicsWrap && tabsContainer) {
    all(".panel", clinicsWrap).forEach((panel) => panel.remove());

    const labels = SITE_DATA.clinics.labels;
    const tabs = [];

    SITE_DATA.clinics.items.forEach((clinic, index) => {
      const isFirst = index === 0;
      const tabId = `tab-${clinic.id}`;
      const panelId = `panel-${clinic.id}`;

      const tab = setBilingual(
        el("button", {
          class: "tab",
          type: "button",
          role: "tab",
          id: tabId,
          "aria-selected": String(isFirst),
          "aria-controls": panelId,
        }),
        clinic.tabName,
      );
      tabs.push(tab);

      const panel = el("div", {
        class: "panel",
        role: "tabpanel",
        id: panelId,
        "aria-labelledby": tabId,
      });
      if (!isFirst) panel.hidden = true;

      const info = el("div", { class: "info" });
      const img = el("img", {
        src: clinic.image,
        alt: "",
        loading: "lazy",
        width: "640",
        height: "320",
      });
      const title = setBilingual(el("h3"), clinic.clinicName);

      const dl = el("dl");
      const addrRow = el("div");
      addrRow.append(
        setBilingual(el("dt"), labels.address),
        setBilingual(el("dd"), clinic.address),
      );
      const hoursRow = el("div");
      hoursRow.append(
        setBilingual(el("dt"), labels.hours),
        setBilingual(el("dd"), clinic.hours),
      );
      const clinicPhone = clinic.phone || SITE_DATA.contact.mainPhone;
      const phoneRow = el("div");
      const phoneDd = el("dd", { dir: "ltr" });
      phoneDd.append(
        el(
          "a",
          { href: toTelHref(clinicPhone, SITE_DATA.contact.countryCode) },
          clinicPhone,
        ),
      );
      phoneRow.append(setBilingual(el("dt"), labels.phone), phoneDd);
      dl.append(addrRow, hoursRow, phoneRow);

      const cta = el("div", { class: "cta" });
      const bookBtn = setBilingual(
        el("a", {
          class: "btn",
          "data-wa": "",
          "data-clinic-ar": clinic.clinicName.ar,
          "data-clinic-en": clinic.clinicName.en,
          href: "#",
        }),
        labels.bookHere,
      );
      const dirBtn = setBilingual(
        el("a", {
          class: "btn out",
          style: "color: var(--g)",
          target: "_blank",
          rel: "noopener",
          href: clinic.directionsUrl,
        }),
        labels.directions,
      );
      cta.append(bookBtn, dirBtn);

      info.append(img, title, dl, cta);

      const iframe = el("iframe", {
        loading: "lazy",
        title: clinic.clinicName.en,
        src: clinic.mapEmbedUrl,
      });

      panel.append(info, iframe);
      clinicsWrap.append(panel);
    });

    tabsContainer.replaceChildren(...tabs);
  }

  // Booking section & form
  setBilingual($("#booking h2"), SITE_DATA.booking.heading);
  setBilingual($("#booking .sub"), SITE_DATA.booking.subtitle);
  const stepsList = $("#booking ol");
  if (stepsList) {
    stepsList.replaceChildren(
      ...SITE_DATA.booking.steps.map((step) => setBilingual(el("li"), step)),
    );
  }

  const form = $("#form");
  if (form) {
    setBilingual($("#n")?.parentElement?.querySelector("span"), SITE_DATA.booking.form.nameLabel);
    setBilingual($("#p")?.parentElement?.querySelector("span"), SITE_DATA.booking.form.phoneLabel);
    setBilingual($("#c")?.parentElement?.querySelector("span"), SITE_DATA.booking.form.clinicLabel);
    setBilingual($("#m")?.parentElement?.querySelector("span"), SITE_DATA.booking.form.noteLabel);
    setBilingual($("button[type='submit']", form), SITE_DATA.booking.form.submitButton);

    const clinicSelect = $("#c");
    if (clinicSelect) {
      clinicSelect.replaceChildren(
        ...SITE_DATA.clinics.items.map((clinic) =>
          setBilingual(
            el("option", { value: clinic.tabName.ar }),
            clinic.tabName,
          ),
        ),
      );
    }
  }

  // FAQ
  setBilingual($("#faq h2"), SITE_DATA.faq.heading);
  const faqWrap = $("#faq .wrap");
  if (faqWrap) {
    all("details", faqWrap).forEach((d) => d.remove());
    SITE_DATA.faq.items.forEach((item) => {
      const details = el("details");
      details.append(
        setBilingual(el("summary"), item.question),
        setBilingual(el("p"), item.answer),
      );
      faqWrap.append(details);
    });
  }

  // Footer & mobile dock
  setBilingual($("footer .social-title"), SITE_DATA.footer.socialLabel);
  setBilingual($("footer .social-sub"), SITE_DATA.footer.socialSubtitle);
  const socialContainer = $("#social");
  const socialWrap = $(".social-wrap");
  if (socialContainer) {
    const activeLinks = (SITE_DATA.footer.socialLinks || [])
      .map((item) => ({ item, href: formatSocialUrl(item) }))
      .filter(({ href }) => Boolean(href));

    if (socialWrap) socialWrap.hidden = activeLinks.length === 0;

    socialContainer.replaceChildren(
      ...activeLinks.map(({ item, href }) => {
        const isExternal = href.startsWith("http");
        const link = el("a", {
          class: "social-link",
          href,
          "aria-label": item.label.ar,
          title: item.label.ar,
          "data-social-id": item.id,
          "data-label-ar": item.label.ar,
          "data-label-en": item.label.en,
          ...(isExternal ? { target: "_blank", rel: "noopener" } : {}),
        });
        const icon = createSocialIcon(item.id);
        if (icon) link.append(icon);
        link.append(setBilingual(el("span"), item.label));
        return link;
      }),
    );
  }
  setBilingual(
    $("footer .wrap > p:not(.social-title)"),
    SITE_DATA.footer.copyright,
  );
  setBilingual($(".dock [data-tel]"), SITE_DATA.dock.call);
  setBilingual($(".dock [data-wa]"), SITE_DATA.dock.whatsapp);
}

renderSite();

/* Contact links ------------------------------------------------------------ */
// Normalize a phone number (e.g. "0100 000 0001") into international digits for wa.me.
function toInternationalDigits(rawPhone, countryCode = "20") {
  const cleaned = String(rawPhone || "").trim();
  const digits = cleaned.replace(/\D/g, "");
  if (!digits) return "";
  if (cleaned.startsWith("+")) return digits;
  if (digits.startsWith("00")) return digits.slice(2);
  if (digits.startsWith("0") && countryCode) {
    return countryCode + digits.slice(1);
  }
  return digits;
}

function toTelHref(rawPhone, countryCode = "20") {
  const intl = toInternationalDigits(rawPhone, countryCode);
  return intl ? "tel:+" + intl : "#";
}

// Build a WhatsApp URL. encodeURIComponent makes message text safe for a URL.
const wa = (t) =>
  "https://wa.me/" +
  toInternationalDigits(
    SITE_DATA.contact.whatsappNumber,
    SITE_DATA.contact.countryCode,
  ) +
  (t ? "?text=" + encodeURIComponent(t) : "");

function formatTemplate(template, vars) {
  return Object.entries(vars).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, value),
    template,
  );
}

function updateContactLinks(activeLang) {
  const messages = SITE_DATA.contact.whatsappMessages;
  all("[data-wa]").forEach((a) => {
    const clinicName =
      activeLang === "ar" ? a.dataset.clinicAr : a.dataset.clinicEn;
    const text = clinicName
      ? formatTemplate(messages.clinic[activeLang], { clinic: clinicName })
      : messages.general[activeLang];
    a.href = wa(text);
    a.target = "_blank";
    a.rel = "noopener";
  });

  const telHref = toTelHref(
    SITE_DATA.contact.mainPhone,
    SITE_DATA.contact.countryCode,
  );
  all("[data-tel]").forEach((a) => {
    a.href = telHref;
  });
}

/* Language switcher -------------------------------------------------------- */
const nodes = all("[data-en]");
nodes.forEach((node) => {
  if (!node.dataset.ar) {
    node.dataset.ar = node.textContent;
  }
});

// Arabic is the default language until a saved preference says otherwise.
let lang = SITE_DATA.defaultLang || "ar";

// Change page text, reading direction, button label, metadata, links, and saved choice.
function setLang(l) {
  lang = l === "en" ? "en" : "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  nodes.forEach((node) => {
    if (node.dataset[lang] !== undefined) {
      node.textContent = node.dataset[lang];
    }
  });

  const langBtn = $("#lang");
  if (langBtn) {
    langBtn.textContent =
      lang === "ar"
        ? SITE_DATA.header.langButton.switchToEn
        : SITE_DATA.header.langButton.switchToAr;
  }

  const menuBtn = $("#menu");
  if (menuBtn) {
    menuBtn.setAttribute("aria-label", SITE_DATA.header.menuAriaLabel[lang]);
  }

  const heroImg = $(".hero .arch img");
  if (heroImg) {
    heroImg.alt = SITE_DATA.hero.imageAlt[lang];
  }

  document.title = SITE_DATA.meta.title[lang];
  const metaDesc = $('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute("content", SITE_DATA.meta.description[lang]);
  }

  all(".social-link").forEach((link) => {
    const label = lang === "ar" ? link.dataset.labelAr : link.dataset.labelEn;
    if (label) {
      link.setAttribute("aria-label", label);
      link.setAttribute("title", label);
    }
    const socialItem = (SITE_DATA.footer.socialLinks || []).find(
      (item) => item.id === link.dataset.socialId,
    );
    if (socialItem) {
      const updatedHref = formatSocialUrl(socialItem, lang);
      if (updatedHref) link.href = updatedHref;
    }
  });

  updateContactLinks(lang);

  // localStorage can be unavailable in privacy-restricted browsers, so fail safely.
  try {
    localStorage.setItem(SITE_DATA.storageKey, lang);
  } catch (e) {}
}

// Toggle between Arabic and English when the header button is clicked.
$("#lang")?.addEventListener("click", () =>
  setLang(lang === "ar" ? "en" : "ar"),
);

// Restore saved language preference (defaulting to Arabic if none or invalid).
let savedLang = SITE_DATA.defaultLang || "ar";
try {
  const stored = localStorage.getItem(SITE_DATA.storageKey);
  if (stored === "ar" || stored === "en") {
    savedLang = stored;
  }
} catch (e) {}
setLang(savedLang);

/* Mobile navigation -------------------------------------------------------- */
const nav = $("#nav");
$("#menu")?.addEventListener("click", () => nav?.classList.toggle("open"));

nav?.addEventListener("click", (e) => {
  if (e.target.tagName === "A") nav.classList.remove("open");
});

/* Booking form ------------------------------------------------------------- */
$("#form")?.addEventListener("submit", (e) => {
  e.preventDefault();

  const sel = $("#c");
  const clinic =
    lang === "ar" ? sel.value : sel.selectedOptions[0].dataset.en;
  const name = $("#n").value.trim();
  const phone = $("#p").value.trim();
  const note = $("#m").value.trim();

  const messages = SITE_DATA.contact.whatsappMessages;
  const noteLine = note ? messages.notePrefix[lang] + note : "";
  const msg = formatTemplate(messages.bookingForm[lang], {
    name,
    phone,
    clinic,
    noteLine,
  });

  window.open(wa(msg), "_blank", "noopener");
});

/* Clinic tabs -------------------------------------------------------------- */
const tabs = all(".tab");
function activateTab(tab) {
  tabs.forEach((x) => {
    const selected = x === tab;
    x.setAttribute("aria-selected", String(selected));
    const panel = $("#" + x.getAttribute("aria-controls"));
    if (panel) panel.hidden = !selected;
  });
}

tabs.forEach((t, index) => {
  t.addEventListener("click", () => activateTab(t));
  t.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const step =
      (e.key === "ArrowRight" ? 1 : -1) * (lang === "ar" ? -1 : 1);
    const next = tabs[(index + step + tabs.length) % tabs.length];
    next.focus();
    activateTab(next);
  });
});
