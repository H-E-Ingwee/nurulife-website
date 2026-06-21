# NuruLife Productions — Website

> **"Shining Light, Transforming Lives."** — Matthew 5:14–16

A modern, multi-page website for NuruLife Productions — a Kenyan Christian media organization producing transformative films, stage productions, podcasts, and creative arts content.

---

## 📁 Folder Structure

```
nurulife-website/
├── index.html          → Home Page
├── about.html          → About Us & Team
├── productions.html    → All Productions
├── fellowship.html     → Creative Fellowship
├── services.html       → Production Services
├── blog.html           → Blog & Podcast
├── contact.html        → Contact & Partners
├── donations.html      → Give & Support
├── css/
│   ├── main.css        → Global styles, nav, footer, buttons, layout
│   └── animations.css  → All animations, effects, components
├── js/
│   └── main.js         → All JavaScript features
└── README.md           → This file
```

---

## 🎨 Brand Identity

### Colour Palette

| Name | Hex | CSS Variable | Usage |
|------|-----|-------------|-------|
| Maroon | `#730E20` | `--maroon` | Primary brand colour, headers, buttons |
| Maroon Dark | `#4a0912` | `--maroon-dark` | Dark backgrounds, gradients |
| Maroon Light | `#a01428` | `--maroon-light` | Hover states |
| Orange | `#F27D16` | `--orange` | Accent, CTAs, highlights |
| Orange Dark | `#c4620e` | `--orange-dark` | Orange hover states |
| Blue | `#032940` | `--blue` | Dark backgrounds, text |
| Blue Dark | `#021a2a` | `--blue-dark` | Darkest backgrounds |
| Blue Mid | `#041f33` | `--blue-mid` | Section backgrounds |
| White | `#ffffff` | `--white` | Text on dark, backgrounds |
| Light | `#f8f5f5` | `--light` | Light section backgrounds |
| Gray | `#333333` | `--gray` | Body text |
| Light Gray | `#666666` | `--lgray` | Secondary text |
| Extra Light Gray | `#999999` | `--xlgray` | Metadata, captions |

### Typography

| Font | Weights | Usage |
|------|---------|-------|
| **Montserrat** | 300, 400, 600, 700, 900 | All headings, logo, nav, buttons |
| **Open Sans** | 300, 400, 600 | All body text, descriptions, forms |

**Google Fonts link (add to every HTML `<head>`):**
```html
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700;900&family=Open+Sans:wght@300;400;600&display=swap" rel="stylesheet"/>
```

### CSS Custom Properties

```css
:root {
  --maroon: #730E20;        --maroon-dark: #4a0912;
  --maroon-light: #a01428;  --orange: #F27D16;
  --orange-dark: #c4620e;   --blue: #032940;
  --blue-dark: #021a2a;     --blue-mid: #041f33;
  --white: #ffffff;         --light: #f8f5f5;
  --gray: #333333;          --lgray: #666666;
  --xlgray: #999999;        --border: rgba(0,0,0,0.08);
  --shadow: 0 4px 24px rgba(0,0,0,0.08);
  --shadow-lg: 0 16px 60px rgba(0,0,0,0.15);
  --radius: 16px;           --radius-sm: 8px;
  --transition: all 0.35s cubic-bezier(0.4,0,0.2,1);
}
```

---

## 📄 Page Reference

### index.html — Home Page
- Cinematic hero with animated logo rings, particles, light rays
- Typewriter effect on headline
- 3 floating info cards around logo
- About preview, What We Do (6 cards), Productions grid
- Team preview (6 cards), Fellowship CTA, Impact counters
- Partners strip, Newsletter, Footer

### about.html — About Us
- Founding story with scripture display card
- Vision & Mission cards (dark gradient)
- 7 Core Values grid
- Full team profiles with bios, quotes, skills, education
- 9 Financial Channels grid
- SDG Alignment (7 SDGs)

### productions.html — Productions
- Featured Beneath the Silence hero card
- 6 production cards (films, stage, documentary, festival)
- Podcast Network section with 4 upcoming shows
- Production Timeline 2026–2029

