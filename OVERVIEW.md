# Portfolio Website Overview

## Summary

A bilingual, responsive portfolio for **Rawand Abuhasneh**, a frontend developer based in Amman, Jordan. The site presents selected work, background, skills, and contact information through a playful interface inspired by games and pixel art.

## Main pages

- **Home (`/`)** — introduction, services, featured projects, and calls to action.
- **About (`/about`)** — experience, toolkit, and personal interests.
- **Projects (`/projects`)** — the project collection.
- **Project details (`/projects/:slug`)** — project descriptions, roles, highlights, technology stacks, media, and available external links.
- **Contact (`/contact`)** — contact details and a message form.

The journey page components and content exist in the codebase, but its route is currently commented out in `src/App.tsx`.

## Features

- English and Arabic translations, with language switching and right-to-left support.
- Light and dark themes.
- Responsive layouts and shared navigation, footer, and page components.
- Motion and reveal effects, custom illustrations, and sound assets.
- Project information maintained in `src/lib/projects.ts` and localized copy in `src/locales/`.
- Downloadable résumé in `src/assets/files/`.

## Libraries and tools

### Application

- **React 19** and **React DOM** — UI and rendering
- **React Router** (`react-router`, `react-router-dom`) — client-side routing
- **TypeScript** — static typing
- **Vite** and **`@vitejs/plugin-react`** — development server and production bundling

### Styling and UI

- **Tailwind CSS 4** and **`@tailwindcss/vite`** — utility styling and Vite integration
- **Radix UI** (`radix-ui`, `@radix-ui/themes`) — accessible UI primitives and themes
- **shadcn** — UI component tooling
- **class-variance-authority** — variant-based component styles
- **cn** — class name utilities
- **tw-animate-css** — animation utilities
- **Lucide React** — icons
- **Handjet** (`@fontsource/*`) — bundled typefaces

### Interaction and content

- **Motion** and **Framer Motion** — animations
- **i18next**, **react-i18next**, **i18next-browser-languagedetector**, and **i18next-http-backend** — translations and language detection/loading
- **TanStack Form** — form state and validation integration
- **React Player** — embedded video playback
- **use-sound** — sound effects
- **usehooks-ts** — reusable React hooks
- **Sonner** — toast notifications

### Development

- **Oxlint** — linting
- **TypeScript** and **`@types/*`** — compiler and type definitions

## Project structure

```text
src/
├── assets/                 # Images, fonts, sound, and résumé
├── components/
│   ├── _root/              # App layout, pages, and page sections
│   ├── layout/             # Site header and footer
│   ├── shared/             # Reusable site components
│   └── ui/                 # Reusable interface primitives
├── hooks/                  # Shared React hooks
├── i18n/                   # Localization setup
├── lib/                    # Portfolio content and utilities
├── locales/                # English and Arabic translations
└── types/                  # Shared TypeScript types
```

## Run locally

Install dependencies, then start the Vite development server:

```bash
npm install
npm run dev
```

Available scripts:

```bash
npm run build    # Type-check and create a production build
npm run preview  # Preview the production build locally
npm run lint     # Run Oxlint
```
