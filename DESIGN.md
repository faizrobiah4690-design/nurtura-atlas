# DESIGN.md — Nurtura Atlas Living Parenting Curriculum & Atlas

## Visual Identity
- **Carrying Material:** Archival Warm Limestone Paper (`Daylight Paper`) and Quiet Study Charcoal (`Evening Lamp`), inspired by timeless library manuscripts and warm family notebooks.
- **Core Palette (3 Primary Roles + 3 Pillar Inks):**
  - **Daylight Paper (`:root`):**
    - `--bg-canvas`: `#F6F3EC`
    - `--bg-elevated`: `#FDFBF7`
    - `--bg-recess`: `#EDE8DC`
    - `--border-hairline`: `#DDD6C7`
    - `--border-strong`: `#C5BCA8`
    - `--ink-primary`: `#1A211E`
    - `--ink-secondary`: `#434D48`
    - `--ink-muted`: `#5C6661`
    - `--accent-primary`: `#A63F1E`
    - `--accent-soft`: `#F3E5DE`
  - **Evening Lamp (`[data-theme="evening"]`):**
    - `--bg-canvas`: `#151816`
    - `--bg-elevated`: `#1D211E`
    - `--bg-recess`: `#242925`
    - `--border-hairline`: `#2F3631`
    - `--border-strong`: `#434D46`
    - `--ink-primary`: `#EDE9E0`
    - `--ink-secondary`: `#C4BEB2`
    - `--ink-muted`: `#9A9589`
    - `--accent-primary`: `#E07A56`
    - `--accent-soft`: `#2D211C`
  - **Semantic Pillar Inks:**
    - Science (`--pillar-science`): `#244C60` (Daylight) / `#7CB2CC` (Evening)
    - Practice (`--pillar-practice`): `#8C511F` (Daylight) / `#D9A16C` (Evening)
    - Islamic (`--pillar-islamic`): `#1E5A47` (Daylight) / `#6EB89F` (Evening)

## Typography
- **Display Serif:** `Newsreader Variable` (`--font-display`) for headings, book titles, and aphorisms.
- **Body & UI Sans:** `Plus Jakarta Sans Variable` (`--font-sans`) for controls, summaries, and long-form guidance, with `tabular-nums` on book numbers and counts.
- **Arabic Script:** `Amiri` (`--font-arabic`) strictly for Arabic terms (`lang="ar" dir="rtl"`).
- **Scale & Measure:** Prose measure constrained to `65ch` to `72ch`. Zero `<13px` text above the fold. Headings use `min-width: 0; overflow-wrap: break-word; text-wrap: balance;`.

## Layout & Anti-Slop Rules
- **Single-Column Editorial Utility:** Top sticky navigation bar with 8 workspace views (Atlas, Start Here, Studio, Age Compass, Playbooks, 50 Books, Parents, Convergence), Family Profile Personalize button, global `Ctrl+K` search trigger, bilingual `EN | BM` toggle, `Daylight | Evening` theme switch, and `Family Field Notes` drawer trigger, plus a sticky bottom `AudioPlayerBar` when listening.
- **Multimodal & Interactive Studio:** Real B-roll video hero (`MediaHeroBanner` with Pause/Play and `prefers-reduced-motion` poster fallback), curated editorial photography across pillars, stages, and parent roles, Web Speech audio brief playback, Web Audio breath/soundscape synthesis, and 4 interactive learning labs.
- **No Slop Patterns:**
  - Zero `50/50` split hero, zero bottom KPI strips, zero fake testimonials or stats.
  - Zero decorative pills, badges, chips, or uppercase tracked eyebrow labels.
  - Zero em-dashes (`—`) in UI copy or data strings.
  - Zero `card-in-card` nested borders; rely on hairline rules, recessed surfaces, and generous editorial whitespace.
  - Zero `01/02/03` decorative numbering.
  - Zero raw `#hex` colors inside TSX files; all color values route through CSS custom properties.
  - `html, body { overflow-x: clip; }` (no `100vw`, no `overflow-x: hidden`), `minmax(0, 1fr)` grid tracks.
- **Motion & Accessibility:**
  - Transitions limited to `transform`, `opacity`, `color`, and `border-color` (never `transition: all`).
  - Instant `:focus-visible` outline (`2px solid var(--accent-primary)`), `prefers-reduced-motion: reduce` support, WCAG AA `>= 4.5:1` contrast in both Daylight and Evening themes.
