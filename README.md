# Dr. Khaled El-Menshawy Website

A small, responsive, bilingual (Arabic/English) landing page for an orthopedic-surgery clinic. The site introduces the doctor, lists services and clinics, answers common questions, and starts appointment requests in WhatsApp.

> **Important:** The professional biography, clinic details, schedules, prices, phone numbers, and images currently in this project are sample content. Confirm every item with the clinic before publishing the website.

## What this project uses

This is a plain static website: there is no build step, package manager, framework, database, or backend.

| Technology | Purpose |
| --- | --- |
| HTML (`index.html`) | Page structure and the Arabic/English content |
| CSS (`css/style.css`) | Colors, layout, responsive design, and accessibility styles |
| JavaScript (`js/main.js`) | Language switcher, mobile menu, clinic tabs, telephone links, and WhatsApp booking |
| SVG/JPG files (`images/`) | Logo, clinic illustrations, and hero image |
| Google Fonts | Loads El Messiri and Tajawal font families from Google |
| Google Maps embeds | Displays a map for each clinic location |

## Run the website

1. Open `index.html` in a modern browser.
2. Test desktop and mobile widths.
3. Use the `EN` button to check the English version.
4. Test a booking form submission. It should open WhatsApp with a prepared message.

No installation is required. For local development, a simple local web server is optional but not necessary.

## Project structure

```text
dr-khaled/
├── index.html                  # The only page and all visible copy
├── css/
│   └── style.css               # Site styles and responsive rules
├── js/
│   └── main.js                 # Interactive behavior and contact configuration
├── images/
│   ├── doctor_image.png        # Doctor portrait used in the hero section
│   ├── logo.svg                # Header/favicon logo
│   ├── clinic-mohandseen.svg   # Mohandseen clinic illustration
│   ├── clinic-nasrcity.svg     # Nasr City clinic illustration
│   └── clinic-newcairo.svg     # Fifth Settlement clinic illustration
├── README.md                   # This guide
└── README.txt                  # Original short Arabic note
```

## Main features

- Arabic is the default language and uses right-to-left layout (`dir="rtl"`).
- English switches the document to left-to-right layout (`dir="ltr"`).
- The selected language is stored in the browser with `localStorage` and is restored on the next visit.
- Every element with `data-en` has English text there; JavaScript saves its original Arabic text in `data-ar` when the page starts.
- The clinic switcher shows one clinic panel at a time and updates the selected tab state for assistive technology.
- The booking form does not send data to a server. It creates a WhatsApp message and opens WhatsApp in a new tab.
- The responsive mobile menu appears below 860px. A fixed Call/WhatsApp bar also appears at that size.
- `prefers-reduced-motion` is respected by disabling smooth scrolling and transitions for people who request reduced motion.

## Update clinic contact details

Open `js/main.js` and update the first configuration object:

```js
const CONFIG = {
  whatsapp: "201000000001", // International digits only: no +, spaces, or leading 0
  phone: "+201000000001",   // The value used by telephone links
};
```

`whatsapp` must use the international number format required by `wa.me`. For an Egyptian number such as `0100 123 4567`, use `201001234567`.

The visible phone numbers on individual clinic cards are separate text in `index.html`. Update those too so visitors see the correct number.

## Update content safely

### Text and translations

Most user-facing elements in `index.html` look like this:

```html
<h2 data-en="Services">الخدمات</h2>
```

- Text inside the tag is Arabic.
- `data-en` contains its English translation.
- Keep both versions updated together.
- Add `data-en` to any new text that needs to change with the language button.

For `<option>` elements, the Arabic value is used to build Arabic booking messages and `data-en` is used for English booking messages. Preserve both when editing clinic names.

### Clinics, schedules, maps, and directions

Each clinic is represented by:

1. A tab button (`.tab`) with an `aria-controls` value such as `pm`.
2. A matching content panel (`.panel`) whose `id` matches that value.
3. An image, address, hours, phone number, Google Maps iframe, and Google Maps directions URL.

If you add a clinic, create both a tab and a matching panel, give them unique matching IDs, and keep the `aria-*` attributes in sync. Update the map iframe URL and the directions URL with the new address.

### Images and logo

- `images/doctor_image.png` is the doctor portrait currently shown in the hero section (`index.html`).
- `images/logo.svg` is used for the browser favicon and the header brand mark.
- `images/clinic-mohandseen.svg`, `images/clinic-nasrcity.svg`, and `images/clinic-newcairo.svg` are the clinic illustrations shown in their matching clinic panels.
- To replace an image, put the new file in `images/`, update the corresponding `<img src="...">` or favicon path in `index.html`, and check that the alternative text is appropriate. The current clinic illustrations use empty `alt` text because they are decorative and the clinic names are already written next to them.

### Colors and layout

The reusable colors are CSS variables at the top of `css/style.css`. The main palette is dark green (`--g`), brass (`--brass`), light sage (`--sage`), and off-white (`--bg`). Adjust variables first instead of searching through every CSS rule.

The layout becomes mobile-friendly at `860px`. Put new desktop/mobile layout overrides inside the existing media query when appropriate.

## How the booking flow works

1. The visitor enters their name, phone number, clinic, and optional note.
2. JavaScript prevents the browser’s normal form submission.
3. JavaScript reads the form values and prepares a message in the active language.
4. It opens `https://wa.me/<number>?text=<encoded-message>` in a new tab.
5. Clinic staff receive the WhatsApp message and confirm the appointment manually.

Because this site has no backend, it does **not** store appointments or protect submitted contact details. If online appointment records, calendar availability, or automatic confirmations are needed, add a secure backend or connect a trusted appointment service.

## Accessibility and quality checklist before publishing

- Replace all sample claims, dates, prices, addresses, hours, and contact details with verified information.
- Ensure every important image has meaningful alternative text; keep decorative images with an empty `alt=""`.
- Check Arabic and English copy after every content change.
- Test all phone, WhatsApp, map, and directions links on a real phone.
- Test keyboard navigation: the visible focus outline should reach every button, link, form field, and tab.
- Test at narrow and wide screen sizes.
- Confirm that Google Fonts and Google Maps are acceptable for the site’s privacy requirements.
- Compress replacement images to keep the website fast.

## Known limitations

- Content is demo data and must not be published as factual clinic information.
- The header language switcher translates only elements marked with `data-en`.
- WhatsApp links are generated when the page loads. After changing the language, existing general WhatsApp buttons keep the original page-load greeting; the form itself always creates its message in the currently selected language.
- The website depends on internet access for Google Fonts, embedded Google Maps, and WhatsApp.

## Suggested future improvements

- Add a privacy notice and consent language before collecting visitor details.
- Add a confirmation message for form validation errors and for successful WhatsApp opening.
- Make clinic tabs keyboard-navigable with Arrow keys according to the ARIA tabs pattern.
- Add an Arabic/English sitemap, Open Graph metadata, and analytics only after confirming privacy requirements.
- Add a lightweight deployment workflow (for example, GitHub Pages, Netlify, or a hosting provider) once content is approved.

## Maintenance notes for AI assistants and developers

- Preserve `lang="ar"` and `dir="rtl"` as the default HTML settings.
- Do not remove `data-en` attributes from bilingual content unless the language switcher is redesigned.
- Keep tab `aria-controls` values paired with the matching panel IDs.
- Do not put real phone numbers, patient details, or private medical data into a public repository.
- Keep the project dependency-free unless a specific requirement justifies a framework or build tool.
