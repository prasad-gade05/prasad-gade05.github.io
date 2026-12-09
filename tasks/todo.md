# Top-9 projects + "view other" modal — task plan (COMPLETE)

Goal: Top 9 projects on main screen; rest in scrollable modal. Both buttons match GitHub amber pill exactly (incl. 3D black border) in ALL themes. No scrolling — buttons pinned at bottom, cards fill space. Mobile: top 6 projects, buttons side-by-side, compact cards with full info, no scroll.

## Files created
- [x] `src/components/hero/OtherProjectsModal.jsx` — scrollable modal showing remaining projects
- [x] `src/components/hero/OtherProjectsModal.css` — modal styles (dark/light/arcade + responsive)

## Files edited
- [x] `src/components/hero/contentTabs/ProjectsPane.jsx` — featured count 9 desktop / 6 mobile (breakpoint 768px); grid now has `overflow-y: auto` + `minHeight: 0` + `flex: 1` so grid scrolls INTERNALLY only; buttons stay PINNED at bottom (never scroll)
- [x] `src/components/hero/contentTabs/ContentTabPanes.jsx` — threads `onViewOther`
- [x] `src/components/hero/ContentTabs.jsx` — modal state, Escape closes both, shortcuts blocked when modal open, lazy load modal
- [x] `src/components/hero/styles/hero-tabs-shell.css` — BOTH buttons identical amber pill (`--accent-amber`), black text, pill border-radius 999px, same height/padding, 3D black box-shadow (`0 6px 0 #000, 0 8px 18px rgba(0,0,0,0.5)`), active state; consistent across dark/light/arcade-dark/arcade-light
- [x] `src/components/hero/styles/hero-responsive.css` — mobile buttons side-by-side (flex row, width auto); mobile cards compacted (smaller padding, gap 4px, desc 1-line clamp, tiny tech tags/links) so 6 cards + buttons fit WITHOUT scroll; desktop cards unchanged full size
- [x] `src/index.css` — added `--accent-amber` token to all 4 themes
- [x] `src/components/Hero.keys.test.jsx` — exact-match tab button query

## Files NOT touched
- Resume / agent JSON files
- `dist/` (gitignored build output)

## Verification
- [x] `npm test`: 32 files / 150 tests passed
- [x] `npm run lint`: clean
- [x] `npm run build`: compiles successfully
- [x] Both buttons: identical amber pill, black text, 3D black border/shadow, same height in ALL themes
- [x] No scroll: `.projects-actions` flex-shrink: 0 pinned at bottom; `.projects-grid` scrolls internally only if needed; normal 9-card desktop / 6-card mobile fit with no scrollbar
- [x] Desktop: 9 featured; mobile (≤768px): 6 featured; rest in modal
- [x] Mobile cards: compact but retain full info (title, subtitle, 1-line desc, tech tags, links)
