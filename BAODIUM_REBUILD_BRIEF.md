# Baodium rebuild brief

Owner: Adewale Obadimu
Audience: the coding model working in Cursor, and the person reviewing its pull requests.
Scope: baodium.com and labs.baodium.com (one Next.js App Router codebase that currently answers on both hosts).

Read this whole file before writing code. Then read `.cursor/rules/*.mdc`. Then do only the phase you were asked to do (see `PHASE_PROMPTS.md`).

---

## 1. What the site is for

Baodium has three things worth showing, in this order of strength:

1. **The labs.** Working simulated products (Larder, Northlight, Porch) with an open incident, real-looking logs, traces, charts, editable code, tests, a deploy button and resolution criteria. This is the most original thing on the site and must become the center of it.
2. **The book.** *Practical System Design: Building Reliable Systems Through Production Failures.* Fourteen incidents; chapters 1–7 free online; full edition on Amazon (`https://www.amazon.com/dp/B0H8KKBJRH`).
3. **The author.** Site reliability engineer, PhD (UA Little Rock, 2020), COSMOS researcher, funds an annual scholarship at Obafemi Awolowo University.

A visitor should understand in five seconds: *this is an engineer who wrote a book about production failures and built labs where you fix those failures yourself.* Everything that does not support that sentence is secondary.

The target standard is the documentation and product sites of Stripe, Linear, Vercel, Tailscale and Fly.io: plain words, exact numbers, quiet layout, real product screenshots, no decoration that exists only to look technical.

---

## 2. Audit: what is wrong today

Evidence was collected on 29 Nov 2026 in desktop Chrome (1512 px wide). Mobile was not tested; Phase 9 covers it.

### 2.1 Site-wide

| # | Problem | Evidence | Fix (phase) |
|---|---|---|---|
| G1 | The whole site is served on two hosts. | `labs.baodium.com/system-design`, `/news`, `/projects` all return 200. `baodium.com/labs` returns 302 to `labs.baodium.com/`. Nav links on the subdomain are relative, so on the Labs landing page the **Home** tab is highlighted. | One canonical host per route. Recommended: everything on `baodium.com`; `labs.baodium.com/*` → 301 → `baodium.com/labs/*`. (1) |
| G2 | `robots.txt` returns an HTML page; `sitemap.xml` is 404. | Fetched both. | `app/robots.ts`, `app/sitemap.ts` generated from the content registry. (1) |
| G3 | Seven font families load. | `<html>` carries seven `*_variable` font classes; computed styles show Geist, Geist Mono, IBM Plex Mono, Newsreader and more. | Three families total: Geist (UI), Geist Mono (code, data), Newsreader (book body only). (1) |
| G4 | Four visual identities. | Home: dark brown with copper and circuit traces. Labs: grey-green with teal accent. Book: cream parchment. Projects: maroon accent. The nav pill is transparent on Home and solid brown elsewhere; the footer is a beige band that matches none of them. | One token set, one accent, one header, one footer. The book reader may use a warm reading surface; nothing else changes per page. (3) |
| G5 | An unlabeled round button floats on the right edge of every page. | Accessible name "Open menu". It duplicates the nav. | Remove it. (3) |
| G6 | The sticky pill nav covers content while scrolling. | On a lab page the pill sits on top of the objective and the steps. | Full-width header, 56 px, solid background, bottom border, content offset by its height. (3) |
| G7 | The product names its practice formats seven different ways. | "Product labs", "Guided lessons", "Coding exercises", "The payments stack" (also "payments stack course"), "Labs from the book", "chapter experiences", "Shorter drills". Routes: `/sre-labs`, `/sre-labs/coding`, `/system-design/experience`. | Five formats with fixed names (section 3.2). (2) |
| G8 | Counts disagree with each other. | Labs page: "8 labs from the book". Lessons page: "Five experiments from the book". Chapter lab: "Lesson 1 of 2". Projects: "36 coding exercises" (actually 14 functions, most in three variants). Book: 14 chapters. | Every number shown on the site is computed from the content registry. No number is typed into copy. (2) |
| G9 | Slugs do not match titles. | `/sre-labs/porch/slow-posts` is "A gas leak warning never reached the neighbors". | Slugs derived from the incident's mechanism and fixed in the registry; old slugs redirect. (2) |

### 2.2 Home (`/`)

