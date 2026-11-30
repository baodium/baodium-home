# Fix pass 1 plan

**Branch:** `fix/pass-1` from `main` (`17fce67`)  
**Worktree:** `/Users/adewaleobadimu/worktrees/baodium-product-labs`  
**Package manager:** npm (`npm run typecheck|lint|copy:lint|test|build|test:e2e`)

---

## F1 — Dark homepage hero with portrait

| | |
|---|---|
| **Files** | `src/styles/tokens.css` (hero tokens); `src/components/home/Hero.tsx`; `content/copy/home.ts`; `src/app/page.tsx` metadata via `src/app/(home)/` or page-level `metadata` / `content/copy/home.ts` + `src/data/site.ts`; restore/crop portrait to `public/images/adewale-obadimu-portrait.jpg` from `public/images/adewale-hero-poster.jpg` (git history); `e2e/home-hero.spec.ts` |
| **Verify** | Screenshots 1440/1024/768/390; `document.title`; axe hero contrast; no canvas/animation |
| **Risk** | Poster is landscape (2752×1536); crop to portrait. Old kinetic hero (roles, particles, traces) must stay deleted |

## F2 — Labs section callouts

| | |
|---|---|
| **Files** | `scripts/capture-larder-workspace.mjs` (new); `public/images/home/larder-workspace.png` + `.json`; `content/copy/home-labs-callouts.ts`; `content/copy/home.ts`; `src/components/home/LabsSection.tsx`; `e2e/home-callouts.spec.ts` |
| **Verify** | Marker centres within 40px of targets; Logs tab + amount_mismatch visible in capture |
| **Risk** | Capture needs running Larder incident in failing state; do not change simulation |

## F3 — Book section

| | |
|---|---|
| **Files** | `src/components/home/BookSection.tsx`; `content/copy/home.ts` |
| **Verify** | Cover once on homepage; two-column chapter list; CTAs |
| **Risk** | Low |

## F4 — About, Link icons, footer

| | |
|---|---|
| **Files** | `src/components/home/AboutSection.tsx`; `src/components/ui/Link.tsx` (+ `Link.test.tsx`); `src/components/site/Footer.tsx`; `e2e/links.spec.ts` |
| **Verify** | Unit tests for Link; Playwright: no external icon on `a[href^="/"]` |
| **Risk** | Host-based external detection must treat relative and same-host as internal |

## F5 — Floating menu button

| | |
|---|---|
| **Files** | Search/remove any leftover fab; ensure `src/components/site/Header.tsx` menu only `<768px`; `e2e/no-floating.spec.ts` |
| **Verify** | No fixed elements except header/open dialogs at 1440; mobile menu open/close + focus return |
| **Risk** | Live “Menu” may be Vercel toolbar; confirm in source. Header already has mobile Menu |

## F6 — Broken book figure

| | |
|---|---|
| **Files** | `src/components/book/reader/BookContents.tsx`; ensure `public/book/figures/ch01_1.png` loads or replace with `public/images/book/chapter-1-service-path.svg`; `e2e/images.spec.ts` |
| **Verify** | No `img` with `complete && naturalWidth===0` across sitemap + lab routes |
| **Risk** | 4-bit colormap PNG may fail in some pipelines → convert or SVG fallback |

## F7 — Chapter labs progress / attribution / modes / copy

| | |
|---|---|
| **Files** | Chapter experience content under `content/experience/`; `src/components/experience/**`; progress helpers; copy in ch01 scenes/json; React Flow attribution CSS; Segmented/mode switcher |
| **Verify** | Tab count = heading total; no bare “React Flow” in flow; `copy:lint` clean on chapter-lab content |
| **Risk** | Do not change simulation engines; only chrome/copy/progress wiring |

## F8 — Lessons

| | |
|---|---|
| **Files** | `content/copy/lessons.ts` / registry lesson records; `src/components/sre/GuidedLessons.tsx`; Vitest overlap test |
| **Verify** | Word overlap ≤ 0.5; every remaining link has `sharedTechnique` |
| **Risk** | Need honest technique mapping; remove wrong links |

## F9 — Labs catalog

| | |
|---|---|
| **Files** | `src/app/labs/page.tsx`; `src/components/labs/other-formats.tsx`; `content/copy/labs.ts`; `content/counts.ts` / coding registry; hero media crop |
| **Verify** | Left edge aligns with header wordmark; no repeated counts |
| **Risk** | Distinct-function count must group Write/Complete/Debug variants |

## F10 — Workspace layout

| | |
|---|---|
| **Files** | `src/components/labs/WorkspaceShell.tsx` (+ CSS); label case; mobile notice |
| **Verify** | Larder header one line at 1440; notice at 390; no sim changes |
| **Risk** | Panel resize persistence; keep engine untouched |

## F11 — Copy linter + CI

| | |
|---|---|
| **Files** | `scripts/copy-lint.mjs` (expand roots + rules); fix all hits; CI already has `copy-lint` job — keep required |
| **Verify** | `npm run copy:lint` exits 0; temporary ban-phrase commit proves CI fail then revert |
| **Risk** | Large rewrite surface in chapter-lab + product copy |

## F12 — Sentence case + fonts

| | |
|---|---|
| **Files** | Book sidebar/TOC; chapter-lab tags; workspace labels; CSS font stacks; `e2e/fonts.spec.ts` |
| **Verify** | Grep `uppercase` only allowed exceptions; fonts test |
| **Risk** | Newsreader limited to book reader + chapter-lab narrative |

## F13 — One Container

| | |
|---|---|
| **Files** | New `src/components/ui/Container.tsx`; Header, Footer, home sections, labs/projects/news/about pages |
| **Verify** | Alignment Playwright on every sitemap route at 1440 and 1024 |
| **Risk** | Full-bleed hero must nest Container inside |

## F14 — Responsive

| | |
|---|---|
| **Files** | Labs table → cards `<768`; overflow/touch fixes; `e2e/responsive.spec.ts`; `artifacts/fix-pass/*` |
| **Verify** | `scrollWidth <= innerWidth` all routes × sizes |
| **Risk** | Time; parallelize screenshots |

---

## Order and commits

`fix(F1)` … `fix(F14)`, then verify suite + PR with section 6 template.

## Out of scope

Lab simulation behaviour; URLs/redirects; robots/sitemap; chapter manuscript prose (except F6 image); Projects/News content beyond F4/F12/F13.
