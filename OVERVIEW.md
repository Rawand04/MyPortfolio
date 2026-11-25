# Portfolio Overview

## Summary

A bilingual portfolio for Rawand Abuhasneh, a frontend developer in Amman, Jordan. It presents selected projects, professional experience, a toolkit, and a contact form in a responsive interface with playful, game-inspired details.

## Routes

- `/` — Introduction, Roody interactions, recent projects, and a contact call to action.
- `/about` — Profile introduction, toolkit, and experience.
- `/projects` — Project collection.
- `/projects/:slug` — Project details, including role, highlights, stack, media, and external links.
- `/contact` — Contact form.

## Features

- English and Arabic translations with right-to-left layout support.
- Light and dark themes.
- Shared site header, footer, page layout, and reusable UI components.
- Reveal and motion effects, plus Roody sprite animations and scroll interactions on the home page.
- Project data in `src/lib/projects.ts`; translations in `src/locales/`.
- Contact form validation with TanStack Form and Zod; submissions are sent to Formspree.
- Downloadable résumé in `src/assets/files/`.

## Main technologies

- React 19 and TypeScript
- Vite
- React Router
- Tailwind CSS 4
- Motion
- i18next and react-i18next
- TanStack Form and Zod
- Sonner for toast messages
- Lucide React icons

## Project structure

```text
src/
├── assets/                  # Images, fonts, sound, and résumé
├── components/
│   ├── _root/               # Routes, page sections, and root layout
│   ├── layout/              # Site header and footer
│   ├── roody-stage/         # Roody state, scroll behavior, and positioning
│   ├── shared/              # Shared page components and Roody renderer
│   └── ui/                  # Reusable interface components
├── hooks/                   # Shared React hooks
├── i18n/                    # Translation setup
├── lib/                     # Site content, project data, and utilities
├── locales/                 # English and Arabic translations
└── types/                   # Shared TypeScript types
```

## Run locally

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
