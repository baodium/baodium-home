# Phase 9 hardening review

**Date:** 2026-11-30 (America/Chicago)  
**Commit:** `17fce67fb5f9dd210f7c0d9c9447d791392b4121` (`main` / PR #73 tip)  
**Branch:** `rebuild/9-hardening`  
**Scope:** Review only — no product/UI fixes in this PR.  
**Environments:** Playwright Chromium (default), Firefox 1555, WebKit 2370 (Safari engine); Lighthouse CI mobile simulated (390×844); axe-core via `@axe-core/playwright`.  
**Host under test:** `http://127.0.0.1:3000` production build (`npm run build && npm run start`). Canonical host documented as `baodium.com` (brief §3.1 / G1).

### Capture policy

| Width | Height | Notes |
|---|---|---|
| 390 | 844 | Core mobile convention |
| 768 | 900 | Tablet |
| 1024 | 900 | Workspace threshold (brief §4.3) |
| 1440 | 900 | Core desktop convention |
| 1920 | 900 | Wide |

Screenshots are **viewport** (not full-page) PNGs for all **114** sitemap public routes × 5 widths = **570** files under `artifacts/phase-9/screenshots/review-<slug>-<width>.png`. Index: `artifacts/phase-9/screenshot-index.json`. Routes list: `artifacts/phase-9/routes.json` (excludes `/dev/*`).

### Gate command summary

```text
npm run typecheck     PASS
npm run lint          PASS (0 errors, 63 warnings — non-null assertions / implied-eval legacy)
npm run copy:lint     PASS — copy-lint: clean
npm test              PASS — 7 files / 30 tests (incl. product-labs characterization)
npm run build         PASS — 143 static pages
npm run test:e2e      PASS — Chromium 573/573 (~7.5m) with PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000
```

Raw dumps: `artifacts/phase-9/{typecheck,lint,copy-lint,vitest,build,e2e-chromium,lhci,gates-summary}.txt`.

---

## Findings index (severity-ranked)

| ID | Severity | Summary |
|---|---|---|
| F1 | **Blocker** | First-load JS exceeds budgets on every Lighthouse-sampled route (content ≤130 KB / workspace ≤300 KB gzip) |
| F2 | **Blocker** | axe serious/critical on 71/114 routes (mostly `color-contrast`, also `target-size`, `list`, `scrollable-region-focusable`) |
| F3 | **Blocker** | Firefox e2e: 13 failures including Larder checkout solve-path and Deploy “Release … is live” |
| F4 | **Blocker** | `/book/figures/*` static assets 404 — `/book/:slug*` rewrite swallows public files |
| F16 | **Major** | WebKit e2e: 5 failures (Python coding runner, clipboard permission, resilience RSC “access control”) — solve-paths passed |
| F5 | **Major** | Keyboard: focus resets to `BODY` after client navigations (Labs → incident) and after Pay |
| F6 | **Major** | Header “Book” still links to `/system-design` (legacy); active-state also keys off `/system-design` |
| F7 | **Major** | `/play` labeled “Book labs” — collides with format name reserved for `/labs/book` (10-writing / §3.2) |
| F8 | **Major** | User-visible `hands-on` wording remains in `Projects.tsx` and coding-course copy |
| F9 | **Major** | Banned decoration remnants: `backdrop-blur` glass on book chrome; `AmbientField` node/link field |
| F10 | **Major** | Lesson step tabs fail WCAG target-size (≈7–18 px controls) |
| F11 | **Major** | CodeMirror / drill theme color-contrast below 4.5:1 on exercises and lessons |
| F12 | **Minor** | Playwright config has no named Firefox/WebKit projects (review used ad-hoc configs) |
| F13 | **Minor** | Anthropomorphic leftover phrasing in play/book-lab cards (“acquire wait is the line that…”) |
| F14 | **Minor** | Raw hex / arbitrary `text-[…]` sizes still dense in play/experience components (tokens gap) |
| F15 | **Minor** | Product index routes `/sre-labs/{larder,northlight,porch}` remain public without rename (sitemap intentional leftover) |

Each finding below cites evidence and the expected fix for a later Sonnet pass. **Do not fix in this PR.**

---

## 1. Responsive screenshots + layout problems

**Artifacts:** `artifacts/phase-9/screenshots/` (570 files), cited samples in `artifacts/phase-9/cited/`.  
**Automated layout dump:** `artifacts/phase-9/layout-summary.json` — the “main underlaps sticky header” rows are **false positives** (`#main` is a sibling of site `Header`; visual clearance is correct in screenshots). Discounted from the ranked list.

### Marketing

| Route | Layout problems |
|---|---|
| `/` | No layout break at 390–1920. Brand + hero + CTAs read clearly. See `review-home-390.png`, `review-home-1440.png`. |
| `/about`, `/news`, `/projects` | No major layout breaks observed in viewport captures. |
| `/labs` | Table ≥ `md` (768); cards below (`incidents-catalog.tsx` `md:hidden` / `hidden md:block`) — matches brief §4.2. At 1024+, `PageHeader` two-column + media is tight but readable (`review-labs-1024.png`). |
| `/play` | Hub renders; IA/copy collision with Book labs (see F7). Broken chapter figure appears in card media (same root cause as F4). `review-play-1440.png`. |

### Practice / book

| Route class | Layout problems |
|---|---|
| `/book`, `/book/*` | Reader chrome OK on mobile; **broken chapter figure** on Chapter 1 (`review-book__chapter-1-390.png`) — F4. |
| `/labs/lessons`, `/labs/exercises`, `/labs/book`, `/labs/local` | Hubs OK. Lesson/exercise workspaces inherit contrast/target-size issues (F10–F11). |
| `/labs/incidents/*` | ≥1440 three-pane shell OK (`review-labs__incidents__larder__checkout-errors-1440.png`). &lt;1024 shows brief + “needs a wider screen” + mailto only — **correct** per brief §4.3 (`…-390.png`). Not filed as a bug. |

### Representative layout notes (non-blocker)

- Header height measured **56 px** across sampled routes — matches 20-design.mdc.
- No floating “Open menu” control (G5–G6).
- No horizontal page scroll flagged by harness on captured viewports.
- Workspace below 1024 intentionally omits three panes — do not “fix” by restoring panes.

---

## 2. axe results per route

**Method:** Full axe WCAG 2 A/AA + 2.1/2.2 AA (color-contrast **enabled**) at 1440×900 per sitemap route.  
**Dumps:** `artifacts/phase-9/axe/<slug>.json`, summary `artifacts/phase-9/axe-summary.json`.

| Metric | Value |
|---|---|
| Routes scanned | 114 |
| Routes with serious/critical | **71** |
| Clean routes | 43 |

### Serious/critical by rule

| Rule | Routes hit | Notes |
|---|---|---|
| `color-contrast` | 68 | Hint text `#6e7a74` on `#f6f8f7` (4.18:1); CodeMirror token colors (e.g. `#c678dd` on `#2b313d`, 4.43:1); play/drill muted text |
| `target-size` | 15 | Lesson/book-lab step tab buttons ~7–18 px (WCAG 2.2 AA 24×24) — sample `axe/labs__lessons__slo.json` |
| `list` | 3 | `/labs/book/chapter-{2,7,12}` |
| `scrollable-region-focusable` | 2 | `/labs/incidents/larder/double-charge`, `/labs/incidents/northlight/resume` |

Marketing hubs `/`, `/about`, `/news`, `/projects`, `/labs` were clean in this pass. Failures concentrate on lessons, exercises (editor themes), play, book labs, and some incident panes.

**Gate expectation (00-baodium-core):** zero serious/critical — **currently fails** → F2.

---

## 3. Lighthouse mobile vs budgets (brief §6)

**Config used:** `artifacts/phase-9/lighthouserc.cjs` (mobile form factor, 390×844, simulated throttling). Server already on :3000.  
**Reports:** `artifacts/phase-9/lighthouse/`, table `artifacts/phase-9/lighthouse-summary.json`.  
**Note:** Repo `lighthouserc.cjs` asserts LCP/CLS/TBT only (not JS byte budget); review measured script transfer via `resource-summary`.

| Route | Class | LCP ms | CLS | TBT ms | JS KB (transfer) | Budget JS | Result |
|---|---|---|---|---|---|---|---|
| `/` | content | 742 | 0 | 0 | 508 | 130 | **JS fail** |
| `/about` | content | 651 | 0 | 0 | 160 | 130 | **JS fail** |
| `/news` | content | 645 | 0 | 0 | 231 | 130 | **JS fail** |
| `/projects` | content | 712 | 0 | 0 | 154 | 130 | **JS fail** |
| `/labs` | content | 747 | 0 | 0 | 460 | 130 | **JS fail** |
| `/book` | content | 822 | 0 | 0 | 467 | 130 | **JS fail** |
| `/labs/lessons` | content | 725 | 0 | 0 | 546 | 130 | **JS fail** |
| `/labs/exercises` | content | 761 | 0 | 0 | 202 | 130 | **JS fail** |
| `/labs/book` | content | 730 | 0 | 0 | 439 | 130 | **JS fail** |
| `/labs/local` | content | 721 | 0 | 0 | 206 | 130 | **JS fail** |
| `/play` | content | 801 | 0 | 0 | 373 | 130 | **JS fail** |
| `/sre-labs/observability` | content | 713 | 0 | 0 | 206 | 130 | **JS fail** |
| `/labs/lessons/slo` | content | 796 | 0 | 0 | 270 | 130 | **JS fail** |
| `/book/chapter-1` | workspace-ish | 862 | 0 | 0 | 467 | 300 | **JS fail** |
| `/labs/book/chapter-1` | workspace | 888 | 0 | 0 | 363 | 300 | **JS fail** |
| `/labs/exercises/status-counts` | workspace | 711 | 0 | 0 | 482 | 300 | **JS fail** |
| `/labs/incidents/larder/checkout-errors` | workspace | 940 | 0.002 | 0 | 437 | 300 | **JS fail** |
| `/labs/incidents/northlight/stalls` | workspace | 1044 | 0.001 | 54 | 437 | 300 | **JS fail** |
| `/labs/incidents/porch/signin` | workspace | 925 | 0.002 | 0 | 437 | 300 | **JS fail** |
| `/play/slo-watch` | workspace | 822 | 0 | 0 | 373 | 300 | **JS fail** |

LCP ≤ 2.0 s, CLS ≤ 0.05, TBT ≤ 150 ms: **all sampled routes pass**.  
First-load JS: **0/20 pass** → F1. Editor/charts/React Flow do not appear sufficiently deferred on first load for workspace routes.

---

## 4. copy-lint output

```text
> baodium@0.1.0 copy:lint
> node scripts/copy-lint.mjs

copy-lint: clean
```

Full log: `artifacts/phase-9/copy-lint.txt`.  
No remaining `[verify:` markers tripped the linter. Manual wording slips the linter does not cover are listed in §7 / F7–F8–F13.

---

## 5. Keyboard-only walkthrough (home → labs → Larder checkout)

**Dump:** `artifacts/phase-9/keyboard-walkthrough.json` (Playwright-assisted keyboard path at 1440×900).

| Step | Result |
|---|---|
| Tab from home | Skip link → Book — focus visible |
| Enter on Labs nav | Arrives `/labs` but **focus → BODY** (F5) |
| Focus incident link “Checkout fails for some carts” | OK |
| Enter → workspace | **focus → BODY** again (F5) |
| Tab through shell | Restart, Focus, Keyboard shortcuts, Hints, resize handle reachable |
| `?` shortcut dialog | Opens; Escape closes (focus landed on “Reload the page” afterward — odd but recoverable) |
| Cart → Check out → Pay $29.24 | Reachable by keyboard; after Pay decline **focus → BODY** (F5) |
| Code tab + Ctrl+Enter | Code tab focused; run-tests shortcut did not move focus to results |

Solve path was **not** completed keyboard-only in this pass (stopped after reproduce + Code tab). Chromium mouse/automation solve-path e2e passes; keyboard focus restoration after navigation/dialogs is the gap.

---

## 6. Safari (WebKit) and Firefox e2e

Playwright repo config has **no** named browser projects (Desktop Chrome only via `use`). Review ran:

```bash
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 \
  npx playwright test -c artifacts/phase-9/playwright.firefox.config.ts
PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 \
  npx playwright test -c artifacts/phase-9/playwright.webkit.config.ts
```

### Chromium (baseline)

`npm run test:e2e` → **573 passed**.

### Firefox

**560 passed, 13 failed** (~17.6m). Log: `artifacts/phase-9/e2e-firefox/run.txt`, JSON `results.json`, failures under `artifacts/phase-9/e2e-firefox/test-results/`.

| Failure | Error (short) |
|---|---|
| `labs-coding` Python execute / runtime recover (2) | Locator not visible (timeout) |
| `observability-course` mobile copy | `grantPermissions: Unknown permission: clipboard-read` |
| `solve-path` larder/checkout-errors, slow-checkout, double-charge | `Release .* is live` not visible after Deploy |
| `solve-path` northlight/stalls, resume; porch/missing-posts | Same Deploy / visibility class |
| `product-labs` Larder pricing, double-charge; Porch missing-posts; Northlight resume | Same Deploy wait |

→ F3 Blocker. Chromium passes the same specs.

### WebKit (Safari engine)

**568 passed, 5 failed** (~23.1m). Log: `artifacts/phase-9/e2e-webkit/run.txt`, JSON `results.json`, failures under `artifacts/phase-9/e2e-webkit/test-results/`.

| Failure | Error (short) |
|---|---|
| `labs-coding` Python execute / runtime recover (2) | Locator not visible (timeout) — also red on Firefox |
| `observability-course` mobile copy | `grantPermissions: Unknown permission: clipboard-write` |
| `resilience` storage blocked / invalid prefs (2) | Console: RSC fetches “due to access control checks” |

Phase 6 / product-labs **solve-paths passed** on WebKit (contrast F3). Remaining failures → F16.

---

## 7. Banned decoration or wording that slipped through

Scans: `artifacts/phase-9/scans/{banned-wording,decoration-keywords,arbitrary-values,raw-hex,fonts,punctuation-tics,dual-host,numbered-deco}.txt`.

### Wording

| Hit | Evidence | Rule |
|---|---|---|
| `hands-on` | `src/components/Projects.tsx:54`, `src/lib/learning/coding-course.ts:166-168` | 10-writing banned vague adjectives |
| `/play` titled / breadcrumbed **Book labs** | `src/app/play/page.tsx`, `PlayHub.tsx` | Format names: Book labs = `/labs/book` only (§3.2) |
| Anthropomorphic telemetry line | Play hub card copy (“acquire wait is the line that…”) visible in `review-play-1440.png` | 10-writing anthropomorphism |

`copy:lint` did not fail — these need rule coverage or content moves.

### Decoration

| Hit | Evidence | Rule |
|---|---|---|
| `backdrop-blur` glass | `BookSidebar.tsx`, `BookEdgeCues.tsx`, `BookSearch.tsx` | 20-design “Do not draw” glassmorphism |
| Ambient node/link field | `src/components/motion/AmbientField.tsx` | Particles / node-and-wire decoration |
| Arbitrary `text-[0.xxrem]` / non-token colors | Widespread under `src/components/play/**` | 00-core / 20-design tokens only |
| Decorative chapter eyebrow `01 CHAPTER 1` | Book reader (`review-book__chapter-1-390.png`) | Borderline — ordered chapter label; confirm against “01/02/03 decoration” rule |

Fonts sampled on home/labs: Geist / Geist Mono only — **pass** G3.

Dual-host strings outside redirect/middleware modules: **none** in scan. Nav still **points at** legacy `/system-design` (F6).

---

## Finding details (fix hints for later chat)

### F1 — Blocker — JS budgets

- **Evidence:** `artifacts/phase-9/lighthouse-summary.json`; home 508 KB script transfer vs 130 KB.  
- **Rule:** Brief §6; 00-baodium-core Lighthouse budgets.  
- **Expected fix:** Split/defer client islands; lazy editor, charts, React Flow; trim shared layout JS on content routes; re-run LHCI and meet budgets. Wire JS byte assertion into `lighthouserc.cjs`.

### F2 — Blocker — axe serious/critical

- **Evidence:** `artifacts/phase-9/axe-summary.json` (71 routes).  
- **Rule:** WCAG 2.2 AA; 00-baodium-core axe gate.  
- **Expected fix:** Raise muted/hint contrast to ≥4.5:1; enlarge step tabs to ≥24×24; fix list markup; make scrollable regions focusable or remove scroll trap. Re-axe every route.

### F3 — Blocker — Firefox e2e red

- **Evidence:** `artifacts/phase-9/e2e-firefox/run.txt`; failure screenshots under `e2e-firefox/test-results/`. Deploy confirmation `Release .* is live` never appears in Firefox.  
- **Rule:** PHASE_PROMPTS Phase 9 §6; solve-path e2e.  
- **Expected fix:** Diagnose Firefox Deploy pipeline UI/update; fix product code or test sync; add Firefox (+ WebKit) projects to `playwright.config.ts`; re-run until green.

### F4 — Blocker — book figures 404

- **Evidence:** File exists at `public/book/figures/ch01_1.png` but `GET /book/figures/ch01_1.png` → 404; `/system-design/figures/...` 308 → `/book/figures/...`. Rewrite ` /book/:slug* → /system-design/:slug*` in `src/lib/redirects.ts` captures static assets. Screenshot `review-book__chapter-1-390.png` shows broken image icon + alt text.  
- **Rule:** Brief book reader; real product images (20-design).  
- **Expected fix:** Exclude `figures` (and other public book assets) from the rewrite, or serve figures under a path outside `/book/:slug*`, then verify image loads in reader + play cards.

### F16 — Major — WebKit e2e not fully green

- **Evidence:** `artifacts/phase-9/e2e-webkit/run.txt` — 568 passed, 5 failed; solve-paths green.  
- **Rule:** PHASE_PROMPTS Phase 9 Safari/WebKit e2e.  
- **Expected fix:** Align clipboard permission usage with WebKit; filter RSC “access control” noise in resilience specs or fix prefetch; share Python runner fix with F3.

### F5 — Major — focus lost on navigation

- **Evidence:** `keyboard-walkthrough.json` steps `arrived-labs`, `incident-loaded`, `after-pay`.  
- **Rule:** 00-baodium-core Accessibility — every control reachable; visible focus.  
- **Expected fix:** Move focus to `h1` or main on route change; restore focus to dialog trigger / next control after Pay alert.

### F6 — Major — legacy Book href

- **Evidence:** `src/components/site/Header.tsx` `href: "/system-design"`; active segment still matches `/system-design`. Firefox error context shows Book → `/system-design`.  
- **Rule:** Brief §3.1 single host/path; canonical `/book`.  
- **Expected fix:** Point nav (and active-state matcher) at `/book` (and `/labs/...` destinations) directly.

### F7 — Major — Play branded as Book labs

- **Evidence:** `src/app/play/page.tsx` metadata title “Book labs”; `PlayHub` eyebrow/breadcrumb “Book labs”.  
- **Rule:** 10-writing consistent vocabulary — five format names.  
- **Expected fix:** Rename play surface to a non-colliding label (or merge under `/labs/book` per IA) and update metadata.

### F8 — Major — `hands-on` copy

- **Evidence:** `Projects.tsx:54`; `coding-course.ts:166-168`.  
- **Rule:** 10-writing banned list.  
- **Expected fix:** Rewrite without banned adjective; extend copy-lint if needed.

### F9 — Major — blur / ambient decoration

- **Evidence:** scans/decoration-keywords.txt; AmbientField.tsx.  
- **Rule:** 20-design “Do not draw”.  
- **Expected fix:** Remove blur panels / ambient field from shipped UI or gate behind `/dev` only.

### F10 — Major — target-size on lesson tabs

- **Evidence:** axe `labs__lessons__slo.json` tab buttons 7.2–18.4 px.  
- **Rule:** WCAG 2.2 AA target size.  
- **Expected fix:** Minimum 24×24 px hit area with spacing.

### F11 — Major — editor / drill contrast

- **Evidence:** axe on `/labs/exercises/*`, `/play`, lessons.  
- **Rule:** Contrast ≥ 4.5:1.  
- **Expected fix:** Adjust CodeMirror / drill CSS variables to token-compliant pairs.

### F12 — Minor — missing Playwright browser projects

- **Evidence:** `playwright.config.ts` has no `projects` for Firefox/WebKit.  
- **Expected fix:** Add projects; CI matrix.

### F13 — Minor — anthropomorphic play copy

- **Evidence:** Play hub card body in `review-play-1440.png`.  
- **Expected fix:** Rewrite to measured relationship (acquire wait rises / queue depth).

### F14 — Minor — token gaps in play/experience

- **Evidence:** `scans/arbitrary-values.txt`, `scans/raw-hex.txt`.  
- **Expected fix:** Map to `tokens.css` / remove arbitrary sizes.

### F15 — Minor — leftover `/sre-labs/{product}` indexes

- **Evidence:** sitemap still lists them; not redirected like incident URLs.  
- **Expected fix:** Redirect or provide canonical `/labs/...` product pages; keep one public URL per resource.

---

## Appendix — commands re-run checklist

```bash
npm run typecheck && npm run lint && npm run copy:lint && npm test && npm run build && npm run test:e2e
# Review extras (already executed; artifacts under artifacts/phase-9/):
# BASE_URL=http://127.0.0.1:3000 node scripts/phase-9-review.mjs
# npx lhci autorun --config=artifacts/phase-9/lighthouserc.cjs
# PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 npx playwright test -c artifacts/phase-9/playwright.firefox.config.ts
# PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 npx playwright test -c artifacts/phase-9/playwright.webkit.config.ts
```

Characterization tests: **passed** unchanged (brief working rule 3).

**Stop.** Fixes belong in a separate Sonnet chat after owner approval of this ranked list.