| # | Problem | Fix |
|---|---|---|
| H1 | "BAODIUM / 01 Engineer. / 02 Philanthropist. / 03 Author." with numbered labels, animated circuit traces, particle dots and a background-removed portrait. This is the most common AI-template hero on the web. | Remove the triad, numbering, traces and particles. |
| H2 | The DOM contains each role twice ("Engineer.Engineer.") for the animation. Screen readers read both. | No duplicated text. |
| H3 | The brand appears three times in the first viewport (nav wordmark, giant "BAODIUM", page title). | Wordmark in the header only. The H1 is the person's name. |
| H4 | Tagline: "Products, a system-design book, and labs that let you operate the failures the chapters explain." "Operate the failures" has no meaning. | See copy table, section 5. |
| H5 | The page ends after the hero. There is no evidence: no book cover, no lab screenshot, no credentials, no press. | Five sections, defined in section 4.1. |
| H6 | Portrait wears sunglasses. | Owner supplies a portrait without sunglasses, natural background, shot at eye level. Until then, use the book cover in the hero instead of a photo. |
| H7 | "Philanthropist" is claimed but not shown. | State the fact: the annual scholarship at OAU's Faculty of Computing Science and Engineering, with a link. |

### 2.3 Book (`/system-design`)

| # | Problem | Fix |
|---|---|---|
| B1 | The hero image is generated: the author pointing at a screen showing "Baodium Practical System Design", checkmarks and an icon pipeline. It is recognisable as AI output at a glance. | Delete it. Use the real cover, and one real figure from Chapter 1. |
| B2 | Three navigations on one page: the site pill, a mini-nav in the sidebar (Home, Book, Labs, Projects), and the contents list. | Site header plus the contents sidebar. Remove the mini-nav. |
| B3 | The table of contents marks chapters as free or "Full edition" but does not link each free chapter to its lab. | Each chapter row shows: number, title, one-line summary, Free / Full edition, and a link to its lab if one exists. |

### 2.4 Labs landing (`labs.baodium.com/`)

The headline and paragraph are the best copy on the site. Keep their substance. Problems:

| # | Problem | Fix |
|---|---|---|
| L1 | The hero uses the left 60 % and leaves the right 40 % empty. | Two columns: text left, a real screenshot of the Larder workspace right. |
| L2 | The three product cards are identical layouts with static mockups. | Keep one card per product, but the preview must be a real capture of that product's lab (still image, or a muted looping MP4/WebM ≤ 600 KB with a poster frame). |
| L3 | The Larder preview shows Subtotal $23.30 + Shipping $5.95 = Total $29.24. That is the incident (rounding in float dollars), but a visitor reads it as a bug in the site. | Label the preview "Incident open: totals are off by a cent" or crop to a frame that shows the error banner and the telemetry. |
| L4 | Incident metadata is one mixed string: "Programming · JavaScript, Money in integer cents, Logs". It mixes a skill area, a language, a concept and a signal. | Structured fields: Skill area, Signals you use, Language (if code), Difficulty, Time, Your status. |
| L5 | Product incidents show no difficulty, duration or progress. Lessons do. | Same metadata on every practice item. |
| L6 | "More practice" is four generic cards. | Replace with the format list in section 3.2, each with its count from the registry. |

### 2.5 Lab workspace (`/sre-labs/<product>/<incident>`)

The engine is strong: simulated services, real-looking logs with search, traces, an editable `pricing.js`, tests, deploy, release history, and two explicit resolution checks. The page around it hides it.

| # | Problem | Fix |
|---|---|---|
| W1 | The workspace starts about 650 px below the top. Above it: breadcrumb, eyebrow, H1, paragraph, an incident list, a customer message card with large empty space, the objective and four steps. | The incident page *is* the workspace. Full viewport below the header. The brief lives in a left panel. |
| W2 | Scroll trapping: with the cursor over the shop preview, the wheel scrolls the inner shop and the page stops moving. | In workspace mode the document does not scroll. Each pane scrolls on its own with `overscroll-behavior: contain`. |
| W3 | The code editor gets roughly a quarter of the screen width; long lines wrap. | Code opens in a panel that can take the full right half or more. Panels are resizable and the layout is remembered per user. |
| W4 | "Full screen" is opt-in. | Workspace is full height by default. Keep a "Focus" toggle that hides the brief panel. |
| W5 | The customer message card has more empty space than text. | The customer report is a compact block at the top of the brief panel. |
| W6 | Grammar: "Find out why payments declines these checkouts". | "Find out why the payments service declines these checkouts". |

### 2.6 Lessons (`/sre-labs`)

