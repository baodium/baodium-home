# Phase prompts for Cursor

How to use: open a **new Agent chat** for each phase. Select the model listed. Attach `BAODIUM_REBUILD_BRIEF.md` with `@BAODIUM_REBUILD_BRIEF.md` and paste the prompt. The rules in `.cursor/rules/` load automatically.

Every prompt ends the same way on purpose: plan first, stop, then build, then prove it.

---

## Phase 0: audit and baseline

**Model:** Claude Opus 5.5, Max mode. **Branch:** `rebuild/0-audit`

```
Read @BAODIUM_REBUILD_BRIEF.md and the rules in .cursor/rules. This phase changes no UI.

Produce:
1. docs/audit.md with:
   - Every route in src/app (path, file, server or client, data source, which host serves it today).
   - Every font loaded and where. Every color value used outside a token, with file:line.
   - Every component, grouped by folder, with a note when two components do the same job.
   - Every user-visible string, as a table: file:line, string, which banned pattern from 10-writing.mdc it hits (if any).
   - Every hard-coded count in copy (e.g. "8 labs", "36 coding exercises") and where the real number would come from.
   - The lab engines: for each incident, where its simulation lives, what state it holds, how resolution is detected, and whether it is deterministic.
   - Bundle sizes per route from `next build` output.
2. Playwright baseline screenshots of every route at 1440x900 and 390x844 in artifacts/phase-0/before-*.png.
3. Characterization tests (Vitest) for every lab engine: run with a fixed seed for 60 simulated seconds before the fix and after applying the known fix; assert the metrics the resolution checks depend on. These tests must pass on the current code.

First reply with your plan (files you will add, how you will drive Playwright, how you will find the known fix for each incident) and stop. After I approve, implement. Finish by running the full check from 00-baodium-core.mdc and pasting the summary.
```

**Done when:** `docs/audit.md` exists and covers every bullet; characterization tests pass; baseline screenshots exist for every route.

---

## Phase 1: foundations

**Model:** Claude Sonnet 5.5. **Branch:** `rebuild/1-foundations`

```
Read @BAODIUM_REBUILD_BRIEF.md sections 2.1, 3.1 and 6, and @docs/audit.md.

Implement:
1. Single host. Middleware: requests to labs.baodium.com/<path> 301 to baodium.com/labs/<mapped path> per the table in section 3.1. All path renames in next.config.ts redirects() as permanent.
2. A Playwright spec tests/e2e/redirects.spec.ts that requests every old URL listed in the audit and asserts status 301 or 308 and the exact Location.
3. app/robots.ts and app/sitemap.ts. Sitemap lists every public route; /dev/* is excluded.
4. metadata on every page: title pattern "<Page> · Baodium", description, canonical on baodium.com, Open Graph image.
5. Fonts reduced to Geist, Geist Mono and Newsreader via next/font. Remove every other family.
6. tsconfig strict flags from 00-baodium-core.mdc. Fix every error they reveal without using any or ts-ignore.
7. ESLint: typescript-eslint strict-type-checked, react-hooks, jsx-a11y, import/no-cycle. Prettier. Fix all errors.
8. scripts/copy-lint.mjs is already in the repo. Add "copy:lint" to package.json. It will fail; that is expected until Phase 2. Wire it into CI as a non-blocking job for now.
9. CI workflow (GitHub Actions): typecheck, lint, test, build, Playwright, Lighthouse CI with the budgets in section 6.

Do not change any page's layout or copy in this phase.

Plan first and stop. After approval, implement and paste the full check summary and the Lighthouse results.
```

**Done when:** no page is served on two hosts; `/robots.txt` is text; `/sitemap.xml` is valid XML; three font families; strict TypeScript passes; CI runs on PRs.

---

## Phase 2: content layer and copy

**Model:** Claude Opus 5.5. **Branch:** `rebuild/2-content`

```
Read @BAODIUM_REBUILD_BRIEF.md sections 3.2 and 5, @.cursor/rules/10-writing.mdc, and the string table in @docs/audit.md.

Implement:
1. content/registry.ts with Zod schemas and data for: products, incidents, lessons, exercises (one entry per function, with modes write/complete/debug and languages), chapters (with free/full flag and optional lab), book metadata, projects, news items, author facts. Validate at build time; a schema error fails the build.
2. Derived counts exported from content/counts.ts. Replace every hard-coded count in the UI with these.
3. Incident metadata as structured fields (10-writing.mdc, "Format of incident metadata"). Remove the mixed "Programming · JavaScript, …" strings.
4. Move every user-visible string out of components into content/ files. Components receive strings as props.
5. docs/copy-inventory.md: every string, old version, new version, rule applied. Apply every rewrite in section 5 exactly. Rewrite the rest by the rules. Where a fact is unknown, write [verify: question] and list all of them at the top of the inventory.
6. Rename the practice formats to the five names in section 3.2 everywhere, including page titles and metadata.
7. Make copy:lint a blocking CI job. It must pass except for [verify] items, which are listed in the PR description for the owner.

Do not change layout or styling in this phase beyond what moving strings requires.

Plan first and stop. After approval, implement. Paste the copy-lint output and the [verify] list.
```