### fellowship.html — Creative Fellowship
- Live countdown timer to August 1, 2026
- 8-discipline curriculum grid
- 4-step journey cards
- 9 benefits grid
- Multi-step application form (4 steps)
- FAQ grid (6 questions)

### services.html — Production Services
- 6 service cards with pricing
- 5-stage delivery process timeline
- 3-tier pricing packages (Starter/Growth/Premium)
- 4 client segment cards
- Quote request form

### blog.html — Blog & Podcast
- 2-column layout (main + sidebar)
- 3 featured articles with author info
- Sidebar: recent posts, categories, social links
- 6 blog post cards
- Podcast section with 4 upcoming episodes

### contact.html — Contact
- Contact info card (dark blue)
- Full contact form with dropdown
- 6 partner type cards
- Location/map section

### donations.html — Give & Support
- Giving hero with impact stats
- 6 fundraising goals with progress bars
- Giving form with:
  - Amount selector (6 presets + custom)
  - Frequency tabs (Once/Monthly/Quarterly/Annually)
  - Gift designation (6 options)
  - Payment methods: M-Pesa, PayPal, Card, Bank Transfer
- Impact preview sidebar
- Monthly Light Bearers recurring giving
- Donor wall

---

## 🔗 Required Links in Every HTML File

### In `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;600;700;900&family=Open+Sans:wght@300;400;600&display=swap" rel="stylesheet"/>
<link rel="stylesheet" href="css/main.css"/>
<link rel="stylesheet" href="css/animations.css"/>
```

### Before `</body>`:
```html
<script src="js/main.js"></script>
```

---

## ✨ Animation Classes

Add these classes to any HTML element to animate it on scroll:

| Class | Effect |
|-------|--------|
| `.fade-up` | Fades in from below |
| `.fade-left` | Fades in from left |
| `.fade-right` | Fades in from right |
| `.fade-in` | Fades in only |
| `.scale-in` | Scales in from small |

**Delay classes** (add alongside animation class):
```
.delay-1  →  0.1s delay
.delay-2  →  0.2s delay
.delay-3  →  0.3s delay
.delay-4  →  0.4s delay
.delay-5  →  0.5s delay
```

**Example:**
```html
<div class="fade-up delay-2">This animates in with a 0.2s delay</div>
```

---

## ⚡ JavaScript Features

| Feature | How to Use |
|---------|-----------|
| Loading Screen | Automatic — element `#loader` |
| Custom Cursor | Automatic — elements `.cursor` + `.cursor-follower` |
| Scroll Progress Bar | Automatic — element `#scroll-progress` |
| Nav Scroll Effect | Automatic — adds `.scrolled` to `nav` |
| Mobile Menu | `.hamburger` → `.mobile-menu` → `.mobile-menu-close` |
| Scroll Animations | Add `.fade-up`, `.fade-left`, `.fade-right` to elements |
| Number Counters | `class="counter-num" data-target="200" data-suffix="+"` |
| Back to Top | Automatic — element `#back-to-top` |
| Particles | Automatic — in `.particles` container |
| Typewriter | `class="typewriter-text" data-texts='["text1","text2"]'` |
| 3D Card Tilt | Add `.tilt-card` to any card |
| Accordion | `.accordion-header` inside `.accordion-item` |
| Modal | `data-modal="modal-id"` on trigger; `.modal-overlay` with id |
| Countdown Timer | Element `#fellowship-countdown` (targets Aug 1, 2026) |
| Multi-Step Form | `.step-form` on form; `.step-content` for each step |
| Newsletter Form | `.newsletter-form` class |
| Contact Form | `id="contact-form"` |
| Parallax | `data-parallax="0.3"` on any element |
| Announcement Bar | `.announce-close` button inside `.announce-bar` |

---

## 🎬 CSS Keyframe Animations

```css
ring-spin        → Rings rotate (25s, 18s, 12s — different speeds)
logo-pulse       → Logo glows with pulsing box-shadow (4s)
float-a          → Cards float up/down 0→-14px (4–6s)
float-b          → Cards float down/up 0→10px (5s)
particle-float   → Particles rise from bottom to top (10–25s)
rays-rotate      → Light rays rotate (30s linear)
blink            → Cursor blinks (0.8s step-end)
step-in          → Slide in from right (0.4s)
load-progress    → Loading bar fills to 100%
shimmer          → Shimmer sweep effect
scroll-bounce    → Scroll indicator bounces (2s)
badge-glow       → Badge pulses with orange glow (3s)
```

