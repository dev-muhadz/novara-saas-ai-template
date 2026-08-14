# Novara — SaaS & AI Startup Landing Page

A dark-mode-first, responsive SaaS/AI landing page template built with semantic HTML5, modern CSS3 and Vanilla JavaScript. Zero CSS/JS frameworks.

## Structure
```text
novara-saas-ai-template/
├── index.html
├── README.md
├── css/styles.css
├── js/main.js
└── assets/README.md
```

## Features
- Dark/light mode with localStorage persistence
- Mobile hamburger navigation
- CSS-built AI dashboard preview
- Logo/trust cloud
- Feature showcase
- Monthly/yearly pricing switcher
- One-at-a-time FAQ accordion
- Email capture demo forms
- Responsive 320px–4K layout
- CSS variables for colors, gradients, glassmorphism and radii

## Rebrand the theme
Edit `:root` in `css/styles.css`:
```css
--bg:#070a12;
--surface:#0c101a;
--text:#f5f7fb;
--muted:#8f98aa;
--p:#8b5cf6;
--cyan:#22d3ee;
--grad:linear-gradient(120deg,#8b5cf6,#22d3ee);
--glass:rgba(12,16,26,.7);
```
The light palette is under `html[data-theme=light]`.

## Pricing
Each price uses:
```html
<strong data-monthly="24" data-yearly="19">24</strong>
```
Change those two values. The JavaScript automatically updates them when Monthly/Yearly is selected.

## Add FAQ items
Copy an existing `.faqitem`:
```html
<article class="faqitem">
  <button aria-expanded="false">Your question?<b>+</b></button>
  <div><p>Your answer.</p></div>
</article>
```
No JS changes are required.

## JavaScript
- `theme()` handles persistent dark/light mode.
- `mobileNav()` handles the hamburger menu.
- `billing()` switches pricing values from data attributes.
- `faq()` keeps one accordion answer open.
- `forms()` performs browser validation and shows demo success states.

## Marketplace pro-tips
Use strong product screenshots, show both themes in preview images, offer accent-color variants, optimize any raster assets, keep the zero-dependency architecture, and include additional optional pages such as About, Blog, Changelog and Documentation for higher-tier packages.

Replace all demo branding, copy, links and assets before commercial resale.
