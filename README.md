# Doctor Clinic Website (AR/EN)

A static, bilingual (Arabic RTL / English LTR) landing page for a doctor with several clinics. No build step: open `index.html`.

## Structure

```text
├── index.html        # Empty page skeleton (no doctor text inside)
├── css/style.css     # Design and responsive rules
├── js/data.js        # ALL content: edit only this file for a new doctor
├── js/main.js        # Logic only (rendering, language, tabs, WhatsApp)
└── images/           # logo.svg, doctor_image.jpg, clinic-*.svg
```

## Customize for a new doctor (edit `js/data.js` only)

1. `DOCTOR`: name, title, bios, image paths, copyright year.
2. `CONTACT`: main phone, WhatsApp number (optional), country code, email.
3. `WHATSAPP_MESSAGES` / `EMAIL_MESSAGES`: message templates.
4. `SOCIAL_LINKS`: set `url: ""` to hide a platform.
5. `TIMELINE`, `SERVICES`, `FAQ`: add or remove items freely.
6. `CLINICS`: one object per clinic. `mapQuery` builds the map and directions automatically.
7. Section 7 (`SITE_DATA`): headings and button labels.

Every bilingual field is `{ ar: "...", en: "..." }`. Keep the quotes and commas.

## Behavior notes

- The saved language is applied before the first paint, so there is no Arabic flash for English visitors.
- The email button uses `mailto:`, which opens the phone's mail app. Visitors without a mail app configured will see nothing happen, so the address is also useful to show as text if needed.
- The booking form opens WhatsApp with a prepared message. Nothing is stored on a server.

## Before publishing

- Replace all sample content (bio, prices, addresses, hours, phones, images) with verified information.
- Test phone, WhatsApp, email, and map links on a real phone.
- Do not commit real patient data to a public repository.
