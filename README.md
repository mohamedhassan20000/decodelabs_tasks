# DecodeLabs Frontend Development Internship

A four-part frontend internship submission built entirely with **plain HTML, CSS, and JavaScript** — no frameworks, no build tools, no backend. Each phase builds on the previous one, evolving a single café brand ("Brew Haven") from a static page into a fully interactive, validated, responsive website.

---

## 📋 Internship Overview

This repository contains the four progressive projects required for the DecodeLabs Frontend Development internship. Each project is a self-contained website that can be opened directly in a browser, and together they demonstrate a complete frontend learning path:

1. **Static Webpage** — semantic HTML structure and clean CSS styling.
2. **Responsive Layout** — media queries and fluid layouts across all screen sizes.
3. **Interactive Elements** — JavaScript DOM manipulation, dark mode, mobile menu, and filtering.
4. **Form Validation** — a real reservation form with full client-side JavaScript validation.

Every project keeps the same café theme and design system, so the work reads as one coherent, growing product.

---

## 🛠️ Technologies Used

| Technology | Usage |
|---|---|
| **HTML5** | Semantic structure (`header`, `nav`, `main`, `section`, `article`, `figure`, `footer`), accessible forms |
| **CSS3** | Custom properties (design tokens), Flexbox & Grid, media queries, transitions, dark mode |
| **JavaScript (Vanilla)** | `addEventListener`, DOM manipulation, `localStorage`, form validation |
| **Google Fonts** | Fraunces (display) + Inter (body), with system-font fallbacks |

> No React, no frameworks, no build tools, no databases, and no APIs. Every project opens directly via `index.html`.

---

## 📊 Project Summary

| # | Project | Focus | Key Skills | Status |
|---|---------|-------|-----------|--------|
| 1 | [Static Webpage](Project-1-Static-Webpage/) | Structure & styling | Semantic HTML, external CSS, layout | ✅ Complete |
| 2 | [Responsive Layout](Project-2-Responsive-Layout/) | Responsiveness | Media queries, Flexbox/Grid, fluid images | ✅ Complete |
| 3 | [Interactive Elements](Project-3-Interactive-Elements/) | Interactivity | DOM, events, dark mode, filtering | ✅ Complete |
| 4 | [Form Validation](Project-4-Form-Validation/) | Forms & validation | JS validation, error/success states | ✅ Complete |

---

## 📁 Repository Structure

```text
decodelabs_tasks/
├── Project-1-Static-Webpage/
│   ├── index.html
│   ├── css/style.css
│   ├── images/
│   ├── screenshots/
│   └── README.md
├── Project-2-Responsive-Layout/
│   ├── index.html
│   ├── css/style.css
│   ├── images/
│   ├── screenshots/
│   └── README.md
├── Project-3-Interactive-Elements/
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   ├── images/
│   ├── screenshots/
│   └── README.md
├── Project-4-Form-Validation/
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   ├── images/
│   ├── screenshots/
│   └── README.md
└── README.md
```

Each project folder is independently runnable — just open its `index.html` in any browser.

---

## ✅ Features Completed in Each Phase

### Project 1 — Static Webpage
- Semantic HTML structure (`header`, `nav`, `main`, `section`, `article`, `footer`)
- Hero, About, Menu, Gallery, and Contact sections
- External CSS only (no inline styles)
- Clean, readable, professional café layout
- Real photography with descriptive `alt` text

### Project 2 — Responsive Layout
- Viewport meta tag and a fluid `clamp()`-based spacing system
- Media queries at **768px** (tablet) and **480px** (mobile)
- CSS-only responsive navigation
- Menu, gallery, and contact grids reflow across breakpoints
- Fluid images with no horizontal scrolling on mobile

### Project 3 — Interactive Elements
- 🌙 **Dark mode** toggle with preference saved via `localStorage`
- 🍔 **Mobile hamburger menu** with `aria-expanded` state
- 🔎 **Menu category filter** (All / Coffee / Tea / Pastries) using `data-category`
- ⬆️ **Back-to-top** button that appears on scroll
- All interactions use `addEventListener` (no inline handlers)

### Project 4 — Form Validation
- 📝 Real **reservation form**: Full Name, Email, Phone (optional), Guests, Date, Message
- ✅ **JavaScript validation** (form uses `novalidate` — not reliant on HTML5 alone)
- Inline per-field error messages and invalid-field highlighting
- Errors clear as fields are corrected
- Success message on valid submit; `event.preventDefault()` means no real submission
- All Project 3 interactions remain fully functional

---

## 🖼️ Screenshots

### Project 1 — Static Webpage
| Header & Hero | Menu Section |
|---|---|
| ![P1 Hero](Project-1-Static-Webpage/screenshots/desktop-hero.png) | ![P1 Menu](Project-1-Static-Webpage/screenshots/desktop-menu.png) |

### Project 2 — Responsive Layout
| Desktop | Tablet | Mobile |
|---|---|---|
| ![P2 Desktop](Project-2-Responsive-Layout/screenshots/desktop.png) | ![P2 Tablet](Project-2-Responsive-Layout/screenshots/tablet.png) | ![P2 Mobile](Project-2-Responsive-Layout/screenshots/mobile.png) |

### Project 3 — Interactive Elements
| Light Mode | Dark Mode |
|---|---|
| ![P3 Light](Project-3-Interactive-Elements/screenshots/light-mode.png) | ![P3 Dark](Project-3-Interactive-Elements/screenshots/dark-mode.png) |

| Mobile Menu | Menu Filter |
|---|---|
| ![P3 Mobile Menu](Project-3-Interactive-Elements/screenshots/mobile-menu.png) | ![P3 Filter](Project-3-Interactive-Elements/screenshots/menu-filter.png) |

### Project 4 — Form Validation
| Empty Errors | Invalid Email | Success |
|---|---|---|
| ![P4 Errors](Project-4-Form-Validation/screenshots/form-empty-errors.png) | ![P4 Invalid Email](Project-4-Form-Validation/screenshots/form-invalid-email.png) | ![P4 Success](Project-4-Form-Validation/screenshots/form-success.png) |

---

## ▶️ How to Run

No installation or build step is required.

1. Clone or download this repository.
2. Open any project's `index.html` directly in a browser, **or**
3. (Optional) Serve locally for the best experience:
   ```bash
   cd Project-4-Form-Validation
   python3 -m http.server 8000
   # then open http://localhost:8000
   ```

---

## 👤 Author

**Mohamed Hassan**
Software Engineering Student
Frontend Development Internship — DecodeLabs

- GitHub: [@mohamedhassan20000](https://github.com/mohamedhassan20000)

---

*Built with plain HTML, CSS, and JavaScript for the DecodeLabs Frontend Development Internship.*
