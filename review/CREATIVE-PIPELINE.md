# Creative asset production pipeline — December 22, 2026

Establishes the reusable workflow required by the master prompt (§7, §8, §23):
discover what the local creative apps actually do, use the ones with a real
integration path, keep editable sources, and ship only lightweight,
dependency-free production assets. Proven end to end with six real assets
below (§11's "animated circuit pathways", "subtle logo entrance
animation", "gold border illumination", "navigation underline
transitions", "staggered card reveals", and "smooth page transitions");
the workflow is reusable for the next one. Asset 6 is the one exception to
"every asset goes through a creative app first" — see its own section for
why.

## Verified application capability matrix

Supersedes the help-text-only audit in `review/*-cli.txt` (December 19) with
an actually-exercised integration for EffectCraft.

| Application | Registered as | Verified capability | Integration method | Formats used | Project usefulness | Limitations | Used? |
| --- | --- | --- | --- | --- | --- | --- | --- |
| EffectCraft | `effectcraft` MCP server | Shape-layer path authoring (`shape.newPath`, `shape.newShape`), Trim Paths keyframing (`layer.addShapeItem` kind `trim`, `add_keyframe`), comp/layer inspection (`get_comp`, `get_layer`), still preview render (`render_preview`), After Effects project export (`file.exportAep`), Lottie export (`file.exportLottie`, available but not used here) | Direct MCP tool calls against a live headless comp | `.aep` (editable source), PNG preview | Design/verify motion graphics (circuit pathways, particle/data-flow accents, draw-on reveals) before hand-porting to the site | No direct "export to SVG+CSS" — production markup is authored by hand from the verified path/keyframe data, not auto-generated. AE's `easyEaseOut` keyframe easing does not map 1:1 to any single CSS `cubic-bezier` — picking the wrong one visibly changes the pacing (see asset 2 below) | **Yes** — used for both assets |
| FigCraft | `figcraft` MCP server | Layer/effects authoring (`create_node`, `set_properties` with `effects: [dropShadow, ...]`, `strokeAlign`), screenshot-based visual verification (`screenshot`), file save (`save_file`) | Direct MCP tool calls against a live document | `.figcraft` (editable source), PNG screenshot | Prototype UI/component visual treatments (glows, shadows, layered effects) side-by-side before hand-porting to CSS | No direct CSS export — effect values (shadow color/blur/spread) were read back off the created nodes and hand-translated to `box-shadow` | **Yes** — used for asset 3 |
| DesignCraft | `designcraft` MCP server | Swatch creation (`swatch.create`), frame/text layout (`frame.create`, `text.select` + `type.char`), full-page render for review (`render_page`), document save (`save_document`) | Direct MCP tool calls against a live document | `.designcraft` (editable source), PNG render | Storyboard a UI micro-interaction as discrete static frames (resting / mid-transition / final state) before hand-porting to CSS — useful even though DesignCraft is print-oriented, because a storyboard is just a page layout | No interaction/animation authoring at all — purely static; the transition itself (easing, duration) is designed directly in CSS, informed only by the storyboard's state values (e.g. underline width) | **Yes** — used for asset 4 |
| LightCraft | `lightcraft` MCP server | Not exercised this round | — | — | Photo asset development | Unverified this round | Not yet |
| Craft Anything | `craft-anything` MCP server | Investigation/evidence tooling only (see `investigation.cany`); its own browser toolset (`web_site_open`) hung for 8+ minutes in this environment on 2026-12-22 and was stopped | — | — | Research/reporting, not asset production | Browser toolset currently unusable here | No (not an asset tool) |
| ArtCraft, FilmCraft, MaterialCraft, CADCraft, DeckCraft, GridCraft, SoundCraft, WordCraft, TextureCraft, PhotoCraft, MailCraft, SolidCraft, NoteCraft | Not registered | N/A | N/A | N/A | Out of scope unless a real need arises | Have CLIs but are not registered as MCP servers; do not register without approval (master prompt §8.0) | No |

## Asset 1 — Circuit pathway divider

### Workflow (master prompt §23), as actually followed

1. **Identify the asset.** The homepage's seam between the credentials strip
   and the services section (`templates/home.html`) had no transition —
   master prompt §11 calls for "animated circuit pathways" and "flowing data
   connections" as a website-wide motion motif.
2. **Select the application.** EffectCraft — registered, and the right tool
   for authoring/previewing path-based motion graphics (§8: "EffectCraft —
   Motion graphics and visual effects").
3. **Generate the asset.** Built a 1200×160 comp (`circuit-pathway-accent`),
   authored a circuit-style path (`shape.newPath`, 12 vertices, right-angle
   jogs) as two stroke layers — a dim base trace and a brighter "pulse" trace
   — and confirmed the look with `render_preview`.
4. **Preserve the editable source.** Exported the full EffectCraft project:
   `creative-sources/effectcraft/circuit-pathway-accent.aep` (27.7 KB).
5. **Optimize file size.** Production asset is hand-authored SVG+CSS, not a
   Lottie/video export — no runtime library, no frame data, ~1.2 KB total.
6. **Convert to a browser-compatible format.** `assets/animations/circuit-pathway.svg`:
   plain SVG with an embedded `<style>` block using `stroke-dasharray` /
   `stroke-dashoffset` for the flowing-pulse effect (the standard,
   dependency-free browser technique for this motion — chosen over Lottie
   specifically to avoid adding a runtime dependency to a site that currently
   has none, per the master prompt's "prefer lightweight vector and
   browser-rendered animations").
7. **Organize within the repository.** `assets/animations/` is a new,
   purpose-named directory per the suggested structure in §23.
8. **Integrate into a component.** `lib/animations.mjs` (`inlineAnimation`)
   reads the SVG at build time and inlines it — same pattern `lib/icons.mjs`
   already uses for service icons, so there's one way this codebase inlines
   SVG, not two. Wired into `build.mjs` as `site.circuitPathway` and placed
   in `templates/home.html` as `<div class="circuit-divider">`. Styling in
   `src/styles.css` (`.circuit-divider`).
9. **Test appearance and performance.** `node build.mjs` succeeds; local
   checker still reports 46 passed / 0 failures; Playwright verification on
   desktop (1440px) and mobile (390px) shows the intended dim-trace +
   bright-pulse look with zero console errors; `prefers-reduced-motion:
   reduce` correctly removes the dash animation (verified via
   `page.emulateMedia`/context `reducedMotion: 'reduce'` — dasharray reports
   `none`), on top of the site's existing global reduced-motion rule.
10. **Regenerate production files.** `node build.mjs` (writes `dist/`); the
    in-place build command remains `npm run build:site` as before. No new
    build dependency was introduced — `lib/animations.mjs` uses only
    `node:fs/promises`.

### Mistake made and corrected

The first attempt edited the **generated** `styles.css` at the repo root
instead of the real source, `src/styles.css` (build.mjs comment: "styles.css
+ site.js ship from src/"). The divider rendered with no background because
the rule never reached `dist/`. Caught by screenshot-diffing against the
expected navy band, reverted the generated-file edit, redid it in
`src/styles.css`, rebuilt, and reconfirmed. **Always edit `src/styles.css`
and `src/site.js`, never the root copies — they're overwritten by
`node build.mjs`.**

### Asset manifest

| Field | Value |
| --- | --- |
| Asset name | Circuit pathway divider |
| Source application | EffectCraft |
| Source file | `creative-sources/effectcraft/circuit-pathway-accent.aep` (27.7 KB) |
| Export format | SVG + inline CSS (hand-ported from the verified EffectCraft path/layer data — no direct SVG export from EffectCraft) |
| Production file | `assets/animations/circuit-pathway.svg` (1.2 KB), inlined at build time via `lib/animations.mjs` |
| Website usage | Homepage only — `templates/home.html`, `.circuit-divider`, between the credentials strip and the services section |
| File size | 1,252 bytes (SVG), inlined — no extra HTTP request |
| Licensing / usage restrictions | Original artwork, authored for this project; no third-party assets, fonts, or stock content involved |
| Regeneration procedure | Open `creative-sources/effectcraft/circuit-pathway-accent.aep` in EffectCraft (or re-run the MCP calls in this doc's workflow step 3) → adjust the path/layers → re-verify with `render_preview` → hand-edit `assets/animations/circuit-pathway.svg` to match any geometry change → `node build.mjs` → `node scripts/check.mjs http://localhost:8899` |

## Asset 2 — Logo entrance ring

§11 names "Subtle logo entrance animation" directly, and §8 names "Animated
SVG eagle logo" under EffectCraft. The existing brand mark
(`assets/logos/svg-logo-mark.png`) is a raster PNG with no vector source
anywhere in the repository (confirmed by searching the whole project tree) —
redrawing the eagle-and-crown artwork from scratch would risk a brand
mismatch the master prompt explicitly warns against ("Preserve the existing
SVG eagle-and-crown logo"). Scoped instead to something that is both real and
safe: a thin gold ring that draws itself in around the existing logo mark
once, on page load.

### Workflow (master prompt §23), as actually followed

1. **Identify the asset.** Header logo (`templates/partials/header.html`,
   `.brand`) had no entrance motion.
2. **Select the application.** EffectCraft again — Trim Paths is the native
   After Effects tool for a draw-on reveal, and the integration was already
   proven.
3. **Generate the asset.** New 100×100 comp (`logo-entrance-ring`), a true
   circle via `shape.newShape {kind:"ellipse"}` (not an approximated polyline
   — more accurate than asset 1's approach), a Trim Paths op added directly
   to its shape group, keyframed `end` 0→100 over 1.2s with `easyEaseOut`.
   Verified with three `render_preview` calls at t=0/0.6/1.2s: empty → half
   ring → full ring, confirming a smooth, evenly-paced draw.
4. **Preserve the editable source.**
   `creative-sources/effectcraft/logo-entrance-ring.aep` (47.8 KB — both
   comps from this session are in the one project file).
5. **Optimize file size.** Hand-authored SVG+CSS again, not Lottie — no
   runtime library.
6. **Convert to a browser-compatible format.**
   `assets/animations/logo-entrance-ring.svg`: a single `<circle>`, stroked,
   with `stroke-dasharray`/`stroke-dashoffset` set to its exact circumference
   (2π×27 ≈ 169.65) and animated to 0, `rotate(-90deg)` so the draw starts at
   12 o'clock.
7. **Organize within the repository.** Same `assets/animations/` directory
   as asset 1.
8. **Integrate into a component.** `build.mjs` inlines it the same way as
   asset 1 (`site.logoEntranceRing`); `templates/partials/header.html` wraps
   the existing `<img>` in a new `.brand-mark` span with the ring absolutely
   positioned around it (`inset: -6px`, 62×62 over the 50×50 logo); styled in
   `src/styles.css` (`.brand-mark`, `.brand img`).
9. **Test appearance and performance.** Rebuilt, local checker 46/0 again,
   Playwright: zero console errors, `prefers-reduced-motion: reduce` snaps
   `stroke-dashoffset` straight to `0px` (ring shows complete immediately,
   confirmed by reading the computed style, not just screenshotting it).

   **A real timing bug was caught here, not just a styling slip.** The first
   CSS easing, `cubic-bezier(.16, 1, .3, 1)` (an aggressive "ease-out-expo"
   curve), visually finished the draw in ~300ms even though the animation's
   declared duration was 1.2s — sampling the computed `stroke-dashoffset` at
   200ms intervals showed it was already at 5px (97% drawn) by 320ms. That's
   a materially different, much snappier motion than the gentle, roughly
   even 0/50%/100% progression actually verified in EffectCraft's
   `easyEaseOut` preview. Screenshots alone didn't catch it — screenshots
   taken at 0ms/150ms/"settled" all looked like "done" because the curve
   front-loads nearly all the motion. It only surfaced by sampling
   `getComputedStyle(...).strokeDashoffset` over time and comparing the curve
   shape, not just the start/end states. Fixed by switching to
   `cubic-bezier(.25, .46, .45, .94)` (a standard gentle ease-out), re-sampled,
   confirmed a smooth 169→78→41→18→5→0 progression across roughly the full
   second — now matching what was actually previewed and approved in
   EffectCraft. **Lesson: when hand-porting a verified motion curve to CSS,
   verify the curve shape over time, not just the first/last frame — an
   easing-name mismatch (AE's `easyEaseOut` ≠ any specific CSS
   `cubic-bezier` by default) can silently change the felt motion even when
   duration, start value, and end value are all correct.**
10. **Regenerate production files.** `node build.mjs`; re-exported the
    `.aep` after the EffectCraft-side verification (the CSS easing fix itself
    only touched the production SVG, not the EffectCraft project).

### Asset manifest

| Field | Value |
| --- | --- |
| Asset name | Logo entrance ring |
| Source application | EffectCraft |
| Source file | `creative-sources/effectcraft/logo-entrance-ring.aep` (47.8 KB) |
| Export format | SVG + inline CSS (hand-ported; circumference-matched `stroke-dasharray`/`dashoffset`, not a direct export) |
| Production file | `assets/animations/logo-entrance-ring.svg` (~0.8 KB), inlined at build time via `lib/animations.mjs` |
| Website usage | Site-wide — `templates/partials/header.html`, `.brand-mark`, wraps the header logo on every page |
| File size | ~800 bytes (SVG), inlined — no extra HTTP request |
| Licensing / usage restrictions | Original artwork; does not reproduce the eagle-and-crown mark itself, only frames the existing authorized PNG |
| Regeneration procedure | Open `creative-sources/effectcraft/logo-entrance-ring.aep` in EffectCraft (or re-run the MCP calls in this doc's workflow step 3) → re-verify timing with `render_preview` at several `time` values → hand-edit `assets/animations/logo-entrance-ring.svg`, recomputing `stroke-dasharray`/`dashoffset` as `2 * π * r` if the radius changes → **sample `getComputedStyle(...).strokeDashoffset` at several points in time to confirm the CSS easing curve matches the verified pacing, not just the endpoints** → `node build.mjs` → `node scripts/check.mjs http://localhost:8899` |

## Asset 3 — Gold border illumination

The last unimplemented item from the §11 animation checklist (after auditing
what already existed — see the handoff: particles, counters, scroll
progress, cursor-parallax, and SVG line-draw were all already built before
this session). §8 names FigCraft for exactly this kind of UI-component work
("Service cards", "Reusable design components"), so this asset diversifies
the pipeline beyond EffectCraft and actually exercises FigCraft for the first
time.

### Workflow (master prompt §23), as actually followed

1. **Identify the asset.** Service cards and venture cards already had a
   resting shadow and a hover lift+shadow+border-color change
   (`src/styles.css` `.card`, `.service-card:hover`), but nothing that reads
   as "illumination" — no glow.
2. **Select the application.** FigCraft — registered, unexercised, and the
   right tool for comparing visual treatments side by side before writing
   CSS by hand.
3. **Generate the asset.** Built a 780×260 navy stage with two 300×180 white
   cards: `card-resting` (existing look — flat shadow, gold top accent) and
   `card-illuminated` (same card plus an outside gold stroke and two layered
   `dropShadow` effects — a soft wide glow and a tighter bright one).
   Compared them with a single `screenshot` call across both.
4. **Preserve the editable source.**
   `creative-sources/figcraft/gold-border-illumination.figcraft` (7.6 KB).
5. **Optimize file size.** Zero new asset bytes shipped — this is a CSS-only
   enhancement to an existing rule, not a new file.
6. **Convert to a browser-compatible format.** Read the verified effect
   values straight off the created nodes (`dropShadow` colors/blur/spread)
   and translated them to a layered CSS `box-shadow`:
   `0 12px 28px #c89b3c1f, 0 0 28px 1px #c89b3c40, 0 0 10px #e8c26a66` — the
   first layer is the pre-existing lift shadow, the next two are the new
   glow, matching the two `dropShadow` effects from the FigCraft node.
7. **Organize within the repository.** No new asset directory needed; this
   is a rule edit in the existing `src/styles.css`.
8. **Integrate into a component.** Replaced the single-layer `box-shadow` in
   `.service-card:hover,.service-card:focus-within,.venture:hover,.venture:focus-within`
   (src/styles.css) with the three-layer version, comment-linked back to this
   doc. Edited `src/styles.css` directly this time — no repeat of the asset-1
   mistake.
9. **Test appearance and performance.** Rebuilt, local checker 46/0 again,
   Playwright: zero console errors; resting vs. hover states screenshotted
   (after allowing the `.reveal` scroll-fade to finish — an early screenshot
   taken mid-fade looked washed out and was mistaken for a bug for a moment,
   corrected by waiting); confirmed programmatically that the layered
   `box-shadow` is present and distinct from the resting state, including
   under `prefers-reduced-motion: reduce` (a hover state, not a looping
   animation, so it correctly isn't suppressed by the site's global
   animation-disabling rule — the glow should still appear on hover/focus for
   reduced-motion users, it just doesn't loop).
10. **Regenerate production files.** `node build.mjs`.

### Mistake made and corrected

First pass also added a stray, unscoped `.card:hover { border-color: ... }`
rule that wasn't part of the verified FigCraft design and wasn't needed (the
existing `.card:hover` rule already handles the base card lift elsewhere) —
removed before rebuilding, keeping the diff limited to exactly what was
designed and tested.

### Asset manifest

| Field | Value |
| --- | --- |
| Asset name | Gold border illumination |
| Source application | FigCraft |
| Source file | `creative-sources/figcraft/gold-border-illumination.figcraft` (7.6 KB) |
| Export format | CSS `box-shadow` (hand-translated from the FigCraft nodes' `dropShadow` effect values — no direct CSS export) |
| Production file | No new file — edited rule in `src/styles.css` (`.service-card:hover,...`) |
| Website usage | Site-wide — every service card and venture card, on hover/focus |
| File size | 0 bytes added (CSS-only, no new asset) |
| Licensing / usage restrictions | N/A — CSS values only, no artwork |
| Regeneration procedure | Open `creative-sources/figcraft/gold-border-illumination.figcraft` in FigCraft (or re-run the MCP calls in this doc's workflow step 3) → adjust the `card-illuminated` node's `effects` → re-screenshot to compare → read the new `dropShadow` color/radius/spread values off the node and hand-edit the `box-shadow` line in `src/styles.css` → `node build.mjs` → `node scripts/check.mjs http://localhost:8899` |

## Asset 4 — Navigation underline transition

The other remaining §11 item identified during asset 2's scoping pass. The
nav links already changed color on hover/current, but via a full-width
`border-bottom` that was present all along and just changed color — no
actual motion, despite §11 naming "Navigation underline transitions"
specifically. Exercises DesignCraft for the first time (a print-oriented
page-layout tool), used here simply to storyboard the three states as a
static page rather than to design print collateral.

### Workflow (master prompt §23), as actually followed

1. **Identify the asset.** `.nav-links a` / `.nav-links a[aria-current]` in
   `src/styles.css` had a static border-bottom color flip, not a transition.
2. **Select the application.** DesignCraft — the one registered app not yet
   exercised. A storyboard of discrete UI states is, mechanically, just a
   page layout, so a print-oriented tool still does the job: three "frames"
   side by side showing resting / growing / full states.
3. **Generate the asset.** New 900×160 web-intent document, a navy
   background frame, three "Services" text labels with underline bars below
   at 0 / 50% / 100% width, gold swatches created first
   (`swatch.create`) and applied via `object.fill`. Rendered the full page
   with `render_page` to confirm the progression reads clearly before
   writing any CSS.
4. **Preserve the editable source.**
   `creative-sources/designcraft/nav-underline-storyboard.designcraft`
   (5.4 KB).
5. **Optimize file size.** No new asset file — CSS-only change, same as
   asset 3.
6. **Convert to a browser-compatible format.** Replaced the `border-bottom`
   underline with a `::after` pseudo-element: `transform: scaleX(0)` at
   rest, `scaleX(1)` on hover/current, `transform-origin: center` so it
   grows outward from the middle (matching the storyboard's centered
   mid-state) rather than sliding in from one side.
7. **Organize within the repository.** N/A — rule edit only.
8. **Integrate into a component.** Edited `.nav-links a` and
   `.nav-links a[aria-current="page"]` directly in `src/styles.css`.
9. **Test appearance and performance.** Rebuilt, local checker 46/0 again,
   Playwright confirmed computed `::after` transform values directly
   (`matrix(0,0,0,1,0,0)` at rest, `matrix(1,0,0,1,0,0)` on hover and on the
   current-page link) rather than relying on a screenshot alone, since a
   `::after` pseudo-element's glow/line is easy to misjudge from a cropped
   image.
10. **Regenerate production files.** `node build.mjs`.

### A real cross-cutting issue found and fixed, not just this asset's own styling

The site's mobile dropdown menu *also* used `border-bottom` on
`.nav-links a`, but for a completely different purpose — a 1px row divider
between stacked full-width menu items, brightened to gold for the current
page. Replacing the desktop underline mechanism left that still working
(different property, untouched), but the new `::after` pseudo-element would
otherwise have also rendered in the mobile dropdown, sitting oddly near the
row divider on full-width touch rows where a centered-growth underline
doesn't make sense. Added `.nav-links a::after { display: none; }` inside the
existing mobile media query, verified via Playwright
(`getComputedStyle(el, '::after').display === 'none'` after opening the
mobile menu). **Lesson: when changing how an existing CSS property is used,
check every media query that touches the same selector — a mobile-specific
override elsewhere can silently inherit a desktop change it was never meant
to.**

### Asset manifest

| Field | Value |
| --- | --- |
| Asset name | Navigation underline transition |
| Source application | DesignCraft |
| Source file | `creative-sources/designcraft/nav-underline-storyboard.designcraft` (5.4 KB) |
| Export format | CSS `transform: scaleX()` transition (hand-written; the storyboard only established the state progression, not any exportable motion data) |
| Production file | No new file — edited rules in `src/styles.css` (`.nav-links a`, `.nav-links a::after`, `.nav-links a[aria-current="page"]`, plus the mobile media query's `display: none` override) |
| Website usage | Site-wide — the primary nav, desktop widths only (disabled in the mobile dropdown by design) |
| File size | 0 bytes added (CSS-only) |
| Licensing / usage restrictions | N/A |
| Regeneration procedure | Open `creative-sources/designcraft/nav-underline-storyboard.designcraft` in DesignCraft (or re-run the MCP calls in this doc's workflow step 3) → adjust the underline-bar widths to restoryboard a different progression → re-render with `render_page` → hand-edit the `transform`/`transition` values in `src/styles.css` → **re-check the mobile media query block for the same selector** → `node build.mjs` → `node scripts/check.mjs http://localhost:8899` |

## Asset 5 — Staggered card reveals

Checked the service grid (3 cards) and venture roster (7 cards): both already
had a scroll-triggered fade-up via `.reveal`/`IntersectionObserver`, but each
card revealed independently based on its own scroll position — for a
same-row grid entering the viewport together, that reads as a single pop,
not a cascade. §11 names "Staggered card reveals" specifically. Back to
EffectCraft for this one (motion timing, not a static visual), diversifying
from the previous two UI-tool assets.

### Workflow (master prompt §23), as actually followed

1. **Identify the asset.** `.service-grid` and `.roster` in `src/styles.css`
   — existing `.reveal` fade-up had no per-card delay.
2. **Select the application.** EffectCraft — timing/cascade design is motion
   work, its proven strength.
3. **Generate the asset.** 900×220 comp, three rounded-rect "cards" as
   separate shape groups on one shape layer (same per-group-transform
   technique as asset 1, since `shape.newShape` without an explicit `layer`
   adds to the active layer rather than creating a new one — noted again
   here as a recurring EffectCraft mechanic, not a bug). Keyframed each
   group's own `opacity` (0→100) and `position.y` (+24→0) with staggered
   start times: 0 / 0.12s / 0.24s, each animating over 0.4s with
   `easyEaseOut`. Verified with four `render_preview` calls at
   t=0/0.2/0.4/0.65: a clean, readable cascade — card 1 fully in, card 2
   roughly half, card 3 just starting at t=0.4; all three solid by t=0.65.
4. **Preserve the editable source.**
   `creative-sources/effectcraft/staggered-card-reveal.aep` (77.3 KB).
5. **Optimize file size.** CSS-only change again — no new asset bytes.
6. **Convert to a browser-compatible format.** Added `transition-delay` to
   the existing `.reveal` transition via `:nth-child` selectors, rather than
   reproducing the fade+rise mechanics (already implemented and fine) — the
   EffectCraft pass validated *the stagger interval itself* (verified
   readable at 120ms steps for 3 items), not a whole new animation.
7. **Organize within the repository.** N/A — rule addition only.
8. **Integrate into a component.** `.service-grid .reveal:nth-child(1/2/3)`
   get 0 / 120 / 240ms delays, matching the verified EffectCraft timing
   exactly (3 cards). `.roster .venture.reveal:nth-child(1..5)` get a
   tighter 0/80/160/240/320ms progression, capped at 320ms for the 6th
   venture onward (`:nth-child(n+6)`) — the roster has 7 items, not 3, so the
   interval and cap are a scaled adaptation of the verified timing, not a
   literal port; the site's existing `.6s` reveal duration/easing was kept
   unchanged for consistency with every other `.reveal` element on the site.
9. **Test appearance and performance.** Rebuilt, local checker 46/0 again,
   Playwright confirmed the actual computed `transition-delay` values
   (`0s/0.12s/0.24s` for the service grid; `0s/0.08s/0.16s/0.24s/0.32s/0.32s/
   0.32s` for the 7-item roster) rather than relying on a screenshot timed
   against a moving target. Confirmed `prefers-reduced-motion: reduce` shows
   every card at `opacity: 1` immediately (the site's existing blanket
   `* { transition: none !important }` rule already handles this — no new
   reduced-motion rule needed).
10. **Regenerate production files.** `node build.mjs`.

### Recurring EffectCraft mechanic, now confirmed twice

`shape.newShape`/`shape.newPath` without an explicit `layer` parameter adds
the new shape as another group *within the currently active shape layer*,
not as a new layer — this happened in asset 1 and again building this
asset's three cards. Each shape group still gets its own
`contents/group.../transform` with independent `opacity`/`position`/etc., so
independent keyframing per "card" works fine without needing separate
layers. Worth remembering for the next motion asset: don't fight this
behavior, just keyframe each group's own transform sub-tree directly.

### Asset manifest

| Field | Value |
| --- | --- |
| Asset name | Staggered card reveals |
| Source application | EffectCraft |
| Source file | `creative-sources/effectcraft/staggered-card-reveal.aep` (77.3 KB) |
| Export format | CSS `transition-delay` (hand-derived stagger interval; no direct export — the `.reveal` fade+rise mechanism already existed) |
| Production file | No new file — `:nth-child` delay rules added to `src/styles.css` |
| Website usage | Homepage service grid (3 cards) and the ventures roster (7 cards) |
| File size | 0 bytes added (CSS-only) |
| Licensing / usage restrictions | N/A |
| Regeneration procedure | Open `creative-sources/effectcraft/staggered-card-reveal.aep` in EffectCraft (or re-run the MCP calls in this doc's workflow step 3) → adjust the per-group keyframe start times → re-verify the cascade reads cleanly with `render_preview` at several `time` values → hand-edit the `:nth-child` delay values in `src/styles.css`, scaling the interval/cap to the actual grid's item count → `node build.mjs` → `node scripts/check.mjs http://localhost:8899` |

## Asset 6 — Smooth page transitions (no creative app — and that's deliberate)

The last named-but-unaddressed §11 item. This is a static multi-page site —
every navigation is a full document load, not a client-side route change —
so "smooth page transitions" has no obvious native mechanism *except* the
CSS View Transitions API's cross-document mode (`@view-transition`), which
is exactly a lightweight-native-browser-technology fit per §11's own
guidance ("Use lightweight native browser technologies... Avoid unnecessary
dependencies").

This asset does **not** go through §23's normal 10-step workflow, because
there's nothing to design: it's a one-shot CSS declaration plus two
keyframe animations on browser-generated pseudo-elements, not visual
artwork or a motion curve that benefits from prototyping in EffectCraft,
FigCraft, or DesignCraft. Forcing a design-tool pass here would have been
process theater, not production value — so this entry documents what was
actually done and how it was verified instead.

### What was implemented

`src/styles.css`:
```css
@view-transition {
  navigation: auto;
}
::view-transition-old(root) { animation: svg-page-out .2s ease-in both; }
::view-transition-new(root) { animation: svg-page-in .28s ease-out both; }
@keyframes svg-page-out { to { opacity: 0; transform: translateY(-6px); } }
@keyframes svg-page-in { from { opacity: 0; transform: translateY(6px); } }
```
Plus an explicit reduced-motion guard (see below) — the existing blanket
`* { animation: none !important; }` rule cannot be assumed to reach
`::view-transition-old/new`, since these are UA-generated pseudo-elements,
not regular DOM matched by `*` in every implementation.

### Why this is safe to ship with zero fallback code

`@view-transition` is a progressive enhancement by construction: a browser
that doesn't implement it (Safari, older Chromium/Firefox) simply ignores
the unknown at-rule and navigates exactly as before — there is no
conditional logic, no feature-detection branch, no JS at all. Nothing to
test for "does it break on unsupported browsers" because unsupported
browsers never see any different behavior in the first place.

### Verification performed

1. Confirmed Playwright's bundled Chromium (153.0.8010.12) implements the
   feature: `'startViewTransition' in document` → `true`.
2. Confirmed the CSS actually parsed as the real at-rule, not silently
   dropped as invalid syntax: queried `document.styleSheets` and found
   `@view-transition { navigation: auto; }` as a genuine
   `CSSViewTransitionRule` object (not just a text match — an earlier,
   sloppier check matched the *string* "view-transition" inside an unrelated
   rule and would have been a false positive; re-checked by object type to
   be sure).
3. Performed real link-click navigations (`page.click` + `waitForNavigation`,
   not `page.goto`, since `goto` doesn't exercise the same-document-to-new-
   document transition path a user's click does) across three page pairs
   (home→services, services→about, home→contact under
   `reducedMotion: 'reduce'`) — zero console errors, zero page crashes, all
   three landed on the correct URL.
4. **What was not captured:** the actual cross-fade motion frame-by-frame.
   View Transition snapshots exist for a few hundred milliseconds during a
   real navigation and are not reliably capturable by scripted screenshot
   timing — this is stated plainly rather than claiming a visual proof that
   wasn't actually gathered. Correctness (parses, runs, doesn't error,
   doesn't break navigation, respects reduced motion) is verified;
   subjective motion quality was design-reasoned (gentle fade + 6px drift,
   matching the vertical-rise language already used in `.reveal`) but not
   visually captured mid-transition.

### Asset manifest

| Field | Value |
| --- | --- |
| Asset name | Smooth page transitions |
| Source application | None — pure CSS, no creative-app design pass (see rationale above) |
| Source file | N/A |
| Export format | N/A |
| Production file | No new file — rules added directly to `src/styles.css` |
| Website usage | Site-wide, every same-origin navigation, in browsers that implement the View Transitions API |
| File size | 0 bytes added (CSS-only) |
| Licensing / usage restrictions | N/A |
| Regeneration procedure | Edit the `svg-page-out`/`svg-page-in` keyframes or the `::view-transition-old(root)`/`::view-transition-new(root)` animation durations directly in `src/styles.css` → `node build.mjs` → `node scripts/check.mjs http://localhost:8899` → manually click through a couple of pages in an actual View-Transitions-capable browser to eyeball the motion (automated capture of the transition itself isn't reliable, per the note above) |

## Not yet done (honest scope note)

This proves the pipeline works, six times, across three different
creative applications (EffectCraft for motion, used twice; FigCraft for
visual-effect prototyping; DesignCraft for state storyboarding) plus one
asset that correctly used none at all. Checked the full service list
(only 3 services exist post-redesign, all already have hand-drawn icons
with their own hover entrance — "more animated service icons" is not
actually a gap) and the §20 capability-statement mention (explicitly
forbidden to fabricate one — correctly skipped, not attempted). The one
remaining named item is an actual vector redraw of the eagle mark, if ever
wanted — still not attempted, same reasoning as asset 2: no vector source
exists in the repository, and redrawing risks a brand mismatch the master
prompt explicitly warns against. LightCraft remains registered but
unexercised (photo development has no obvious fit in a static-site
redesign unless a venture/work-page photo needs real editing); its
capability-matrix row above is an honest placeholder, not an audited
claim.
