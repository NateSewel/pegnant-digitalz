# Typography

Type is the fastest way to make an interface feel either designed or defaulted. This file gives concrete, distinctive pairings so you have an actual answer when the skill says "avoid Inter — pick something with character." Reaching for the same one or two "safe distinctive" fonts every time is its own kind of slop; rotate.

## Pairing principles

- **Pair a display face with a body face.** The display does the talking (headlines, hero, big numbers); the body does the reading (paragraphs, UI labels). Contrast between them is what reads as intentional.
- **Contrast on one axis, harmonize on others.** Serif display + grotesque body, or heavy + light, or wide + narrow. If both faces are similar, you get mush; if they clash on everything, chaos.
- **Limit to two families** (plus an optional mono for code/data). More than that needs a real reason.
- **Set a scale, not random sizes.** A modular scale (e.g. 1.25× or 1.333× steps) gives rhythm. Pair it with deliberate line-height (~1.5 body, tighter for large display) and letter-spacing (slightly negative on large display, slightly positive on uppercase labels).
- **The fallback is not the design.** `system-ui`/Arial belong in the fallback stack, never as the intended face (the lone exception: a deliberately raw Brutalist direction).

## Pairings by mood

All of these are Google Fonts-loadable unless noted. Swap freely — these are anchors, not mandates.

### Editorial / refined serif
- **Fraunces** (display, dial up the optical-size & "wonk" axes) + **Newsreader** (body)
- **Playfair Display** (display) + **Source Serif 4** (body)
- Premium (self-host / licensed): Canela, GT Sectra, Reckless, Saol

### Modern / confident sans
- **Clash Display** (display, via Fontshare) + **Satoshi** (body, Fontshare)
- **Archivo** or **Archivo Expanded** (display) + **Public Sans** (body)
- **Bricolage Grotesque** (display, characterful) + **Inter Tight** only if you must stay near-default — prefer the above

### Geometric / techno
- **Unbounded** or **Orbitron** (display, use sparingly) + **Space Grotesk** body *(note: Space Grotesk is overused as a default — use it as body support here, not as your go-to display)*
- **Michroma** (display, wide techno) + **Chivo** (body)

### Warm / humanist / organic
- **Fraunces** soft settings (display) + **Work Sans** (body)
- **Hanken Grotesk** (body) + a handwritten accent like **Caveat** for one human touch
- **Instrument Serif** (display, elegant + free) + **Hanken Grotesk** (body)

### Brutalist / raw / technical
- **Space Mono** or **JetBrains Mono** throughout, scale by weight/size
- Oversized **Archivo Black** (display) + mono body

### Luxury / fashion
- **Cormorant** or **Cormorant Garamond** (high-contrast display) + spaced uppercase **Jost** labels
- Premium: Canela, Ogg, Domaine

### Playful / friendly
- **Fredoka** or **Baloo 2** (rounded display) + **Nunito Sans** (body)
- **Sharp**-style rounded grotesque (premium) + rounded body

### Monospace (for code, data, terminal directions)
- **JetBrains Mono**, **IBM Plex Mono**, **Space Mono**, **Geist Mono**

## Loading snippets

**Google Fonts (HTML)** — load only the weights you use:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Newsreader:wght@400;500&display=swap" rel="stylesheet">
```

**Fontshare (Clash Display, Satoshi, etc.)**:
```html
<link href="https://api.fontshare.com/v2/css?f[]=clash-display@600&f[]=satoshi@400,500&display=swap" rel="stylesheet">
```

**Wire into tokens** so the rest of the design stays consistent:
```css
:root {
  --font-display: "Fraunces", Georgia, serif;
  --font-body: "Newsreader", Georgia, serif;
  --step-0: 1rem;
  --step-1: 1.333rem;
  --step-2: 1.777rem;
  --step-3: 2.369rem;
  --step-4: 3.157rem;   /* display */
}
h1 { font-family: var(--font-display); letter-spacing: -0.02em; line-height: 1.05; }
body { font-family: var(--font-body); line-height: 1.55; }
```

For **variable fonts** (Fraunces, Bricolage), exploit the axes — optical size, weight, and stylistic axes are free expressiveness most generic output ignores.
