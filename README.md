# Artiq — Digital Studio

**Digital Solutions, Built with Purpose.**

A conversion-oriented portfolio website for Artiq, an independent digital studio serving growing businesses.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS 4 (design styling currently authored in global CSS tokens)
- Motion for React
- Lucide React

## Current implementation

- Responsive homepage with hero, selected work, services, studio approach, process, about, FAQ, and inquiry sections.
- Portfolio listing at `/work`.
- Dynamic project case studies at `/work/[slug]`.
- Reusable typed project data in `lib/projects.ts`.
- Combination symbol/wordmark identity and SVG favicon.
- Sticky responsive navigation and moderate scroll reveal motion.
- Inquiry form that validates input and prepares a WhatsApp message.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` to the studio's WhatsApp number in international format without `+`, spaces, or dashes (for example, `6281234567890`).

Until the real number is configured, the inquiry form intentionally displays a configuration message instead of opening an invalid WhatsApp destination.

## Validation

```bash
npm run typecheck
npm run lint
npm run build
```

## Content integrity

The initial portfolio entries are explicitly labeled **Concept Project**. Replace or supplement them with real client projects only when verified project details and assets are available. Do not present concept work as client work.

## Before production

- Configure the real WhatsApp number.
- Add approved business contact and social links.
- Replace concept previews with polished project imagery.
- Confirm the final domain and metadata.
- Connect a backend or form provider if inquiries must be stored independently of WhatsApp.
