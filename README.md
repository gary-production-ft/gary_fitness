<div align="center">

<!-- Animated SVG Hero Banner -->
<img src=".github/assets/hero-banner.svg" alt="GARY FITNESS — Built Different. Train With Gary." width="100%" />

<br />

<!-- Dynamic Typing Tagline -->
<a href="https://github.com/gary-production-ft/gary_fitness">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=16&duration=2600&pause=900&color=C6FF00&center=true&vCenter=true&width=760&lines=BUILT+DIFFERENT.+TRAIN+WITH+GARY.;DARK+EDITORIAL+ATHLETIC+DESIGN+SYSTEM+%28%230A0A0A+%2B+%23C6FF00%29;SINGLE+SOURCE+OF+TRUTH+DATA+ARCHITECTURE+%28src%2Fdata%2Fsite.ts%29;AI+COACH+%E2%80%A2+CUSTOM+WORKOUT+%26+DIET+ENGINE+%E2%80%A2+BIOMETRIC+KIOSK" alt="Animated Typing Taglines" />
</a>

<br /><br />

<!-- Live Repo & CI Badges -->
[![CI Quality Gate](https://img.shields.io/github/actions/workflow/status/gary-production-ft/gary_fitness/ci.yml?branch=main&style=for-the-badge&label=CI%20QUALITY%20GATE&color=C6FF00&labelColor=0A0A0A)](https://github.com/gary-production-ft/gary_fitness/actions)
![React 19](https://img.shields.io/badge/REACT_19-0A0A0A?style=for-the-badge&logo=react&logoColor=C6FF00)
![TypeScript](https://img.shields.io/badge/TYPESCRIPT-0A0A0A?style=for-the-badge&logo=typescript&logoColor=C6FF00)
![Vite 8](https://img.shields.io/badge/VITE_8-0A0A0A?style=for-the-badge&logo=vite&logoColor=C6FF00)
![Tailwind CSS v4](https://img.shields.io/badge/TAILWIND_V4-0A0A0A?style=for-the-badge&logo=tailwindcss&logoColor=C6FF00)
![Framer Motion](https://img.shields.io/badge/FRAMER_MOTION-0A0A0A?style=for-the-badge&logo=framer&logoColor=C6FF00)
![Node.js](https://img.shields.io/badge/EXPRESS_API-0A0A0A?style=for-the-badge&logo=nodedotjs&logoColor=C6FF00)
![MongoDB](https://img.shields.io/badge/MONGODB-0A0A0A?style=for-the-badge&logo=mongodb&logoColor=C6FF00)

<br />

**[01 Philosophy](#01--brand--visual-philosophy)** &nbsp;•&nbsp; **[02 Architecture](#02--system-architecture)** &nbsp;•&nbsp; **[03 Features](#03--features--sections-included)** &nbsp;•&nbsp; **[04 Customize](#04--single-source-of-truth-customization)** &nbsp;•&nbsp; **[05 Quick Start](#05--quick-start)**

</div>

<br />

<img src=".github/assets/pulse-divider.svg" alt="" width="100%" />

## `01` // Brand & Visual Philosophy

**GARY FITNESS** is a dark, cinematic, performance-first athletic club platform engineered to replace generic gym templates with an editorial, high-contrast experience.

| Design Token | Value | Role |
| :--- | :--- | :--- |
| **Base Canvas** | `#0A0A0A` / `#111113` | Deep obsidian background & elevated surfaces |
| **Signature Accent** | `#C6FF00` *(Electric Lime)* | Primary CTAs, telemetry highlights & active states |
| **Typography — Display** | `Bebas Neue` | Oversized condensed editorial headlines & outlined strokes |
| **Typography — Body** | `DM Sans` | Clean, high-legibility geometric sans |
| **Typography — Mono** | `JetBrains Mono` | Section numbers (`01`–`08`), schedules & technical tags |
| **Surface Texture** | `.gary-grain` + `.gary-photo` | Architectural film grain & unified low-key photo color grade |

<br />

<img src=".github/assets/pulse-divider.svg" alt="" width="100%" />

## `02` // System Architecture

```mermaid
%%{init: {'theme': 'dark', 'themeVariables': { 'primaryColor': '#151518', 'primaryTextColor': '#F5F5F0', 'primaryBorderColor': '#C6FF00', 'lineColor': '#C6FF00', 'secondaryColor': '#111113', 'tertiaryColor': '#0A0A0A' }}}%%
flowchart LR
    A["src/data/site.ts<br/>Single Source of Truth"] --> B["React 19 + Vite 8<br/>Editorial UI & Motion"]
    B --> C["Lenis + Framer Motion<br/>Parallax • Count-Up • Marquee"]
    B --> D["AI Plan & Voice Coach<br/>Instant jsPDF Export"]
    B --> E["Express REST API<br/>/api/*"]
    E --> F["MongoDB<br/>Leads • Members • Plans"]
    E --> G["Biometric Kiosk<br/>Face Access & Door Lock"]
```

<br />

<img src=".github/assets/pulse-divider.svg" alt="" width="100%" />

## `03` // Features & Sections Included

- **Hero & Parallax Stage**: Full-bleed low-key gym photography with scroll parallax, dark vignette, outlined display typography, and key club highlights.
- **Infinite Marquee Ticker**: High-contrast `#C6FF00` athletic strip (`MarqueeTicker`).
- **Philosophy & Count-Up Stats**: Asymmetric editorial grid (`01`) + animated viewport-triggered metrics (`StatsCounter`).
- **8 Specialized Programs (`02`)**: Strength Training, Cardio Conditioning, CrossFit & Functional, Personal Training, Weight Loss, Muscle Gain, Yoga & Mobility, and Diet & Nutrition.
- **Coaching Roster (`03`)**: Trainer profiles with specialty badges and credentials.
- **Memberships (`04`)**: Monthly, Quarterly *(Most Popular)*, Half-Yearly, Yearly + Personal Training Add-On.
- **Arena Gallery (`05`)**: Category-filtered dark-graded frames (`All`, `Strength`, `Conditioning`, `Combat & Grit`, `Arena`).
- **Testimonials Slider (`06`)**: Interactive member stories carousel.
- **Interactive Class Schedule (`07`)**: Mon–Sun day-tabbed timetable.
- **FAQ Accordion & Location (`08`)**: Expandable answers, interactive map with offline fallback, WhatsApp CTA, and sticky mobile **Join Now** bar.
- **Full-Stack Operations**: Lead registration (`/register`), AI Workout & Diet Plan Generator with instant PDF download, Face Recognition Kiosk (`/kiosk`), and Admin Command Center (`/admin/login`).

<br />

<img src=".github/assets/pulse-divider.svg" alt="" width="100%" />

## `04` // Single Source of Truth Customization

Every piece of brand copy, pricing, trainer info, schedule, FAQ, contact detail, SEO schema, and photography URL is centralized in:

> **[`src/data/site.ts`](src/data/site.ts)**

<details>
<summary><strong>Click to view customization checklist (placeholders &amp; photo swaps)</strong></summary>

1. Search `[` in `src/data/site.ts` and `index.html` to replace:
   - `[CITY, ADDRESS]` & `[LANDMARK / BUILDING, CITY, PINCODE]`
   - `[NUMBER]` (Phone & WhatsApp digits) & `[EMAIL]`
   - `[INSTAGRAM_HANDLE]`, `[YOUTUBE_HANDLE]`, `[FACEBOOK_HANDLE]`
   - Trainer names/bios & sample membership prices (`[₹2,500]`, `[₹6,500]`, `[₹11,500]`, `[₹18,000]`)
2. Search `[REPLACE WITH REAL PHOTO]` in `src/data/site.ts` and drop real studio shots into `public/images/` using the size guide in [`public/images/README.md`](public/images/README.md).

</details>

<br />

<img src=".github/assets/pulse-divider.svg" alt="" width="100%" />

## `05` // Quick Start

```bash
# 1. Install root & backend dependencies
npm install

# 2. Start Frontend Dev Server (http://localhost:5173)
npm run dev

# 3. Start Backend API Server (http://localhost:5000)
npm run server

# 4. Production Type-Check & Build
npm run build
```

<details>
<summary><strong>Repository Layout</strong></summary>

```text
├── .github/assets/          # Animated SVG banners & dividers for README
├── public/
│   ├── favicon.svg          # Geometric GF brand emblem
│   ├── og-image.svg         # Open Graph social share banner
│   ├── robots.txt           # Crawler directives (/admin blocked)
│   ├── sitemap.xml          # Sitemap
│   └── images/              # Local gym photography target folders + README
├── src/
│   ├── data/site.ts         # Single source of truth for all content & SEO
│   ├── styles/globals.css   # Electric Lime (#C6FF00) & Obsidian (#0A0A0A) tokens
│   ├── components/          # Navbar, Footer, Preloader, Chatbot, FitnessPlanModal, etc.
│   ├── sections/            # Hero, About, StatsCounter, Training, Trainers, Membership, Gallery, Testimonials, Schedule, Faq, Location
│   └── pages/               # Home, About, Training, Registration, Kiosk, Admin/*
└── backend/                 # Express API, MongoDB models, AI Coach & Door Control
```

</details>

<br />

<div align="center">
  <img src=".github/assets/footer-banner.svg" alt="GARY FITNESS — Built Different. Train With Gary." width="100%" />
</div>
