# FantaC Landing Page — Build Plan

A premium, cinematic, dark-themed single-page site for FantaC — a fan-driven music platform — built per your Master Build Prompt, using the inspiration purely for layout/vibe.

## Design Direction
- **Theme:** Deep black background (`#0a0a0a`) with layered radial orange glows, soft mesh gradients, and an animated ember/particle field
- **Accent:** Bright orange `#FF6A1A` (used on one word per headline, buttons, icons, bullets, glows)
- **Typography:** Space Grotesk (headlines, tight + bold) · Inter (body)
- **Motion:** Scroll-triggered fade-ups, floating/bobbing phone mockups, parallax glows, pulsing CTA, smooth hover states
- **Tokens:** Everything (colors, gradients, shadows, fonts) defined in `index.css` + `tailwind.config.ts` — no ad-hoc styles

## Sections
1. **Sticky Nav** — FantaC logo (left) · Features · Camps · For Artists · Blog · About Us · Roadmap (center). No Login. No Get Started. Frosted/blurred on scroll.
2. **Hero (split)** — Headline "Music is evolving. Fans are taking control." (orange accent on "control") · subtext · email input + "Join the waitlist" button · floating stack of 2–3 phone mockups on the right with orange glow + ember particles behind
3. **Stats Bar** — 1M+ Active Fans · 100M+ Streams · 10K+ Music Camps · 50K+ Top Campers (icons + dividers)
4. **What is FantaC** — Label + headline "Music is just the beginning." + 3 feature cards (Stream / Join Camps / Support) each with colored icon and tucked phone mockup
5. **Built for the New Music Era** — 4-column feature grid (Social Feed / Camps / Camperboard / Support & Earn) with phone mockup under each
6. **For Artists** — Split layout: dashboard mockup + artist photo on the left, headline "Built for artists to earn more" + orange-accent bullets (Direct fan support · Audience insights · Community building) on the right, with subtle orange corner brackets
7. **Final CTA** — Headline "Ready to experience music differently?" (orange accent) + email capture + floating phone trio
8. **Footer** — Logo + tagline · Product · Company · Resources columns · "Stay in the loop" newsletter input · social icons (X, Instagram, TikTok, YouTube)

## Hard Rules (locked in)
- No Login, no Get Started, no App Store, no Google Play anywhere
- Email-capture-only CTAs (waitlist)
- Animated, alive backgrounds in every section
- Mockups rendered at full quality, no stretching, with `object-contain`
- Mobile responsive — all sections stack cleanly

## Mockup Strategy
Pull dark-toned iPhone/phone mockup photos from **Unsplash** (free, no API key needed via `images.unsplash.com` direct URLs). I'll curate ~10 dark/moody phone shots that read well on black. They'll be wrapped in a thin rounded device frame with subtle glow. You can swap any of them later by replacing the URL.

## Email Capture
Frontend-only for now (toast confirmation on submit). When you're ready to actually collect emails, we can enable Lovable Cloud and wire it to a database table or Resend/Mailchimp — just say the word.

## Technical Notes
- Stack: React 18 + Vite + Tailwind + TypeScript (existing project)
- Animation: Framer Motion for scroll-triggered + float animations; Tailwind keyframes for ambient effects (ember drift, glow pulse, mesh shift)
- Components split into: `Nav`, `Hero`, `StatsBar`, `WhatIsFantaC`, `NewMusicEra`, `ForArtists`, `FinalCTA`, `Footer`, plus shared `PhoneMockup`, `EmailCapture`, `EmberField` (canvas/SVG particle layer)
- Fonts loaded via Google Fonts in `index.html`
- Design tokens (orange scale, glow shadows, gradient definitions, font families) added to `index.css` + `tailwind.config.ts`
- Framer Motion installed via `bun add framer-motion`
- After build, I'll spot-check the preview at desktop + mobile viewports

Approve and I'll build it end-to-end.
