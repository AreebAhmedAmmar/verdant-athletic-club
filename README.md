# Verdant Athletic Club — Multi-Page Website

**Course:** CS-181L — Application of ICT Lab (Semester Project)  
**Department:** Faculty of Computing & Artificial Intelligence — Department of Computer Science, Air University Islamabad  
**Class / Section:** BSCS (Evening) — A  
**Lab Instructor:** Muhammad Saqib Raza  
**Course Instructor:** Mr. M. Junaid Nazar  

---

## Group Members

| # | Student Name | Registration No. | Primary Contribution |
| :-: | :--- | :--- | :--- |
| 1 | *[Add Member 1 Name]* | *[Add Reg. No.]* | Home & About pages, shared navigation/footer, visual identity (`css/style.css`) |
| 2 | *[Add Member 2 Name]* | *[Add Reg. No.]* | Programs & Plans page, Membership Table, BMI Calculator & Filter JS |
| 3 | *[Add Member 3 Name]* | *[Add Reg. No.]* | Schedule/Gallery/FAQ bonus page, Contact page, Form Validation & Report |

---

## Website Idea & Overview

**Client Choice (#5 — Gym / Fitness Club):** **Verdant Athletic Club** is an original, modern luxury athletic and performance sanctuary located in Sector F-7/2, Islamabad (fictional details). The site pairs an **Obsidian Dark + Living Emerald** palette (with an optional Light Mode toggle) with architectural typography (`Outfit`, `Plus Jakarta Sans`, `JetBrains Mono`) and bespoke dark-editorial club photography.

### Pages Included (5 Pages — 4 Required + 1 Bonus)
1. **`index.html` (Home):** Editorial hero section, time-of-day greeting badge, Bootstrap 5 Carousel of club zones, 3 featured training pillars, diagnostic tool teasers, and trial CTA banner.
2. **`about.html` (About):** Club story & architectural overview, Mission & Vision cards, Core Values list, and 4 coaching specialists with an interactive Bootstrap Modal profile viewer.
3. **`services.html` (Programs & Plans):** 6 training & recovery programs with live category filter buttons, Membership Tiers comparison table (`<table>`), and an interactive **BMI & Training Zone Calculator**.
4. **`schedule.html` (Bonus 5th Page — Schedule, Spaces & FAQ):** Filterable weekly class timetable (by day & intensity), 6-tile club gallery with Bootstrap Lightbox Modal, and 5-item Bootstrap Accordion FAQ.
5. **`contact.html` (Contact & Trial Booking):** 6-field trial & inquiry form with live character counter and inline JavaScript validation (`event.preventDefault()`), club address/hours, and an embedded Google Map iframe.

---

## Folder Structure

```text
VerdantAthletic/
├── index.html          # Home page
├── about.html          # About & coaches page
├── services.html       # Programs, pricing table & BMI calculator
├── schedule.html       # Bonus 5th page: class timetable, gallery & FAQ
├── contact.html        # Validated contact/trial form & Google Map
├── README.md           # Project documentation
├── css/
│   └── style.css       # Single external stylesheet (Dark/Light tokens, animations, media queries)
├── js/
│   └── script.js       # Single external JS file (9 modular interactive features)
└── images/             # 14 web-optimized local JPEG images (<180 KB each)
```

---

## How to Open the Website

1. Download or extract the project folder (`VerdantAthletic/`).
2. Double-click **`index.html`** to open it directly in any modern browser (Chrome, Edge, Firefox, Safari).
3. No build step or local server is required — all pages, CSS, JavaScript, and local images load immediately. *(An internet connection loads Bootstrap 5, Bootstrap Icons, Google Fonts, and the embedded Google Map.)*

---

## Publishing on GitHub & GitHub Pages (Bonus)

1. Create a public GitHub repository (e.g., `verdant-athletic-club`).
2. Ensure every group member pushes **at least 5 meaningful commits** to the repository.
3. Enable **GitHub Pages** under **Settings → Pages → Deploy from a branch (`main` / root)**.
4. Add your live GitHub repository URL and GitHub Pages URL to the cover page of your submitted PDF report.