| # | Problem | Fix |
|---|---|---|
| E1 | Titles are sentence fragments that begin with "Whether" or "Which": "Whether these sends meet 99.5 percent", "Whether this failure should page someone". | Imperative titles that name the task. See section 5. |
| E2 | Two pairs are near-duplicates: 02/03 (99.5 % SLO on sends vs on API calls) and 04/05 (should this page someone, search vs ingest). | Either merge each pair, or retitle so the difference is the first thing a reader sees. |
| E3 | Some lesson-to-incident links do not follow. Lesson 02 is about message sends; it links to "Films stall on ordinary connections". | Every link states the shared technique: "Uses the same SLO math as: Films stall on ordinary connections (Northlight)". If there is no shared technique, remove the link. |

### 2.7 Chapter labs (`/system-design/experience/chapter-N`)

| # | Problem | Fix |
|---|---|---|
| C1 | Four progress indicators that disagree: "Lesson 1 of 2", seven step tabs with 1–3 ticked, "Step 1 of 8", and a "1 of 3" carousel at the bottom. | One indicator: "Step 4 of 7" plus the step tabs. Remove the others. |
| C2 | The React Flow attribution text "React Flow" renders as visible text in the diagram. | Keep the attribution as the library's license requires, but style it as the small corner link it is meant to be, or buy the Pro license and hide it. Do not leave a bare text node in the layout. |
| C3 | Disabled mode buttons show instructions as their content: "Finish the guided decision first." | Mode switcher shows Guided / Practice / Challenge. Locked modes show a lock icon and a tooltip. |
| C4 | Copy uses metaphors and couplets instead of mechanisms. See section 5. | Rewrite. |

### 2.8 Projects and News

| # | Problem | Fix |
|---|---|---|
| P1 | Projects H1 is a list: "Interview Coach, UpTo, and the labs". | H1 "Projects". One row per project: name, one sentence on what it does, status, link, a real screenshot. |
| P2 | Labs description: "a real five-service observability lab with evidence checkpoints". "Real" and "evidence checkpoints" say nothing. | Name the five services and say what a checkpoint verifies. |
| P3 | News heading "Featured news" over a mix of a book feature, scholarships, a music single, a profile page, a dissertation, an award and a 2017 contest. | Heading "Press and milestones". Group by year. Keep the music single only if the owner wants it on an engineering site; ask. |

---

## 3. Target information architecture

### 3.1 Routes (single host: baodium.com)

```
/                                   Home
/book                               Book overview and contents      (301 from /system-design)
/book/[chapterSlug]                 Chapter reader                   (301 from /system-design/chapter-N)
/labs                               Labs catalog                     (301 from labs.baodium.com/)
/labs/incidents/[product]/[slug]    Incident workspace               (301 from /sre-labs/<product>/<slug>)
/labs/lessons                       Lesson list                      (301 from /sre-labs)
/labs/lessons/[slug]                Lesson
/labs/exercises                     Exercise list                    (301 from /sre-labs/coding)
/labs/exercises/[slug]              Exercise
/labs/book                          Labs by chapter                  (301 from /system-design/experience)
/labs/book/[chapterSlug]            Chapter lab                      (301 from /system-design/experience/chapter-N)
/labs/local                         Local Docker lab setup           (301 from /sre-labs/observability/setup)
/projects                           Projects
/news                               Press and milestones
/about                              Author bio, credentials, contact
```

Implement redirects in `next.config.ts` `redirects()` for path changes and in `middleware.ts` for the host change. All redirects are 308/301 (permanent). Write a test that requests every old URL and asserts the status and `Location`.

If the owner prefers to keep `labs.baodium.com` as the public labs URL, invert it: labs routes live only on the subdomain, non-labs routes on the subdomain 301 to the apex, and the canonical tag of every page points to its single host. Do not serve the same page on both hosts under any option.

### 3.2 The five practice formats

| Name on the site | What it is | Count shown |
|---|---|---|
| Incidents | A working product with one open production incident. You find the cause, change code or config, deploy, and meet the resolution checks. | computed: incidents in registry |
| Lessons | One reliability technique on a small simulated service, 10–20 min, Guided / Practice / Challenge. | computed |
| Exercises | One function from SRE tooling, tested in the browser in Go, TypeScript or Python. Each exercise has three modes: Write, Complete, Debug. | computed: distinct functions, not variants |
| Book labs | The interactive version of an incident from a book chapter. | computed: chapters with a lab |
| Local lab | Express and FastAPI services with Prometheus, Grafana, OpenTelemetry and Jaeger, run with Docker or Codespaces. | 1 |

