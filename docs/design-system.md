# Vault Fintech — Design System (locked: Glacier + Space Grotesk)

Source: vault-fintech.tsx (1897 lines, 94KB). This file replaces it for day-to-day builds.
Locked choice: Glacier theme + Space Grotesk everywhere. Do not mix fonts.

Source: vault-fintech.tsx (1897 lines, 94KB). This file replaces it for day-to-day builds.
Read the .tsx only when implementing scroll-pinned scenes or odometer/count-up JS.

## Principles

Single accent only. No gradients, no radius, no shadows except hard offset blocks.
The one accent is cobalt blue #0e63b6, reserved strictly for the portrait fill, the H1
headline, and active states (links on hover, primary button, live dots, bars). Body copy
stays ink for contrast. Everywhere else: ink, paper, canvas, mute, 1px lines.
Type is the hierarchy: huge tight headlines, mono labels, muted secondary text.
Everything is 1px borders. Sharp corners everywhere (border-radius 0).
One idea per section. Numbered sections: 01 work, 02 writing, 03 notes, 04 numbers, 05 principles, 06 quote, FAQ, CTA.

## Tokens (locked: Glacier + Space Grotesk)

Copy-paste:

--ink: #0f1b26
--ink-2: #1f3448
--paper: #fbfdff
--canvas: #e9f1f7
--mute: #5f7b93
--line: rgba(25,60,90,0.10)
--line-2: rgba(25,60,90,0.22)
--accent: #0e63b6 (portrait fill + active states ONLY)
--accent-hover: #0b4f92
--sans: Space Grotesk, Inter, sans-serif (headlines, body, labels — everything)
--mono: Space Grotesk, Inter, sans-serif (same, no mixing)
Font: Google Fonts Space Grotesk 400/500/600/700 only.

Motion:
--fd-ease-out: cubic-bezier(0.22,1,0.36,1)
--fd-spring: cubic-bezier(0.34,1.56,0.64,1)
--fd-dur-1: 120ms (hover), --fd-dur-2: 240ms, --fd-dur-3: 420ms

Type scale (do not invent others):
- H1: 600 clamp(3.25rem, 8.4vw, 7.75rem)/0.92, letter-spacing -0.055em
- H2: 600 clamp(2rem, 4.6vw, 4rem)/1, letter-spacing -0.04em
- Lede: 400 clamp(1.0625rem, 1.4vw, 1.25rem)/1.5, color mute, max 34em
- Body: 400 1rem/1.5, letter-spacing -0.005em
- Mono label: 500 0.75rem mono, uppercase, 0.08em, mute
- Mono tag: 600 0.625rem mono, uppercase, 0.08em, 20px box with 1px ink border
- Card number: 600 1.5rem, -0.03em, tabular-nums
- Fine print: 400 0.8125rem, mute

Layout:
- Wrap: max 1280px, padding 0 32px (mobile: 20px), centered
- Hero: 
  - Desktop (>900px): 2-column grid (photo left 0.85fr / text right 1.15fr, gap 56px)
  - Mobile & Tablet (<=900px): stacked & centered (photo leads at top, headline centered, pointers centered, full-width CTA)
- Grid bg: dot matrix pattern (24px grid, radial mask 85%x75% at 50% 40%)
- Hard shadow (cards only): 14px 14px 0 -1px canvas, 14px 14px 0 0 line-2. Dash variant: 18px.

## Components

Nav (sticky): height 64px, translucent white blur + 1px line when scrolled.
Brand left (logo square + wordmark 600 1.06rem). Links center: 0.875rem mute, hover ink.
CTA right: text link + small solid button. Mobile: hide links, burger optional.

Buttons:
- Solid: 48px, 0 22px, ink bg, paper text, 0 radius, 500 0.9375rem. Hover ink-2. Active scale 0.96.
- Small: 36px, 0 14px, 0.8125rem.
- Ghost: transparent, ink text, line-2 border. Hover canvas bg + ink border.
- Arrow inside slides +3px on hover (spring).

Hero eyebrow: [tag] + mute sentence. H1 three lines max with mask reveal.
CTAs: solid primary + ghost secondary. Fine print below, mute 0.8125rem.
Ticker: 4-col grid, top 1px ink border. Each cell: number + mute caption. Right dividers 1px line.

Cards (profile/balance): paper bg, 1px ink border, hard shadow. Top row mono + live dot (6px, pulsing).
Big number 600 clamp(2, 2.75rem), tabular-nums. Meta row mono 0.6875rem mute.
Txn list: 3-col (dot / who / amount), 1px dividers, dot 7px square filled.

Logo row: spaced wordmarks, each a different font treatment (used for employers).
Rows list (work/notes): top line-2 border. Row: 40px mono key + title/desc + right mono meta.
Dash panel: chrome bar (3 dots + mono filename), body with bars (8px canvas track, ink fill).
Stats: (a)(b)(c) mono markers, count-up numbers, mute labels, footnote.
Marquee: 2 counter-scrolling rows of badge pills with shield icon.
Quote: big serif-free statement + avatar + 3 mini stats.
Pricing: 3 cards, middle featured (ink bg). Segmented monthly/yearly toggle with spring thumb.
FAQ: ink top border, details rows, 600 summary, mute body max 60ch.
CTA + footer: ink CTA band optional. Footer: ink top border, mono small, split left/right.

## Motion (only these)

- Headline mask: translateY 105% to 0, 1000ms ease-out, staggered 80-90ms per line.
- Rise: opacity 0 + 18px to visible, 900ms, staggered.
- Reveal: IntersectionObserver adds data-in, 700ms. No scroll-jacking except pinned scenes.
- Card tilt: pointer spring, rotateX/Y max ~6deg + radial glare. Skip on touch/reduced-motion.
- Count-up: 1600ms expo-out when 60% visible.
- Pinned scenes (platform/capabilities): sticky 100vh, progress 0-1 drives assembly or horizontal translate. Simplify to static grid on mobile/reduced-motion.
- Marquee: linear infinite, pause on hover, reverse second row.

Reduced motion: kill all animation, show final state.

## Accessibility

Semantic landmarks, real buttons/links, details/summary FAQ, radiogroup pricing.
Focus-visible: 2px rgba(11,11,12,0.7) offset 2px.
Live regions on balance/count numbers. SR-only text for odometer.
Contrast: ink on paper 17:1+, mute on paper ~7:1. Never place mute text on canvas without check.

## Starter snippet

<header class=nav><div class=nav-in>
<a class=brand>Logo + Name</a>
<nav class=nav-links>Work Writing Notes FAQ</nav>
<a class=btn btn-sm>View work</a>
</div></header>
<main class=grid-bg>
<div class="wrap hero"><div class=hero-in>
<div><p class=eyebrow><span class=tag>Open</span> role line</p>
<h1 class=h1>Headline.</h1>
<p class=lede>One paragraph, mute.</p>
<div class=ctas><a class=btn>Primary</a><a class="btn btn-ghost">Secondary</a></div></div>
<div class=card>snapshot</div>
</div>
<dl class=ticker>4 stats</dl></div>
</main>

## File map (when you need the original)

Nav 183, BalanceCard 251, Hero 400, Logos 477, Platform pinned 531, Capabilities rail 831,
Stats 968, Security+marquee 1010, Testimonial 1058, Pricing 1095, FAQ 1223, CTA 1266,
Footer 1286, Page 1334, CSS 1362-1897.

Token saving: use this file (~4KB) instead of the .tsx (~94KB) — ~95% fewer tokens.