**Done when:** no sentence lives in a component; every count is computed; copy-lint passes apart from `[verify]` items the owner must answer; characterization tests still pass.

**Owner task after this phase:** answer every `[verify]` item in the PR, then have the model apply the answers.

---

## Phase 3: design system and shell

**Model:** Claude Opus 5.5. **Branch:** `rebuild/3-design-system`

```
Read @BAODIUM_REBUILD_BRIEF.md sections 2.1 (G4–G6) and @.cursor/rules/20-design.mdc.

Implement:
1. src/styles/tokens.css exactly as specified, mapped into the Tailwind theme. Remove every raw color, font size and radius from components; use tokens.
2. src/components/ui/: every component listed in 20-design.mdc, with typed props, keyboard support and visible focus. Tests with Testing Library for Tabs, Dialog, Table sorting and Tooltip.
3. src/components/site/Header.tsx and Footer.tsx per 20-design.mdc. Active nav item from usePathname. Remove the pill nav, the floating "Open menu" button and the beige footer band.
4. PageHeader and Breadcrumb used by every inner page.
5. /dev/ui route showing every component and variant, noindex, excluded from the sitemap.
6. Apply the new shell to every existing page without redesigning page content yet.

Plan first and stop. After approval, implement. Attach before/after screenshots of every route and /dev/ui at 1440 and 390 px. Run axe on every route and paste the results.
```

**Done when:** no raw color/size values outside `tokens.css`; one header and footer everywhere; no floating button; axe has zero serious/critical issues.

---

## Phase 4: home, projects, news, about

**Model:** Claude Sonnet 5.5. **Branch:** `rebuild/4-pages`

```
Read @BAODIUM_REBUILD_BRIEF.md sections 2.2, 2.8 and 4.1.

Build:
1. Home with the five sections in 4.1, in that order. No particles, traces, glows, numbered decorations or cut-out portraits (20-design.mdc "Do not draw"). Until the owner supplies a new portrait, use the book cover in the hero.
2. Lab screenshot for the home Labs section: capture the Larder workspace with Playwright at 2x in the failing state (error in the shop, amount_mismatch in Logs). Place three numbered callouts with leader lines drawn in SVG over the image; the callout text comes from content/.
3. Projects: H1 "Projects", one row per project with real screenshot (capture with Playwright from the live product URL; if blocked, leave a placeholder and list it in the PR), name, one sentence, status tag, link.
4. News renamed "Press and milestones", grouped by year, newest first.
5. /about: role, PhD with dissertation link, COSMOS award, OAU scholarship, press, contact. Facts only from content/registry.ts.

Plan first and stop. After approval, implement with screenshots and Lighthouse results for each page.
```

**Done when:** home passes the five-second test (section 1) when shown to someone for five seconds; no banned decoration; Lighthouse budgets met.

---

## Phase 5: labs catalog

**Model:** Claude Sonnet 5.5. **Branch:** `rebuild/5-labs-catalog`

```
Read @BAODIUM_REBUILD_BRIEF.md sections 2.4 and 4.2.

Build /labs:
1. PageHeader with the kept headline and edited paragraph; right column: real workspace capture.
2. Incidents table from the registry with the columns and filters in 4.2. Filters are URL query params so a filtered view can be shared. Status comes from src/lib/progress.ts. Below 768 px render the same data as cards.
3. Product strip: one card per product with a real capture (still or ≤ 600 KB muted loop with poster, paused under prefers-reduced-motion).
4. Other formats block: Lessons, Exercises, Book labs, Local lab with computed counts.
5. Fix L3: the Larder preview is labeled as an open incident.

Plan first and stop. After approval, implement. Include a Playwright test that filters by product and by status and asserts the row count against the registry.
```

**Done when:** every incident is reachable from one table; counts match the registry; filters are shareable URLs.

---

## Phase 6: incident workspace

**Model:** Claude Opus 5.5. **Branch:** `rebuild/6-workspace`

