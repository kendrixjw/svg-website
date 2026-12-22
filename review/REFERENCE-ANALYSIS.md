# Reference site analysis — Starks Technology Services

December 22, 2026. Master prompt §4 requires inspecting the actual rendered
Starks Technology Services site (desktop/tablet/mobile) and identifying
techniques that could be adapted — as inspiration, never copied directly
(no source code, logos, copyrighted graphics, or business descriptions are
reused anywhere below or in the SVG site).

Inspected live at `https://starkstechnologyservices.com/` via a real
Playwright-driven Chromium session: three viewport widths (1440/768/390),
full-page scroll-through screenshots, and a technical survey of what the
page actually loads (network requests, global JS objects, parsed CSS
`@keyframes`). Screenshots are in this folder (`hero-desktop.png`,
`hero-tablet.png`, `hero-mobile.png`, `fullpage-desktop.png`,
`mobile-menu-open.png`).

## What the site actually is, technically

Built on Next.js with Turbopack (`_next/static/chunks/...`, `dpl_...`
deployment ids in every chunk URL — a Vercel deployment). **No animation
library is loaded** — no GSAP, Three.js, Lottie, or Framer Motion detected
on `window`, and no React root markers either (the chunks are present but
nothing exposes a global). The parsed stylesheet's `@keyframes` names are
the clearest signal of technique, and they're all plain CSS:

```
gradient-shift, pulse-glow, shimmer, float, reveal-up, score-ring-draw,
score-counter, badge-pulse, progress-fill, shimmer-line, blink-cursor,
spin, pulse
```

This matters directly for SVG's own build: the reference site achieves its
"premium, technical" feel with hand-authored CSS animations on a modern
framework, not a heavy animation dependency. That's the same approach this
project has taken throughout (see `review/CREATIVE-PIPELINE.md`) — the
reference doesn't contradict "avoid unnecessary dependencies," it confirms
the native-CSS approach is the right one for this category of site.

## Section-by-section observations

**Hero** — Deep navy background, a slowly drifting field of small dots
(`float`) inside a faint circular ring outline, a glowing status pill
("All Systems Operational," pulsing — `badge-pulse`/`pulse-glow`), a bold
two-line headline with one phrase in a bright blue accent color, a
one-paragraph description, and two CTAs (filled primary + outlined
secondary) — plus a small "Press ⌘K" hint implying a command palette.
Reads immediately as "security operations," not generic tech-agency stock
imagery.

**Credential strip** — A single row of plain-text badges (VETERAN-OWNED,
GOVERNMENT-READY, NIST ALIGNED, STATE-CERTIFIED TRAINER, COMPTIA PARTNER),
no icons, uppercase tracked type, on a slightly lighter navy band. Simpler
than SVG's own credentials strip (which already uses counters + cert marks)
— nothing to adopt here, SVG's version is already more developed.

**"Four pillars" service grid** — Eyebrow + large headline with one
accent-colored word (a pattern SVG's site already uses throughout), four
cards in a 2×2 grid, each with a small eyebrow label above the card title
(e.g. "Defend Without Exception" above "Security Operations"), body copy,
and an "Explore →" link — structurally almost identical to SVG's existing
service-card pattern.

**Stat band** — Two large numbers with labels ("14 Industry
Certifications," "24/7 Monitoring & Response") on a dark divider band
between sections — same idea as SVG's existing animated counters
(`.counter`, `data-count-to`), already implemented.

**"We operate it" three-column comparison** — Three short cards contrasting
"what we do vs. what others do," no imagery, pure typography-led
argumentation. Doesn't need animation to land; a possible structural idea
(a terse 3-point differentiation block) rather than a motion technique.

**Terminal-style assessment mock** — The one genuinely distinct block: a
dark rounded "terminal" panel showing mock CLI output (`$ sts access --org
"Your Organization" --frameworks nist,cmmc,hipaa`, progress/status lines,
then `✓ Assessment complete`), with a blinking cursor (`blink-cursor`) and
what reads as a typed/streamed reveal of each line. This is the one
technique SVG's site does **not** currently have any equivalent of, and the
master prompt explicitly calls out "Terminal-style visualizations" and
"Data presentation" as things to look for.

**Closing CTA, FAQ, footer** — Straightforward; FAQ is a plain two-column
list (not even a collapsible accordion in this render), footer is a
standard four-column link grid. Nothing novel.

## Techniques identified, and what to do with each

| Technique observed | Already in SVG's site? | Recommendation |
| --- | --- | --- |
| Hero particle/dot field | Yes — `.hero-particles`, pre-existing | No action; SVG's version already uses gold dots on navy, on-brand |
| Scroll reveal (`reveal-up`) | Yes — `.reveal` + IntersectionObserver | No action |
| Animated counters | Yes — `.counter`, `data-count-to` | No action |
| SVG ring/circular draw (`score-ring-draw`) | Yes — `logo-entrance-ring.svg` (asset 2, this session) uses the identical `stroke-dasharray`/`dashoffset` technique | No action; SVG already has this exact technique, independently arrived at |
| Status badge (pulsing pill) | Partial — SVG has credential badges, none pulse | Low priority: a subtle pulsing dot on a status-style element could be added later (e.g. a "actively monitoring" style pill if SVG ever has a live-status concept), but nothing in SVG's current content calls for one — don't add motion without a reason to show it |
| **Terminal-style visualization + typed/streamed text reveal (`blink-cursor`)** | **No** | **Genuine gap, worth a future asset.** SVG's "Systems Integration & Automation" or "Engineering Consulting" service could support a terminal-style mock (e.g. a mock deployment/automation log) — this is the one technique from the reference that fills an actual content gap rather than duplicating what SVG already built independently. Scoping this properly (what mock output is truthful/representative, not fabricated credentials or fake client data) is its own task — flagging as a recommendation, not implementing unprompted, since it touches credibility/claims language the master prompt is strict about (§20: no fabricated capability claims). |
| Shimmer / loading-shimmer (`shimmer`, `shimmer-line`) | No | Low priority — shimmer is typically a loading-state placeholder technique; SVG's static site has no async-loaded content that would ever show a loading state, so there's no genuine use case |
| Gradient background shift (`gradient-shift`) | Partial — SVG uses static radial/linear gradients in hero/sections | Low priority; an animated gradient shift risks reading as busy/distracting on a "disciplined, professional" brand — the master prompt explicitly warns against "distracting effects" |

## Bottom line

SVG's site, independently of this analysis, had already converged on
nearly the same technique set as the reference — native CSS, scroll
reveals, counters, SVG stroke-draw rings, particle fields — which is a good
sign that the earlier design decisions were sound, not that anything
urgent was missed. The one real, actionable gap is a terminal-style
visualization, which is flagged as a recommendation for a future session
rather than built here, since it needs real content decisions (what
automation/output to depict truthfully) that are outside a pure
visual-design task.
