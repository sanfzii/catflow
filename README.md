# CATFLOW: Social Commerce Sales Manager (Modular Project)

Struktur proyek ini memisahkan Landing Page dan Aplikasi Demo CRM CATFLOW ke dalam modul yang sederhana dan mudah dipelajari:

- `index.html`: Entry point Landing Page CATFLOW.
- `demo.html`: Entry point Aplikasi Demo CRM CATFLOW.
- `styles/theme.css`: Warna identitas Forest Green / Dark Pine, tipografi, dan aksesibilitas.
- `styles/cards.css`: Interaksi hover dan focus kartu (terang ke charcoal gelap `#131A16`, 280ms ease-in-out, tanpa tilt/scale/glow).
- `src/config/mayar.js`: Konfigurasi URL checkout Mayar.id untuk paket Basic, Pro, dan Business.
- `src/landing/`: Komponen Landing Page (`navbarFooter.js`, `heroSection.js`, `problemFeatures.js`, `previewSection.js`, `pricingFaq.js`, `landingApp.js`).
- `src/crm/`: Modul Demo CRM (`demoData.js`, `layoutNav.js`, `viewsOverview.js`, `viewsOperations.js`, `crmApp.js`).

## Cara Mengisi URL Checkout Mayar.id

Buka `src/config/mayar.js`, lalu isi masing-masing URL checkout aktif:

```js
window.CATFLOW_MAYAR_CONFIG = {
  basic: 'https://...',
  pro: 'https://...',
  business: 'https://...',
};
```
