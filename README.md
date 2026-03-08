# TRIMURTI K.B.RAJ - Angular 17 Application

## Overview
This is the **Angular 17** conversion of the Trimurti K.B.Raj real estate website — a fully standalone, component-based Angular application with proper routing, services, and SCSS styling.

---

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── navbar/           # Sticky navbar with scroll effects & mobile toggle
│   │   ├── footer/           # Rich footer with links, contact info, socials
│   │   ├── home/             # Hero section, stats, about preview, project grid
│   │   ├── about/            # Auto-scrolling carousel, about sections, values
│   │   ├── services/         # 6 service cards, 4-step process, CTA
│   │   ├── projects/         # Filter bar, project cards, gallery, FB posts
│   │   └── contact/          # Map embed, info cards, reactive form
│   ├── services/
│   │   ├── property.service.ts  # Projects, services, stats data
│   │   └── contact.service.ts   # Contact info & form submission
│   ├── app.component.ts      # Root component
│   ├── app.config.ts         # App configuration (standalone)
│   └── app.routes.ts         # Route definitions
├── styles.scss               # Global CSS variables, utilities
└── index.html                # Bootstrap 5 + Font Awesome CDN
```

---

## Angular 17 Features Used

- ✅ **Standalone Components** (no NgModule)
- ✅ **New Control Flow Syntax** (`@for`, `@if`, `@else`)
- ✅ **`provideRouter` with Hash Location** for SPA routing
- ✅ **`provideHttpClient`** for HTTP services
- ✅ **Reactive Forms** with validators
- ✅ **HostListener** for scroll events
- ✅ **Injectable Services** with `providedIn: 'root'`
- ✅ **RouterLink, RouterLinkActive** for navigation
- ✅ **CSS Custom Properties** for theming

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+
- Angular CLI 17

```bash
npm install -g @angular/cli@17
```

### Installation
```bash
# In the project root
npm install
```

### Run Development Server
```bash
npm start
# or
ng serve
```
Navigate to `http://localhost:4200/`

### Production Build
```bash
npm run build
```
Output is in `dist/trimurti-kbraj/`

---

## Pages

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | HomeComponent | Hero, stats, about preview, project highlight, CTA |
| `/about` | AboutComponent | Carousel, about sections (reversed layout), values |
| `/services` | ServicesComponent | 6 service cards, 4-step process |
| `/projects` | ProjectsComponent | Filter bar, project grid, gallery, FB embeds |
| `/contact` | ContactComponent | Google Map, contact info, reactive form |

---

## Key Design Decisions

- **Color Palette**: Navy blue (`#1a3c5e`) + Gold (`#c8a96e`) — premium real estate look
- **Clip-path shapes**: Geometric angular cuts for modern aesthetic
- **Hexagonal icons**: Brand identity element throughout
- **All original content preserved**: Same text, Facebook embeds, Google Maps, phone numbers, emails, and social links
- **Enhanced**: Added stats bar, service process steps, project filter, animated hero, improved form validation

---

## Services

### `PropertyService`
- `getStats()` — Returns 4 company statistics
- `getServices()` — Returns 6 service objects
- `getProjects()` — Returns 6 project objects with status

### `ContactService`
- `getContactInfo()` — Returns address, phones, emails, hours
- `submitContactForm(data)` — Submits form data (replace with real API endpoint in `mail.php`)
