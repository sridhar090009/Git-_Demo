# Design Pettai — Working Website Model

An interactive, self-contained website working model built from `design pettai.html` and rebranded for **Design Pettai**. Uses zero build tools, zero CDN JavaScript frameworks, inline SVG icons, and local generated visual assets so it runs cleanly online or offline.

## Files

- [index.html](./index.html) — Home page (Hero, Metrics, Studio Page Previews, CTA Banner, Testimonials)
- [about.html](./about.html) — About page (Studio, Mission, Vision, Story Modal, 4-Stage Process, Why Choose Us)
- [services.html](./services.html) — Services page (6 Interactive Services + Detail Modal, Process, FAQ)
- [portfolio.html](./portfolio.html) — Portfolio page (Filterable Grid + Case Study Modal with keyboard navigation)
- [contact.html](./contact.html) — Contact page (Validated Enquiry Form synced to Google Sheets, Local Backup History, Copy Email, FAQ)
- [styles.css](./styles.css) — Full dark/violet/lime design token system and responsive layouts
- [data.js](./data.js) — Structured content for services, case studies, process stages, studio story, and Google Sheet URL
- [app.js](./app.js) — Interactive filters, modals, accordions, active-page nav highlighting, cross-page query pre-fill, counters, and enquiry form logic
- [google-apps-script.gs](./google-apps-script.gs) — Ready-to-deploy Apps Script Web App for Google Sheets
- `assets/` — Custom Design Pettai SVG logo, studio artwork, project mockups, and avatar graphics

## Interactive Features

1. **Sticky Glass Header & Scroll-Spy** — Tracks active section on scroll, includes a top reading progress bar and responsive mobile drawer.
2. **Animated Agency Metrics** — Counters (`50+`, `30+`, `10+`, `100%`) animate smoothly on scroll (respects `prefers-reduced-motion`).
3. **Studio Story Modal** — Clicking **Discover Our Story** opens the agency timeline and principles modal.
4. **Interactive Services Breakdown** — Clicking any of the 6 service rows opens its deliverables, timeline, and stack modal with a **Request This Service** CTA that pre-fills the contact form.
5. **Filterable Portfolio & Case Study Viewer** — Filter by `All`, `Website Design`, `UI/UX Design`, `Product Design`, or `Branding` with live counts. Clicking any card opens a full case study modal with keyboard navigation (`←`, `→`, `Esc`) and a **Start a Similar Project** button.
6. **Interactive Process Stage Explorer** — Clicking steps `01`–`04` dynamically switches the deliverables breakdown panel below.
7. **Smooth FAQ Accordion** — Accessible expand/collapse animation with rotating chevrons.
8. **Validated Enquiry Form (Demo Mode)** — Inline validation, target timeline chips, click-to-copy email toast, reference ID confirmation, and browser `localStorage` history viewer.

## Preview Locally

Open `index.html` directly in any browser, or run a simple local static server:

```powershell
npx --yes serve .
```

## Connect to Google Sheets

Your sheet is ready: [Design Pettai Enquiries](https://docs.google.com/spreadsheets/d/162j8SHKcYnwGeZ9SIInDLGFWATN-cidUupgpc8GCWDU/edit) (tab: `Enquiries`).

1. Open the sheet and click **Extensions → Apps Script**.
2. Replace the contents of `Code.gs` with [google-apps-script.gs](./google-apps-script.gs).
3. Click **Deploy → New deployment**, choose **Web app**:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Authorize and copy the generated **Web app URL** (`https://script.google.com/macros/s/.../exec`).
5. Paste that URL into `brand.googleSheetWebAppUrl` inside [data.js](./data.js).

Every submission will automatically append a new row to the `Enquiries` tab (`Reference ID`, `Submitted At`, `Full Name`, `Email`, `Company`, `Service Required`, `Timeline`, `Project Details`) while also keeping a local backup in `localStorage`.

## Logo Asset

The header and footer use the custom [design-pettai-logo.svg](./assets/design-pettai-logo.svg) wordmark featuring the stencil lime **D** paired with the tilted electric indigo **DESIGN PETTAI** stack.
