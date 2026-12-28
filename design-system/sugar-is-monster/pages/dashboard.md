# Page Override: Mission Control Dashboard (`/dashboard`)

> **Inherits from:** `design-system/sugar-is-monster/MASTER.md` and `assets/design-tokens.css`
> **Dials:** `Variance: 6/10` (Balanced/Modern) · `Motion: 4/10` (Restrained, zero bounce on tables) · `Density: 8/10` (Dense/Operations)

## Surface Overrides (Mode Bongkar Dark Operations)
- **Canvas:** `#1E0D1F` (Deepened Plum Ink base) & `#311832` (`--sim-plum-ink`)
- **Elevated Cards:** `#3B1E3E` with `2px solid #6D4467` (`--sim-monster-plum`) border and tight `0 3px 0 #140815` shadow
- **Primary Ink:** `#FEFDF9` (`--sim-canvas-cream`, `>13:1` AAA)
- **Muted Ink:** `#E5D2E0` / `#FCEBD1` (`>8:1` AAA)
- **Status Pairs (never color alone — always icon + label):**
  - Healthy / Live / Up: `#7EC499` (`--sim-mint-glow`) with `#311832` ink on filled chips
  - Caution / Stale / Quota: `#DA934B` (`--sim-caramel-drip`) with `#311832` ink on filled chips
  - Error / Viral Spike / Alert: `#E75B62` / `#B93840` (`--sim-wrapper-coral-dark`) with `#FEFDF9` ink

## Motion & Real-Time Operations Rules (`ui-ux-pro-max`)
- **Zero `back.out` overshoot** on KPI grids, charts, or sortable data tables.
- **Honest Freshness:** Label telemetry `LIVE` ONLY when backed by an active real-time source (`<30s`); show exact elapsed sync time (`Tersinkron X mnt lalu`) or `Tertunda / Stale` (`>15m`) or `Mode Pratinjau` when credentials are not connected.
- **Pause / Resume & Visibility Auto-Pause:** Global Pause/Resume toggle in the sticky command bar; automatically pause background polling when `document.visibilityState === 'hidden'`.
- **Chart Accessibility:** Multi-series charts use distinct stroke dash arrays (`solid`, `dashed`, `dotted`, `long-dash`), direct legend labels, keyboard-accessible tooltips, and a visible **"Lihat Tabel Data"** fallback toggle.
- **Live Announcements:** One atomic `role="status" aria-atomic="true"` announcer for sync completions; `role="alert"` for connection or sync failures.
