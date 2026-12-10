# Doctor Clinic Website

A static, bilingual (Arabic / English) website for a doctor and their clinics, built with plain HTML, CSS and JavaScript.
There is nothing to install and no build step: open `index.html` in a browser.

## Features

- Arabic (right-to-left) and English (left-to-right) with a language button. The visitor's choice is remembered in the browser.
- Hero, About (career timeline), Services, Clinics (tabs + map + directions), Booking, FAQ and Footer sections.
- WhatsApp booking: the buttons and the booking form open WhatsApp with a ready-made message. No data is stored on the site.
- Call buttons, a fixed Call / WhatsApp bar on phones, and an email window (mail app, Gmail, copy address).
- Social media links in the footer (Facebook, Instagram, TikTok).

## Project structure

```text
index.html        Page structure AND all fixed text (Arabic + English)
css/base.css      Shared styles and design variables
css/sections.css  Styles of each section
js/data.js        Everything that belongs to the doctor (the file you edit for a new doctor)
js/app.js         The only script: fills the page from data.js, switches language, handles buttons
images/           Doctor photo, clinic images and logo
.editorconfig     Makes editors save files the same way (UTF-8, LF, 2 spaces)
.gitattributes    Makes Git store text files with LF, also on Windows
```

Who owns what:

| You want to change...                                   | Edit this file |
| ------------------------------------------------------- | -------------- |
| Doctor name, bio, phone, clinics, services, FAQ, links  | `js/data.js`   |
| Fixed website text (headings, button labels, form text) | `index.html`   |
| Colors, spacing, layout                                 | `css/*.css`    |
| WhatsApp / email message wording, phone country code    | top of `js/app.js` |

## Customizing the site for another doctor

Edit only `js/data.js`. Every text that appears in two languages is written like this:

```js
{ ar: "النص العربي", en: "English text" }
```

| Section    | What it controls                                                                  |
| ---------- | --------------------------------------------------------------------------------- |
| `doctor`   | Name, title, hero bio, about text, photo and logo paths                           |
| `contact`  | Main phone, WhatsApp number and email (an empty email hides the email button)     |
| `social`   | Footer links. Supported ids: `facebook`, `instagram`, `tiktok`. Empty `url` hides it |
| `timeline` | Career entries in the About section                                               |
| `services` | Service cards                                                                     |
| `clinics`  | One object per clinic (see below)                                                 |
| `faq`      | Questions and answers                                                             |

To add an item, copy a similar item in the same list and edit it. To remove one, delete the whole item (mind the commas).

### Clinics and booking

Each clinic needs a unique `id` (English letters/numbers only), names, address, hours, phone and two optional Google Maps links:

- `directionsUrl` is the link of the "Directions" button. Leave it empty (`""`) to hide the button.
- `mapEmbedUrl` is the embed link of the map. Leave it empty (`""`) to hide the map.
- `phone` is the number used by the clinic's call link and by its "Book here" WhatsApp button. The booking form uses it when that clinic is selected. If it is empty, the site falls back to `contact.whatsapp` for WhatsApp and to `contact.phone` for calls.

Links are never generated automatically: they come only from `data.js`.

The clinic tabs, the clinic panels and the clinic list in the booking form are all built from this one list.

## How the fixed text works (index.html)

Fixed text is written directly in `index.html`. The Arabic text is the normal text of the tag, and the English text is in a `data-en` attribute:

```html
<a class="btn" data-en="Book now">احجز الآن</a>
```

Other small hooks used in `index.html`:

| Attribute                  | Meaning                                                                    |
| -------------------------- | -------------------------------------------------------------------------- |
| `data-en="..."`            | English version of this element's text                                     |
| `data-attr="aria-label"`   | Translate this attribute instead of the inner text (several names allowed, separated by a space) |
| `data-doctor="name"`       | Fill this element from `SITE_DATA.doctor.name` (both languages)            |
| `data-whatsapp`            | The link opens WhatsApp with the general booking message                   |
| `data-call`                | The link calls the main phone number                                       |

To change a label, edit the Arabic text and its `data-en` value in the same tag.

### Templates

At the bottom of `index.html` there are `<template>` blocks. They are never shown. `js/app.js` copies them once for every item in `data.js`:

| Template                                          | Built from                  |
| ------------------------------------------------- | --------------------------- |
| `timeline-template`                               | `SITE_DATA.timeline`        |
| `service-template`                                | `SITE_DATA.services`        |
| `faq-template`                                    | `SITE_DATA.faq`             |
| `clinic-tab-template`, `clinic-panel-template`    | `SITE_DATA.clinics`         |
| `social-template-facebook` / `instagram` / `tiktok` | `SITE_DATA.social`        |
| `social-template-email`                           | `SITE_DATA.contact.email`   |

To change how a list item looks, edit its template. To support a new social platform, copy one of the `social-template-*` blocks, change the id (`social-template-<id>`), the label and the icon, then add `{ id: "<id>", url: "..." }` to `social` in `data.js`.

The email window (`<dialog class="mail-dialog">`) is also written in `index.html`.

## How js/app.js works

The script is split into numbered sections with comments:

1. **Settings**: default language, phone country code (`20` for Egypt), and the WhatsApp / email message templates.
2. **Helpers**: small functions for reading the current language, building phone / WhatsApp links and copying templates.
3. **Build the page**: fills the doctor data and builds the lists from `data.js`. Runs once when the page opens.
4. **Language**: `applyLanguage()` switches text, page direction, title, description and WhatsApp links.
5. **Interactions**: clinic tabs (click and arrow keys), mobile menu, booking form, email window.
6. **Start**: reads the saved language and runs everything in order.

Switching language does not rebuild the page, so the selected clinic tab and the form values stay as they are.

The message templates can use these words: `{doctorName}`, `{clinic}`, `{name}`, `{phone}`, `{note}`.

## Adding or removing a section

- **Remove**: delete the section from `index.html` and its link from the `<nav id="main-nav">` menu. If the section is filled from `data.js`, also delete its `render...()` function and its call in `start()` in `js/app.js`.
- **Add**: write the section in `index.html` (Arabic text with `data-en`), style it in `css/sections.css`, and for a data-driven list add a `<template>` plus a small `render...()` function called from `start()`.

Keep the script order at the end of `index.html`. `data.js` must load before `app.js`:

```html
<script src="js/data.js"></script>
<script src="js/app.js"></script>
```

## Git and line endings (Windows)

- `.gitattributes` forces LF line endings for text files in the repository and in the working folder, so Windows users do not get "LF will be replaced by CRLF" warnings.
- `.editorconfig` makes VS Code and other editors save with UTF-8, LF, a final newline and 2-space indentation (4 spaces for CSS).
- Image files are marked as binary so Git never changes them.

## Before publishing a new version

Replace the demo doctor data, phone numbers, email, social links and images with confirmed information. Then check the call, WhatsApp, booking form, email, map and directions links in both languages and on a phone.