---

## 🎨 Button Styles

```html
<!-- Primary (Orange) -->
<a href="#" class="btn btn-primary">Button Text</a>

<!-- Secondary (Transparent + white border) -->
<a href="#" class="btn btn-secondary">Button Text</a>

<!-- Outline (Transparent + maroon border) -->
<a href="#" class="btn btn-outline">Button Text</a>

<!-- Size modifiers -->
<a href="#" class="btn btn-primary btn-lg">Large Button</a>
<a href="#" class="btn btn-primary btn-sm">Small Button</a>
```

---

## 🃏 Card Styles

```html
<!-- Light card (on white/light backgrounds) -->
<div class="card">Content</div>

<!-- Dark card (on dark backgrounds) -->
<div class="card-dark">Content</div>

<!-- With 3D tilt effect -->
<div class="card tilt-card">Content</div>
```

---

## 📐 Layout Utilities

```html
<!-- Grid layouts -->
<div class="grid-2">...</div>   <!-- 2 columns -->
<div class="grid-3">...</div>   <!-- 3 columns -->
<div class="grid-4">...</div>   <!-- 4 columns -->
<div class="grid-auto">...</div> <!-- Auto-fit columns -->

<!-- Section containers -->
<section class="section">...</section>           <!-- Max-width 1200px, padded -->
<div class="section-full">...</div>              <!-- Full width -->
<div class="section-inner">...</div>             <!-- Inner container for full-width sections -->

<!-- Background sections -->
<div class="dark-section">...</div>    <!-- Dark blue gradient -->
<div class="maroon-section">...</div>  <!-- Maroon gradient -->
<div class="light-section">...</div>   <!-- Light gray -->
```

---

## 📱 Responsive Breakpoints

```css
/* Tablet */
@media (max-width: 1024px) {
  /* Adjust padding, reduce columns */
}

/* Mobile */
@media (max-width: 768px) {
  /* Single column, hide desktop nav, show hamburger */
}
```

---

## 🌐 Social Media & Contact

| Platform | Handle/Link |
|----------|------------|
| Instagram | [@NuruLifeProductions](https://instagram.com/NuruLifeProductions) |
| YouTube | [@NuruLifeProductions](https://youtube.com/@NuruLifeProductions) |
| TikTok | [@NuruLifeProductions](https://tiktok.com/@NuruLifeProductions) |
| Email | nurulifeproduction@gmail.com |
| WhatsApp | Update `254000000000` with real number |
| Brand Consultancy | [Ingweplex.vercel.app](https://ingweplex.vercel.app) |

---

## 🔧 Before Deploying — Checklist

- [ ] Replace `254000000000` with real WhatsApp number (search all HTML files)
- [ ] Update M-Pesa Paybill number in `donations.html`
- [ ] Update bank account details in `donations.html`
- [ ] Add real partner logos/names to partners sections
- [ ] Test all 8 pages in Chrome
- [ ] Verify all navigation links work
- [ ] Check mobile view on phone

---

## 🚀 Deployment (Free)

### Netlify (Recommended)
1. Go to [netlify.com](https://netlify.com) → Sign up free
2. Click **Add new site** → **Deploy manually**
3. Drag the `nurulife-website` folder onto the page
4. Live instantly! Add domain: `nurulifeproductions.com`

### Vercel
1. Go to [vercel.com](https://vercel.com) → Sign up free
2. **Add New Project** → Upload folder → Deploy
3. Free SSL + custom domain included

### GitHub Pages
1. Create repo at [github.com](https://github.com)
2. Upload all files maintaining folder structure
3. Settings → Pages → Deploy from branch → main

---

## 📞 Support

For questions about the website:
- **Email:** nurulifeproduction@gmail.com
- **Instagram:** @NuruLifeProductions

---

*NuruLife Productions — Website v1.0 — June 2026*  
*"Shining Light, Transforming Lives." — Matthew 5:14–16*