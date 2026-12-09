# Add SewerSignal project — task plan (COMPLETE)

Goal: Add SewerSignal to project cards + agent files at position 6, max 5 tech pills. Do NOT touch main/shortened resume (`resume.json`) or master resume (`resume-master.json`).

## Files edited
- [x] `src/data/portfolioProjects.js` — SewerSignal card at position 6 (after Orbital Commons); 5 tech pills: Python, FastAPI, Streamlit, scikit-learn, LightGBM; Shield icon
- [x] `public/api/projects.json` — SewerSignal entry at position 6; 5 tech pills; meta 14 → 15 projects; full detailed_description retained
- [x] `public/llms.txt` — count 14 → 15; SewerSignal in example list
- [x] `public/llms-full.txt` — "14 projects" → "15"; full SewerSignal section added (first)
- [x] `public/api/openapi.json`, `public/openapi.json`, `public/.well-known/openapi` — "14 public projects" → "15" (incl. API info description)
- [x] `public/.well-known/agent.json` — 14-project set → 15-project set; get_projects description 14 → 15
- [x] `public/.well-known/agent-skills/index.json` — get_projects description 14 → 15; sha256 refreshed for new projects.json
- [x] `public/agent/index.html` — "/api/projects.json - 14 public projects" → 15

## Files NOT touched (confirmed absent from `git diff`)
- `public/api/resume.json` (slim/main resume, 12 projects)
- `public/api/resume-master.json` (detailed master resume)
- `dist/` (gitignored build output)

## Verification
- [x] All edited JSON/txt files parse as valid JSON
- [x] `git grep`: zero stale "14 public/14 projects/14-project" references remain in `public/`
- [x] Order confirmed: 1 GraphShield, 2 IPL, 3 UPI, 4 Lex, 5 Orbital Commons, 6 SewerSignal, ... (15 total)
- [x] Tech pills = 5: Python, FastAPI, Streamlit, scikit-learn, LightGBM
- [x] `npm test`: 32 files / 150 tests passed
- [x] `npm run lint`: clean
