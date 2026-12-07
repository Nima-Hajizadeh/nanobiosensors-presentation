# DESIGN_RULES.md — Nanobiosensors Scientific Presentation

This file is the persistent design, layout, and QA contract for all 21 slides in the Nanobiosensors 40-minute web presentation.

---

## 1. Visual Identity: Luminous Silica (`src/styles/tokens.css`)
All slides MUST consume CSS custom properties from `src/styles/tokens.css` rather than hardcoding mismatched colors:

- `--bg-canvas`: `#FAFAFD`
- `--bg-surface`: `rgba(255, 255, 255, 0.84)`
- `--bg-elevated`: `#EEF2FF`
- `--border-subtle`: `#DDD6FE`
- `--text-primary`: `#1E1B4B`
- `--text-secondary`: `#4B5563`
- `--accent-primary`: `#4338CA` (Deep Indigo)
- `--accent-secondary`: `#0D9488` (Vibrant Teal)
- `--accent-danger`: `#D97706` (Amber Warning / Bottleneck)
- `--accent-success`: `#0D9488`
- `--font-display`: `'Plus Jakarta Sans', system-ui, sans-serif`
- `--font-body`: `'Inter', system-ui, sans-serif`
- `--font-mono`: `'JetBrains Mono', monospace`
- `--bg-pattern`: Dual radial luminous wash (indigo + teal)
- `--surface-backdrop`: `blur(10px)`
- `--card-shadow`: `0 6px 24px -6px rgba(67, 56, 202, 0.09)`
- `--danger-soft`: `rgba(217, 119, 6, 0.09)`
- `--font-persian`: `'Vazirmatn', system-ui, sans-serif` (ONLY inside `SpeakerNotesDrawer.jsx`)

---

## 2. Zero-Scroll Viewport Contract
- Every slide renders inside `SlideShell` (`100vw × 100vh`, `overflow: hidden`).
- Slides MUST fit cleanly at both **`1440×900`** and **`1280×720`** with:
  - Zero vertical or horizontal scrollbars.
  - Zero clipped text, cut-off cards, or overlapping badges.
  - Generous breathing room and clear visual hierarchy.

---

## 3. Minimalist Content & Typography Rules
- **Slide Language:** 100% English on stage. Persian (`notesFa`) lives strictly inside `src/data/deckConfig.js` and `SpeakerNotesDrawer.jsx` (press `N`).
- **Word Density:** Target **30–45 words per slide** (high signal, concise phrases, zero dense paragraphs).
- **Fonts:**
  - Display titles & section headers → `.font-display` (`Plus Jakarta Sans`)
  - Body text & labels → `.font-body` (`Inter`)
  - Quantitative readouts (`LoD`, wavelengths, Debye lengths, timers) → `.font-mono-sci` (`JetBrains Mono`)

---

## 4. Modular Slide Architecture
- Every slide lives in its own isolated file under `src/slides/SlideXX_Topic.jsx` and is registered in `src/slides/index.js`.
- Standalone interactive physics/data simulations live under `src/simulations/` and import cleanly into their target slide.
- Shared primitives to reuse across all slides:
  - `GlassCard` (`standard` and `alert` variants)
  - `MetricBadge` (`primary`, `secondary`, `danger` tones)
  - `ImageHUD` (real micrographs in `public/assets/images/` with lightbox zoom and graceful fallback)
  - `src/utils/motion.js` (`slideVariants`, `staggerContainer`, `fadeUpItem`, `springPop`, `pulseGlow`)

---

## 5. Interaction Safety Rules
- Any interactive button, toggle, range slider, or clickable timeline card inside a slide MUST prevent accidental slide advancement:
  - Call `e.stopPropagation()` on click handlers where needed.
  - Keep `Space` / `ArrowRight` / `ArrowLeft` ignored when focus is on `<button>`, `<input>`, `<select>`, `<textarea>`, or `[role="slider"]`.

---

## 6. Strict Continuous Visual & Animation QA Mandate (Every Slide Batch)
After EVERY build or edit, before finishing, you MUST run headless Chrome (`playwright-core`) against the live Vite dev server and capture & visually inspect multiple screenshots across **BOTH `1440×900` AND `1280×720`**:
1. **Multi-State & Mid-Animation Coverage:** Capture and inspect idle states, **mid-animation frames** (particles in motion, active sweeps, transitioning bars), post-animation settled states, and **every interactive button, toggle, tab, and clickable chart element**.
2. **Zero-Scroll & Zero-Clipping Verification:** Verify programmatically (`scrollHeight <= innerHeight`, `scrollWidth <= innerWidth`, `main.scrollHeight <= main.clientHeight`) and visually that zero scrollbars, cut-off cards, or overlapping labels exist at either resolution.
3. **Contrast & Animation Smoothness:** Verify WCAG AA+ contrast for all text, mono readouts, and axis ticks against Luminous Silica surfaces, with zero stuck SVG strokes, ghosting, or layout flicker.
4. **Interaction Safety:** Confirm clicking any control or pressing `Space` while focused on interactive controls NEVER advances the active slide.
5. **Fix-and-Reverify Loop:** Fix every misalignment, overlap, clipping, contrast, or animation jitter detected, re-screenshot the affected states to confirm perfection, and run `npm run build` after the final edit.
