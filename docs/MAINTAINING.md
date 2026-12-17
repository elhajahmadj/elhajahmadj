# Maintaining this profile (and the resume)

Handoff notes so any session can pick this up cold.

## GitHub profile README (`elhajahmadj/elhajahmadj`)

Local clone: `C:\Users\MSI\elhajahmadj` (git user is set per-repo to `elhajahmadj` + noreply email).

| Piece | Source | How to change |
|---|---|---|
| Header banner (wave + name, links to ahmadelhaj.dev) | `scripts/generate-svgs.mjs` → `assets/header.svg` | edit `header()`, then `node scripts/generate-svgs.mjs` |
| `profile.spec.ts` terminal run (dark/light) | `scripts/generate-svgs.mjs` → `assets/terminal-*.svg` | `STEP` = seconds between test lines (currently **1.6**). Plays **once** (SMIL `set`/`fill="freeze"`, no loop). Test list is the `tests` array. |
| Section dividers | `scripts/generate-svgs.mjs` → `assets/divider.svg` | **static** gradient line (animation removed on purpose) |
| Regression snake (eats graph, leaves **AE**) | `scripts/snake-ae.mjs`, run by `.github/workflows/snake.yml` → `output` branch (`snake.svg`, `snake-dark.svg`) | `STEP` = seconds per cell (currently **0.07**, ~31s loop), `HOLD` = seconds AE stays, `GLYPHS`/`word` = letters. Runs on push, every 12h, and manual dispatch. Local test: `GITHUB_TOKEN=$(gh auth token) node scripts/snake-ae.mjs elhajahmadj /tmp/snk` |
| Old Platane/snk snake (rollback) | `.github/workflows/snake-snk.yml.disabled` | delete `snake.yml`, rename this file to `snake.yml`, push |
| Telemetry cards | README (`## 📈 Telemetry`) | streak card uses `card_width=425&card_height=250&background=1A1B27` so it matches the 340×200 tokyonight stats card (same 1.7 ratio, same bg) |

Removed on request (don't re-add): typing/rotating text under the header, followers + profile-views badges, `toBeHired` line, animated divider glow, snake subtitle text.

Workflow: edit → `node scripts/generate-svgs.mjs` → commit → push. GitHub caches images via camo; hard-refresh after a few minutes to see changes.
Verification used: Playwright (`/tmp/pw`, system Chrome) screenshots of the SVGs and of github.com/elhajahmadj.

Known gap: GitHub profile **Website** field — set it at github.com/settings/profile (the `gh` token lacks the `user` scope).

## Resume

(`scripts/resume-pdf.js` is a copy of the `/tmp/pw/pdf.js` renderer, in case `/tmp` is wiped; it needs `npm i playwright` in the folder you run it from. Usage: `node resume-pdf.js <out.pdf>`.)

Folder: `D:\Downloads\AhmadWebsite\resume-source\`

- `resume.html` — source of truth (print layout, 2 Letter pages).
- `AhmadResume.html` — same resume for the website, dark screen backdrop + **Download Resume** button → `https://ahmadelhaj.dev/Ahmad_Elhaj_Resume.pdf` (native download on same origin incl. `www.`; blob fetch / navigate fallback elsewhere). Hidden in print.
- `Ahmad Elhaj Resume.pdf` / `Ahmad_Elhaj_Resume.pdf` — rendered PDFs (identical). Upload `Ahmad_Elhaj_Resume.pdf` + `badges/` to the site so the button serves the current version.
- `badges/` — EdChart SME badge PNGs used by both HTML files.
- Original untouched: `D:\Downloads\AhmadWebsite\Ahmad E Resume updated.pdf`; copy of new PDF also at `D:\Downloads\AhmadWebsite\Ahmad Elhaj Resume.pdf`.

**Edit rule:** apply every content change to BOTH `resume.html` and `AhmadResume.html`, then regenerate the PDF:

```bash
cd /tmp/pw && node pdf.js "D:/Downloads/AhmadWebsite/resume-source/Ahmad Elhaj Resume.pdf"
cd D:/Downloads/AhmadWebsite/resume-source && cp "Ahmad Elhaj Resume.pdf" Ahmad_Elhaj_Resume.pdf && cp "Ahmad Elhaj Resume.pdf" ../
```

`pdf.js` (Playwright + system Chrome) prints `[main.scrollHeight, main.clientHeight, aside...]` per page — scroll must equal client (no overflow) and the PDF must stay **2 pages**.

Content rules from the user: no first person ("Used coding agents…", not "I use…"); no XCUITest/Swift; website shown as `www.AhmadElhaj.dev`; LinkedIn `linkedin.com/in/ahmad-elhaj-449235319`; no `profile.spec.ts` block on the resume; open-source projects show a GitHub-logo link `/elhajahmadj/<repo>`; section title "Open-source (GitHub) & deployed projects"; Offline Emergency Library shown as ★ 200+.
