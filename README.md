# Artiq — Digital Studio

**Solusi Digital, Dibuat dengan Tujuan.**

A conversion-oriented portfolio website for Artiq, an independent digital studio serving growing businesses.

## Audience and language

Artiq's primary audience is Indonesian business owners, UMKM, and local companies. All customer-facing website copy must use clear, natural Bahasa Indonesia. Keep English only for established technical terms, product names, and project names where translation would reduce clarity.

Use a professional, approachable tone. Explain services and technical concepts in language that prospective clients can understand without a technical background. Do not publish English-only navigation, calls to action, forms, FAQs, or warranty explanations.

## Design principles

Apply the relevant guidance from Anthropic's `frontend-design` skill:
- Ground visual decisions in Artiq's audience and the actual services being offered.
- Prefer specific, useful copy over decorative marketing language.
- Avoid generic all-caps eyebrow labels and decorative numbering for non-sequential content.
- Keep one memorable visual focus. Use the established warm off-white and white surfaces, charcoal typography, slate secondary text, and restrained cobalt-blue accents consistently.
- Preserve responsive behavior, visible focus states, and reduced-motion support.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS 4 (design styling currently authored in global CSS tokens)
- Motion for React
- Lucide React

## Current implementation

- Responsive homepage with hero, selected work, services, studio approach, garansi website 30 hari, handover process, about, FAQ, and inquiry sections.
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

## 30-day website warranty

Website projects delivered by Artiq include a 30-calendar-day warranty starting on the officially recorded client handover date.

Covered within the original project scope:
- Bugs caused by Artiq's implementation.
- Agreed functionality that does not work as specified.
- Reasonable minor content or presentation revisions.

Not covered:
- New features, additional functionality, or major redesigns.
- Outages or failures caused by third-party hosting, domains, APIs, or other services outside Artiq's implementation.
- Issues caused by modifications made by parties other than Artiq.

Requests are assessed against the agreed project scope. Work outside the warranty can be scoped separately. The warranty is not an uptime guarantee.

## Content integrity

The initial portfolio entries are explicitly labeled **Proyek Konsep**. Replace or supplement them with real client projects only when verified project details and assets are available. Do not present concept work as client work.

## Before production

- Configure the real WhatsApp number.
- Add approved business contact and social links.
- Replace concept previews with polished project imagery.
- Confirm the final domain and metadata.
- Connect a backend or form provider if inquiries must be stored independently of WhatsApp.