"Drills", "experiences", "course", "roadmap" and "walkthroughs" are not used anywhere. The "Shorter drills" content is merged into Book labs or deleted.

---

## 4. Page specifications

All measurements assume the tokens in `.cursor/rules/20-design.mdc`.

### 4.1 Home

1. **Hero.** Two columns at ≥ 1024 px.
   - Left: H1 "Adewale Obadimu" (48 px). One paragraph, max 2 lines at 1200 px: see copy table. Two actions: primary "Read Chapter 1 free", secondary "Try an incident".
   - Right: the book cover (or the owner's new portrait once supplied). No particles, no traces, no glow.
2. **Book.** Cover at left; at right: title, subtitle, the one-sentence description, a list of the first seven chapter titles with "Free" and the last seven with "Full edition", and two links (Read online, Amazon).
3. **Labs.** One large real screenshot of the Larder workspace with three callouts pinned to it: the error in the shop, the `amount_mismatch` line in the logs, the failing test. Under it, the three products with their open incident counts. Link: "See all incidents".
4. **Projects.** Interview Coach and UpTo, one row each, real screenshot, one sentence, status, link.
5. **About.** Four facts with sources: role, PhD (UA Little Rock, 2020, link to dissertation), COSMOS research award (2019), OAU scholarship. Link to `/about`. Press logos or names: COSMOS feature (Oct 2026).

### 4.2 Labs catalog (`/labs`)

1. Page header: H1 "Practice production engineering on three working products." (keep). One paragraph (keep the current one, edited per section 5). Right column: workspace screenshot.
2. **Incidents table**, the main element of the page. Columns: Incident (the customer-visible symptom), Product, Skill area, Signals, Time, Difficulty, Status. Filters above it: Product, Skill area, Difficulty, Status. Row click opens the workspace. On < 768 px it becomes a list of cards with the same fields.
3. **Products** strip: three cards with a real capture, one-line description, incident count.
4. **Other formats**: Lessons, Exercises, Book labs, Local lab; each with its computed count, a one-sentence description and a link.

### 4.3 Incident workspace

Layout at ≥ 1280 px (the target device for labs):

```
┌ header 56px ─────────────────────────────────────────────────────────────────┐
├ incident bar 48px: Product · Incident title · ● 2 checks open · Restart · Focus│
├──────────────┬───────────────────────────────┬───────────────────────────────┤
│ Brief 320px  │ Product under test            │ Tools                         │
│ (collapsible)│ (browser frame: URL bar,      │ tabs: Overview · Logs ·       │
│              │  support-view banner, shop)   │ Traces · Code · Releases      │
│ Report       │                               │                               │
│ Objective    │                               │ Code tab: file tree 200px +   │
│ Resolution   │                               │ editor; Run tests; Deploy     │
│  checks      │                               │                               │
│ Hints (3,    │                               │                               │
│  hidden)     │                               │                               │
└──────────────┴───────────────────────────────┴───────────────────────────────┘
```

- Use `react-resizable-panels`. Default split 320 / flexible / 44 %. Persist sizes in `localStorage` per user.
- The document never scrolls in this view (`h-dvh`, `overflow-hidden` on the shell). Each panel is its own scroll container with `overscroll-behavior: contain`.
- The four "Getting started" steps become **Hints**, collapsed by default, revealed one at a time. Guided mode shows them open.
- Resolution checks are always visible in the brief panel and mirrored as a count in the incident bar.
- On success: a result panel with time taken, the root cause in one sentence, the fix that was deployed (diff), and links to the related lesson and book chapter.
- Below 1024 px: show the brief and a notice that the workspace needs a wider screen, with a "Send me the link" mailto. Do not render a broken three-pane layout on a phone.
- Keyboard: `g o / g l / g t / g c / g r` switch tools tabs, `⌘/Ctrl+Enter` runs tests, `⌘/Ctrl+Shift+D` deploys. List them in a `?` dialog.

### 4.4 Lessons, exercises, book labs

- Shared page header component.
- Shared progress model: one hook, `useProgress(itemId)`, backed by one `localStorage` key with a versioned schema. Every list shows the same status vocabulary: Not started / In progress / Passed.
- One step indicator per page (section 2.7 C1).
- Exercises: list shows distinct functions (14 today). Each function page has a mode switch Write / Complete / Debug and a language switch Go / TypeScript / Python.

### 4.5 Book reader

- Site header, contents sidebar (collapsible), reading column max 68 characters (`max-w-[68ch]`), Newsreader 19 px / 1.6.
- Chapter end: "Try this incident" card linking to the chapter lab.
- Search (`⌘K`) stays; show the shortcut in the header search button, not in a sentence.

---

## 5. Copy: rules and required rewrites

Full rules are in `.cursor/rules/10-writing.mdc`. The rewrites below are required. Where a fact must be checked by the owner, the text says **[verify]**. Do not ship a line containing [verify]; ask the owner.

| Where | Current | Replace with |
|---|---|---|
| Home H1 | BAODIUM / 01 Engineer. 02 Philanthropist. 03 Author. | Adewale Obadimu |
| Home paragraph | Products, a system-design book, and labs that let you operate the failures the chapters explain. | I'm a site reliability engineer. I wrote *Practical System Design*, a book built on fourteen production incidents, and I build browser labs where you debug those incidents yourself. |
| Home CTA | Chapter 1 lab | Try an incident |
| Labs paragraph | …Each one runs in your browser with its own logs, traces, metrics, code, and release history, and each has an incident open. You use the product until you see the problem, find the cause, ship a fix, and confirm the recovery in the product and in the numbers. | …All three run in your browser, with their own logs, traces, metrics, code and release history, and each has an open incident. Reproduce the failure in the product, find the cause in the telemetry, deploy a fix, and confirm recovery against the resolution checks. |
| Lab objective (Larder 1) | Find out why payments declines these checkouts… | Find out why the payments service declines these checkouts… |
| Lesson 01 | Which call made playback slow | Find the slow call in a playback trace |
| Lesson 01 summary | A play start is slow, and the manifest fetch is invisible. The metric, the trace, and the log are how you find it. | Play start is slow, and the dashboard doesn't show the manifest fetch. Use the trace to find it and the log line to confirm it. |
| Lesson 02 | Whether these sends meet 99.5 percent | Set a 99.5% SLO for message sends |
| Lesson 03 | Whether these API calls meet 99.5 percent | Count slow 200s against an API SLO |
| Lesson 04 | Whether this failure should page someone | Decide which search failures page on-call |
| Lesson 05 | Whether this ingest miss should page someone | Alert on ingest failures and missing telemetry |
| Lesson 06 | A slow card provider fills its slots | Stop retries from exhausting a payment provider's concurrency limit |
| Lesson 07 | Origin misses fill the edge queue | Size edge workers for a cache-miss surge |
| Lesson 08 | A bad sign-in release has some of the traffic | Roll back a canary release that breaks sign-in |
| Lessons intro | Each lesson also points to the product incident where the same idea decides the outcome. | Each lesson links to the product incident that uses the same technique. |
| Lessons intro | Guided mode walks you through it, Practice leaves the steps to you, and Challenge starts with the problem already under way. | Guided shows every step, Practice hides the steps, and Challenge starts with the incident already in progress. |
| Labs card | 8 labs on the incidents in the book's chapters, among them the recommendation pool that runs dry and the payment charged twice after a timeout. | {count} labs from the book, including the recommendation service's 40-connection pool reaching its limit and a payment charged twice after a client timeout. |
| Chapter 1 lab | The cost lives in an extra synchronous DB hold on the request path. | The change adds one synchronous database query to every personalized product-page request. |
| Chapter 1 lab | Acquire wait is the line that moves when the pool fills. | When all 40 connections are in use, acquire wait rises while query time stays flat. |
| Chapter 1 lab | Requests waited for a connection. The SQL stayed fast. | Query time stayed near 70 ms while acquire p99 reached about 600 ms. |
| Chapter 1 lab | Arrivals times the hold should stay under 40. | By Little's law, connections in use = arrival rate × mean hold time. Keep that below 40. |
| Chapter 1 lab | The product change looks small in the UI. | — (delete) |
| Chapter 1 lab | The pool wait is not time spent inside Product Page. | Time spent waiting for a pool connection is not counted in Product Page's own latency. |
| Projects H1 | Interview Coach, UpTo, and the labs | Projects |
| Projects: Interview Coach | Practice a technical or behavioral interview. Follow-up questions and notes are there for the next round. | Practice a technical or behavioral interview. It asks follow-up questions based on your answers and saves notes for your next session. [verify] |
| Projects: UpTo | Write a status once. The same words go to Instagram, LinkedIn, X, and the other profiles. | Write one update and post it to Instagram, LinkedIn, X and {n} other networks. [verify n] |
| Projects: Labs | Guided SRE walkthroughs, 36 coding exercises, and a real five-service observability lab with evidence checkpoints. | {incidents} production incidents, {lessons} lessons, {exercises} coding exercises, and a Docker lab with Express, FastAPI, Prometheus, Grafana and Jaeger. [verify what a checkpoint checks, then add one sentence] |
| News H1 | Featured news | Press and milestones |

Apply the same rules to every other string in the codebase. Phase 2 produces `docs/copy-inventory.md` listing every user-visible string with its file and line, and the rewritten version.

---

## 6. Engineering standards

Full rules are in `.cursor/rules/00-baodium-core.mdc`. Summary:

- Next.js App Router, React Server Components by default; `"use client"` only on interactive leaves.
- TypeScript `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`. No `any`, no `as` casts except at validated boundaries, no `@ts-ignore`.
- Content (all copy, the incident/lesson/exercise/chapter registry) in typed files under `content/`, validated with Zod at build time. Components never contain sentences.
- Lab engines are pure TypeScript in `src/lab-engine/` (no React imports), deterministic given a seed, run in a Web Worker when they simulate traffic. React components subscribe to engine state.
- Tests: Vitest for engines and utilities; Testing Library for components; Playwright for routes, redirects, and one full solve path per incident; `@axe-core/playwright` on every route; Playwright screenshot comparisons for every page at 1440 and 390 px.
- CI on every PR: typecheck, lint, copy lint (`scripts/copy-lint.mjs`), unit tests, build, Playwright, Lighthouse CI.
- Budgets (Lighthouse CI, mobile, throttled): content pages LCP ≤ 2.0 s, CLS ≤ 0.05, TBT ≤ 150 ms, first-load JS ≤ 130 KB gzip. Workspace pages: first-load JS ≤ 300 KB gzip with the editor and charts lazy-loaded.
- Accessibility: WCAG 2.2 AA. Visible focus on every control. All charts have a text summary. No information conveyed by color alone.

---

## 7. Phases

Each phase is one branch and one pull request. Do not start a phase until the previous PR is merged. Prompts are in `PHASE_PROMPTS.md`.

| Phase | Name | Main output | Model in Cursor |
|---|---|---|---|
| 0 | Audit and baseline | `docs/audit.md`, baseline screenshots, characterization tests for every lab engine. No UI changes. | Claude Opus 5.5 (Max mode, for repository-wide context) |
| 1 | Foundations | Host and path redirects, robots, sitemap, metadata, fonts, TS/ESLint strictness, CI, budgets | Claude Sonnet 5.5 |
| 2 | Content layer and copy | `content/` registry with Zod schemas, computed counts, copy inventory and rewrites, copy linter | Claude Opus 5.5 |
| 3 | Design system and shell | Tokens, header, footer, page header, primitives, `/dev/ui` page | Claude Opus 5.5 |
| 4 | Home, Projects, News, About | Pages per section 4.1 and 2.8 | Claude Sonnet 5.5 |
| 5 | Labs catalog | Section 4.2 | Claude Sonnet 5.5 |
| 6 | Incident workspace | Section 4.3, applied to all incidents through one shell | Claude Opus 5.5 |
| 7 | Lessons, exercises, book labs | Section 4.4 and 2.7 | Claude Sonnet 5.5 |
| 8 | Book reader | Section 4.5 and 2.3 | Claude Sonnet 5.5 |
| 9 | Hardening | Mobile, a11y, performance, visual regression, cross-browser | Claude Opus 5.5 for review, Sonnet 5.5 for fixes |

If the model names above are not in Cursor's model picker, use the strongest Claude Opus model available for the Opus phases and the matching Sonnet model for the others.

### Working rules for every phase

1. Start a new Cursor chat for each phase. Attach this file, the three rule files and the phase prompt.
2. The model writes a plan first (files to add, change, delete; risks; how it will verify) and stops. The owner approves or edits the plan. Only then does it write code.
3. The model does not change lab engine behaviour unless the phase says so. Characterization tests from Phase 0 must pass at the end of every phase.
4. The model runs `pnpm typecheck && pnpm lint && pnpm copy:lint && pnpm test && pnpm build && pnpm e2e` before saying it is done, and pastes the summary.
5. The model attaches before/after screenshots for every page it changed (Playwright, 1440 and 390 px) in `artifacts/phase-N/`.
6. A phase is not done while any acceptance check in `PHASE_PROMPTS.md` fails.
