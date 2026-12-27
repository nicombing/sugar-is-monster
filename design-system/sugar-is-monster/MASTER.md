# Design System Master File — Sugar Is Monster

> **Source of Truth** combining `ui-ux-pro-max` UI/UX patterns & WCAG 2.2 AA rules with `docs/brand-guidelines.md` (v1.0) and `assets/design-tokens.css`.
> Check `design-system/sugar-is-monster/pages/<page>.md` for page-specific overrides before implementing any page.

---

## 1. Visual Style & Aesthetic Direction
- **Primary Style:** Tactile Digital / Deformable UI + Vibrant & Block-Based Cartoon Sticker Aesthetic (`ui-ux-pro-max` `styles.csv` × Brand Guidelines v1.0).
- **Signature Surfaces & Geometry:**
  - Bold cartoon outlines: `3px solid #311832` (`--sim-border-cartoon`) — **never** pure `#000000`.
  - Tactile hard offset shadows: `0 6px 0 #311832` (`--sim-shadow-cartoon`) — squishes to `translateY(4px)` + `0 2px 0 #311832` on press.
  - Radii: `--sim-radius-sm: 10px`, `--sim-radius-md: 18px`, `--sim-radius-lg: 28px`.
- **3-Act Storytelling Surface Shifts:**
  1. **Act 1 — Cute Disguise (Bait):** `#FEFDF9` (Canvas Cream), `#FCEBD1` (Sugar Cream), `#F6B0B0` (Candy Blush), `#DA934B` (Caramel Drip).
  2. **Act 2 — The Unmasking (Reveal):** `#311832` (Deep Plum Ink) & `#6D4467` (Monster Plum) with `#7EC499` (Mint Glow) eye pop & `#E75B62` (Wrapper Coral) alert counters.
  3. **Act 3 — The Smart Swap (Empowerment):** Crisp `#FEFDF9` + `#7EC499` mint freshness.

## 2. Locked Color Tokens (`assets/design-tokens.css`)
| Token | Hex | Usage & Contrast Rule |
| --- | --- | --- |
| `--sim-plum-ink` | `#311832` | Primary text, outlines, dark reveal canvas (`>13:1` AAA on `#FEFDF9`) |
| `--sim-monster-plum` | `#6D4467` | Monster reveal cards, dark surfaces (`>7.5:1` with `#FEFDF9`) |
| `--sim-canvas-cream` | `#FEFDF9` | Default canvas, sticker borders, text on dark |
| `--sim-sugar-cream` | `#FCEBD1` | Soft cards, cute disguise backdrops, callouts |
| `--sim-candy-blush` | `#F6B0B0` | Cute bait accents (always pair with `#311832` text) |
| `--sim-wrapper-coral` | `#E75B62` | Over-limit bars, bold large callouts (`#FEFDF9` text ONLY at `>= 24px` bold) |
| `--sim-wrapper-coral-dark` | `#B93840` | Primary interactive CTA fill (`<24px` white button labels) & small alert text on light (`>= 5.4:1`) |
| `--sim-caramel-drip` | `#DA934B` | Street-drink accents (always pair with `#311832` ink) |
| `--sim-mint-glow` | `#7EC499` | Monster eye glow on dark & safe Smart Swap pills (pair with `#311832` ink) |

## 3. Typography (`next/font/google`)
- **Display & Numeric Counters (`--sim-font-display`):** `Fredoka` (`600`, `700`) with `tabular-nums` for sugar teaspoon counters.
- **Body & Parent Info (`--sim-font-body`):** `Plus Jakarta Sans` (`500`, `600`, `700`, `800`). Long-form parent prose constrained to `max-w-[65ch]`.

## 4. Logo Suite Rules
- **Light surfaces (`>= 160px`):** `public/images/logo/sugar-is-monster-logo-transparent.png`.
- **Dark surfaces (`#311832` / `#6D4467`):** `public/images/logo/sugar-is-monster-logo-dark.png`.
- **Compact (`< 160px` / favicon / mobile avatar):** `public/images/logo/sugar-is-monster-icon-o.png`.
- **Clear space:** Maintain padding `>=` height of the `"IS"` candy badge on all sides.

## 5. Icons, Motion & WCAG 2.2 AA Guardrails
- **Icons:** Phosphor Icons (`@phosphor-icons/react`), consistent `bold`/`duotone` weights. **Zero raw emojis as structural UI icons.** Decorative icons carry `aria-hidden="true"`.
- **Motion:** GSAP (`@gsap/react` `useGSAP`) guarded by `gsap.matchMedia()` for `prefers-reduced-motion: reduce` (render final readable state immediately). Cap grid staggers to `<= 8` items (`back.out(1.4)`).
- **Dragging Movements (WCAG 2.2 AA):** Never make hover/drag the sole unmasking mechanism — always provide a prominent tactile toggle button + full keyboard operation (`Enter`/`Space`).
- **Focus Not Obscured (WCAG 2.2 AA):** Set `scroll-padding-top` to match sticky navbar height and render clear `focus-visible:ring-2 focus-visible:ring-offset-2` indicators (`>= 3:1`).
- **Data Viz Accessibility:** Never encode limit status by color alone — include direct numeric labels (`±40–65 g / 10–16 sdt`), threshold lines, visual patterns/borders, and a concise accessible data table.
- **Brand Guardrails:** 100% Bahasa Indonesia copy (English `Sugar Is Monster` brand/logo only), zero human characters, zero real drink brands, and verbatim Kemenkes RI & WHO general-estimate disclaimer beside sugar figures.
