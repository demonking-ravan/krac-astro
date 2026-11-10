# Kautilya Research & Consulting (KRAC) - Landing Page

Official web landing page for **Kautilya Research & Consulting (KRAC)** — *Where Political Intelligence Meets Strategic Execution*.

Built with [Astro](https://astro.build/) for high performance, modular component architecture, and responsive design across all devices (mobile, tablet, desktop).

---

## 🚀 Features

- **Component Architecture**: Built using modular Astro components (`TopBar`, `Navbar`, `Hero`, `About`, `WhyChooseUs`, `Capabilities`, `Expertise`, `CtaBanner`, `Methodology`, `Projects`, `Careers`, `Contact`, `Footer`, `Modals`).
- **Complete Content Coverage**: Contains all 8 core sections and content from `website-content.txt`, including all 7 capabilities, 6 expertise domains, 6 methodology steps, 9 project experience categories, and 13 career openings.
- **Bilingual Support (English & Hindi)**: Instant toggle between English and Hindi content directly from the navbar, persisting preferences via `localStorage`.
- **Interactive Modals & Search**:
  - Detailed Scope Modal for consulting capabilities
  - Interactive job application modal with file attachment feedback
  - Real-time search and department filtering across all 13 job openings
  - Real-time category filtering for project case studies
  - Confidential 8-field project enquiry form with simulated submission and toast alert
- **Responsive & Mobile-First**:
  - Touch-friendly drawer navigation with backdrop blur and body scroll-lock
  - Fluid typography scaling from 360px up to 4K displays
  - Safe padding and no horizontal overflow on narrow screens
  - Responsive flowchart for the 6-step methodology pipeline

---

## 📁 Project Structure

```text
krac-landing-page/
├── public/
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── TopBar.astro        # Notification ticker & hotline
│   │   ├── Navbar.astro        # Sticky header, language switch & mobile drawer
│   │   ├── Hero.astro          # Hero headline, trust metrics & primary CTAs
│   │   ├── About.astro         # Philosophy, vision, mission & 7 core values
│   │   ├── WhyChooseUs.astro   # 8 key institutional differentiators
│   │   ├── Capabilities.astro  # 7 core consulting pillars + modal triggers
│   │   ├── Expertise.astro     # 6 specialized intelligence & field domains
│   │   ├── CtaBanner.astro     # High-contrast confidential briefing callout
│   │   ├── Methodology.astro   # 6-step approach with interactive sequence pills
│   │   ├── Projects.astro      # Category-filtered track record showcase
│   │   ├── Careers.astro       # 13 job roles, search, department filter & benefits
│   │   ├── Contact.astro       # Direct contact channels & 8-field enquiry form
│   │   ├── Footer.astro        # Quick navigation, legal links & back-to-top
│   │   └── Modals.astro        # Capability modal, job apply modal & toast alerts
│   ├── data/
│   │   └── websiteData.ts      # Structured data for services, jobs, projects & Hindi text
│   ├── layouts/
│   │   └── Layout.astro        # Global fonts, Tailwind theme, metadata & resets
│   └── pages/
│       └── index.astro         # Main landing page entry
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## 🧞 Development Commands

All commands are run from the project root:

| Command | Action |
| :--- | :--- |
| `npm run dev` | Start local development server |
| `npx astro dev --background` | Start background dev server |
| `npx astro dev status` | Check status of the background dev server |
| `npx astro dev logs` | View logs from the background dev server |
| `npx astro dev stop` | Stop running background dev server |
| `npm run build` | Build production-ready static site to `./dist/` |
| `npm run preview` | Preview production build locally |

---

## 🎨 Theme & Typography

- **Fonts**: *Newsreader* (Serif), *Plus Jakarta Sans* (Sans), *JetBrains Mono* (Mono), *Noto Sans Devanagari* (Hindi)
- **Palette**: Deep Navy (`#0B151F`), Sage Green (`#2E5A27`), Cream Warm Neutral (`#FBFBF9`), Ink Text (`#111518`)
