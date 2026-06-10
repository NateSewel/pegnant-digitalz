---
name: frontend-design
description: Create distinctive, production-grade frontend interfaces with high design quality, avoiding generic "AI slop" aesthetics. Use whenever building or restyling any user-facing web UI — components, pages, landing pages, dashboards, forms, marketing sites, or full apps — and ALSO when the user says their UI looks generic/boring/bland/dated, asks to "make it look better," redesign, polish, modernize, or elevate the visual design of existing frontend code, even if they never say the word "design." Covers HTML/CSS/JS, React, Vue, Svelte, and similar. Skip it for backend logic, build/tooling config, data-fetching or state bugs with no visual surface, and pure copywriting.
---

Build distinctive, production-grade frontend interfaces that avoid generic "AI slop." The goal is real, working code with a clear aesthetic point of view and meticulous attention to detail — not a template with the colors swapped.

The user gives you a frontend requirement: a component, page, app, or interface to build or restyle. They may include purpose, audience, or technical constraints. They may also just say something looks bland and ask you to fix it — that counts.

## Workflow

Follow these steps in order. The early steps are what separate a designed interface from a defaulted one — don't skip to coding.

### 1. Read the context

- **Purpose & audience**: What problem does this solve? Who uses it, and in what setting (a fintech dashboard and a band's tour page want opposite things)?
- **Stack & constraints**: Framework, existing design system, performance budget, accessibility needs. If restyling existing code, read it first so you match its stack and conventions.
- **The memorable thing**: What is the *one* detail someone will remember? Decide this now; let it anchor everything else.

### 2. Commit to ONE aesthetic direction — explicitly

This is the most important step and the one most often skipped. Before any code, **state the direction in a sentence**, e.g. "Editorial/print-inspired: high-contrast serif display, generous margins, a single ink-red accent, no rounded corners."

Naming it up front is what produces *variety across generations*. Claude has no memory between invocations and drifts toward the same safe defaults (the endless Space Grotesk + Inter + purple-gradient look). The fix is mechanical, not willpower: pick a direction deliberately, and if nothing in the brief points to one, **rotate** — pick a family you didn't reach for last time. See `references/aesthetic-directions.md` for ~12 fully-specified directions (fonts, palette logic, motion, layout signatures) you can adopt or remix.

Bold maximalism and refined minimalism both win. The axis that matters is **intentionality, not intensity** — a restrained design executed with precision beats a loud one without a point of view.

### 3. Establish the system before composing

Lock these in as CSS variables / tokens first, so the whole interface stays cohesive:

- **Type**: A distinctive display face paired with a refined body face, on a clear scale. Never default to Inter/Roboto/Arial/system fonts. See `references/typography.md` for curated pairings by mood and where to load them — use it instead of reaching for the same "safe distinctive" font every time.
- **Color**: A dominant color with sharp, intentional accents beats a timid, evenly-distributed palette. Commit to light or dark deliberately (don't always default to dark). Define a legible foreground/background pair first, then layer accents.
- **Motion**: Decide the motion language (snappy and mechanical? slow and liquid? none?). Favor CSS-only for plain HTML; use the Motion library for React when available.
- **Space**: Decide the spatial logic — generous negative space *or* controlled density, asymmetry, overlap, grid-breaking. Pick one stance and hold it.

### 4. Implement

Write production-grade, functional code that fully expresses the direction. Match implementation effort to the vision: maximalist directions need elaborate effects and orchestration; minimalist ones need restraint and obsessive attention to spacing, rhythm, and typography. Concentrate motion on **high-impact moments** — one well-orchestrated page-load reveal with staggered `animation-delay` delights more than scattered micro-interactions.

Create atmosphere instead of defaulting to flat fills: gradient meshes, noise/grain textures, geometric patterns, layered transparency, dramatic shadows, decorative borders, custom cursors. Match the texture to the direction.

**Delivery**: Match the artifact to what was asked. If the user wants a single self-contained file or something they can just open in a browser, keep it dependency-free — inline the CSS/JS, load fonts from a CDN, and pull React/Vue from a CDN with in-browser Babel rather than installing a toolchain. Don't run `npm install` or scaffold a build step unless the existing project already has one or the user asked for it; a stray `node_modules` for a "just open it" request is wasted effort.

### 5. Self-review before finishing

Run the checklist below. If something fails, fix it — this is the quality gate, and skipping it is how regressions ship.

## Quality checklist

- **Direction is legible**: Could a stranger name the aesthetic from the result? If it reads as "default," restart at step 2.
- **Type has character**: Distinctive display + refined body, real scale. No Inter/Roboto/Arial/system-font fallback as the *intended* face.
- **Color is committed**: A clear dominant + intentional accents, not an even spread of timid hues. No cliché purple-gradient-on-white.
- **A memorable moment exists**: At least one detail — a reveal, a hover surprise, a striking layout break — that someone would remember.
- **Atmosphere, not flatness**: Backgrounds and surfaces have depth/texture appropriate to the direction.
- **It actually runs**: No broken imports, undefined variables, or layout that collapses. Fonts actually load.
- **It's legible**: Body text meets ~WCAG AA contrast (4.5:1), tap/click targets are reasonable, focus states exist, motion is tasteful (and respects `prefers-reduced-motion` when it's prominent). Striking must not mean unusable.
- **Not a repeat**: Different direction, fonts, and theme from an obvious default. If this looks like the last thing you'd generate by reflex, change it.

## Anti-patterns to avoid

These are the tells of generic AI output — actively avoid them:

- Overused fonts as the intended face: Inter, Roboto, Arial, system-ui — *and* the overused "safe distinctive" escape hatches when used reflexively (Space Grotesk especially).
- Purple/indigo gradients on white; the same SaaS-template hero with a centered headline, subhead, and two pill buttons.
- Predictable card grids, evenly distributed pastel palettes, and decoration with no conceptual reason to exist.
- Defaulting to dark mode (or light mode) without deciding; rounded-corner-everything by habit.

Prefer **examples and reasoning over prohibition** when you write your own code comments — but the list above is worth memorizing as a "have I drifted?" gut check.

## Reference files

Read these when you need them — don't load everything up front.

- `references/aesthetic-directions.md` — ~12 fully-specified aesthetic directions (fonts, palette logic, motion, layout signatures, textures). Use to pick or remix a direction in step 2.
- `references/typography.md` — curated font pairings organized by mood, with loading snippets and pairing principles. Use in step 3.

Claude is capable of extraordinary creative work. Commit fully to the direction and show what's possible when you design with intent rather than defaulting.
