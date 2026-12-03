# Tamilarasan M — portfolio site

Personal portfolio of Tamilarasan M, Senior Product Designer (9+ years, Chennai).
Goal: get Senior / Lead Product Designer interviews. Content quality comes before effects.

## Stack
- Next.js (App Router), plain JavaScript (.jsx), plain CSS in `app/globals.css`
- Static export (`output: 'export'` in next.config.mjs), hosted on Vercel
- Fonts: Fraunces (serif, headings) + Manrope (sans, body), self-hosted in `app/fonts/` via next/font/local (Google Fonts downloads at build time failed on Vercel)

## Concept: the kolam
"Dots are the rules. The line is the design."
- Dots = requirements, users, design system. Line = the experience.
- `lib/kolam.js` draws a sikku-style kolam: one line bouncing inside a dot grid.
- `components/Kolam.jsx` = hero kolam (hover a dot to light its thread).
- `components/PlayKolam.jsx` = playful moment in the contact section (tap to draw a new grid).

## Design rules
- Colours are CSS variables in `:root` (rice paper, kumkum red, turmeric, temple-stone dark). Use them, never new hex values.
- Labels: small caps `.label`. Headings: Fraunces. Italic `<em>` = accent colour.
- Every animation must respect `prefers-reduced-motion`.
- Mobile first check at 390px width. No horizontal scroll.
- Keep it accessible: alt text on every screenshot, visible focus, real buttons.

## Content rules
- Simple English, short sentences.
- Never invent numbers, metrics or user research. Real numbers only (see FACTS in the case study).
- No client names or data that are confidential.

## Pages
- `/` — app/page.jsx (hero, story, work, how I work, about, contact)
- `/work/axle-korp/` — app/work/axle-korp/page.jsx (case study; data arrays at the top)

## Next to build
1. "What to Cook Today?" case study page (currently a "coming soon" card).
2. Real impact numbers in the AXle Korp FACTS array.
3. Resume PDF link in About.
4. Optional: scroll-linked kolam drawing, custom domain.