```
Read @BAODIUM_REBUILD_BRIEF.md sections 2.5 and 4.3, @docs/audit.md (lab engines), and 20-design.mdc "Lab workspace".

Build one WorkspaceShell in src/components/labs/ and move every incident onto it:
1. Layout exactly as the diagram in 4.3, with react-resizable-panels, sizes persisted per user.
2. The document does not scroll; each panel scrolls with overscroll-behavior: contain. Add a Playwright test: put the mouse over the product pane, scroll the wheel 10 ticks, assert window.scrollY === 0 and the pane's scrollTop > 0.
3. Brief panel: customer report, objective, resolution checks (live), hints collapsed and revealed one at a time (open in Guided mode).
4. Incident bar with product, title, open-check count, Restart, Focus.
5. Code tab gets a file tree and an editor that can take the full right panel; no line wrapping by default.
6. Success panel: time taken, root cause sentence, deployed diff, links to related lesson and chapter (from the registry).
7. Keyboard shortcuts from 4.3 with a ? dialog.
8. Below 1024 px: brief only, plus the notice and mailto from 4.3.
9. Move continuous simulation to a Web Worker if the audit shows it runs on the main thread; UI receives snapshots at most every 250 ms.

Do not change what any engine simulates. Characterization tests must pass unchanged. Add a Playwright solve-path test per incident.

Plan first, including how each existing incident page maps onto the shell, and stop. After approval, implement one incident end to end, show me screenshots, then do the rest.
```

**Done when:** every incident uses the shell; no scroll trapping; solve-path tests pass for every incident; workspace JS budget met.

---

## Phase 7: lessons, exercises, book labs

**Model:** Claude Sonnet 5.5. **Branch:** `rebuild/7-practice`

```
Read @BAODIUM_REBUILD_BRIEF.md sections 2.6, 2.7 and 4.4.

1. Lessons list and lesson pages on the shared PageHeader and progress model. Apply the new titles. Resolve E2 (the two near-duplicate pairs) by the option the owner chose in the Phase 2 PR; if no decision, retitle so the difference is first.
2. Lesson-to-incident links state the shared technique; remove links with no shared technique.
3. Exercises: list distinct functions; each page has Write / Complete / Debug and Go / TypeScript / Python switches. Progress counts per function.
4. Book labs: one progress indicator (C1); style the React Flow attribution properly (C2); locked modes as lock icon plus tooltip (C3); apply the chapter copy rewrites (C4).

Plan first and stop. After approval, implement with screenshots.
```

---

## Phase 8: book reader

**Model:** Claude Sonnet 5.5. **Branch:** `rebuild/8-book`

```
Read @BAODIUM_REBUILD_BRIEF.md sections 2.3 and 4.5.

1. Remove the generated hero image. Use the real cover and one real Chapter 1 figure.
2. One site header plus a collapsible contents sidebar; remove the sidebar mini-nav.
3. Reading column 68ch, Newsreader 19/1.6 on --paper.
4. Contents rows with number, title, one-line summary, Free / Full edition, and lab link.
5. "Try this incident" card at the end of each chapter that has a lab.
6. Search button in the header shows the ⌘K / Ctrl K shortcut as a Kbd component.

Plan first and stop. After approval, implement with screenshots.
```

---

## Phase 9: hardening

**Model:** Claude Opus 5.5 to review, Claude Sonnet 5.5 to fix. **Branch:** `rebuild/9-hardening`

```
Review the whole site against @BAODIUM_REBUILD_BRIEF.md and every rule file. Do not fix anything yet.

Produce docs/review-phase-9.md with:
1. Every page at 390, 768, 1024, 1440 and 1920 px: screenshot plus a list of layout problems.
2. axe results per route.
3. Lighthouse mobile results per route against the budgets.
4. copy-lint output.
5. Keyboard-only walkthrough of: home → labs → solve the Larder checkout incident. List every place focus is lost or invisible.
6. Safari and Firefox runs of the e2e suite.
7. Any banned decoration or wording that slipped through.

Rank findings by severity. Stop.
```

Then, in a new chat with Sonnet: "Fix every finding in @docs/review-phase-9.md in severity order. One commit per finding. Re-run the full check after each group."

---

## Reviewer prompt (use after any phase)

Open a new chat, choose Claude Opus 5.5, attach the PR diff and the after-screenshots, and paste:

```
You are reviewing a pull request for baodium.com against @BAODIUM_REBUILD_BRIEF.md and the rules in .cursor/rules.
Be strict. For each problem give: file:line or screenshot name, the rule or brief section it breaks, and the exact fix.
Check specifically:
- any user-visible sentence inside a component
- any count typed into copy
- any raw color, font size or radius outside tokens
- any banned word, pattern or decoration
- any page served on two hosts
- any change to lab engine behaviour
- missing loading, empty or error states
- missing tests for new behaviour
If there are no problems, say so in one line.
```
