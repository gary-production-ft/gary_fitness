<div align="center">

<!-- Animated Double-Bezel 3D Hero Banner -->
<img src=".github/assets/hero-banner.svg" alt="GARY FITNESS — Built Different. Train With Gary." width="100%" />

<br />

<!-- Dynamic Monochrome Typing Tagline -->
<a href="https://garyfitness.vercel.app">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=15&duration=2500&pause=900&color=D4D4D8&center=true&vCenter=true&width=820&lines=BUILT+DIFFERENT.+TRAIN+WITH+GARY.;MONOCHROME+OBSIDIAN+%26+BRUSHED+PLATINUM+LUXURY+UI;INTERACTIVE+3D+WEBGL+HARDWARE+LAB+(THREE.JS+PBR);ADMIN+COMMAND+CENTER+%E2%80%A2+BIOMETRIC+KIOSK+%E2%80%A2+AI+COACH" alt="Animated Typing Taglines" />
</a>

<br /><br />

<!-- Monochrome Tech Stack & Live Deployment Badges -->
[![Live Deployment](https://img.shields.io/badge/LIVE_PREVIEW-GARYFITNESS.VERCEL.APP-060608?style=for-the-badge&logo=vercel&logoColor=D4D4D8&labelColor=141418)](https://garyfitness.vercel.app)
[![CI Quality Gate](https://img.shields.io/github/actions/workflow/status/gary-production-ft/gary_fitness/ci.yml?branch=main&style=for-the-badge&label=CI%20QUALITY%20GATE&color=D4D4D8&labelColor=060608)](https://github.com/gary-production-ft/gary_fitness/actions)
![React 19](https://img.shields.io/badge/REACT_19-060608?style=for-the-badge&logo=react&logoColor=D4D4D8)
![Three.js](https://img.shields.io/badge/THREE.JS_3D-060608?style=for-the-badge&logo=threedotjs&logoColor=D4D4D8)
![TypeScript](https://img.shields.io/badge/TYPESCRIPT-060608?style=for-the-badge&logo=typescript&logoColor=D4D4D8)
![Vite 8](https://img.shields.io/badge/VITE_8-060608?style=for-the-badge&logo=vite&logoColor=D4D4D8)
![Tailwind CSS v4](https://img.shields.io/badge/TAILWIND_V4-060608?style=for-the-badge&logo=tailwindcss&logoColor=D4D4D8)
![Framer Motion](https://img.shields.io/badge/FRAMER_MOTION-060608?style=for-the-badge&logo=framer&logoColor=D4D4D8)
![Node.js](https://img.shields.io/badge/EXPRESS_API-060608?style=for-the-badge&logo=nodedotjs&logoColor=D4D4D8)
![MongoDB](https://img.shields.io/badge/MONGODB-060608?style=for-the-badge&logo=mongodb&logoColor=D4D4D8)

<br />

**[01 Design System](#01--monochrome-luxury-design-system)** &nbsp;•&nbsp; **[02 3D WebGL Lab](#02--interactive-3d-webgl-experiences)** &nbsp;•&nbsp; **[03 Architecture](#03--system-architecture)** &nbsp;•&nbsp; **[04 Admin & Services](#04--admin-command-center--services)** &nbsp;•&nbsp; **[05 Quick Start](#05--quick-start)**

<br />

<!-- Animated 3-Panel Capability Showcase -->
<img src=".github/assets/showcase-3d.svg" alt="3D WebGL Hardware Lab, Admin Command Center, AI & Biometrics" width="100%" />

</div>

<br />

<img src=".github/assets/pulse-divider.svg" alt="" width="100%" />

## `01` // Monochrome Luxury Design System

**GARY FITNESS** is engineered in an **Obsidian & Brushed Platinum Titanium** design language inspired by flagship international performance houses — pairing machined Double-Bezel (*Doppelrand*) hardware surfaces, floating glassmorphic navigation, and kinetic button-in-button pill CTAs.

| Design Token | Value | Role |
| :--- | :--- | :--- |
| **Base Canvas** | `#060608` / `#0C0C0F` | Deep obsidian canvas & carbon depth |
| **Machined Surfaces** | `.bezel-shell` + `.bezel-core` | Nested anodized frames (`2rem` outer radius + inner top specular) |
| **Primary Accent** | `#D4D4D8` / `#E4E4E7` *(Platinum Grey)* | High-contrast pill CTAs, 3D rim highlights & telemetry |
| **Secondary Steel** | `#9898A4` / `#71717A` | Muted titanium copy & secondary metadata |
| **Display Type** | `Bebas Neue` + `Instrument Serif` | Condensed architectural display paired with italic editorial contrast |
| **UI & Telemetry Type** | `Plus Jakarta Sans` + `JetBrains Mono` | Geometric interface copy & tabular technical labels |
| **Texture & Motion** | `.gary-grain` + `.gary-grid-bg` | Architectural film grain, hairline grid & custom `cubic-bezier(0.32, 0.72, 0, 1)` physics |

<br />

<img src=".github/assets/pulse-divider.svg" alt="" width="100%" />

## `02` // Interactive 3D WebGL Experiences

Built natively with **Three.js PBR (`RoomEnvironment` + `PMREMGenerator`)**, procedural brushed-metal & diamond-knurl bump maps, GPU-safe `IntersectionObserver` pausing, `prefers-reduced-motion` support, and full WebGL resource cleanup:

- **Hero 3D Stage (`src/components/Three/Hero3DStage.tsx`)**: Pointer-reactive floating **25KG Calibrated Olympic Plate & Gyroscopic Core** framed inside a Double-Bezel studio viewport.
- **360° 3D Equipment Hardware Lab (`src/sections/EquipmentLab/EquipmentLab.tsx`)**: Drag-to-orbit `OrbitControls` studio allowing visitors to inspect **4 custom procedural 3D hardware sculptures** with live **Auto-Spin**, **Studio Chrome / Platinum Rim** lighting presets, and camera reset:
  1. `01 // Calibrated 25KG Plate` *(Lathe beveled profile, hex bolts & brushed steel hub)*
  2. `02 // Knurled Titanium Dumbbell` *(10-facet anti-roll heads & diamond-knurled chrome shaft)*
  3. `03 // Competition Kettlebell` *(Single-cast bell, milled base & continuous horn handle)*
  4. `04 // Gary Kinetic Core` *(Multi-axis brushed-chrome gimbal rings & frosted glass core)*

<br />

<img src=".github/assets/pulse-divider.svg" alt="" width="100%" />

## `03` // System Architecture

```mermaid
%%{init: {'theme': 'dark', 'themeVariables': { 'primaryColor': '#121216', 'primaryTextColor': '#F6F6F2', 'primaryBorderColor': '#D4D4D8', 'lineColor': '#D4D4D8', 'secondaryColor': '#0C0C0F', 'tertiaryColor': '#060608' }}}%%
flowchart LR
    A["src/data/site.ts<br/>Single Source of Truth"] --> B["React 19 + Vite 8<br/>Double-Bezel UI & Motion"]
    B --> C["Three.js PBR + Lenis<br/>Hero 3D Stage & 360° Lab"]
    B --> D["AI Coach & Plan Engine<br/>Voice + Instant jsPDF"]
    B --> E["Admin Command Center<br/>Role-Guarded /admin/*"]
    E --> F["Express REST API<br/>/api/*"]
    F --> G["MongoDB + Redis<br/>Members • Leads • Knowledge"]
    F --> H["Biometric Kiosk & Doors<br/>Face Access & Turnstiles"]
```

<br />

<img src=".github/assets/pulse-divider.svg" alt="" width="100%" />

## `04` // Admin Command Center & Services

Protected by **JWT + Role Verification** (`owner`, `superadmin`, `admin`, `manager`, `receptionist`, `trainer`, `coach`, `staff`) at `/admin/login` → `/admin`:

- **Unified 8-Service Operations Hub (`AdminDashboard.tsx`)**: Launch and monitor every club service from one monochrome command center with live telemetry and Recharts analytics.
- **Members & Biometrics (`/admin/members`)**: Manage active memberships, renewals, receipts, and encrypted facial descriptors.
- **Access & Attendance Logs (`/admin/access-logs`)**: Real-time turnstile check-in history and verification auditing.
- **Doors & Turnstiles (`/admin/doors`)**: Remote lock control, heartbeat monitoring, and hardware event logs.
- **Lead & Trial Pipeline (`/admin/leads`)**: Track complimentary trial applications (`/register`) and conversion rates.
- **AI Knowledge Base (`/admin/knowledge`)**: Manage verified club docs used by the Gemini AI chat & voice concierge.
- **Fullscreen Face Kiosk (`/kiosk`)**: Live webcam biometric member check-in terminal.

<br />

<img src=".github/assets/pulse-divider.svg" alt="" width="100%" />

## `05` // Quick Start

```bash
# 1. Install root & backend dependencies
npm install

# 2. Seed club knowledge base & provision an admin account
npm --prefix backend run seed
node backend/src/scripts/createAdmin.js "admin@garyfitness.com" "<YOUR_STRONG_PASSWORD>" "owner" "Gary Fitness Owner"

# 3. Start Backend API Server (http://localhost:5000)
npm run server:dev

# 4. Start Frontend Dev Server (http://localhost:5173)
npm run dev
```

<details>
<summary><strong>Customization & Repository Layout</strong></summary>

All club copy, programs, trainers, membership tiers, schedule slots, FAQs, and SEO metadata live in [`src/data/site.ts`](src/data/site.ts).

```text
├── .github/assets/               # Animated monochrome SVG banners, 3D showcase & dividers
├── public/
│   ├── favicon.svg               # Brushed Platinum GF monogram emblem
│   ├── og-image.svg              # Open Graph share banner
│   └── images/                   # Local photography folders + sizing guide
├── src/
│   ├── components/Three/         # Hero3DStage & EquipmentViewer3D (Three.js PBR)
│   ├── components/               # Floating Island Navbar, AnimatedButton, SpotlightCard, Chatbot, FitnessPlanModal
│   ├── sections/                 # Hero, EquipmentLab, About, StatsCounter, Training, Trainers, Amenities, Membership, Gallery, Testimonials, Schedule, Faq, Location
│   ├── pages/                    # Home, About, Training, Registration, Kiosk, Admin/*
│   └── styles/globals.css        # Obsidian (#060608) & Platinum (#D4D4D8) Double-Bezel tokens
└── backend/                      # Express API, MongoDB models, AI Coach, Biometrics & Door Control
```

</details>

<br />

<div align="center">
  <img src=".github/assets/footer-banner.svg" alt="GARY FITNESS — Built Different. Train With Gary." width="100%" />
</div>
