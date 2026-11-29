# Baodium Phase 0 audit

Generated on the `rebuild/0-audit` branch from current `origin/main` (commit before pack + this audit). No UI changes in this phase.

Sources: `BAODIUM_REBUILD_BRIEF.md`, `.cursor/rules/*`, `scripts/verify-product-labs.ts`, Next build diagnostics.

---

## 1. Routes

Host facts (G1): one Next.js App Router codebase answers on both hosts. `next.config.ts` rewrites `labs.baodium.com/` → `/labs`, and redirects `baodium.com|/www` `/labs` and `/sre-labs/*` → `https://labs.baodium.com/...`. Relative nav on the labs host highlights Home incorrectly. Screenshots were taken on loopback (`127.0.0.1:3000`).

| Path | File | Server/client | Data source | Host today |
|---|---|---|---|---|
| `/` | `src/app/page.tsx` | RSC | static marketing | baodium.com (also labs via relative nav) |
| `/about` | `src/app/about/page.tsx` | RSC | static about + credentials | both hosts (200) |
| `/news` | `src/app/news/page.tsx` | RSC | src/data/news.ts | both hosts (200) |
| `/projects` | `src/app/projects/page.tsx` | RSC | static projects copy | both hosts (200) |
| `/labs` | `src/app/labs/page.tsx` | RSC | product cards + format links | labs.baodium.com `/` rewrite; baodium.com `/labs` → 302 labs |
| `/play` | `src/app/play/page.tsx` | RSC | playGames registry + play engines | both hosts (200) |
| `/system-design` | `src/app/system-design/(book)/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/experience` | `src/app/system-design/experience/page.tsx` | RSC | experience engines / short-labs catalog | both hosts (200) |
| `/system-design/experience/chapter-1` | `src/app/system-design/experience/chapter-1/page.tsx` | RSC | experience engines / short-labs catalog | both hosts (200) |
| `/system-design/experience/chapter-3` | `src/app/system-design/experience/chapter-3/page.tsx` | RSC | experience engines / short-labs catalog | both hosts (200) |
| `/sre-labs` | `src/app/sre-labs/page.tsx` | RSC | product + lesson indexes | labs preferred; baodium.com redirects |
| `/sre-labs/coding` | `src/app/sre-labs/coding/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/observability` | `src/app/sre-labs/observability/page.tsx` | RSC | OBSERVABILITY_COURSE + local Docker stack links | labs preferred; baodium.com redirects |
| `/sre-labs/slo` | `src/app/sre-labs/slo/page.tsx` | RSC | SreExperience lesson configs (in-page sim) | labs preferred; baodium.com redirects |
| `/sre-labs/instrument` | `src/app/sre-labs/instrument/page.tsx` | RSC | SreExperience lesson configs (in-page sim) | labs preferred; baodium.com redirects |
| `/sre-labs/deployment` | `src/app/sre-labs/deployment/page.tsx` | RSC | SreExperience lesson configs (in-page sim) | labs preferred; baodium.com redirects |
| `/sre-labs/cascade` | `src/app/sre-labs/cascade/page.tsx` | RSC | SreExperience lesson configs (in-page sim) | labs preferred; baodium.com redirects |
| `/sre-labs/api` | `src/app/sre-labs/api/page.tsx` | RSC | SreExperience lesson configs (in-page sim) | labs preferred; baodium.com redirects |
| `/sre-labs/capacity` | `src/app/sre-labs/capacity/page.tsx` | RSC | SreExperience lesson configs (in-page sim) | labs preferred; baodium.com redirects |
| `/sre-labs/analytics` | `src/app/sre-labs/analytics/page.tsx` | RSC | SreExperience lesson configs (in-page sim) | labs preferred; baodium.com redirects |
| `/sre-labs/alert` | `src/app/sre-labs/alert/page.tsx` | RSC | SreExperience lesson configs (in-page sim) | labs preferred; baodium.com redirects |
| `/sre-labs/larder` | `src/app/sre-labs/[product]/page.tsx` | RSC | product + lesson indexes | labs preferred; baodium.com redirects |
| `/sre-labs/larder/checkout-errors` | `src/app/sre-labs/[product]/[incident]/page.tsx` | RSC | products registry + LabRuntime sim | labs.baodium.com preferred; baodium.com redirects /sre-labs/* |
| `/sre-labs/larder/slow-checkout` | `src/app/sre-labs/[product]/[incident]/page.tsx` | RSC | products registry + LabRuntime sim | labs.baodium.com preferred; baodium.com redirects /sre-labs/* |
| `/sre-labs/larder/double-charge` | `src/app/sre-labs/[product]/[incident]/page.tsx` | RSC | products registry + LabRuntime sim | labs.baodium.com preferred; baodium.com redirects /sre-labs/* |
| `/sre-labs/northlight` | `src/app/sre-labs/[product]/page.tsx` | RSC | product + lesson indexes | labs preferred; baodium.com redirects |
| `/sre-labs/northlight/stalls` | `src/app/sre-labs/[product]/[incident]/page.tsx` | RSC | products registry + LabRuntime sim | labs.baodium.com preferred; baodium.com redirects /sre-labs/* |
| `/sre-labs/northlight/frankfurt` | `src/app/sre-labs/[product]/[incident]/page.tsx` | RSC | products registry + LabRuntime sim | labs.baodium.com preferred; baodium.com redirects /sre-labs/* |
| `/sre-labs/northlight/cache-key` | `src/app/sre-labs/[product]/[incident]/page.tsx` | RSC | products registry + LabRuntime sim | labs.baodium.com preferred; baodium.com redirects /sre-labs/* |
| `/sre-labs/northlight/resume` | `src/app/sre-labs/[product]/[incident]/page.tsx` | RSC | products registry + LabRuntime sim | labs.baodium.com preferred; baodium.com redirects /sre-labs/* |
| `/sre-labs/porch` | `src/app/sre-labs/[product]/page.tsx` | RSC | product + lesson indexes | labs preferred; baodium.com redirects |
| `/sre-labs/porch/signin` | `src/app/sre-labs/[product]/[incident]/page.tsx` | RSC | products registry + LabRuntime sim | labs.baodium.com preferred; baodium.com redirects /sre-labs/* |
| `/sre-labs/porch/missing-posts` | `src/app/sre-labs/[product]/[incident]/page.tsx` | RSC | products registry + LabRuntime sim | labs.baodium.com preferred; baodium.com redirects /sre-labs/* |
| `/sre-labs/porch/slow-posts` | `src/app/sre-labs/[product]/[incident]/page.tsx` | RSC | products registry + LabRuntime sim | labs.baodium.com preferred; baodium.com redirects /sre-labs/* |
| `/play/slo-watch` | `src/app/play/[slug]/page.tsx` | RSC | playGames registry + play engines | both hosts (200) |
| `/play/traffic-surge` | `src/app/play/[slug]/page.tsx` | RSC | playGames registry + play engines | both hosts (200) |
| `/play/cascade` | `src/app/play/[slug]/page.tsx` | RSC | playGames registry + play engines | both hosts (200) |
| `/play/cache-roulette` | `src/app/play/[slug]/page.tsx` | RSC | playGames registry + play engines | both hosts (200) |
| `/play/tail-latency` | `src/app/play/[slug]/page.tsx` | RSC | playGames registry + play engines | both hosts (200) |
| `/sre-labs/observability/setup` | `src/app/sre-labs/observability/[lesson]/page.tsx` | RSC | OBSERVABILITY_COURSE + local Docker stack links | labs preferred; baodium.com redirects |
| `/sre-labs/observability/metrics` | `src/app/sre-labs/observability/[lesson]/page.tsx` | RSC | OBSERVABILITY_COURSE + local Docker stack links | labs preferred; baodium.com redirects |
| `/sre-labs/observability/promql` | `src/app/sre-labs/observability/[lesson]/page.tsx` | RSC | OBSERVABILITY_COURSE + local Docker stack links | labs preferred; baodium.com redirects |
| `/sre-labs/observability/dashboards` | `src/app/sre-labs/observability/[lesson]/page.tsx` | RSC | OBSERVABILITY_COURSE + local Docker stack links | labs preferred; baodium.com redirects |
| `/sre-labs/observability/traces` | `src/app/sre-labs/observability/[lesson]/page.tsx` | RSC | OBSERVABILITY_COURSE + local Docker stack links | labs preferred; baodium.com redirects |
| `/sre-labs/observability/logs` | `src/app/sre-labs/observability/[lesson]/page.tsx` | RSC | OBSERVABILITY_COURSE + local Docker stack links | labs preferred; baodium.com redirects |
| `/sre-labs/observability/alerts` | `src/app/sre-labs/observability/[lesson]/page.tsx` | RSC | OBSERVABILITY_COURSE + local Docker stack links | labs preferred; baodium.com redirects |
| `/sre-labs/observability/incident` | `src/app/sre-labs/observability/[lesson]/page.tsx` | RSC | OBSERVABILITY_COURSE + local Docker stack links | labs preferred; baodium.com redirects |
| `/sre-labs/coding/unhealthy-instances-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/unhealthy-instances-complete-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/unhealthy-instances-debug-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/status-counts` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/error-services` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/latency-percentile` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/rolling-errors` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/error-budget` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/heartbeat-gaps` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/status-counts-complete-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/status-counts-debug-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/error-budget-complete-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/error-budget-debug-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/heartbeat-gaps-complete-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/heartbeat-gaps-debug-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/config-drift` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/deduplicate-events` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/shard-routing` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/rollout-batches` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/disk-pressure` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/redact-secrets` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/redact-secrets-complete-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/redact-secrets-debug-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/retry-backoff` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/token-bucket` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/failure-streak` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/maintenance-windows` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/dependency-order` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/peak-concurrency` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/retry-backoff-complete-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/retry-backoff-debug-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/failure-streak-complete-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/failure-streak-debug-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/deployment-audit-implementation-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/deployment-audit-complete-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/sre-labs/coding/deployment-audit-debug-v1` | `src/app/sre-labs/coding/[problem]/page.tsx` | RSC | CODING_PROBLEMS JSON + localStorage progress | labs preferred; baodium.com redirects |
| `/system-design/experience/chapter-2` | `src/app/system-design/experience/[slug]/page.tsx` | RSC | experience engines / short-labs catalog | both hosts (200) |
| `/system-design/experience/chapter-4` | `src/app/system-design/experience/[slug]/page.tsx` | RSC | experience engines / short-labs catalog | both hosts (200) |
| `/system-design/experience/chapter-5` | `src/app/system-design/experience/[slug]/page.tsx` | RSC | experience engines / short-labs catalog | both hosts (200) |
| `/system-design/experience/chapter-7` | `src/app/system-design/experience/[slug]/page.tsx` | RSC | experience engines / short-labs catalog | both hosts (200) |
| `/system-design/experience/chapter-12` | `src/app/system-design/experience/[slug]/page.tsx` | RSC | experience engines / short-labs catalog | both hosts (200) |
| `/system-design/experience/chapter-14` | `src/app/system-design/experience/[slug]/page.tsx` | RSC | experience engines / short-labs catalog | both hosts (200) |
| `/system-design/preface` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/acknowledgements` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/chapter-1` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/chapter-2` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/chapter-3` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/chapter-4` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/chapter-5` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/chapter-6` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/chapter-7` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/chapter-8` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/chapter-9` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/chapter-10` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/chapter-11` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/chapter-12` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/chapter-13` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/chapter-14` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/epilogue` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/appendix-a` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/appendix-b` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/appendix-c` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/worksheet` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/glossary` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/further-reading` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/index` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |
| `/system-design/about-the-author` | `src/app/system-design/(book)/[slug]/page.tsx` | RSC | generated book HTML (src/generated/book) | both hosts (200); free vs full-edition lock in page |

Also present (not page screenshots): `/icon`, `/apple-icon`, `/opengraph-image`, `/twitter-image`, `/_not-found`. No `app/robots.ts` / `app/sitemap.ts` yet (G2). No `/dev/*` routes found.

**Expanded public page URLs audited:** 114. Baseline PNGs: 228 (2 viewports each).

---

## 2. Fonts

Loaded in `src/app/layout.tsx` via `next/font/google` (seven families — G3):

| Family | Variable | Notes |
|---|---|---|
| Geist | `--font-geist` | UI |
| Geist Mono | `--font-geist-mono` | code |
| Instrument Serif | `--font-instrument` | display |
| Source Serif 4 | `--font-book` | book |
| Source Sans 3 | `--font-lab-sans` | labs; preload false |
| Newsreader | `--font-lab-serif` | labs/book body; preload false |
| IBM Plex Mono | `--font-lab-mono` | labs mono; preload false |

All seven `*.variable` classes are applied on `<html>`. Target after Phase 1: Geist, Geist Mono, Newsreader only.

Additional `font-family` references (CSS / components):

| file:line | snippet |
|---|---|
| `src/components/sre/operations.css:21` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/sre/operations.css:67` | `font: 12px var(--font-mono);` |
| `src/components/sre/operations.css:91` | `font: 10px var(--font-mono);` |
| `src/components/sre/operations.css:178` | `font: 500 30px/1.3 var(--font-mono);` |
| `src/components/sre/operations.css:279` | `font: 10px var(--font-mono);` |
| `src/components/sre/operations.css:307` | `font-family: var(--font-mono);` |
| `src/components/sre/operations.css:336` | `font: 14px var(--font-mono);` |
| `src/app/layout.tsx:4` | `Geist,` |
| `src/app/layout.tsx:5` | `Geist_Mono,` |
| `src/app/layout.tsx:6` | `IBM_Plex_Mono,` |
| `src/app/layout.tsx:8` | `Newsreader,` |
| `src/app/layout.tsx:10` | `Source_Serif_4,` |
| `src/app/layout.tsx:11` | `} from "next/font/google";` |
| `src/app/layout.tsx:18` | `const geist = Geist({` |
| `src/app/layout.tsx:20` | `variable: "--font-geist",` |
| `src/app/layout.tsx:24` | `const geistMono = Geist_Mono({` |
| `src/app/layout.tsx:26` | `variable: "--font-geist-mono",` |
| `src/app/layout.tsx:34` | `variable: "--font-instrument",` |
| `src/app/layout.tsx:38` | `const bookSerif = Source_Serif_4({` |
| `src/app/layout.tsx:42` | `variable: "--font-book",` |
| `src/app/layout.tsx:49` | `variable: "--font-lab-sans",` |
| `src/app/layout.tsx:54` | `const labSerif = Newsreader({` |
| `src/app/layout.tsx:58` | `variable: "--font-lab-serif",` |
| `src/app/layout.tsx:63` | `const labMono = IBM_Plex_Mono({` |
| `src/app/layout.tsx:66` | `variable: "--font-lab-mono",` |
| `src/components/sre/course.css:77` | `font: 11px var(--font-mono);` |
| `src/components/sre/course.css:98` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/sre/course.css:104` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/sre/course.css:151` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/sre/course.css:160` | `font-family: var(--font-serif);` |
| `src/components/sre/course.css:201` | `font: 13px var(--font-mono);` |
| `src/components/sre/course.css:280` | `font-family: var(--font-mono);` |
| `src/components/sre/course.css:304` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/sre/course.css:339` | `font: 12px var(--font-mono);` |
| `src/components/sre/course.css:374` | `font: 12px/1.8 var(--font-mono);` |
| `src/components/sre/course.css:573` | `.course-layout { font-family: var(--font-geist), sans-serif; }` |
| `src/components/sre/course.css:574` | `.course-lesson > header h1 { font-family: var(--font-geist), sans-serif; font-weight: 650; letter-spacing: -.045em; line-height: 1.12; }` |
| `src/components/sre/course.css:576` | `.course-workspace-top { display: flex; justify-content: space-between; padding: 18px 24px; background: #f3f7f5; color: #1b6b62; border-bottom: 1px solid #d7e2df` |
| `src/components/sre/course.css:580` | `.course-step-tabs button span { font-family: var(--font-geist-mono); }` |
| `src/components/sre/course.css:582` | `.course-workspace-body h2 { font: 600 24px/1.3 var(--font-geist),sans-serif; letter-spacing: -.03em; margin-bottom: 16px; }` |
| `src/components/sre/course.css:586` | `.course-notebook textarea { display: block; width: 100%; min-height: 240px; resize: vertical; padding: 14px; border: 1px solid #cbdcd7; border-radius: 8px; font` |
| `src/app/news/page.tsx:28` | `<h1 className="mt-5 max-w-[18em] font-[family-name:var(--font-lab-serif)] text-[clamp(2.6rem,5vw,4.15rem)] font-medium leading-[1.15] tracking-[-0.02em]">` |
| `src/app/news/page.tsx:64` | `<h2 className="mt-4 font-[family-name:var(--font-lab-serif)] text-[clamp(2rem,3vw,2.7rem)] font-medium leading-[1.2] tracking-[-0.02em]">` |
| `src/app/news/page.tsx:83` | `<h2 className="mt-4 max-w-3xl font-[family-name:var(--font-lab-serif)] text-[clamp(1.85rem,2.4vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.02em]">` |
| `src/app/news/page.tsx:114` | `<p className="font-[family-name:var(--font-lab-serif)] text-4xl font-medium tracking-[-0.03em] text-[#8d3d2c]">` |
| `src/app/globals.css:57` | `--font-sans: var(--font-geist), ui-sans-serif, system-ui, sans-serif;` |
| `src/app/globals.css:58` | `--font-mono: var(--font-geist-mono), ui-monospace, monospace;` |
| `src/app/globals.css:59` | `--font-serif: var(--font-instrument), "Times New Roman", serif;` |
| `src/app/globals.css:128` | `font-family: var(--font-mono);` |
| `src/app/globals.css:517` | `--font-sans: var(--font-geist), ui-sans-serif, system-ui, sans-serif;` |
| `src/app/globals.css:518` | `--font-mono: var(--font-geist-mono), ui-monospace, monospace;` |
| `src/app/globals.css:519` | `font-family: var(--font-geist), ui-sans-serif, system-ui, sans-serif;` |
| `src/app/globals.css:524` | `--font-sans: var(--font-lab-sans), "Source Sans 3", sans-serif;` |
| `src/app/globals.css:525` | `--font-mono: var(--font-lab-mono), "IBM Plex Mono", ui-monospace, monospace;` |
| `src/app/globals.css:526` | `--font-serif: var(--font-book), "Palatino Linotype", Palatino, "Iowan Old Style", Georgia, serif;` |
| `src/app/globals.css:527` | `font-family: var(--font-book), "Palatino Linotype", Palatino, "Iowan Old Style", Georgia, serif;` |
| `src/app/globals.css:687` | `font-family: var(--font-mono);` |
| `src/app/globals.css:717` | `font-family: var(--font-book), "Palatino Linotype", Palatino, "Iowan Old Style", Georgia, serif;` |
| `src/app/globals.css:735` | `font-family: var(--font-mono);` |
| `src/app/globals.css:751` | `font-family: inherit;` |
| `src/app/globals.css:815` | `font-family: inherit;` |
| `src/app/globals.css:844` | `font-family: var(--font-book), "Palatino Linotype", Palatino, "Iowan Old Style", Georgia, serif;` |
| `src/app/globals.css:849` | `font-family: var(--font-lab-sans), "Source Sans 3", sans-serif;` |
| `src/app/globals.css:855` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/app/globals.css:906` | `font-family: var(--font-mono);` |
| `src/app/globals.css:921` | `font-family: var(--font-sans);` |
| `src/app/globals.css:947` | `font-family: var(--font-mono);` |
| `src/app/globals.css:960` | `font-family: var(--font-mono);` |
| `src/app/globals.css:974` | `font-family: var(--font-mono);` |
| `src/app/globals.css:1034` | `font-family: inherit;` |
| `src/app/globals.css:1058` | `font-family: var(--font-mono);` |
| `src/app/globals.css:1294` | `font-family: var(--font-mono);` |
| `src/app/globals.css:1303` | `font-family: var(--font-serif);` |
| `src/app/globals.css:1340` | `font-family: var(--font-mono);` |
| `src/app/globals.css:1488` | `--font-sans: var(--font-lab-sans), "Source Sans 3", sans-serif;` |
| `src/app/globals.css:1489` | `--font-mono: var(--font-lab-mono), "IBM Plex Mono", ui-monospace, monospace;` |
| `src/app/globals.css:1490` | `--font-serif: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/app/globals.css:1491` | `font-family: var(--font-lab-sans), "Source Sans 3", sans-serif;` |
| `src/app/globals.css:1915` | `font-family: ui-monospace, SFMono-Regular, Menlo, monospace;` |
| `src/app/globals.css:1931` | `font-family: ui-monospace, SFMono-Regular, Menlo, monospace;` |
| `src/app/globals.css:1989` | `font-family: ui-monospace, SFMono-Regular, Menlo, monospace;` |
| `src/app/globals.css:2195` | `font-family: var(--font-geist-mono), ui-monospace, monospace;` |
| `src/app/globals.css:2235` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/app/globals.css:2241` | `font-family: var(--font-lab-sans), "Source Sans 3", sans-serif;` |
| `src/app/globals.css:2717` | `font-family: var(--font-mono);` |
| `src/app/globals.css:2763` | `font-family: var(--font-mono);` |
| `src/app/globals.css:2772` | `font-family: var(--font-mono);` |
| `src/app/globals.css:2879` | `font-family: var(--font-serif), "Times New Roman", serif;` |
| `src/app/globals.css:2896` | `font-family: var(--font-mono), ui-monospace, monospace;` |
| `src/app/globals.css:2972` | `font-family: var(--font-mono), ui-monospace, monospace;` |
| `src/app/globals.css:2999` | `font-family: var(--font-lab-sans), "Source Sans 3", sans-serif;` |
| `src/app/globals.css:3009` | `font-family: var(--font-mono);` |
| `src/app/globals.css:3070` | `font-family: var(--font-serif);` |
| `src/app/globals.css:3084` | `font-family: var(--font-mono);` |
| `src/app/globals.css:3144` | `font-family: var(--font-mono);` |
| `src/app/globals.css:3215` | `font-family: var(--font-mono);` |
| `src/app/globals.css:3230` | `font-family: var(--font-serif);` |
| `src/app/globals.css:3239` | `font-family: var(--font-mono);` |
| `src/app/globals.css:3381` | `font-family: var(--font-serif);` |
| `src/app/globals.css:3425` | `font-family: var(--font-serif);` |
| `src/app/globals.css:3434` | `font-family: var(--font-mono);` |
| `src/app/globals.css:3474` | `font-family: var(--font-mono);` |
| `src/app/globals.css:3486` | `font-family: var(--font-serif);` |
| `src/app/globals.css:3520` | `font-family: var(--font-mono);` |
| `src/app/globals.css:3561` | `font-family: var(--font-serif);` |
| `src/app/globals.css:3579` | `font-family: var(--font-serif);` |
| `src/app/globals.css:3623` | `font-family: var(--font-mono);` |
| `src/app/globals.css:3644` | `font-family: var(--font-mono);` |
| `src/app/globals.css:3691` | `font-family: var(--font-mono);` |
| `src/app/globals.css:3732` | `font-family: var(--font-mono);` |
| `src/app/globals.css:3772` | `font-family: var(--font-mono);` |
| `src/app/globals.css:3813` | `font-family: var(--font-mono);` |
| `src/app/globals.css:3850` | `font-family: var(--font-mono);` |
| `src/components/sre/refinements.css:174` | `font: 500 0.68rem/1.4 var(--font-mono);` |
| `src/components/sre/refinements.css:284` | `.sre-root { --font-lab-sans: var(--font-geist); --font-lab-serif: var(--font-geist); font-family: var(--font-geist), sans-serif; }` |
| `src/components/sre/catalog.css:61` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/sre/catalog.css:68` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/sre/catalog.css:129` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/sre/catalog.css:137` | `font-family: var(--font-serif);` |
| `src/components/sre/catalog.css:234` | `font: 11px var(--font-mono);` |
| `src/components/sre/catalog.css:258` | `font: 12px var(--font-mono);` |
| `src/components/sre/catalog.css:314` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/sre/guided.css:87` | `font-family: var(--font-geist-mono), ui-monospace, monospace;` |
| `src/components/projects/SideProjectsView.tsx:12` | `<h1 className="mt-5 max-w-[16em] font-[family-name:var(--font-geist)] text-[clamp(2.6rem,5vw,4.15rem)] font-medium leading-[1.15] tracking-[-0.02em]">` |
| `src/components/projects/SideProjectsView.tsx:25` | `<span className="mt-5 block font-[family-name:var(--font-geist)] text-[clamp(2.2rem,3.5vw,3.1rem)] font-medium leading-[1.2] tracking-[-0.02em]">` |
| `src/components/projects/SideProjectsView.tsx:49` | `<span className="mt-4 block font-[family-name:var(--font-geist)] text-[clamp(1.85rem,2.4vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.02em]">` |
| `src/components/projects/SideProjectsView.tsx:71` | `<span className="mt-4 block font-[family-name:var(--font-geist)] text-[clamp(1.85rem,2.4vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.02em]">` |
| `src/components/sre/foundations.css:7` | `font: 600 0.95rem/1.4 var(--font-lab-sans), "Source Sans 3", sans-serif;` |
| `src/components/sre/foundations.css:85` | `font: 11px/1.6 var(--font-mono);` |
| `src/components/sre/laboratory.css:74` | `font: 0.75rem/1.6 var(--font-mono);` |
| `src/components/sre/laboratory.css:111` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/sre/laboratory.css:158` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/sre/laboratory.css:186` | `font: 500 clamp(1.5rem, 2.5vw, 2.4rem)/1.2 var(--font-mono);` |
| `src/components/sre/laboratory.css:285` | `font: 11px/1.5 var(--font-mono);` |
| `src/components/sre/laboratory.css:390` | `font: 10px var(--font-mono);` |
| `src/components/sre/laboratory.css:433` | `font-family: var(--font-mono);` |
| `src/components/sre/laboratory.css:465` | `font-family: var(--font-mono);` |
| `src/components/sre/laboratory.css:519` | `font-family: var(--font-mono);` |
| `src/components/sre/laboratory.css:651` | `font: 10px var(--font-mono);` |
| `src/components/sre/laboratory.css:683` | `font: 11px var(--font-mono);` |
| `src/components/sre/laboratory.css:710` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/sre/laboratory.css:723` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/sre/laboratory.css:753` | `font-family: var(--font-mono, ui-monospace, monospace);` |
| `src/components/sre/laboratory.css:809` | `font-family: var(--font-mono);` |
| `src/components/sre/laboratory.css:842` | `font: 550 17px/1.4 var(--font-sans);` |
| `src/components/sre/laboratory.css:847` | `font: 500 13px/1.4 var(--font-sans);` |
| `src/components/sre/laboratory.css:948` | `font: 12px/1.8 var(--font-mono);` |
| `src/components/sre/laboratory.css:972` | `font: 11px/1.8 var(--font-mono);` |
| `src/components/products/northlight/northlight.css:9` | `font-family: var(--font-geist), system-ui, sans-serif;` |
| `src/components/products/northlight/northlight.css:325` | `font-family: var(--font-lab-mono), ui-monospace, monospace;` |
| `src/components/products/northlight/northlight.css:582` | `font-family: var(--font-geist-mono), ui-monospace, monospace;` |
| `src/components/products/larder/larder.css:11` | `font-family: var(--font-geist), system-ui, sans-serif;` |
| `src/components/products/larder/larder.css:96` | `font-family: var(--font-lab-serif), Georgia, serif;` |
| `src/components/products/larder/larder.css:144` | `font-family: var(--font-lab-serif), Georgia, serif;` |
| `src/components/products/larder/larder.css:469` | `font-family: var(--font-lab-mono), ui-monospace, monospace;` |
| `src/components/products/larder/larder.css:593` | `font-family: var(--font-lab-mono), ui-monospace, monospace;` |
| `src/components/products/larder/larder.css:611` | `font-family: var(--font-lab-mono), ui-monospace, monospace;` |
| `src/components/products/porch/porch.css:11` | `font-family: var(--font-geist), system-ui, sans-serif;` |
| `src/components/products/product-labs.css:14` | `--pl-mono: var(--font-lab-mono), "IBM Plex Mono", ui-monospace, monospace;` |
| `src/components/products/product-labs.css:19` | `font-family: var(--font-geist), system-ui, sans-serif;` |
| `src/components/products/product-labs.css:119` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:481` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:596` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:648` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:677` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:738` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:780` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:863` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:889` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:901` | `font-family: var(--font-geist), system-ui, sans-serif;` |
| `src/components/products/product-labs.css:911` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:949` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:953` | `font-family: var(--font-geist), system-ui, sans-serif;` |
| `src/components/products/product-labs.css:998` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:1048` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:1051` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:1081` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:1101` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:1160` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:1185` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:1200` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:1236` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:1274` | `font-family: var(--font-geist), system-ui, sans-serif;` |
| `src/components/products/product-labs.css:1305` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:1488` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:1510` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:1575` | `font-family: var(--pl-mono);` |
| `src/components/products/product-labs.css:1581` | `font-family: var(--pl-mono);` |
| `src/components/learning/lesson-craft.css:11` | `font-family: var(--font-lab-sans), "Source Sans 3", sans-serif;` |
| `src/components/learning/lesson-craft.css:45` | `font-family: var(--font-lab-sans), "Source Sans 3", sans-serif;` |
| `src/components/learning/lesson-craft.css:68` | `font-family: var(--font-lab-sans), "Source Sans 3", sans-serif;` |
| `src/components/learning/lesson-craft.css:93` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/learning/lesson-craft.css:137` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/learning/lesson-craft.css:190` | `font-family: inherit;` |
| `src/components/learning/lesson-craft.css:223` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/learning/lesson-craft.css:375` | `font-family: var(--font-lab-serif), "Newsreader", Georgia, serif;` |
| `src/components/labs/labs-hub.css:6` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs-hub.css:55` | `font-family: var(--font-geist), system-ui, sans-serif;` |
| `src/components/labs/labs-hub.css:63` | `font-family: var(--font-lab-mono), ui-monospace, monospace;` |
| `src/components/labs/labs-hub.css:133` | `font-family: var(--font-lab-serif), Georgia, serif;` |
| `src/components/labs/labs-hub.css:157` | `font-family: var(--font-lab-serif), Georgia, serif;` |
| `src/components/labs/labs.css:10` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:46` | `font-family: var(--font-lab-mono), "IBM Plex Mono", ui-monospace, monospace;` |
| `src/components/labs/labs.css:101` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:117` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:125` | `font-family: var(--font-instrument), serif;` |
| `src/components/labs/labs.css:192` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:227` | `font-family: var(--font-lab-mono), "IBM Plex Mono", ui-monospace, monospace;` |
| `src/components/labs/labs.css:251` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:257` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:286` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:325` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:367` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:432` | `font-family: var(--font-lab-mono), "IBM Plex Mono", ui-monospace, monospace;` |
| `src/components/labs/labs.css:448` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:504` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:656` | `font-family: var(--font-lab-mono), "IBM Plex Mono", ui-monospace, monospace;` |
| `src/components/labs/labs.css:704` | `font-family: var(--font-lab-mono), "IBM Plex Mono", ui-monospace, monospace;` |
| `src/components/labs/labs.css:802` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:810` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:1014` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:1022` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:1073` | `font-family: var(--font-lab-mono), "IBM Plex Mono", ui-monospace, monospace;` |
| `src/components/labs/labs.css:1119` | `font-family: var(--font-lab-mono), "IBM Plex Mono", ui-monospace, monospace;` |
| `src/components/labs/labs.css:1126` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:1146` | `font-family: var(--font-lab-mono), "IBM Plex Mono", ui-monospace, monospace;` |
| `src/components/labs/labs.css:1315` | `font-family: var(--font-lab-mono), "IBM Plex Mono", ui-monospace, monospace;` |
| `src/components/labs/labs.css:1571` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:1609` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:1627` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:1731` | `font-family: var(--font-geist), sans-serif;` |
| `src/components/labs/labs.css:1911` | `.labs-mode-number { color: var(--lab-accent); font: 11px var(--font-geist-mono); letter-spacing: .08em; }` |
| `src/components/labs/labs.css:1936` | `font: 10px var(--font-geist-mono);` |
| `src/components/labs/labs.css:1973` | `font: 10px var(--font-geist-mono);` |

---

## 3. Raw colors / arbitrary values

Every hex / rgb / hsl / arbitrary Tailwind color-like token under `src/` outside a dedicated token file (none exists yet — design tokens are Phase 3). Full inventory:

| file:line | match |
|---|---|
| `src/lib/og.tsx:19` | `background: "#f4efe6",` |
| `src/lib/og.tsx:20` | `color: "#1c1915",` |
| `src/lib/og.tsx:34` | `<div style={{ width: 16, height: 16, background: "#b04f35", display: "flex" }} />` |
| `src/lib/og.tsx:38` | `<div style={{ display: "flex", fontSize: 26, color: "#5e564c" }}>Adewale Obadimu</div>` |
| `src/lib/products/northlight.ts:31` | `{ id: "long-coast", name: "The Long Coast", year: 2026, kind: "Documentary", length: "1 h 32 min", scene: "coast", blurb: "A winter with the ferry crews who still run the outer routes of the Norwegian` |
| `src/lib/products/northlight.ts:32` | `{ id: "ice-road", name: "Ice Road", year: 2025, kind: "Documentary", length: "58 min", scene: "ice", blurb: "Drivers on the frozen lakes of the Northwest Territories, through a seven-week season.", pa` |
| `src/lib/products/northlight.ts:33` | `{ id: "night-market", name: "Night Market", year: 2026, kind: "Drama", length: "1 h 47 min", scene: "market", blurb: "Two sisters run their mother’s noodle stall in Taichung and disagree about selling` |
| `src/lib/products/northlight.ts:34` | `{ id: "glasswork", name: "Glasswork", year: 2024, kind: "Series", length: "6 episodes", scene: "glass", blurb: "A Murano workshop takes on one commission too many.", palette: ["#0d1a1a", "#5fc4b8", "#` |
| `src/lib/products/northlight.ts:35` | `{ id: "lowlands", name: "Lowlands", year: 2025, kind: "Drama", length: "1 h 39 min", scene: "fields", blurb: "A tulip grower’s son comes home for the spring that decides the farm.", palette: ["#14180f` |
| `src/lib/products/northlight.ts:36` | `{ id: "foundry", name: "Salt and Iron", year: 2023, kind: "Documentary", length: "1 h 21 min", scene: "foundry", blurb: "The last bell foundry in the Midwest casts its final order.", palette: ["#140e0` |
| `src/lib/products/northlight.ts:64` | `palette: ["#0c1622", "#b9cbd4", "#f0b44c"],` |
| `src/components/motion/AmbientField.tsx:11` | `node: "rgba(222,162,124,0.85)",` |
| `src/components/motion/AmbientField.tsx:12` | `line: "rgba(173,79,54,0.28)",` |
| `src/components/motion/AmbientField.tsx:15` | `node: "rgba(94,168,168,0.9)",` |
| `src/components/motion/AmbientField.tsx:16` | `line: "rgba(58,120,128,0.32)",` |
| `src/components/motion/AmbientField.tsx:19` | `node: "rgba(148,168,196,0.9)",` |
| `src/components/motion/AmbientField.tsx:20` | `line: "rgba(90,112,148,0.3)",` |
| `src/components/motion/AmbientField.tsx:23` | `node: "rgba(150,168,110,0.88)",` |
| `src/components/motion/AmbientField.tsx:24` | `line: "rgba(100,120,72,0.28)",` |
| `src/components/sre/operations.css:3` | `--ops-line: #dde5e1;` |
| `src/components/sre/operations.css:4` | `--ops-ink: #18201c;` |
| `src/components/sre/operations.css:5` | `--ops-muted: #5a6762;` |
| `src/components/sre/operations.css:16` | `color: #526e5e;` |
| `src/components/sre/operations.css:38` | `background: #e5ebe6;` |
| `src/components/sre/operations.css:52` | `background: #fff;` |
| `src/components/sre/operations.css:53` | `box-shadow: 0 1px 4px #253a3220;` |
| `src/components/sre/operations.css:61` | `background: #fff;` |
| `src/components/sre/operations.css:84` | `background: #edf3ee;` |
| `src/components/sre/operations.css:109` | `background: #f7f9f6;` |
| `src/components/sre/operations.css:148` | `border: 1px solid #9baea1;` |
| `src/components/sre/operations.css:157` | `border-left: 2px solid #ad4f36;` |
| `src/components/sre/operations.css:161` | `border-color: #2e7353;` |
| `src/components/sre/operations.css:170` | `background: #fff;` |
| `src/components/sre/operations.css:189` | `background: #e8f0e9;` |
| `src/components/sre/operations.css:213` | `color: #688974;` |
| `src/components/sre/operations.css:228` | `background: #4d8967;` |
| `src/components/sre/operations.css:229` | `border: 1px solid #326146;` |
| `src/components/sre/operations.css:232` | `background: #b96a4e;` |
| `src/components/sre/operations.css:233` | `border-color: #8b4d38;` |
| `src/components/sre/operations.css:250` | `border-color: #3e7455;` |
| `src/components/sre/operations.css:251` | `color: #315c44;` |
| `src/components/sre/operations.css:255` | `background: #fff;` |
| `src/components/sre/operations.css:280` | `fill: #52675d;` |
| `src/components/sre/operations.css:283` | `stroke: #e1e8e2;` |
| `src/components/sre/operations.css:286` | `stroke: #3e7958;` |
| `src/components/sre/operations.css:315` | `background: #fff;` |
| `src/components/sre/operations.css:340` | `accent-color: #4a7658;` |
| `src/components/sre/operations.css:368` | `color: #315c44;` |
| `src/components/ProjectCard.tsx:15` | `cinnabar: "bg-[#faf4f0]",` |
| `src/components/ProjectCard.tsx:16` | `amber: "bg-[#faf6f1]",` |
| `src/components/ProjectCard.tsx:17` | `tide: "bg-[#f0f6f6]",` |
| `src/components/ProjectCard.tsx:89` | `className="group relative block h-full rounded-[1.75rem] border border-ink/10 bg-white p-px shadow-[0_36px_72px_-36px_rgba(26,35,48,0.22)] transition-[border-color,box-shadow] duration-700 hover:borde` |
| `src/components/ProjectCard.tsx:105` | `<span className="block overflow-hidden rounded-t-xl border border-b-0 border-ink/10 bg-white shadow-[0_-16px_40px_-28px_rgba(26,35,48,0.28)]">` |
| `src/components/ProjectCard.tsx:108` | `<span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3d7a8c]" />` |
| `src/components/projects/SideProjectsView.tsx:9` | `<div className="min-h-[100dvh] bg-[#f6f8f7] px-6 pb-28 pt-28 text-[#18201c] md:px-10 md:pt-32">` |
| `src/components/projects/SideProjectsView.tsx:11` | `<p className="text-base font-medium text-[#8d3d2c]">Projects</p>` |
| `src/components/projects/SideProjectsView.tsx:15` | `<ul className="mt-20 border-t border-[#e6ddd2]">` |
| `src/components/projects/SideProjectsView.tsx:21` | `className="group grid gap-8 border-b border-[#e6ddd2] py-12 transition-colors duration-200 hover:bg-[#fffdf9] md:grid-cols-[minmax(0,1.4fr)_auto] md:items-end md:py-16"` |
| `src/components/projects/SideProjectsView.tsx:24` | `<span className="text-base font-medium text-[#8d3d2c]">{featured.status}</span>` |
| `src/components/projects/SideProjectsView.tsx:28` | `<span className="mt-4 block max-w-xl text-lg leading-relaxed text-[#3d322c]">` |
| `src/components/projects/SideProjectsView.tsx:32` | `<span className="inline-flex items-center gap-2 text-base font-semibold text-[#8d3d2c] transition-transform duration-200 group-hover:translate-x-1.5 motion-reduce:transition-none motion-reduce:group-h` |
| `src/components/projects/SideProjectsView.tsx:45` | `className="group grid gap-6 border-b border-[#e6ddd2] py-12 transition-colors duration-200 hover:bg-[#fffdf9] md:grid-cols-[minmax(0,1.4fr)_auto] md:items-end"` |
| `src/components/projects/SideProjectsView.tsx:48` | `<span className="text-base font-medium text-[#8d3d2c]">{project.status}</span>` |
| `src/components/projects/SideProjectsView.tsx:52` | `<span className="mt-4 block max-w-xl text-lg leading-relaxed text-[#5c514a]">` |
| `src/components/projects/SideProjectsView.tsx:56` | `<span className="inline-flex items-center gap-2 text-base font-semibold text-[#8d3d2c] transition-transform duration-200 group-hover:translate-x-1.5 motion-reduce:transition-none motion-reduce:group-h` |
| `src/components/projects/SideProjectsView.tsx:67` | `className="group grid gap-6 border-b border-[#e6ddd2] py-12 transition-colors duration-200 hover:bg-[#fffdf9] md:grid-cols-[minmax(0,1.4fr)_auto] md:items-end"` |
| `src/components/projects/SideProjectsView.tsx:70` | `<span className="text-base font-medium text-[#8d3d2c]">In the browser</span>` |
| `src/components/projects/SideProjectsView.tsx:74` | `<span className="mt-4 block max-w-xl text-lg leading-relaxed text-[#5c514a]">` |
| `src/components/projects/SideProjectsView.tsx:78` | `<span className="inline-flex items-center gap-2 text-base font-semibold text-[#8d3d2c] transition-transform duration-200 group-hover:translate-x-1.5 motion-reduce:transition-none motion-reduce:group-h` |
| `src/components/sre/course.css:363` | `background: #17231e;` |
| `src/components/sre/course.css:364` | `color: #edf4ee;` |
| `src/components/sre/course.css:365` | `border: 1px solid #385547;` |
| `src/components/sre/course.css:385` | `border: 1px solid #61776b;` |
| `src/components/sre/course.css:393` | `color: #d5e4da;` |
| `src/components/sre/course.css:575` | `.course-workspace { margin: 32px 0; border: 1px solid #cbdcd7; border-radius: 16px; background: #fff; overflow: visible; color: #18201c; }` |
| `src/components/sre/course.css:576` | `.course-workspace-top { display: flex; justify-content: space-between; padding: 18px 24px; background: #f3f7f5; color: #1b6b62; border-bottom: 1px solid #d7e2df; font: 11px var(--font-geist-mono); let` |
| `src/components/sre/course.css:577` | `.course-step-tabs { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); border-bottom: 1px solid #d7e2df; background: #f6f8f7; }` |
| `src/components/sre/course.css:579` | `.course-step-tabs button[aria-current] { border-bottom-color: #1b6b62; background: white; color: #15574f; font-weight: 600; }` |
| `src/components/sre/course.css:584` | `.course-notebook { border-left: 1px solid #d7e2df; padding-left: 24px; }` |
| `src/components/sre/course.css:586` | `.course-notebook textarea { display: block; width: 100%; min-height: 240px; resize: vertical; padding: 14px; border: 1px solid #cbdcd7; border-radius: 8px; font: 14px/1.7 var(--font-geist),sans-serif;` |
| `src/components/sre/course.css:587` | `.course-notebook span, .course-workspace-caption { display: block; font-size: 12px !important; line-height: 1.6; color: #52656a; margin: 10px 0; }` |
| `src/components/sre/course.css:588` | `.course-notebook button, .course-workspace-controls button { min-height: 44px; padding: 10px 14px; border: 1px solid #cbdcd7; border-radius: 6px; font-size: 12px; cursor: pointer; }` |
| `src/components/sre/course.css:590` | `.course-workspace-controls { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 18px 24px; border-top: 1px solid #d7e2df; }` |
| `src/components/sre/course.css:591` | `.course-workspace-controls span { font-size: 11px; color: #52656a; }` |
| `src/components/sre/course.css:594` | `.course-report-result { padding: 18px; background: #edf8f1; border: 1px solid #accdb6; border-radius: 8px; font-size: 13px; }` |
| `src/components/sre/course.css:596` | `.course-report-error { color: #9d2d23; }` |
| `src/components/sre/course.css:597` | `@media(max-width: 1000px) { .course-workspace-body { grid-template-columns: 1fr; } .course-notebook { border-left: 0; border-top: 1px solid #d7e2df; padding: 24px 0 0; } }` |
| `src/components/sre/course.css:600` | `.course-launch-actions { padding: 18px; border: 1px solid #cbdcd7; border-radius: 8px; background: #f5f8f7; margin: 18px 0; }` |
| `src/components/sre/course.css:601` | `.course-launch-actions a { display: inline-flex; align-items: center; min-height: 44px; font-size: 13px; font-weight: 600; color: #17645b; text-decoration: underline; margin-right: 18px; }` |
| `src/lib/products/porch.ts:9` | `theo: { id: "theo", name: "Theo Park", street: "Winchester Ave", tone: "#3b6e8f" },` |
| `src/lib/products/porch.ts:10` | `rosa: { id: "rosa", name: "Rosa Delgado", street: "Leland Ave", tone: "#b2563f" },` |
| `src/lib/products/porch.ts:11` | `ade: { id: "ade", name: "Ade Martins", street: "Wilson Ave", tone: "#5b7f3a" },` |
| `src/lib/products/porch.ts:12` | `june: { id: "june", name: "June Whitaker", street: "Hermitage Ave", tone: "#7a5a9a" },` |
| `src/lib/products/porch.ts:13` | `marcus: { id: "marcus", name: "Marcus Lee", street: "Paulina St", tone: "#2f7a6e" },` |
| `src/lib/products/porch.ts:14` | `ines: { id: "ines", name: "Ines Duarte", street: "Lincoln Ave", tone: "#b07a1f" },` |
| `src/lib/products/porch.ts:15` | `hal: { id: "hal", name: "Hal Brennan", street: "Leland Ave", tone: "#5a6470" },` |
| `src/lib/products/porch.ts:16` | `priya: { id: "priya", name: "Priya Raman", street: "Wolcott Ave", tone: "#a04a6c" },` |
| `src/lib/products/porch.ts:17` | `sam: { id: "sam", name: "Sam Okoye", street: "Montrose Ave", tone: "#3e6a4c" },` |
| `src/lib/products/porch.ts:18` | `nell: { id: "nell", name: "Nell Fischer", street: "Ravenswood Ave", tone: "#8a5a3c" },` |
| `src/lib/products/porch.ts:19` | `chamber: { id: "chamber", name: "Ravenswood Chamber of Commerce", street: "4740 N Lincoln Ave", tone: "#1f4d6b" },` |
| `src/lib/products/porch.ts:20` | `ward47: { id: "ward47", name: "47th Ward Office", street: "4544 N Lincoln Ave", tone: "#4a4f7a" },` |
| `src/lib/products/porch.ts:21` | `library: { id: "library", name: "Sulzer Regional Library", street: "4455 N Lincoln Ave", tone: "#6b5a2a" },` |
| `src/components/learning/RequestEdge.tsx:22` | `live: "#2f7a7e",` |
| `src/components/learning/RequestEdge.tsx:23` | `strain: "#ad4f36",` |
| `src/components/learning/RequestEdge.tsx:24` | `open: "#ad4f36",` |
| `src/components/learning/RequestEdge.tsx:25` | `idle: "#8a97a8",` |
| `src/components/learning/RequestEdge.tsx:26` | `stopped: "#8a97a8",` |
| `src/components/learning/RequestEdge.tsx:70` | `<circle cx="8" cy="8" r="6.2" fill="#f4f7fa" stroke={color} strokeWidth="2" />` |
| `src/app/layout.tsx:72` | `themeColor: "#241c18",` |
| `src/components/sre/refinements.css:3` | `background: #1a2f29;` |
| `src/components/sre/refinements.css:4` | `border-color: #2f4f46;` |
| `src/components/sre/refinements.css:5` | `color: #eef6f3;` |
| `src/components/sre/refinements.css:6` | `box-shadow: 0 8px 24px #15282214;` |
| `src/components/sre/refinements.css:9` | `color: #b5d0c7;` |
| `src/components/sre/refinements.css:12` | `color: #c2d6cf;` |
| `src/components/sre/refinements.css:15` | `border-color: #3f6359;` |
| `src/components/sre/refinements.css:18` | `color: #d7ebe4;` |
| `src/components/sre/refinements.css:21` | `border-color: #4f7469;` |
| `src/components/sre/refinements.css:22` | `background: #243f37;` |
| `src/components/sre/refinements.css:25` | `color: #d5ebe3;` |
| `src/components/sre/refinements.css:28` | `accent-color: #9ecfc3;` |
| `src/components/sre/refinements.css:31` | `background: #f3f7f5;` |
| `src/components/sre/refinements.css:32` | `border-color: #d5e0db;` |
| `src/components/sre/refinements.css:45` | `12px 14px 0 #dfe6dc,` |
| `src/components/sre/refinements.css:46` | `0 15px 40px #22382c10;` |
| `src/components/sre/refinements.css:54` | `background: #d9e0d8;` |
| `src/components/sre/refinements.css:57` | `background: #39735b;` |
| `src/components/sre/refinements.css:60` | `background: #edf2e9;` |
| `src/components/sre/refinements.css:61` | `color: #325e48;` |
| `src/components/sre/refinements.css:62` | `border-color: #c4d2c0;` |
| `src/components/sre/refinements.css:95` | `color: #19281f;` |
| `src/components/sre/refinements.css:96` | `background: #dc9677;` |
| `src/components/sre/refinements.css:103` | `background: #99452f;` |
| `src/components/sre/refinements.css:115` | `background: #f3efe5;` |
| `src/components/sre/refinements.css:126` | `border: 1px solid #cbd8cf;` |
| `src/components/sre/refinements.css:132` | `background: #213b30;` |
| `src/components/sre/refinements.css:133` | `border-color: #213b30;` |
| `src/components/sre/refinements.css:134` | `color: #fff;` |
| `src/components/sre/refinements.css:149` | `.ops-transport .product-button:hover { background:#7d3827; }` |
| `src/components/sre/refinements.css:177` | `color: var(--exp-faint, #6f625a);` |
| `src/components/sre/refinements.css:202` | `border: 1px solid var(--exp-line, #e6ddd2);` |
| `src/components/sre/refinements.css:204` | `background: var(--exp-panel-raise, #fff);` |
| `src/components/sre/refinements.css:206` | `color: var(--exp-muted, #5c514a);` |
| `src/components/sre/refinements.css:209` | `color: var(--exp-fg, #241c18);` |
| `src/components/sre/refinements.css:210` | `box-shadow: inset 0 -2px 0 var(--exp-accent, #8d3d2c);` |
| `src/components/sre/refinements.css:213` | `color: var(--exp-fg, #241c18);` |
| `src/components/sre/refinements.css:219` | `border: 1px solid var(--exp-line-strong, #d4c8ba);` |
| `src/components/sre/refinements.css:223` | `border-color: var(--exp-signal, #246366);` |
| `src/components/sre/refinements.css:224` | `background: var(--exp-signal, #246366);` |
| `src/components/sre/refinements.css:235` | `background: var(--exp-line, #e6ddd2);` |
| `src/components/sre/refinements.css:239` | `background: var(--exp-accent, #8d3d2c);` |
| `src/components/sre/refinements.css:244` | `border: 1px solid var(--exp-line, #e6ddd2);` |
| `src/components/sre/refinements.css:246` | `background: var(--exp-panel-raise, #fff);` |
| `src/components/sre/refinements.css:247` | `color: var(--exp-fg, #241c18);` |
| `src/components/sre/refinements.css:252` | `border-color: color-mix(in srgb, var(--exp-signal, #246366) 45%, var(--exp-line, #e6ddd2));` |
| `src/app/icon.tsx:13` | `background: "#b04f35",` |
| `src/components/learning/lesson-craft.css:2` | `--lab-ink: #241c18;` |
| `src/components/learning/lesson-craft.css:3` | `--lab-muted: #3e342c;` |
| `src/components/learning/lesson-craft.css:4` | `--lab-accent: #8d3d2c;` |
| `src/components/learning/lesson-craft.css:5` | `background: #f6f1ea;` |
| `src/components/learning/lesson-craft.css:6` | `color: #241c18;` |
| `src/components/learning/lesson-craft.css:14` | `color: #8d3d2c;` |
| `src/components/learning/lesson-craft.css:19` | `color: #3e342c;` |
| `src/components/learning/lesson-craft.css:32` | `--exp-fg: #241c18;` |
| `src/components/learning/lesson-craft.css:33` | `--exp-muted: #3e342c;` |
| `src/components/learning/lesson-craft.css:34` | `--exp-faint: #5c514a;` |
| `src/components/learning/lesson-craft.css:35` | `--exp-amber-text: #6d4a32;` |
| `src/components/learning/lesson-craft.css:36` | `--lab-ink: #241c18;` |
| `src/components/learning/lesson-craft.css:37` | `--lab-muted: #3e342c;` |
| `src/components/learning/lesson-craft.css:38` | `color: #241c18;` |
| `src/components/learning/lesson-craft.css:49` | `color: var(--exp-fg, #241c18);` |
| `src/components/learning/lesson-craft.css:61` | `color: #8d3d2c;` |
| `src/components/learning/lesson-craft.css:72` | `color: var(--lab-accent, var(--exp-accent-text, #8d3d2c));` |
| `src/components/learning/lesson-craft.css:98` | `color: var(--lab-ink, var(--exp-fg, #241c18));` |
| `src/components/learning/lesson-craft.css:124` | `color: var(--lab-muted, var(--exp-muted, #5c514a));` |
| `src/components/learning/lesson-craft.css:141` | `color: var(--lab-ink, var(--exp-fg, #241c18));` |
| `src/components/learning/lesson-craft.css:187` | `border-bottom: 1px solid color-mix(in srgb, var(--lab-accent, #8d3d2c) 22%, transparent);` |
| `src/components/learning/lesson-craft.css:189` | `color: var(--lab-muted, var(--exp-muted, #5c514a));` |
| `src/components/learning/lesson-craft.css:199` | `color: var(--lab-accent, var(--exp-accent-text, #8d3d2c));` |
| `src/components/learning/lesson-craft.css:218` | `color: var(--lab-accent, var(--exp-accent-text, #8d3d2c));` |
| `src/components/learning/lesson-craft.css:228` | `color: var(--lab-ink, var(--exp-fg, #241c18));` |
| `src/components/learning/lesson-craft.css:235` | `color: var(--lab-muted, var(--exp-muted, #5c514a));` |
| `src/components/learning/lesson-craft.css:255` | `background: #d4c8ba;` |
| `src/components/learning/lesson-craft.css:260` | `background: #8d3d2c;` |
| `src/components/learning/lesson-craft.css:267` | `color: var(--lab-ink, var(--exp-fg, #241c18));` |
| `src/components/learning/lesson-craft.css:277` | `color: var(--lab-accent, var(--exp-accent-text, #8d3d2c));` |
| `src/components/learning/lesson-craft.css:293` | `border-top: 1px solid var(--lab-line, var(--exp-line, #e6ddd2));` |
| `src/components/learning/lesson-craft.css:305` | `border: 1px solid var(--lab-line, var(--exp-line, #e6ddd2));` |
| `src/components/learning/lesson-craft.css:307` | `background: #fffdf9;` |
| `src/components/learning/lesson-craft.css:314` | `color: var(--lab-accent, var(--exp-accent-text, #8d3d2c));` |
| `src/components/learning/lesson-craft.css:320` | `border-top: 1px solid var(--lab-line, var(--exp-line, #e6ddd2));` |
| `src/components/learning/lesson-craft.css:337` | `background: #2a211c;` |
| `src/components/learning/lesson-craft.css:338` | `color: #f6f1ea;` |
| `src/components/learning/lesson-craft.css:344` | `box-shadow: 0 16px 40px -24px rgba(0, 0, 0, 0.55);` |
| `src/app/apple-icon.tsx:13` | `background: "#f4efe6",` |
| `src/app/apple-icon.tsx:19` | `<div style={{ width: 112, height: 112, background: "#b04f35", display: "flex" }} />` |
| `src/components/sre/laboratory.css:3` | `--exp-fg: #18201c;` |
| `src/components/sre/laboratory.css:4` | `--exp-muted: #5a6762;` |
| `src/components/sre/laboratory.css:5` | `--exp-faint: #6e7a74;` |
| `src/components/sre/laboratory.css:6` | `--exp-panel: #f6f8f7;` |
| `src/components/sre/laboratory.css:7` | `--exp-panel-raise: #ffffff;` |
| `src/components/sre/laboratory.css:8` | `--exp-line: #dde5e1;` |
| `src/components/sre/laboratory.css:9` | `--exp-line-strong: #c5d0cb;` |
| `src/components/sre/laboratory.css:10` | `--exp-signal: #1b6b62;` |
| `src/components/sre/laboratory.css:11` | `--exp-kicker: #1b6b62;` |
| `src/components/sre/laboratory.css:12` | `--exp-accent: #1b6b62;` |
| `src/components/sre/laboratory.css:13` | `--exp-accent-text: #1b6b62;` |
| `src/components/sre/laboratory.css:14` | `--exp-amber-text: #3d5c56;` |
| `src/components/sre/laboratory.css:16` | `--exp-miss: #b85a3a;` |
| `src/components/sre/laboratory.css:17` | `--exp-miss-text: #8d3d2c;` |
| `src/components/sre/laboratory.css:18` | `--exp-host: #1b6b62;` |
| `src/components/sre/laboratory.css:35` | `box-shadow: 0 28px 80px -40px rgba(18, 32, 28, 0.45);` |
| `src/components/sre/laboratory.css:38` | `--exp-fg: #e5eee9;` |
| `src/components/sre/laboratory.css:39` | `--exp-muted: #b2c4bd;` |
| `src/components/sre/laboratory.css:40` | `--exp-faint: #afc4bc;` |
| `src/components/sre/laboratory.css:41` | `--exp-panel: #151e1b;` |
| `src/components/sre/laboratory.css:42` | `--exp-panel-raise: #1d2924;` |
| `src/components/sre/laboratory.css:43` | `--exp-line: #34483f;` |
| `src/components/sre/laboratory.css:44` | `--exp-line-strong: #658376;` |
| `src/components/sre/laboratory.css:45` | `--exp-signal: #8ac8b8;` |
| `src/components/sre/laboratory.css:46` | `--exp-kicker: #8ac8b8;` |
| `src/components/sre/laboratory.css:47` | `--exp-accent: #dc9677;` |
| `src/components/sre/laboratory.css:48` | `--exp-accent-text: #efb199;` |
| `src/components/sre/laboratory.css:49` | `--exp-amber-text: #8ac8b8;` |
| `src/components/sre/laboratory.css:50` | `--exp-miss: #e09a78;` |
| `src/components/sre/laboratory.css:51` | `--exp-miss-text: #efb199;` |
| `src/components/sre/laboratory.css:52` | `--exp-host: #8ac8b8;` |
| `src/app/news/page.tsx:25` | `<main id="main" className="min-h-[100dvh] bg-[#f6f8f7] px-6 pb-28 pt-28 text-[#18201c] md:px-10 md:pt-32">` |
| `src/app/news/page.tsx:27` | `<p className="text-base font-medium text-[#8d3d2c]">News</p>` |
| `src/app/news/page.tsx:35` | `<ul className="mt-8 border-t border-[#e6ddd2]">` |
| `src/app/news/page.tsx:37` | `<li key={story.id} className="border-b border-[#e6ddd2] py-12 md:py-16">` |
| `src/app/news/page.tsx:59` | `<article className="mt-20 border-t border-[#e6ddd2] py-14 md:py-20">` |
| `src/app/news/page.tsx:65` | `<a href={story.href} target="_blank" rel="noopener noreferrer" className="hover:text-[#8d3d2c]">` |
| `src/app/news/page.tsx:69` | `<p className="mt-4 max-w-xl text-lg leading-relaxed text-[#3d322c]">{story.blurb}</p>` |
| `src/app/news/page.tsx:84` | `<a href={story.href} target="_blank" rel="noopener noreferrer" className="transition-colors group-hover:text-[#8d3d2c]">` |
| `src/app/news/page.tsx:88` | `<p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#5c514a]">{story.blurb}</p>` |
| `src/app/news/page.tsx:98` | `<span className="font-medium text-[#8d3d2c]">{story.kind}</span>` |
| `src/app/news/page.tsx:99` | `<time dateTime={story.date} className="text-[#5c514a]">` |
| `src/app/news/page.tsx:102` | `<span className="text-[#5c514a]">{story.source}</span>` |
| `src/app/news/page.tsx:113` | `<div className={`flex ${frame} items-center bg-[#f4efe8] p-8`}>` |
| `src/app/news/page.tsx:114` | `<p className="font-[family-name:var(--font-lab-serif)] text-4xl font-medium tracking-[-0.03em] text-[#8d3d2c]">` |
| `src/app/news/page.tsx:116` | `<span className="mt-2 block text-lg font-normal text-[#5c514a]">UA Little Rock, 2020</span>` |
| `src/app/news/page.tsx:126` | `className={`group block bg-[#f4efe8] ${banner \|\| story.fit === "contain" ? "" : `overflow-hidden ${frame}`}`}` |
| `src/app/news/page.tsx:148` | `className="inline-flex items-center gap-2 text-base font-semibold text-[#8d3d2c] transition-transform duration-200 hover:translate-x-1.5 motion-reduce:transition-none motion-reduce:hover:translate-x-0` |
| `src/app/news/page.tsx:155` | `<ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-base text-[#5c514a]">` |
| `src/app/news/page.tsx:158` | `<a href={link.href} target="_blank" rel="noopener noreferrer" className="underline decoration-[#e6ddd2] underline-offset-4 hover:text-[#241c18]">` |
| `src/app/news/page.tsx:166` | `<p className="mt-3 text-sm leading-relaxed text-[#6f625a]">{story.credit}</p>` |
| `src/components/sre/foundations.css:2` | `--product-accent: #1b6b62;` |
| `src/components/sre/foundations.css:3` | `--product-healthy: #1b6b62;` |
| `src/components/sre/foundations.css:4` | `--product-critical: #a63d2c;` |
| `src/components/sre/foundations.css:10` | `color: var(--exp-accent-text, #1b6b62);` |
| `src/components/sre/foundations.css:21` | `background: #1b6b62;` |
| `src/components/sre/foundations.css:22` | `color: #fff;` |
| `src/components/sre/foundations.css:29` | `background: #15574f;` |
| `src/components/sre/foundations.css:96` | `--product-healthy: #8ac8b8;` |
| `src/app/globals.css:5` | `--night: #241c18;` |
| `src/app/globals.css:6` | `--ink: #2b221d;` |
| `src/app/globals.css:7` | `--ink-raise: #2f2620;` |
| `src/app/globals.css:8` | `--cream: #f5efe5;` |
| `src/app/globals.css:9` | `--paper: #ede5d7;` |
| `src/app/globals.css:10` | `--muted: #6f6359;` |
| `src/app/globals.css:11` | `--cinnabar: #ad4f36;` |
| `src/app/globals.css:12` | `--crimson: #974031;` |
| `src/app/globals.css:13` | `--amber: #dea27c;` |
| `src/app/globals.css:15` | `--tide: #3d7a7e;` |
| `src/app/globals.css:16` | `--tide-soft: #5ea8a8;` |
| `src/app/globals.css:17` | `--slate: #3d4a5c;` |
| `src/app/globals.css:18` | `--slate-soft: #94a8c4;` |
| `src/app/globals.css:19` | `--moss: #5c6b42;` |
| `src/app/globals.css:20` | `--moss-soft: #96a86e;` |
| `src/app/globals.css:21` | `--signal: #6b9e9a;` |
| `src/app/globals.css:23` | `--drill-fg: #18201c;` |
| `src/app/globals.css:24` | `--drill-muted: #5a6762;` |
| `src/app/globals.css:25` | `--drill-faint: #6e7a74;` |
| `src/app/globals.css:26` | `--drill-kicker: #1b6b62;` |
| `src/app/globals.css:27` | `--drill-accent-text: #1b6b62;` |
| `src/app/globals.css:28` | `--drill-line: color-mix(in srgb, #18201c 10%, transparent);` |
| `src/app/globals.css:29` | `--drill-line-strong: color-mix(in srgb, #18201c 18%, transparent);` |
| `src/app/globals.css:30` | `--drill-panel: #ffffff;` |
| `src/app/globals.css:31` | `--drill-panel-soft: color-mix(in srgb, #f6f8f7 88%, #e8efeb 12%);` |
| `src/app/globals.css:32` | `--drill-accent: #1b6b62;` |
| `src/app/globals.css:33` | `--drill-signal: #1b6b62;` |
| `src/app/globals.css:34` | `--drill-warn: #a63d2c;` |
| `src/app/globals.css:35` | `--drill-track: color-mix(in srgb, #18201c 8%, transparent);` |
| `src/app/globals.css:39` | `--color-night: #241c18;` |
| `src/app/globals.css:40` | `--color-ink: #2b221d;` |
| `src/app/globals.css:41` | `--color-ink-raise: #2f2620;` |
| `src/app/globals.css:42` | `--color-cocoa: #342923;` |
| `src/app/globals.css:43` | `--color-ember: #3a2b23;` |
| `src/app/globals.css:44` | `--color-cream: #f5efe5;` |
| `src/app/globals.css:45` | `--color-paper: #ede5d7;` |
| `src/app/globals.css:46` | `--color-muted: #6f6359;` |
| `src/app/globals.css:47` | `--color-cinnabar: #ad4f36;` |
| `src/app/globals.css:48` | `--color-crimson: #974031;` |
| `src/app/globals.css:49` | `--color-amber: #dea27c;` |
| `src/app/globals.css:50` | `--color-tide: #3d7a7e;` |
| `src/app/globals.css:51` | `--color-tide-soft: #5ea8a8;` |
| `src/app/globals.css:52` | `--color-slate: #3d4a5c;` |
| `src/app/globals.css:53` | `--color-slate-soft: #94a8c4;` |
| `src/app/globals.css:54` | `--color-moss: #5c6b42;` |
| `src/app/globals.css:55` | `--color-moss-soft: #96a86e;` |
| `src/app/globals.css:56` | `--color-signal: #6b9e9a;` |
| `src/app/globals.css:77` | `color: #fff;` |
| `src/app/globals.css:136` | `color: #e09a78;` |
| `src/app/globals.css:140` | `color: #e09a78;` |
| `src/app/globals.css:145` | `-webkit-text-stroke: 1px rgba(245, 239, 229, 0.28);` |
| `src/app/globals.css:316` | `linear-gradient(to bottom, transparent 0%, #000 12%, #000 50%, transparent 97%),` |
| `src/app/globals.css:317` | `linear-gradient(to right, transparent 0%, #000 22%);` |
| `src/app/globals.css:319` | `linear-gradient(to bottom, transparent 0%, #000 12%, #000 50%, transparent 97%),` |
| `src/app/globals.css:320` | `linear-gradient(to right, transparent 0%, #000 22%);` |
| `src/app/globals.css:328` | `linear-gradient(to right, transparent 4%, rgba(0, 0, 0, 0.5) 28%, #000 50%),` |
| `src/app/globals.css:329` | `linear-gradient(to top, transparent 0%, #000 26%, #000 88%, transparent 100%);` |
| `src/app/globals.css:331` | `linear-gradient(to right, transparent 4%, rgba(0, 0, 0, 0.5) 28%, #000 50%),` |
| `src/app/globals.css:332` | `linear-gradient(to top, transparent 0%, #000 26%, #000 88%, transparent 100%);` |
| `src/app/globals.css:383` | `border-color: rgba(245, 239, 229, 0.35);` |
| `src/app/globals.css:446` | `--reader-bg: #c9c8c3;` |
| `src/app/globals.css:447` | `--reader-chrome: #c2c1bc;` |
| `src/app/globals.css:448` | `--reader-page: #ffffff;` |
| `src/app/globals.css:449` | `--reader-fg: #121110;` |
| `src/app/globals.css:450` | `--reader-muted: rgba(18, 17, 16, 0.72);` |
| `src/app/globals.css:451` | `--reader-desk: #c8c7c1;` |
| `src/app/globals.css:456` | `--reader-bg: #0e0d0c;` |
| `src/app/globals.css:457` | `--reader-chrome: #151311;` |
| `src/app/globals.css:458` | `--reader-page: #080707;` |
| `src/app/globals.css:459` | `--reader-fg: #f3eee6;` |
| `src/app/globals.css:460` | `--reader-muted: rgba(243, 238, 230, 0.78);` |
| `src/app/globals.css:461` | `--reader-desk: #100e0c;` |
| `src/app/globals.css:466` | `--reader-bg: #e4d9c6;` |
| `src/app/globals.css:467` | `--reader-chrome: #dbd0bb;` |
| `src/app/globals.css:468` | `--reader-page: #f6edd9;` |
| `src/app/globals.css:469` | `--reader-fg: #2b221d;` |
| `src/app/globals.css:470` | `--reader-muted: rgba(43, 34, 29, 0.74);` |
| `src/app/globals.css:471` | `--reader-desk: #ddd2bc;` |
| `src/app/globals.css:529` | `--reader-bg: #c9c8c3;` |
| `src/app/globals.css:530` | `--reader-chrome: #c2c1bc;` |
| `src/app/globals.css:531` | `--reader-page: #ffffff;` |
| `src/app/globals.css:532` | `--reader-fg: #121110;` |
| `src/app/globals.css:533` | `--reader-muted: rgba(18, 17, 16, 0.72);` |
| `src/app/globals.css:536` | `--reader-desk: #c8c7c1;` |
| `src/app/globals.css:561` | `filter: drop-shadow(0 18px 40px rgba(28, 22, 16, 0.18));` |
| `src/app/globals.css:590` | `linear-gradient(90deg, rgba(20, 18, 16, 0.035) 0%, transparent 1.1rem),` |
| `src/app/globals.css:594` | `0 1px 0 rgba(255, 255, 255, 0.72) inset,` |
| `src/app/globals.css:595` | `0 0 0 1px rgba(20, 18, 16, 0.05),` |
| `src/app/globals.css:596` | `0 18px 36px -28px rgba(20, 18, 16, 0.42);` |
| `src/app/globals.css:600` | `box-shadow: inset 2px 0 0 #c56a3a;` |
| `src/app/globals.css:618` | `rgba(40, 24, 12, 0.08) 45%,` |
| `src/app/globals.css:619` | `rgba(40, 24, 12, 0.22) 100%` |
| `src/app/globals.css:635` | `rgba(40, 24, 12, 0.09) 0%,` |
| `src/app/globals.css:636` | `rgba(40, 24, 12, 0.03) 45%,` |
| `src/app/globals.css:651` | `linear-gradient(90deg, rgba(255, 255, 255, 0.03) 0%, transparent 1rem),` |
| `src/app/globals.css:654` | `0 1px 0 rgba(255, 245, 230, 0.035) inset,` |
| `src/app/globals.css:655` | `0 28px 56px -24px rgba(0, 0, 0, 0.78),` |
| `src/app/globals.css:656` | `0 10px 22px -14px rgba(0, 0, 0, 0.55),` |
| `src/app/globals.css:657` | `-1px 0 0 rgba(255, 255, 255, 0.03);` |
| `src/app/globals.css:664` | `rgba(0, 0, 0, 0.28) 45%,` |
| `src/app/globals.css:665` | `rgba(0, 0, 0, 0.55) 100%` |
| `src/app/globals.css:739` | `color: var(--cinnabar, #c45c3e);` |
| `src/app/globals.css:746` | `background: var(--cinnabar, #c45c3e);` |
| `src/app/globals.css:773` | `box-shadow: inset 0 1px 0 color-mix(in srgb, #fff 40%, transparent);` |
| `src/app/globals.css:782` | `border-color: color-mix(in srgb, var(--cinnabar, #c45c3e) 45%, transparent);` |
| `src/app/globals.css:783` | `background: color-mix(in srgb, var(--cinnabar, #c45c3e) 6%, var(--reader-page));` |
| `src/app/globals.css:786` | `inset 0 1px 0 color-mix(in srgb, #fff 50%, transparent),` |
| `src/app/globals.css:787` | `0 10px 24px -18px rgba(28, 22, 16, 0.45);` |
| `src/app/globals.css:798` | `color: var(--cinnabar, #c45c3e);` |
| `src/app/globals.css:799` | `background: color-mix(in srgb, var(--cinnabar, #c45c3e) 12%, transparent);` |
| `src/app/globals.css:809` | `color: var(--cinnabar, #c45c3e);` |
| `src/app/globals.css:833` | `background: color-mix(in srgb, #fff 4%, var(--reader-page));` |
| `src/app/globals.css:903` | `border: 1px solid rgba(43, 34, 29, 0.12);` |
| `src/app/globals.css:904` | `background: rgba(43, 34, 29, 0.06);` |
| `src/app/globals.css:931` | `border: 1px solid rgba(43, 34, 29, 0.18);` |
| `src/app/globals.css:932` | `background: #1a1612;` |
| `src/app/globals.css:933` | `box-shadow: 0 10px 28px -22px rgba(40, 24, 12, 0.65);` |
| `src/app/globals.css:941` | `border-bottom: 1px solid rgba(245, 239, 229, 0.1);` |
| `src/app/globals.css:943` | `background: rgba(245, 239, 229, 0.04);` |
| `src/app/globals.css:951` | `color: rgba(245, 239, 229, 0.62);` |
| `src/app/globals.css:971` | `border: 1px solid rgba(245, 239, 229, 0.28);` |
| `src/app/globals.css:972` | `background: rgba(245, 239, 229, 0.12);` |
| `src/app/globals.css:978` | `color: #f5efe5;` |
| `src/app/globals.css:983` | `background: rgba(173, 79, 54, 0.35);` |
| `src/app/globals.css:984` | `border-color: rgba(222, 162, 124, 0.7);` |
| `src/app/globals.css:988` | `border-color: #7bc9a0;` |
| `src/app/globals.css:989` | `color: #7bc9a0;` |
| `src/app/globals.css:1003` | `border: 1px solid rgba(43, 34, 29, 0.1);` |
| `src/app/globals.css:1028` | `border: 1px solid rgba(43, 34, 29, 0.14);` |
| `src/app/globals.css:1033` | `background: rgba(43, 34, 29, 0.05);` |
| `src/app/globals.css:1068` | `border-top: 1px solid rgba(43, 34, 29, 0.15);` |
| `src/app/globals.css:1078` | `background: rgba(173, 79, 54, 0.08);` |
| `src/app/globals.css:1082` | `border-left-color: #1b5c40;` |
| `src/app/globals.css:1083` | `background: rgba(27, 92, 64, 0.08);` |
| `src/app/globals.css:1087` | `border-left-color: #6f6359;` |
| `src/app/globals.css:1088` | `background: rgba(111, 99, 89, 0.1);` |
| `src/app/globals.css:1182` | `box-shadow: 0 22px 44px -26px rgba(28, 22, 16, 0.55);` |
| `src/app/globals.css:1193` | `rgba(255, 248, 235, 0.18) 78%,` |
| `src/app/globals.css:1194` | `rgba(40, 24, 12, 0.08) 100%` |
| `src/app/globals.css:1246` | `--drill-fg: #1a2330;` |
| `src/app/globals.css:1247` | `--drill-muted: #3a4656;` |
| `src/app/globals.css:1248` | `--drill-faint: #3e4c5e;` |
| `src/app/globals.css:1249` | `--drill-kicker: #1f5f64;` |
| `src/app/globals.css:1250` | `--drill-accent-text: #8d3e2b;` |
| `src/app/globals.css:1251` | `--drill-line: color-mix(in srgb, #1a2330 10%, transparent);` |
| `src/app/globals.css:1252` | `--drill-line-strong: color-mix(in srgb, #1a2330 18%, transparent);` |
| `src/app/globals.css:1253` | `--drill-panel: #ffffff;` |
| `src/app/globals.css:1254` | `--drill-panel-soft: color-mix(in srgb, #f3f7fa 88%, #e8eef4 12%);` |
| `src/app/globals.css:1255` | `--drill-accent: #ad4f36;` |
| `src/app/globals.css:1256` | `--drill-signal: #2f7a7e;` |
| `src/app/globals.css:1257` | `--drill-warn: #b45309;` |
| `src/app/globals.css:1258` | `--drill-track: color-mix(in srgb, #1a2330 8%, transparent);` |
| `src/app/globals.css:1261` | `background: #f4f7fa;` |
| `src/app/globals.css:1264` | `0 1px 0 color-mix(in srgb, #fff 80%, transparent),` |
| `src/app/globals.css:1265` | `0 36px 80px -48px rgba(26, 35, 48, 0.28);` |
| `src/app/globals.css:1270` | `--drill-fg: #e8edf4;` |
| `src/app/globals.css:1271` | `--drill-muted: #d2dae4;` |
| `src/app/globals.css:1272` | `--drill-faint: #c3cedc;` |
| `src/app/globals.css:1273` | `--drill-kicker: #7dbebf;` |
| `src/app/globals.css:1274` | `--drill-accent-text: #f0b2a2;` |
| `src/app/globals.css:1275` | `--drill-line: color-mix(in srgb, #e8edf4 12%, transparent);` |
| `src/app/globals.css:1276` | `--drill-line-strong: color-mix(in srgb, #e8edf4 22%, transparent);` |
| `src/app/globals.css:1277` | `--drill-panel: #12151a;` |
| `src/app/globals.css:1278` | `--drill-panel-soft: #181c22;` |
| `src/app/globals.css:1279` | `--drill-track: color-mix(in srgb, #e8edf4 10%, transparent);` |
| `src/app/globals.css:1281` | `background: #0e1116;` |
| `src/app/globals.css:1282` | `box-shadow: 0 36px 80px -48px rgba(0, 0, 0, 0.65);` |
| `src/app/globals.css:1290` | `box-shadow: 0 1px 0 color-mix(in srgb, #fff 55%, transparent);` |
| `src/app/globals.css:1323` | `color: var(--drill-signal, #1b6b62);` |
| `src/app/globals.css:1373` | `box-shadow: 0 14px 36px -28px rgba(26, 35, 48, 0.35);` |
| `src/app/globals.css:1425` | `color: #fff;` |
| `src/app/globals.css:1434` | `background: #974031;` |
| `src/app/globals.css:1441` | `border: 1px solid var(--drill-line-strong, color-mix(in srgb, #1a2330 18%, transparent));` |
| `src/app/globals.css:1442` | `color: var(--drill-fg, #1a2330);` |
| `src/app/globals.css:1447` | `background: color-mix(in srgb, var(--drill-panel, #fff) 70%, transparent);` |
| `src/app/globals.css:1451` | `border-color: color-mix(in srgb, var(--drill-signal, #2f7a7e) 45%, transparent);` |
| `src/app/globals.css:1452` | `color: var(--drill-signal, #2f7a7e);` |
| `src/app/globals.css:1460` | `background: var(--drill-track, color-mix(in srgb, #1a2330 12%, transparent));` |
| `src/app/globals.css:1470` | `background: var(--drill-signal, #2f7a7e);` |
| `src/app/globals.css:1471` | `border: 2px solid var(--drill-panel, #fff);` |
| `src/app/globals.css:1472` | `box-shadow: 0 1px 2px rgba(26, 35, 48, 0.16), 0 0 0 1px color-mix(in srgb, var(--drill-signal, #2f7a7e) 35%, transparent);` |
| `src/app/globals.css:1480` | `background: var(--drill-signal, #2f7a7e);` |
| `src/app/globals.css:1481` | `border: 2px solid var(--drill-panel, #fff);` |
| `src/app/globals.css:1497` | `--learn-fg: #18201c;` |
| `src/app/globals.css:1498` | `--learn-muted: #5a6762;` |
| `src/app/globals.css:1499` | `--learn-faint: #6e7a74;` |
| `src/app/globals.css:1500` | `--learn-line: #dde5e1;` |
| `src/app/globals.css:1501` | `--learn-line-strong: #c5d0cb;` |
| `src/app/globals.css:1502` | `--learn-panel: #f6f8f7;` |
| `src/app/globals.css:1503` | `--learn-panel-raise: #ffffff;` |
| `src/app/globals.css:1504` | `--learn-accent: #1b6b62;` |
| `src/app/globals.css:1505` | `--learn-signal: #1b6b62;` |
| `src/app/globals.css:1506` | `--learn-console: #121916;` |
| `src/app/globals.css:1507` | `--learn-console-fg: #dce8e3;` |
| `src/app/globals.css:1508` | `--learn-console-muted: #8a9a93;` |
| `src/app/globals.css:1557` | `border: 1px solid var(--learn-line, #dde5e1);` |
| `src/app/globals.css:1559` | `background: #fff;` |
| `src/app/globals.css:1560` | `color: var(--learn-fg, #18201c);` |
| `src/app/globals.css:1568` | `border-color: var(--learn-accent, #1b6b62);` |
| `src/app/globals.css:1569` | `color: var(--learn-accent, #1b6b62);` |
| `src/app/globals.css:1608` | `border: 1px solid var(--learn-line, #dde5e1);` |
| `src/app/globals.css:1610` | `background: var(--learn-panel, #f6f8f7);` |
| `src/app/globals.css:1613` | `box-shadow: 0 28px 80px -40px rgba(18, 32, 28, 0.45);` |
| `src/app/globals.css:1638` | `border: 1px solid var(--learn-line, #dde5e1);` |
| `src/app/globals.css:1640` | `background: var(--learn-panel, #f6f8f7);` |
| `src/app/globals.css:1643` | `box-shadow: 0 28px 80px -40px rgba(18, 32, 28, 0.45);` |
| `src/app/globals.css:1665` | `color: var(--learn-faint, #8a97a8);` |
| `src/app/globals.css:1671` | `border: 1px solid var(--learn-line, rgba(26, 35, 48, 0.12));` |
| `src/app/globals.css:1677` | `background: var(--learn-panel-raise, #fff);` |
| `src/app/globals.css:1678` | `border-bottom-color: var(--learn-line, rgba(26, 35, 48, 0.12));` |
| `src/app/globals.css:1679` | `fill: var(--learn-fg, #1a2330);` |
| `src/app/globals.css:1692` | `box-shadow: inset 0 0 0 1.5px var(--learn-signal, #2f7a7e);` |
| `src/app/globals.css:1696` | `--arch-ink: #2f7a7e;` |
| `src/app/globals.css:1708` | `color: var(--learn-fg, #1a2330);` |
| `src/app/globals.css:1728` | `--arch-ink: #ad4f36;` |
| `src/app/globals.css:1732` | `--arch-ink: #3d5a80;` |
| `src/app/globals.css:1739` | `--arch-ink: #5c6b7a;` |
| `src/app/globals.css:1744` | `--arch-ink: #1a2330;` |
| `src/app/globals.css:1752` | `background: var(--learn-panel-raise, #fff);` |
| `src/app/globals.css:1765` | `background: var(--learn-panel-raise, #fff);` |
| `src/app/globals.css:1790` | `background: var(--learn-panel-raise, #fff);` |
| `src/app/globals.css:1810` | `background: var(--learn-panel-raise, #fff);` |
| `src/app/globals.css:1830` | `background: var(--learn-panel-raise, #fff);` |
| `src/app/globals.css:1856` | `background: var(--learn-panel-raise, #fff);` |
| `src/app/globals.css:1858` | `6px 6px 0 var(--learn-panel, #f4f7fa),` |
| `src/app/globals.css:1867` | `background: var(--learn-panel-raise, #fff);` |
| `src/app/globals.css:1875` | `background: var(--learn-panel-raise, #fff);` |
| `src/app/globals.css:1889` | `--arch-ink: #ad4f36;` |
| `src/app/globals.css:1910` | `border-bottom: 1px solid var(--learn-line-strong, rgba(26, 35, 48, 0.18));` |
| `src/app/globals.css:1922` | `color: var(--learn-fg, #1a2330);` |
| `src/app/globals.css:1930` | `color: var(--learn-muted, #3a4656);` |
| `src/app/globals.css:1941` | `background: color-mix(in srgb, var(--learn-fg, #1a2330) 10%, transparent);` |
| `src/app/globals.css:1953` | `background: #ad4f36;` |
| `src/app/globals.css:1966` | `background: color-mix(in srgb, var(--learn-fg, #1a2330) 10%, transparent);` |
| `src/app/globals.css:1975` | `background: #ad4f36;` |
| `src/app/globals.css:1983` | `fill: var(--learn-panel-raise, #fff);` |
| `src/app/globals.css:1984` | `stroke: var(--learn-line-strong, rgba(26, 35, 48, 0.18));` |
| `src/app/globals.css:1988` | `fill: var(--learn-muted, #3a4656);` |
| `src/app/globals.css:1996` | `stroke: #ad4f36;` |
| `src/app/globals.css:2001` | `fill: #ad4f36;` |
| `src/app/globals.css:2014` | `fill: #f7f4ef;` |
| `src/app/globals.css:2015` | `stroke: #1a2330;` |
| `src/app/globals.css:2020` | `stroke: #ad4f36;` |
| `src/app/globals.css:2029` | `color: var(--learn-signal, #2f7a7e);` |
| `src/app/globals.css:2041` | `--arch-ink: #d7e0ea;` |
| `src/app/globals.css:2045` | `--arch-ink: #9eb6d4;` |
| `src/app/globals.css:2052` | `--arch-ink: #c5ced8;` |
| `src/app/globals.css:2056` | `fill: #f4f7fa;` |
| `src/app/globals.css:2057` | `stroke: #e8edf4;` |
| `src/app/globals.css:2067` | `background: var(--learn-signal, #2f7a7e);` |
| `src/app/globals.css:2071` | `background: var(--learn-console, #0f1419);` |
| `src/app/globals.css:2075` | `background: rgba(47, 122, 126, 0.16);` |
| `src/app/globals.css:2080` | `--learn-fg: #e8edf4;` |
| `src/app/globals.css:2081` | `--learn-muted: #d2dae4;` |
| `src/app/globals.css:2082` | `--learn-faint: #c3cedc;` |
| `src/app/globals.css:2083` | `--learn-line: color-mix(in srgb, #e8edf4 12%, transparent);` |
| `src/app/globals.css:2084` | `--learn-line-strong: color-mix(in srgb, #e8edf4 22%, transparent);` |
| `src/app/globals.css:2085` | `--learn-panel: #12151a;` |
| `src/app/globals.css:2086` | `--learn-panel-raise: #181c22;` |
| `src/app/globals.css:2092` | `--exp-fg: var(--learn-fg, #18201c);` |
| `src/app/globals.css:2093` | `--exp-muted: var(--learn-muted, #5a6762);` |
| `src/app/globals.css:2094` | `--exp-faint: var(--learn-faint, #6e7a74);` |
| `src/app/globals.css:2095` | `--exp-kicker: #1b6b62;` |
| `src/app/globals.css:2096` | `--exp-amber-text: #3d5c56;` |
| `src/app/globals.css:2097` | `--exp-on-fg: #f6f8f7;` |
| `src/app/globals.css:2099` | `--exp-line: var(--learn-line, color-mix(in srgb, #18201c 10%, transparent));` |
| `src/app/globals.css:2102` | `color-mix(in srgb, #18201c 18%, transparent)` |
| `src/app/globals.css:2104` | `--exp-panel: var(--learn-panel, #f6f8f7);` |
| `src/app/globals.css:2105` | `--exp-panel-raise: var(--learn-panel-raise, #ffffff);` |
| `src/app/globals.css:2106` | `--exp-slot-free: color-mix(in srgb, #18201c 6%, #f4f7f6);` |
| `src/app/globals.css:2107` | `--exp-slot-base: #5ea8a8;` |
| `src/app/globals.css:2108` | `--exp-slot-recs: #ad4f36;` |
| `src/app/globals.css:2109` | `--exp-accent: var(--learn-accent, #1b6b62);` |
| `src/app/globals.css:2110` | `--exp-accent-text: #1b6b62;` |
| `src/app/globals.css:2111` | `--exp-amber: var(--learn-signal, #1b6b62);` |
| `src/app/globals.css:2112` | `--exp-signal: var(--learn-signal, #1b6b62);` |
| `src/app/globals.css:2114` | `--exp-miss: #b85a3a;` |
| `src/app/globals.css:2115` | `--exp-miss-text: #8d3d2c;` |
| `src/app/globals.css:2116` | `--exp-host: #1b6b62;` |
| `src/app/globals.css:2118` | `background: #f6f8f7;` |
| `src/app/globals.css:2124` | `--exp-fg: #e8edf4;` |
| `src/app/globals.css:2125` | `--exp-muted: #b4c0d0;` |
| `src/app/globals.css:2126` | `--exp-faint: #c3cedc;` |
| `src/app/globals.css:2127` | `--exp-kicker: #7dbebf;` |
| `src/app/globals.css:2128` | `--exp-amber-text: #8fd0d0;` |
| `src/app/globals.css:2129` | `--exp-on-fg: #12151a;` |
| `src/app/globals.css:2130` | `--exp-accent-text: #f0b2a2;` |
| `src/app/globals.css:2131` | `--exp-miss: #e09a78;` |
| `src/app/globals.css:2132` | `--exp-miss-text: #f0b2a2;` |
| `src/app/globals.css:2133` | `--exp-host: #7dbebf;` |
| `src/app/globals.css:2134` | `--exp-line: color-mix(in srgb, #e8edf4 12%, transparent);` |
| `src/app/globals.css:2135` | `--exp-line-strong: color-mix(in srgb, #e8edf4 22%, transparent);` |
| `src/app/globals.css:2136` | `--exp-panel: #12151a;` |
| `src/app/globals.css:2137` | `--exp-panel-raise: #181c22;` |
| `src/app/globals.css:2138` | `--exp-slot-free: color-mix(in srgb, #e8edf4 8%, #12151a);` |
| `src/app/globals.css:2140` | `background: #0e1116;` |
| `src/app/globals.css:2158` | `box-shadow: 0 16px 40px -30px rgba(26, 35, 48, 0.32);` |
| `src/app/globals.css:2167` | `background: #f7f4ef;` |
| `src/app/globals.css:2168` | `border: 1px solid color-mix(in srgb, #1a2330 12%, transparent);` |
| `src/app/globals.css:2175` | `background: #eef3f1;` |
| `src/app/globals.css:2176` | `border-color: color-mix(in srgb, #1b6b62 14%, transparent);` |
| `src/app/globals.css:2184` | `inset 0 1px 0 color-mix(in srgb, #fff 72%, transparent),` |
| `src/app/globals.css:2185` | `0 1px 2px rgba(26, 35, 48, 0.04),` |
| `src/app/globals.css:2186` | `0 18px 40px -28px rgba(26, 35, 48, 0.22);` |
| `src/app/globals.css:2200` | `color: var(--exp-faint, var(--drill-faint, #6e7a74));` |
| `src/app/globals.css:2224` | `box-shadow: inset 0 1px 0 color-mix(in srgb, #fff 55%, transparent);` |
| `src/app/globals.css:2246` | `color: var(--exp-kicker, #8d3d2c);` |
| `src/app/globals.css:2283` | `color: #ffffff;` |
| `src/app/globals.css:2285` | `inset 0 1px 0 rgba(255, 255, 255, 0.18),` |
| `src/app/globals.css:2286` | `0 8px 18px -14px rgba(173, 79, 54, 0.75);` |
| `src/app/globals.css:2306` | `color: var(--exp-on-fg, #f4f7fa);` |
| `src/app/globals.css:2308` | `inset 0 1px 0 rgba(255, 255, 255, 0.14),` |
| `src/app/globals.css:2309` | `0 8px 18px -14px rgba(26, 35, 48, 0.5);` |
| `src/app/globals.css:2422` | `--exp-fg: #1a2330;` |
| `src/app/globals.css:2423` | `--exp-muted: #3d4b5c;` |
| `src/app/globals.css:2424` | `--exp-faint: #3e4c5e;` |
| `src/app/globals.css:2425` | `--exp-kicker: #8a3f2c;` |
| `src/app/globals.css:2426` | `border: 1px solid color-mix(in srgb, #1a2330 16%, #ffffff);` |
| `src/app/globals.css:2428` | `background: #ffffff;` |
| `src/app/globals.css:2429` | `color: #1a2330;` |
| `src/app/globals.css:2434` | `border-top: 1px solid color-mix(in srgb, #ad4f36 46%, #f3ebe6);` |
| `src/app/globals.css:2435` | `background: #f3ebe6;` |
| `src/app/globals.css:2436` | `color: #1a2330;` |
| `src/app/globals.css:2448` | `0 1px 0 color-mix(in srgb, #fff 70%, transparent),` |
| `src/app/globals.css:2449` | `0 22px 48px -30px rgba(26, 35, 48, 0.28);` |
| `src/app/globals.css:2464` | `0 1px 0 color-mix(in srgb, #fff 70%, transparent),` |
| `src/app/globals.css:2465` | `0 18px 40px -26px rgba(173, 79, 54, 0.35);` |
| `src/app/globals.css:2554` | `inset 0 1px 0 rgba(255, 255, 255, 0.7),` |
| `src/app/globals.css:2555` | `0 10px 28px -18px rgba(36, 28, 24, 0.55);` |
| `src/app/globals.css:2559` | `background: #fff;` |
| `src/app/globals.css:2566` | `inset 0 1px 0 rgba(255, 255, 255, 0.14),` |
| `src/app/globals.css:2567` | `0 10px 24px -16px rgba(26, 35, 48, 0.55);` |
| `src/app/globals.css:2575` | `border: 1px solid color-mix(in srgb, #3d7a8c 35%, transparent);` |
| `src/app/globals.css:2576` | `background: #f3f7fa;` |
| `src/app/globals.css:2581` | `border-color: color-mix(in srgb, #3d7a8c 55%, transparent);` |
| `src/app/globals.css:2582` | `background: #fff;` |
| `src/app/globals.css:2587` | `background: color-mix(in srgb, #fff 62%, transparent);` |
| `src/app/globals.css:2593` | `background: #fff;` |
| `src/app/globals.css:2653` | `inset 0 1px 0 rgba(255, 255, 255, 0.72),` |
| `src/app/globals.css:2654` | `0 1px 2px rgba(26, 35, 48, 0.04),` |
| `src/app/globals.css:2655` | `0 16px 36px -26px rgba(26, 35, 48, 0.28);` |
| `src/app/globals.css:2666` | `inset 0 1px 0 rgba(255, 255, 255, 0.85),` |
| `src/app/globals.css:2667` | `0 2px 6px rgba(26, 35, 48, 0.05),` |
| `src/app/globals.css:2668` | `0 26px 48px -24px rgba(26, 35, 48, 0.32);` |
| `src/app/globals.css:2679` | `inset 0 1px 0 rgba(255, 255, 255, 0.8),` |
| `src/app/globals.css:2680` | `0 24px 60px -40px rgba(26, 35, 48, 0.28);` |
| `src/app/globals.css:2690` | `--seg-fg: var(--exp-fg, var(--drill-fg, #1a2330));` |
| `src/app/globals.css:2691` | `--seg-muted: var(--exp-muted, var(--drill-muted, #3a4656));` |
| `src/app/globals.css:2692` | `--seg-line: var(--exp-line, var(--drill-line, rgba(26, 35, 48, 0.1)));` |
| `src/app/globals.css:2693` | `--seg-panel: var(--exp-panel-raise, var(--drill-panel, #fff));` |
| `src/app/globals.css:2694` | `--seg-track: var(--exp-panel, var(--drill-panel, #fff));` |
| `src/app/globals.css:2702` | `box-shadow: inset 0 1px 0 color-mix(in srgb, #fff 55%, transparent);` |
| `src/app/globals.css:2732` | `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);` |
| `src/app/globals.css:2752` | `background: color-mix(in srgb, var(--exp-panel-raise, #fff) 72%, transparent);` |
| `src/app/globals.css:2754` | `box-shadow: inset 0 1px 0 color-mix(in srgb, #fff 70%, transparent);` |
| `src/app/globals.css:2759` | `background: color-mix(in srgb, var(--exp-accent, var(--cinnabar)) 7%, var(--exp-panel-raise, #fff));` |
| `src/app/globals.css:2792` | `background: var(--exp-line-strong, rgba(26, 35, 48, 0.18));` |
| `src/app/globals.css:2794` | `accent-color: var(--exp-signal, #2f7a7e);` |
| `src/app/globals.css:2803` | `background: var(--exp-signal, #2f7a7e);` |
| `src/app/globals.css:2804` | `border: 2px solid var(--exp-panel-raise, #fff);` |
| `src/app/globals.css:2805` | `box-shadow: 0 1px 2px rgba(26, 35, 48, 0.16);` |
| `src/app/globals.css:2813` | `background: var(--exp-signal, #2f7a7e);` |
| `src/app/globals.css:2814` | `border: 2px solid var(--exp-panel-raise, #fff);` |
| `src/app/globals.css:2856` | `border: 1px solid color-mix(in srgb, #d7e0ea 14%, transparent);` |
| `src/app/globals.css:2858` | `background: #0f1419;` |
| `src/app/globals.css:2859` | `color: #d7e0ea;` |
| `src/app/globals.css:2865` | `background: #0f1419;` |
| `src/app/globals.css:2875` | `border-bottom: 1px solid color-mix(in srgb, #d7e0ea 12%, transparent);` |
| `src/app/globals.css:2881` | `color: #f4f7fa;` |
| `src/app/globals.css:2888` | `color: #c5d0dc;` |
| `src/app/globals.css:2909` | `color: #d7e0ea;` |
| `src/app/globals.css:2913` | `background: rgba(47, 122, 126, 0.22);` |
| `src/app/globals.css:2914` | `box-shadow: inset 3px 0 0 #7dbebf;` |
| `src/app/globals.css:2918` | `color: #b7c3d1;` |
| `src/app/globals.css:2926` | `outline: 2px solid #7dbebf;` |
| `src/app/globals.css:2932` | `color: #f3ddc4;` |
| `src/app/globals.css:2935` | `border-bottom: 1px solid rgba(243, 221, 196, 0.7);` |
| `src/app/globals.css:2941` | `color: #c5d0dc;` |
| `src/app/globals.css:2960` | `border-top: 1px solid color-mix(in srgb, #d7e0ea 12%, transparent);` |
| `src/app/globals.css:2968` | `color: #c5d0dc;` |
| `src/app/globals.css:2975` | `color: #d5dde6;` |
| `src/app/globals.css:2981` | `color: #d7e0ea;` |
| `src/app/globals.css:2985` | `background: rgba(47, 122, 126, 0.16);` |
| `src/app/globals.css:2986` | `box-shadow: inset 0 2px 0 #7dbebf;` |
| `src/app/globals.css:3023` | `color: #1b6b62;` |
| `src/app/globals.css:3113` | `color: #1f5f64;` |
| `src/app/globals.css:3192` | `color: #1f5f64;` |
| `src/app/globals.css:3257` | `color: #1f5f64;` |
| `src/app/globals.css:3261` | `color: #8d3e2b;` |
| `src/app/globals.css:3265` | `--cascade-paper: #fff;` |
| `src/app/globals.css:3313` | `background: color-mix(in srgb, #ad4f36 70%, transparent);` |
| `src/app/globals.css:3356` | `color: #1f5f64;` |
| `src/app/globals.css:3365` | `color: #ad4f36;` |
| `src/app/globals.css:3408` | `background: #1f5f64;` |
| `src/app/globals.css:3413` | `background: #ad4f36;` |
| `src/app/globals.css:3440` | `color: #1f5f64;` |
| `src/app/globals.css:3444` | `color: #8d3e2b;` |
| `src/app/globals.css:3526` | `border-color: #1f5f64;` |
| `src/app/globals.css:3527` | `background: #1f5f64;` |
| `src/app/globals.css:3531` | `color: #f4f7fa;` |
| `src/app/globals.css:3535` | `border-color: #ad4f36;` |
| `src/app/globals.css:3536` | `background: #ad4f36;` |
| `src/app/globals.css:3604` | `background: #1f5f64;` |
| `src/app/globals.css:3608` | `background: #ad4f36;` |
| `src/app/globals.css:3705` | `color: #8d3e2b;` |
| `src/app/globals.css:3750` | `background: #1f5f64;` |
| `src/app/globals.css:3754` | `background: #1a2330;` |
| `src/app/globals.css:3758` | `background: #8d3e2b;` |
| `src/app/globals.css:3762` | `background: #5ea8a8;` |
| `src/app/globals.css:3768` | `background: #ad4f36;` |
| `src/app/globals.css:3804` | `background: #1f5f64;` |
| `src/app/globals.css:3809` | `background: #ad4f36;` |
| `src/app/globals.css:3929` | `background: #1f5f64;` |
| `src/app/globals.css:4054` | `color: #8fd0d0;` |
| `src/app/globals.css:4058` | `color: #f0b2a2;` |
| `src/app/globals.css:4064` | `color: #8fd0d0;` |
| `src/app/globals.css:4068` | `color: #8fd0d0;` |
| `src/app/globals.css:4074` | `color: #f0b2a2;` |
| `src/app/globals.css:4078` | `background: #d5dde6;` |
| `src/components/sre/guided.css:34` | `background: #fff;` |
| `src/components/sre/guided.css:46` | `background: #e8eeeb;` |
| `src/components/sre/guided.css:50` | `background: #e8eeeb;` |
| `src/components/sre/guided.css:65` | `color: #fff;` |
| `src/components/sre/guided.css:71` | `background: #155850;` |
| `src/components/sre/guided.css:133` | `border-color: #b9d6cd;` |
| `src/components/sre/guided.css:134` | `background: #eaf4f0;` |
| `src/components/sre/guided.css:138` | `border-color: #e6d6b3;` |
| `src/components/sre/guided.css:139` | `background: #fbf6ea;` |
| `src/components/sre/guided.css:140` | `color: #7a5a14;` |
| `src/components/SiteHeader.tsx:37` | `className={`z-50 border-b border-[#e6ddd2] bg-[#fbf7f1] text-[#241c18] ${` |
| `src/components/SiteHeader.tsx:59` | `active ? "font-medium text-[#241c18]" : "text-[#6f625a] hover:text-[#241c18]"` |
| `src/components/Projects.tsx:31` | `className="relative overflow-hidden bg-[#eef3f4] py-12 text-ink md:py-16"` |
| `src/components/Projects.tsx:62` | `<span className="relative z-[1] inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-tide/25 bg-[#f3f8f8] px-5 text-[0.92rem] font-medium text-tide tra` |
| `src/components/sre/catalog.css:57` | `background: #fffdf9;` |
| `src/components/sre/catalog.css:96` | `color: #246366;` |
| `src/components/sre/catalog.css:164` | `background: #fff;` |
| `src/components/sre/catalog.css:179` | `border-color: var(--exp-accent-text, #1b6b62);` |
| `src/components/sre/catalog.css:180` | `color: var(--exp-accent-text, #1b6b62);` |
| `src/components/products/porch/porch.css:2` | `--pc-bg: #f4f2ee;` |
| `src/components/products/porch/porch.css:3` | `--pc-card: #ffffff;` |
| `src/components/products/porch/porch.css:4` | `--pc-ink: #1d2328;` |
| `src/components/products/porch/porch.css:5` | `--pc-muted: #67707a;` |
| `src/components/products/porch/porch.css:6` | `--pc-line: #e3e0da;` |
| `src/components/products/porch/porch.css:7` | `--pc-green: #2f6b4f;` |
| `src/components/products/porch/porch.css:33` | `color: #fff;` |
| `src/components/products/porch/porch.css:37` | `color: #fff;` |
| `src/components/products/porch/porch.css:43` | `background: #255940;` |
| `src/components/products/porch/porch.css:82` | `border: 1px solid #cfcac2;` |
| `src/components/products/porch/porch.css:85` | `background: #fff;` |
| `src/components/products/porch/porch.css:100` | `background: #fbefe6;` |
| `src/components/products/porch/porch.css:101` | `color: #8a3b17;` |
| `src/components/products/porch/porch.css:102` | `border: 1px solid #f0d3bf;` |
| `src/components/products/porch/porch.css:143` | `color: #3f474f;` |
| `src/components/products/porch/porch.css:146` | `background: #ebe8e2;` |
| `src/components/products/porch/porch.css:149` | `background: #e3ece6;` |
| `src/components/products/porch/porch.css:173` | `color: #fff;` |
| `src/components/products/porch/porch.css:232` | `background: #e3ece6;` |
| `src/components/products/porch/porch.css:252` | `border-top: 1px solid #efece7;` |
| `src/components/products/porch/porch.css:265` | `background: #f1efea;` |
| `src/components/products/porch/porch.css:324` | `color: #3f474f;` |
| `src/components/products/porch/porch.css:364` | `background: #f6f4ef;` |
| `src/components/products/porch/PorchApp.tsx:405` | `<rect width="400" height="200" fill="#e9e2d6" />` |
| `src/components/products/porch/PorchApp.tsx:406` | `<rect y="150" width="400" height="50" fill="#c9b9a1" />` |
| `src/components/products/porch/PorchApp.tsx:407` | `<ellipse cx="200" cy="142" rx="74" ry="40" fill="#d98a3d" />` |
| `src/components/products/porch/PorchApp.tsx:408` | `<ellipse cx="200" cy="150" rx="30" ry="26" fill="#f6efe4" />` |
| `src/components/products/porch/PorchApp.tsx:409` | `<circle cx="200" cy="88" r="38" fill="#d98a3d" />` |
| `src/components/products/porch/PorchApp.tsx:410` | `<path d="M168 66 L174 40 L190 58 Z M232 66 L226 40 L210 58 Z" fill="#d98a3d" />` |
| `src/components/products/porch/PorchApp.tsx:411` | `<path d="M172 72 h56 M168 84 h64" stroke="#b86e2a" strokeWidth="5" />` |
| `src/components/products/porch/PorchApp.tsx:412` | `<circle cx="186" cy="90" r="5" fill="#2b2b2b" />` |
| `src/components/products/porch/PorchApp.tsx:413` | `<circle cx="214" cy="90" r="5" fill="#2b2b2b" />` |
| `src/components/products/porch/PorchApp.tsx:414` | `<path d="M196 102 l4 4 l4 -4" stroke="#2b2b2b" strokeWidth="3" fill="none" />` |
| `src/components/products/porch/PorchApp.tsx:415` | `<path d="M270 150 q40 -10 30 -50" stroke="#d98a3d" strokeWidth="14" fill="none" strokeLinecap="round" />` |
| `src/components/products/porch/PorchApp.tsx:422` | `<rect width="400" height="200" fill="#d9dfe3" />` |
| `src/components/products/porch/PorchApp.tsx:423` | `<rect y="140" width="400" height="60" fill="#a7896b" />` |
| `src/components/products/porch/PorchApp.tsx:425` | `<rect key={i} x={i * 52} y="140" width="2" height="60" fill="#8f735a" />` |
| `src/components/products/porch/PorchApp.tsx:427` | `<rect x="90" y="70" width="220" height="60" rx="10" fill="#7d858c" />` |
| `src/components/products/porch/PorchApp.tsx:428` | `<rect x="80" y="100" width="240" height="44" rx="10" fill="#8c959c" />` |
| `src/components/products/porch/PorchApp.tsx:429` | `<rect x="70" y="86" width="30" height="62" rx="10" fill="#737b82" />` |
| `src/components/products/porch/PorchApp.tsx:430` | `<rect x="300" y="86" width="30" height="62" rx="10" fill="#737b82" />` |
| `src/components/products/porch/PorchApp.tsx:431` | `<rect x="100" y="148" width="8" height="12" fill="#3a3a3a" />` |
| `src/components/products/porch/PorchApp.tsx:432` | `<rect x="292" y="148" width="8" height="12" fill="#3a3a3a" />` |
| `src/components/products/porch/PorchApp.tsx:438` | `<rect width="400" height="200" fill="#efe6d6" />` |
| `src/components/products/porch/PorchApp.tsx:439` | `<rect y="150" width="400" height="50" fill="#c79a62" />` |
| `src/components/products/porch/PorchApp.tsx:442` | `<path d="M0 30 L50 0 L100 30 Z" fill={["#c84f3b", "#3f6a8a", "#5d7f3a"][i]} />` |
| `src/components/products/porch/PorchApp.tsx:443` | `<rect x="6" y="30" width="88" height="56" fill="#fbf6ec" />` |
| `src/components/products/porch/PorchApp.tsx:445` | `<circle key={k} cx={20 + k * 20} cy="72" r="8" fill={["#e2a23b", "#b8413a", "#6f8f3a", "#d77a2e"][(k + i) % 4]} />` |
| `src/components/sre/TelemetryBoard.tsx:469` | `fill="var(--exp-miss, #b85a3a)"` |
| `src/components/sre/TelemetryBoard.tsx:501` | `stroke="var(--exp-host, #1b6b62)"` |
| `src/components/sre/TelemetryBoard.tsx:509` | `stroke="var(--exp-miss, #b85a3a)"` |
| `src/components/sre/TelemetryBoard.tsx:521` | `stroke="var(--exp-miss, #b85a3a)"` |
| `src/components/sre/TelemetryBoard.tsx:530` | `fill="var(--exp-miss, #b85a3a)"` |
| `src/components/products/northlight/northlight.css:2` | `--nl-bg: #0b0d10;` |
| `src/components/products/northlight/northlight.css:3` | `--nl-ink: #eceff2;` |
| `src/components/products/northlight/northlight.css:4` | `--nl-muted: #9aa3ad;` |
| `src/components/products/northlight/northlight.css:5` | `--nl-amber: #e7a85a;` |
| `src/components/products/northlight/northlight.css:60` | `background: #3d5a73;` |
| `src/components/products/northlight/northlight.css:84` | `background: linear-gradient(90deg, rgb(11 13 16 / 0.88) 0%, rgb(11 13 16 / 0.45) 45%, transparent 75%),` |
| `src/components/products/northlight/northlight.css:108` | `color: #cfd5db;` |
| `src/components/products/northlight/northlight.css:128` | `color: #0b0d10;` |
| `src/components/products/northlight/northlight.css:131` | `background: #fff;` |
| `src/components/products/northlight/northlight.css:134` | `background: rgb(255 255 255 / 0.14);` |
| `src/components/products/northlight/northlight.css:177` | `text-shadow: 0 1px 8px rgb(0 0 0 / 0.7);` |
| `src/components/products/northlight/northlight.css:186` | `background: #000;` |
| `src/components/products/northlight/northlight.css:205` | `background: linear-gradient(180deg, rgb(0 0 0 / 0.55), transparent);` |
| `src/components/products/northlight/northlight.css:219` | `background: rgb(255 255 255 / 0.12);` |
| `src/components/products/northlight/northlight.css:226` | `background: rgb(0 0 0 / 0.35);` |
| `src/components/products/northlight/northlight.css:232` | `border: 3px solid rgb(255 255 255 / 0.2);` |
| `src/components/products/northlight/northlight.css:233` | `border-top-color: #fff;` |
| `src/components/products/northlight/northlight.css:252` | `background: #eceff2;` |
| `src/components/products/northlight/northlight.css:253` | `color: #0b0d10;` |
| `src/components/products/northlight/northlight.css:256` | `box-shadow: 0 8px 30px rgb(0 0 0 / 0.4);` |
| `src/components/products/northlight/northlight.css:259` | `background: #0b0d10;` |
| `src/components/products/northlight/northlight.css:260` | `color: #fff;` |
| `src/components/products/northlight/northlight.css:270` | `border: 1px solid rgb(255 255 255 / 0.14);` |
| `src/components/products/northlight/northlight.css:271` | `border-left: 3px solid #f0b44c;` |
| `src/components/products/northlight/northlight.css:273` | `background: rgb(14 16 20 / 0.92);` |
| `src/components/products/northlight/northlight.css:274` | `color: #eef1f4;` |
| `src/components/products/northlight/northlight.css:277` | `box-shadow: 0 10px 30px rgb(0 0 0 / 0.35);` |
| `src/components/products/northlight/northlight.css:282` | `color: #f0b44c;` |
| `src/components/products/northlight/northlight.css:290` | `color: rgb(238 241 244 / 0.78);` |
| `src/components/products/northlight/northlight.css:299` | `color: rgb(238 241 244 / 0.8);` |
| `src/components/products/northlight/northlight.css:302` | `background: rgb(255 255 255 / 0.12);` |
| `src/components/products/northlight/northlight.css:322` | `background: rgb(8 10 12 / 0.82);` |
| `src/components/products/northlight/northlight.css:323` | `border: 1px solid rgb(255 255 255 / 0.12);` |
| `src/components/products/northlight/northlight.css:335` | `color: #8b96a1;` |
| `src/components/products/northlight/northlight.css:344` | `background: linear-gradient(0deg, rgb(0 0 0 / 0.65), transparent);` |
| `src/components/products/northlight/northlight.css:350` | `background: rgb(255 255 255 / 0.2);` |
| `src/components/products/northlight/northlight.css:360` | `background: rgb(255 255 255 / 0.45);` |
| `src/components/products/northlight/northlight.css:380` | `color: #d9dee3;` |
| `src/components/products/northlight/northlight.css:386` | `border: 1px solid rgb(255 255 255 / 0.35);` |
| `src/components/products/northlight/northlight.css:404` | `background: rgb(20 23 27 / 0.96);` |
| `src/components/products/northlight/northlight.css:405` | `border: 1px solid rgb(255 255 255 / 0.12);` |
| `src/components/products/northlight/northlight.css:422` | `background: rgb(255 255 255 / 0.08);` |
| `src/components/products/northlight/northlight.css:441` | `color: #cfd5db;` |
| `src/components/products/northlight/northlight.css:468` | `background: rgb(255 255 255 / 0.06);` |
| `src/components/products/northlight/northlight.css:518` | `background: #14181d;` |
| `src/components/products/northlight/northlight.css:519` | `border: 1px solid rgb(255 255 255 / 0.06);` |
| `src/components/products/northlight/northlight.css:522` | `border-color: rgb(255 255 255 / 0.18);` |
| `src/components/products/northlight/northlight.css:540` | `color: #cfd5db;` |
| `src/components/products/northlight/northlight.css:551` | `background: #c8342b;` |
| `src/components/products/northlight/northlight.css:552` | `color: #fff;` |
| `src/components/products/northlight/northlight.css:571` | `background: rgb(8 10 12 / 0.92);` |
| `src/components/products/northlight/northlight.css:588` | `background: #eceff2;` |
| `src/components/products/northlight/northlight.css:589` | `color: #0b0d10;` |
| `src/components/products/northlight/northlight.css:597` | `background: rgb(255 255 255 / 0.22);` |
| `src/components/products/northlight/northlight.css:603` | `background: #e5484d;` |
| `src/components/products/northlight/northlight.css:636` | `color: #cfd5db;` |
| `src/components/labs/labs.css:2` | `--lab-ink: #18201c;` |
| `src/components/labs/labs.css:3` | `--lab-muted: #5a6762;` |
| `src/components/labs/labs.css:4` | `--lab-line: #dde5e1;` |
| `src/components/labs/labs.css:5` | `--lab-accent: #1b6b62;` |
| `src/components/labs/labs.css:6` | `--lab-paper: #f6f8f7;` |
| `src/components/labs/labs.css:23` | `outline: 3px solid #1b6b62;` |
| `src/components/labs/labs.css:43` | `background: #fff;` |
| `src/components/labs/labs.css:133` | `color: #5c514a;` |
| `src/components/labs/labs.css:157` | `background: #15574f;` |
| `src/components/labs/labs.css:162` | `border-color: #d4c8ba;` |
| `src/components/labs/labs.css:165` | `background: #eef5f2;` |
| `src/components/labs/labs.css:221` | `background: #fffdf9;` |
| `src/components/labs/labs.css:223` | `box-shadow: 0 18px 40px -32px rgba(36, 28, 24, 0.45);` |
| `src/components/labs/labs.css:272` | `background: #fbf7f1;` |
| `src/components/labs/labs.css:337` | `color: #5c514a;` |
| `src/components/labs/labs.css:348` | `background: #fffdf9;` |
| `src/components/labs/labs.css:416` | `background: #fff;` |
| `src/components/labs/labs.css:419` | `border-color: #c4a090;` |
| `src/components/labs/labs.css:420` | `background: #fffdf9;` |
| `src/components/labs/labs.css:423` | `border-color: #8d3d2c;` |
| `src/components/labs/labs.css:424` | `box-shadow: 0 8px 25px -18px rgba(36, 28, 24, 0.35);` |
| `src/components/labs/labs.css:429` | `border: 1px solid #e0cfc4;` |
| `src/components/labs/labs.css:438` | `border-color: #cbd6d7;` |
| `src/components/labs/labs.css:524` | `background: #eaf0ef;` |
| `src/components/labs/labs.css:580` | `background: #e8f0ec;` |
| `src/components/labs/labs.css:581` | `border: 1px solid #c2d5cd;` |
| `src/components/labs/labs.css:624` | `border: 1px solid #b8c9c9;` |
| `src/components/labs/labs.css:649` | `border: 1px solid #b8cdca;` |
| `src/components/labs/labs.css:689` | `background: #edf5f1;` |
| `src/components/labs/labs.css:697` | `color: #647d83;` |
| `src/components/labs/labs.css:701` | `color: #146a51;` |
| `src/components/labs/labs.css:726` | `background: #ffffff;` |
| `src/components/labs/labs.css:738` | `background: #f3f7f5;` |
| `src/components/labs/labs.css:759` | `background: #fff;` |
| `src/components/labs/labs.css:854` | `background: #fff;` |
| `src/components/labs/labs.css:855` | `color: #241c18;` |
| `src/components/labs/labs.css:863` | `border-color: #b7a89a;` |
| `src/components/labs/labs.css:866` | `color: #6a5a50;` |
| `src/components/labs/labs.css:867` | `background: #f7f2eb;` |
| `src/components/labs/labs.css:873` | `color: #6a5a50;` |
| `src/components/labs/labs.css:877` | `color: #3e342c;` |
| `src/components/labs/labs.css:885` | `color: #6a5a50;` |
| `src/components/labs/labs.css:890` | `color: #3e342c;` |
| `src/components/labs/labs.css:900` | `color: #241c18;` |
| `src/components/labs/labs.css:904` | `color: #3e342c;` |
| `src/components/labs/labs.css:910` | `color: #3e342c;` |
| `src/components/labs/labs.css:916` | `color: #3e342c;` |
| `src/components/labs/labs.css:947` | `background: #fff;` |
| `src/components/labs/labs.css:975` | `color: #3e342c;` |
| `src/components/labs/labs.css:979` | `border-bottom-color: #1b6b62;` |
| `src/components/labs/labs.css:992` | `background: #fff;` |
| `src/components/labs/labs.css:993` | `color: #241c18;` |
| `src/components/labs/labs.css:996` | `background: #241c18;` |
| `src/components/labs/labs.css:997` | `color: #fbf7f1;` |
| `src/components/labs/labs.css:1001` | `color: #3e342c;` |
| `src/components/labs/labs.css:1053` | `background: #e7efec;` |
| `src/components/labs/labs.css:1099` | `background: #e6efec;` |
| `src/components/labs/labs.css:1106` | `border: 1px solid #b7c8c8;` |
| `src/components/labs/labs.css:1108` | `background: #fff;` |
| `src/components/labs/labs.css:1113` | `background: #203741;` |
| `src/components/labs/labs.css:1114` | `color: #eef5f4;` |
| `src/components/labs/labs.css:1123` | `color: #b7ccce;` |
| `src/components/labs/labs.css:1127` | `color: #d4e3df;` |
| `src/components/labs/labs.css:1135` | `background: #eaf0ee;` |
| `src/components/labs/labs.css:1144` | `background: #282c34;` |
| `src/components/labs/labs.css:1145` | `color: #e1e8ef;` |
| `src/components/labs/labs.css:1204` | `color: #146344;` |
| `src/components/labs/labs.css:1220` | `color: #6a5a50;` |
| `src/components/labs/labs.css:1229` | `background: #fff;` |
| `src/components/labs/labs.css:1230` | `color: #241c18;` |
| `src/components/labs/labs.css:1244` | `background: #fffdf9;` |
| `src/components/labs/labs.css:1250` | `border-color: #246366;` |
| `src/components/labs/labs.css:1271` | `color: #a1392e;` |
| `src/components/labs/labs.css:1291` | `background: #f8eee8;` |
| `src/components/labs/labs.css:1292` | `border: 1px solid #d9bbaa;` |
| `src/components/labs/labs.css:1307` | `background: #282c34;` |
| `src/components/labs/labs.css:1308` | `color: #fff;` |
| `src/components/labs/labs.css:1584` | `color: #5c514a;` |
| `src/components/labs/labs.css:1642` | `color: #5c514a;` |
| `src/components/labs/labs.css:1651` | `background: #fffdf9;` |
| `src/components/labs/labs.css:1745` | `color: #5c514a;` |
| `src/components/labs/labs.css:1751` | `background: #fffdf9;` |
| `src/components/labs/labs.css:1803` | `color: #5c514a;` |
| `src/components/labs/labs.css:1899` | `--lab-ink: #18201c;` |
| `src/components/labs/labs.css:1900` | `--lab-muted: #5a6762;` |
| `src/components/labs/labs.css:1901` | `--lab-accent: #1b6b62;` |
| `src/components/labs/labs.css:1902` | `--lab-line: #dde5e1;` |
| `src/components/labs/labs.css:1903` | `--lab-paper: #f6f8f7;` |
| `src/components/labs/labs.css:1910` | `.labs-mode-grid a:hover { border-color: var(--lab-accent); box-shadow: 0 8px 28px #153b3510; }` |
| `src/components/labs/labs.css:1924` | `background: #ffffff;` |
| `src/components/labs/labs.css:1929` | `box-shadow: 0 24px 60px -48px rgba(18, 32, 28, 0.35);` |
| `src/components/labs/labs.css:1965` | `background: #f3f7f5;` |
| `src/components/labs/labs.css:1970` | `background: #eef5f2;` |
| `src/components/products/product-labs.css:2` | `--pl-ink: #17201c;` |
| `src/components/products/product-labs.css:3` | `--pl-muted: #5b6661;` |
| `src/components/products/product-labs.css:4` | `--pl-faint: #8a948f;` |
| `src/components/products/product-labs.css:5` | `--pl-line: #dfe4e1;` |
| `src/components/products/product-labs.css:6` | `--pl-soft: #eef1ef;` |
| `src/components/products/product-labs.css:7` | `--pl-paper: #f7f8f7;` |
| `src/components/products/product-labs.css:8` | `--pl-card: #ffffff;` |
| `src/components/products/product-labs.css:9` | `--pl-accent: #1b6b62;` |
| `src/components/products/product-labs.css:10` | `--pl-bad: #c2412d;` |
| `src/components/products/product-labs.css:11` | `--pl-warn: #a86a12;` |
| `src/components/products/product-labs.css:12` | `--pl-good: #2e7d4f;` |
| `src/components/products/product-labs.css:13` | `--pl-blue: #4a63b5;` |
| `src/components/products/product-labs.css:112` | `border-color: #b9c4bf;` |
| `src/components/products/product-labs.css:162` | `background: #dfe9e6;` |
| `src/components/products/product-labs.css:197` | `color: #313b37;` |
| `src/components/products/product-labs.css:228` | `background: #fbfcfb;` |
| `src/components/products/product-labs.css:272` | `border: 1.5px solid #b9c4bf;` |
| `src/components/products/product-labs.css:286` | `border: solid #fff;` |
| `src/components/products/product-labs.css:306` | `background: #e9ecea;` |
| `src/components/products/product-labs.css:324` | `background: #fff;` |
| `src/components/products/product-labs.css:325` | `border: 1px solid #d3d9d6;` |
| `src/components/products/product-labs.css:326` | `box-shadow: 0 1px 2px rgb(23 32 28 / 0.06), 0 8px 24px rgb(23 32 28 / 0.06);` |
| `src/components/products/product-labs.css:333` | `background: #f3f4f3;` |
| `src/components/products/product-labs.css:334` | `border-bottom: 1px solid #e1e5e3;` |
| `src/components/products/product-labs.css:337` | `background: #1b1e22;` |
| `src/components/products/product-labs.css:338` | `border-color: #2a2e33;` |
| `src/components/products/product-labs.css:339` | `color: #c9ced3;` |
| `src/components/products/product-labs.css:349` | `background: #d3d8d5;` |
| `src/components/products/product-labs.css:352` | `background: #3a3f45;` |
| `src/components/products/product-labs.css:365` | `background: rgb(0 0 0 / 0.06);` |
| `src/components/products/product-labs.css:368` | `background: rgb(255 255 255 / 0.08);` |
| `src/components/products/product-labs.css:376` | `background: #fff;` |
| `src/components/products/product-labs.css:377` | `border: 1px solid #e1e5e3;` |
| `src/components/products/product-labs.css:384` | `background: #0f1114;` |
| `src/components/products/product-labs.css:385` | `border-color: #2a2e33;` |
| `src/components/products/product-labs.css:396` | `border-bottom: 1px solid #e1e5e3;` |
| `src/components/products/product-labs.css:397` | `background: #fafbfa;` |
| `src/components/products/product-labs.css:402` | `background: #15181b;` |
| `src/components/products/product-labs.css:403` | `border-color: #2a2e33;` |
| `src/components/products/product-labs.css:404` | `color: #9aa3ad;` |
| `src/components/products/product-labs.css:426` | `color: #17201c;` |
| `src/components/products/product-labs.css:518` | `border-color: #b9c4bf;` |
| `src/components/products/product-labs.css:519` | `background: #f6f8f7;` |
| `src/components/products/product-labs.css:524` | `color: #fff;` |
| `src/components/products/product-labs.css:527` | `background: #155850;` |
| `src/components/products/product-labs.css:610` | `stroke: #7d8a84;` |
| `src/components/products/product-labs.css:615` | `fill: #46524c;` |
| `src/components/products/product-labs.css:632` | `color: #9aa5a0;` |
| `src/components/products/product-labs.css:633` | `stroke: #9aa5a0;` |
| `src/components/products/product-labs.css:690` | `text-decoration-color: rgb(194 65 45 / 0.35);` |
| `src/components/products/product-labs.css:730` | `background: #fff;` |
| `src/components/products/product-labs.css:756` | `background: #fff;` |
| `src/components/products/product-labs.css:766` | `background: #e3efec;` |
| `src/components/products/product-labs.css:793` | `background: #f6f8f7;` |
| `src/components/products/product-labs.css:796` | `background: #fdf8ec;` |
| `src/components/products/product-labs.css:799` | `background: #fdf1ee;` |
| `src/components/products/product-labs.css:829` | `color: #333d39;` |
| `src/components/products/product-labs.css:879` | `text-decoration-color: #b9c4bf;` |
| `src/components/products/product-labs.css:899` | `background: #fbe5e0;` |
| `src/components/products/product-labs.css:940` | `background: #f6f8f7;` |
| `src/components/products/product-labs.css:961` | `background: #f1f3f2;` |
| `src/components/products/product-labs.css:973` | `--pl-svc: #4a63b5;` |
| `src/components/products/product-labs.css:977` | `--pl-svc: #a86a12;` |
| `src/components/products/product-labs.css:981` | `--pl-svc: #7a5a9a;` |
| `src/components/products/product-labs.css:985` | `--pl-svc: #2e7d4f;` |
| `src/components/products/product-labs.css:996` | `background: #f6f8f7;` |
| `src/components/products/product-labs.css:1039` | `background: #f3f5f4;` |
| `src/components/products/product-labs.css:1042` | `background: #e3efec;` |
| `src/components/products/product-labs.css:1130` | `border: 1.5px solid #b9c4bf;` |
| `src/components/products/product-labs.css:1158` | `background: #fdf1ee;` |
| `src/components/products/product-labs.css:1224` | `background: #f5faf8;` |
| `src/components/products/product-labs.css:1271` | `background: #fbfcfb;` |
| `src/components/products/product-labs.css:1356` | `color: #313b37;` |
| `src/components/products/product-labs.css:1517` | `color: var(--pl-bad, #b42318);` |
| `src/components/products/larder/ProductArt.tsx:2` | `"olive-oil": "#e3e7d3",` |
| `src/components/products/larder/ProductArt.tsx:3` | `"sea-salt": "#e4e9ed",` |
| `src/components/products/larder/ProductArt.tsx:4` | `honey: "#f3e5c8",` |
| `src/components/products/larder/ProductArt.tsx:5` | `rigatoni: "#f2e8da",` |
| `src/components/products/larder/ProductArt.tsx:6` | `"chili-crisp": "#f2ddd3",` |
| `src/components/products/larder/ProductArt.tsx:7` | `coffee: "#e9e0d5",` |
| `src/components/products/larder/ProductArt.tsx:8` | `sardines: "#dde8ec",` |
| `src/components/products/larder/ProductArt.tsx:9` | `sencha: "#e3ebdb",` |
| `src/components/products/larder/ProductArt.tsx:25` | `<rect width="200" height="200" fill={BG[sku] ?? "#eee"} />` |
| `src/components/products/larder/ProductArt.tsx:26` | `<ellipse cx="100" cy="176" rx="52" ry="6" fill="#000" opacity="0.08" />` |
| `src/components/products/larder/ProductArt.tsx:29` | `<rect x="88" y="22" width="24" height="12" rx="2" fill="#b08a3c" />` |
| `src/components/products/larder/ProductArt.tsx:30` | `<rect x="91" y="32" width="18" height="34" rx="3" fill="#2f4a2a" />` |
| `src/components/products/larder/ProductArt.tsx:31` | `<path d="M91 62 Q76 74 76 92 L76 166 Q76 174 84 174 L116 174 Q124 174 124 166 L124 92 Q124 74 109 62 Z" fill="#2f4a2a" />` |
| `src/components/products/larder/ProductArt.tsx:32` | `<rect x="82" y="102" width="36" height="50" rx="2" fill="#f3ecd8" />` |
| `src/components/products/larder/ProductArt.tsx:33` | `<circle cx="100" cy="116" r="6" fill="#7c8c3c" />` |
| `src/components/products/larder/ProductArt.tsx:34` | `<Lines x={88} y={128} w={24} color="#2f4a2a" />` |
| `src/components/products/larder/ProductArt.tsx:35` | `<rect x="80" y="70" width="3" height="80" rx="1.5" fill="#fff" opacity="0.18" />` |
| `src/components/products/larder/ProductArt.tsx:40` | `<rect x="60" y="82" width="80" height="90" rx="8" fill="#fbfbf8" stroke="#cfd6dc" />` |
| `src/components/products/larder/ProductArt.tsx:41` | `<rect x="56" y="70" width="88" height="18" rx="4" fill="#2c4f6e" />` |
| `src/components/products/larder/ProductArt.tsx:42` | `<rect x="60" y="112" width="80" height="34" fill="#2c4f6e" />` |
| `src/components/products/larder/ProductArt.tsx:43` | `<Lines x={76} y={121} w={48} color="#f4f1e8" />` |
| `src/components/products/larder/ProductArt.tsx:44` | `<path d="M70 166 l6 -9 l6 9 z M128 60 l5 -8 l5 8 z M140 168 l4 -6 l4 6 z" fill="#ffffff" stroke="#d5dbe0" />` |
| `src/components/products/larder/ProductArt.tsx:49` | `<rect x="66" y="60" width="68" height="18" rx="4" fill="#3a2a1a" />` |
| `src/components/products/larder/ProductArt.tsx:50` | `<rect x="62" y="74" width="76" height="98" rx="20" fill="#d9962b" />` |
| `src/components/products/larder/ProductArt.tsx:51` | `<rect x="70" y="84" width="8" height="70" rx="4" fill="#fff" opacity="0.25" />` |
| `src/components/products/larder/ProductArt.tsx:52` | `<circle cx="100" cy="126" r="24" fill="#f6efe0" />` |
| `src/components/products/larder/ProductArt.tsx:53` | `<Lines x={86} y={118} w={28} color="#7a4f16" />` |
| `src/components/products/larder/ProductArt.tsx:58` | `<rect x="58" y="42" width="84" height="130" rx="3" fill="#c8462f" />` |
| `src/components/products/larder/ProductArt.tsx:59` | `<rect x="72" y="84" width="56" height="52" rx="3" fill="#f2d49b" />` |
| `src/components/products/larder/ProductArt.tsx:61` | `<rect key={i} x={76 + (i % 3) * 17} y={90 + Math.floor(i / 3) * 22} width="13" height="18" rx="5" fill="#e4b766" stroke="#c99a48" transform={`rotate(${i % 2 ? 12 : -10} ${82 + (i % 3) * 17} ${99 + Mat` |
| `src/components/products/larder/ProductArt.tsx:63` | `<Lines x={76} y={54} w={48} color="#f8ead9" />` |
| `src/components/products/larder/ProductArt.tsx:64` | `<Lines x={82} y={148} w={36} color="#f8ead9" rows={2} />` |
| `src/components/products/larder/ProductArt.tsx:69` | `<rect x="64" y="64" width="72" height="18" rx="3" fill="#1f1f1f" />` |
| `src/components/products/larder/ProductArt.tsx:70` | `<rect x="66" y="78" width="68" height="94" rx="10" fill="#8e2a1b" />` |
| `src/components/products/larder/ProductArt.tsx:72` | `<circle key={i} cx={74 + ((i * 23) % 54)} cy={86 + ((i * 17) % 18)} r="2.4" fill="#e0763c" />` |
| `src/components/products/larder/ProductArt.tsx:74` | `<rect x="70" y="110" width="60" height="38" rx="2" fill="#f4e8d4" />` |
| `src/components/products/larder/ProductArt.tsx:75` | `<Lines x={78} y={119} w={44} color="#8e2a1b" />` |
| `src/components/products/larder/ProductArt.tsx:80` | `<rect x="62" y="44" width="76" height="128" rx="6" fill="#2d2420" />` |
| `src/components/products/larder/ProductArt.tsx:81` | `<rect x="62" y="44" width="76" height="16" rx="4" fill="#1d1714" />` |
| `src/components/products/larder/ProductArt.tsx:82` | `<circle cx="100" cy="74" r="4" fill="#4a3d36" />` |
| `src/components/products/larder/ProductArt.tsx:83` | `<rect x="74" y="90" width="52" height="60" rx="2" fill="#e9dccb" />` |
| `src/components/products/larder/ProductArt.tsx:84` | `<Lines x={81} y={100} w={38} color="#2d2420" />` |
| `src/components/products/larder/ProductArt.tsx:85` | `<circle cx="100" cy="134" r="7" fill="none" stroke="#a0603a" strokeWidth="2" />` |
| `src/components/products/larder/ProductArt.tsx:90` | `<rect x="34" y="68" width="132" height="78" rx="24" fill="#2f6f8f" />` |
| `src/components/products/larder/ProductArt.tsx:91` | `<rect x="46" y="80" width="108" height="54" rx="16" fill="#f1e9d6" />` |
| `src/components/products/larder/ProductArt.tsx:92` | `<path d="M70 107 Q96 88 126 107 Q96 126 70 107 Z" fill="#7a95a3" />` |
| `src/components/products/larder/ProductArt.tsx:93` | `<path d="M126 107 l14 -9 l0 18 z" fill="#7a95a3" />` |
| `src/components/products/larder/ProductArt.tsx:94` | `<circle cx="80" cy="104" r="2" fill="#1f3a48" />` |
| `src/components/products/larder/ProductArt.tsx:95` | `<circle cx="50" cy="107" r="8" fill="none" stroke="#c8d6dc" strokeWidth="3" />` |
| `src/components/products/larder/ProductArt.tsx:100` | `<rect x="66" y="58" width="68" height="114" rx="8" fill="#5f7f45" />` |
| `src/components/products/larder/ProductArt.tsx:101` | `<rect x="63" y="50" width="74" height="22" rx="4" fill="#4a6536" />` |
| `src/components/products/larder/ProductArt.tsx:102` | `<rect x="66" y="102" width="68" height="38" fill="#f3efe2" />` |
| `src/components/products/larder/ProductArt.tsx:103` | `<path d="M92 112 Q100 104 108 112 Q100 122 92 112 Z" fill="#5f7f45" />` |
| `src/components/products/larder/ProductArt.tsx:104` | `<Lines x={80} y={126} w={40} color="#4a6536" rows={2} />` |
| `src/components/products/northlight/scenes.ts:36` | `ctx.fillStyle = `rgba(255,255,255,${a})`;` |
| `src/components/products/northlight/scenes.ts:42` | `ctx.fillStyle = "rgba(240,244,248,0.8)";` |
| `src/components/products/northlight/scenes.ts:55` | `[0, "#0d1a28"],` |
| `src/components/products/northlight/scenes.ts:56` | `[0.42, "#2c4559"],` |
| `src/components/products/northlight/scenes.ts:57` | `[0.58, "#c99a6a"],` |
| `src/components/products/northlight/scenes.ts:58` | `[0.6, "#13283a"],` |
| `src/components/products/northlight/scenes.ts:59` | `[1, "#0a1722"],` |
| `src/components/products/northlight/scenes.ts:63` | `ctx.fillStyle = "rgba(240,194,122,0.16)";` |
| `src/components/products/northlight/scenes.ts:67` | `ctx.fillStyle = "#f2c27e";` |
| `src/components/products/northlight/scenes.ts:71` | `ridge(ctx, w, h, h * 0.52, h * 0.08, t * w * 0.004, 1.3, "#233a4e");` |
| `src/components/products/northlight/scenes.ts:72` | `ridge(ctx, w, h, h * 0.58, h * 0.06, t * w * 0.009, 4.1, "#152a3b");` |
| `src/components/products/northlight/scenes.ts:73` | `ctx.fillStyle = "#11263a";` |
| `src/components/products/northlight/scenes.ts:77` | `ctx.strokeStyle = `rgba(205,218,226,${0.07 + i * 0.006})`;` |
| `src/components/products/northlight/scenes.ts:90` | `ctx.fillStyle = `rgba(242,194,126,${0.5 - i * 0.025})`;` |
| `src/components/products/northlight/scenes.ts:95` | `ctx.fillStyle = "#081018";` |
| `src/components/products/northlight/scenes.ts:105` | `ctx.fillStyle = Math.sin(t * 4) > 0 ? "#ffd27a" : "#a47a3a";` |
| `src/components/products/northlight/scenes.ts:113` | `[0, "#050a16"],` |
| `src/components/products/northlight/scenes.ts:114` | `[0.55, "#14223a"],` |
| `src/components/products/northlight/scenes.ts:115` | `[0.56, "#9fb3c8"],` |
| `src/components/products/northlight/scenes.ts:116` | `[1, "#dfe8f1"],` |
| `src/components/products/northlight/scenes.ts:126` | `ctx.strokeStyle = band === 1 ? "rgba(120,240,190,0.32)" : "rgba(90,200,170,0.2)";` |
| `src/components/products/northlight/scenes.ts:130` | `ridge(ctx, w, h, h * 0.56, h * 0.025, 0, 2.2, "#2a3a52");` |
| `src/components/products/northlight/scenes.ts:131` | `ctx.fillStyle = "#c9d6e3";` |
| `src/components/products/northlight/scenes.ts:133` | `ctx.strokeStyle = "rgba(90,110,140,0.35)";` |
| `src/components/products/northlight/scenes.ts:145` | `ctx.strokeStyle = "rgba(60,75,100,0.5)";` |
| `src/components/products/northlight/scenes.ts:158` | `ctx.fillStyle = "rgba(255,240,200,0.18)";` |
| `src/components/products/northlight/scenes.ts:162` | `ctx.fillStyle = "#fff6dc";` |
| `src/components/products/northlight/scenes.ts:171` | `ctx.fillStyle = "#170d12";` |
| `src/components/products/northlight/scenes.ts:178` | `ctx.fillStyle = `rgba(${warm},${0.06 + hash(i + 3) * 0.12})`;` |
| `src/components/products/northlight/scenes.ts:185` | `ctx.strokeStyle = "rgba(40,25,30,0.9)";` |
| `src/components/products/northlight/scenes.ts:195` | `ctx.fillStyle = i % 2 ? "#e2513f" : "#f0a35e";` |
| `src/components/products/northlight/scenes.ts:199` | `ctx.fillStyle = "rgba(255,210,150,0.12)";` |
| `src/components/products/northlight/scenes.ts:205` | `ctx.fillStyle = "#0c0709";` |
| `src/components/products/northlight/scenes.ts:209` | `ctx.fillStyle = "#2a1a1a";` |
| `src/components/products/northlight/scenes.ts:211` | `ctx.fillStyle = "#0c0709";` |
| `src/components/products/northlight/scenes.ts:214` | `ctx.strokeStyle = "rgba(230,220,210,0.12)";` |
| `src/components/products/northlight/scenes.ts:228` | `ctx.fillStyle = "#0b1717";` |
| `src/components/products/northlight/scenes.ts:230` | `ctx.fillStyle = "rgba(240,140,60,0.25)";` |
| `src/components/products/northlight/scenes.ts:234` | `ctx.fillStyle = "#f6a04a";` |
| `src/components/products/northlight/scenes.ts:243` | `ctx.strokeStyle = "rgba(95,196,184,0.7)";` |
| `src/components/products/northlight/scenes.ts:244` | `ctx.fillStyle = "rgba(95,196,184,0.12)";` |
| `src/components/products/northlight/scenes.ts:260` | `[0, "#bcd3e2"],` |
| `src/components/products/northlight/scenes.ts:261` | `[0.45, "#eef0e6"],` |
| `src/components/products/northlight/scenes.ts:262` | `[0.46, "#6c8a3c"],` |
| `src/components/products/northlight/scenes.ts:263` | `[1, "#3e5a22"],` |
| `src/components/products/northlight/scenes.ts:265` | `const colors = ["#e46a4b", "#f2c94c", "#d9477a", "#f4efe4", "#e46a4b", "#8e4fb0"];` |
| `src/components/products/northlight/scenes.ts:281` | `ctx.fillStyle = "#3a2e26";` |
| `src/components/products/northlight/scenes.ts:288` | `ctx.strokeStyle = "#3a2e26";` |
| `src/components/products/northlight/scenes.ts:300` | `ctx.fillStyle = "#120c0a";` |
| `src/components/products/northlight/scenes.ts:302` | `ctx.fillStyle = "rgba(226,118,58,0.18)";` |
| `src/components/products/northlight/scenes.ts:306` | `ctx.strokeStyle = "#f39a4c";` |
| `src/components/products/northlight/scenes.ts:312` | `ctx.fillStyle = "#2b211c";` |
| `src/components/products/northlight/scenes.ts:319` | `ctx.fillStyle = `rgba(255,${180 + Math.floor(hash(i) * 60)},120,${1 - life})`;` |
| `src/components/book/BookSection.tsx:143` | `className="pressable group relative inline-flex min-h-14 items-center gap-3 overflow-hidden rounded-full bg-cream py-2 pl-7 pr-2 text-base font-medium tracking-[-0.012em] text-ink shadow-[inset_0_1px_` |
| `src/components/book/BookSection.tsx:191` | `className="absolute bottom-2 left-1/2 inline-flex h-11 w-11 -translate-x-1/2 translate-y-2 items-center justify-center rounded-full bg-cream text-ink opacity-0 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.5` |
| `src/components/Navigation.tsx:129` | `<div className="mx-auto flex max-w-[72rem] items-center justify-between gap-2 rounded-full border border-white/[0.09] bg-[#2a211c]/[0.92] p-1.5 pl-4 shadow-[0_12px_40px_-14px_rgba(0,0,0,0.55),inset_0_` |
| `src/components/Navigation.tsx:198` | `className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-[72rem] overflow-y-auto overscroll-contain rounded-[1.75rem] border border-white/10 bg-[#2a211c]/[0.96] p-3 backdrop-blur-xl lg:hidden"` |
| `src/lib/experience/short-labs/catalog.ts:11` | `const signal = "#2f7a7e";` |
| `src/lib/experience/short-labs/catalog.ts:12` | `const accent = "#ad4f36";` |
| `src/components/play/CacheRouletteGame.tsx:310` | `className="mt-1 size-4 accent-[var(--drill-signal,#1b6b62)]"` |
| `src/components/play/CacheRouletteGame.tsx:325` | `className="mt-1 size-4 accent-[var(--drill-signal,#1b6b62)]"` |
| `src/components/play/CacheRouletteGame.tsx:342` | `className="mt-1 size-4 accent-[var(--drill-signal,#1b6b62)]"` |
| `src/components/play/CacheRouletteGame.tsx:357` | `className="mt-1 size-4 accent-[var(--drill-signal,#1b6b62)]"` |
| `src/components/labs/labs-hub.css:41` | `background: #fff;` |
| `src/components/labs/labs-hub.css:49` | `border: 1px solid #e3e8e5;` |
| `src/components/labs/labs-hub.css:120` | `background: #fbf8f2;` |
| `src/components/labs/labs-hub.css:121` | `color: #1f271c;` |
| `src/components/labs/labs-hub.css:129` | `border-bottom: 1px solid #e6e0d3;` |
| `src/components/labs/labs-hub.css:130` | `color: #69705f;` |
| `src/components/labs/labs-hub.css:136` | `color: #2c3f1c;` |
| `src/components/labs/labs-hub.css:141` | `color: #1f271c;` |
| `src/components/labs/labs-hub.css:162` | `border-top: 1px solid #e6e0d3;` |
| `src/components/labs/labs-hub.css:183` | `color: #69705f;` |
| `src/components/labs/labs-hub.css:188` | `border: 1px solid #e6e0d3;` |
| `src/components/labs/labs-hub.css:190` | `background: #fff;` |
| `src/components/labs/labs-hub.css:204` | `background: #3c5428;` |
| `src/components/labs/labs-hub.css:205` | `color: #fff;` |
| `src/components/labs/labs-hub.css:212` | `background: #fbeee9;` |
| `src/components/labs/labs-hub.css:213` | `color: #8a2f1c;` |
| `src/components/labs/labs-hub.css:218` | `background: #0b0d10;` |
| `src/components/labs/labs-hub.css:219` | `color: #eceff2;` |
| `src/components/labs/labs-hub.css:235` | `background: linear-gradient(180deg, rgb(0 0 0 / 0.5), transparent);` |
| `src/components/labs/labs-hub.css:245` | `border: 3px solid rgb(255 255 255 / 0.25);` |
| `src/components/labs/labs-hub.css:246` | `border-top-color: #fff;` |
| `src/components/labs/labs-hub.css:254` | `background: linear-gradient(0deg, rgb(0 0 0 / 0.6), transparent);` |
| `src/components/labs/labs-hub.css:263` | `border: 1px solid rgb(255 255 255 / 0.4);` |
| `src/components/labs/labs-hub.css:270` | `background: rgb(255 255 255 / 0.25);` |
| `src/components/labs/labs-hub.css:277` | `background: #e7a85a;` |
| `src/components/labs/labs-hub.css:281` | `background: #f4f2ee;` |
| `src/components/labs/labs-hub.css:284` | `color: #1d2328;` |
| `src/components/labs/labs-hub.css:291` | `border: 1px solid #e3e0da;` |
| `src/components/labs/labs-hub.css:293` | `background: #fff;` |
| `src/components/labs/labs-hub.css:302` | `background: #2f6b4f;` |
| `src/components/labs/labs-hub.css:303` | `color: #fff;` |
| `src/components/labs/labs-hub.css:309` | `color: #67707a;` |
| `src/components/labs/labs-hub.css:316` | `background: #fbefe6;` |
| `src/components/labs/labs-hub.css:317` | `color: #8a3b17;` |
| `src/components/labs/labs-hub.css:318` | `border: 1px solid #f0d3bf;` |
| `src/components/labs/labs-hub.css:322` | `border: 1px solid #cfcac2;` |
| `src/components/labs/labs-hub.css:329` | `background: #2f6b4f;` |
| `src/components/labs/labs-hub.css:330` | `color: #fff;` |
| `src/components/labs/labs-hub.css:349` | `background: #fff;` |
| `src/components/labs/labs-hub.css:354` | `border-color: #b8c6c0;` |
| `src/components/book/Book3D.tsx:28` | `className="absolute bottom-[-6%] left-1/2 h-10 w-[70%] -translate-x-1/2 rounded-[50%] bg-[#2a1612]/75 blur-2xl"` |
| `src/components/book/Book3D.tsx:42` | `className="absolute inset-0 rounded-[3px] bg-[#e9e3d8]"` |
| `src/components/book/Book3D.tsx:47` | `className="absolute inset-y-0 left-0 flex origin-left items-center justify-center overflow-hidden bg-gradient-to-r from-[#d9d3c8] via-white to-[#e2dcd1]"` |
| `src/components/book/Book3D.tsx:51` | `PRACTICAL <span className="text-[#ad4f36]">SYSTEM</span> DESIGN` |
| `src/components/book/Book3D.tsx:61` | `background: "repeating-linear-gradient(90deg, #f7f2ea 0 1px, #d9d0c2 1px 2px, #efe8dc 2px 3px)",` |
| `src/components/book/Book3D.tsx:65` | `<div className="absolute inset-0 overflow-hidden rounded-r-[4px] bg-white shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">` |
| `src/components/book/Book3D.tsx:77` | `className="absolute inset-0 bg-[linear-gradient(105deg,transparent_30%,rgba(255,255,255,0.55)_45%,rgba(255,255,255,0.1)_52%,transparent_62%)] bg-[length:300%_100%] mix-blend-soft-light"` |
| `src/components/play/DrillTeach.tsx:154` | `className="rounded-md border border-[color:var(--drill-line)] bg-[color:var(--drill-panel-raise,#fff)] px-2.5 py-1 font-mono text-[0.68rem] tracking-[0.02em] text-[color:var(--drill-muted)]"` |
| `src/components/products/larder/larder.css:2` | `--ld-ink: #1f271c;` |
| `src/components/products/larder/larder.css:3` | `--ld-muted: #69705f;` |
| `src/components/products/larder/larder.css:4` | `--ld-line: #e6e0d3;` |
| `src/components/products/larder/larder.css:5` | `--ld-paper: #fbf8f2;` |
| `src/components/products/larder/larder.css:6` | `--ld-olive: #3c5428;` |
| `src/components/products/larder/larder.css:7` | `--ld-olive-dark: #2c3f1c;` |
| `src/components/products/larder/larder.css:26` | `background: #23291f;` |
| `src/components/products/larder/larder.css:27` | `color: #e9e4d6;` |
| `src/components/products/larder/larder.css:37` | `border: 1px solid rgb(233 228 214 / 0.35);` |
| `src/components/products/larder/larder.css:40` | `color: #e9e4d6;` |
| `src/components/products/larder/larder.css:44` | `background: #e9e4d6;` |
| `src/components/products/larder/larder.css:45` | `color: #23291f;` |
| `src/components/products/larder/larder.css:62` | `background: #fff;` |
| `src/components/products/larder/larder.css:80` | `color: #7a4a12;` |
| `src/components/products/larder/larder.css:128` | `background: #fff;` |
| `src/components/products/larder/larder.css:216` | `color: #fff;` |
| `src/components/products/larder/larder.css:221` | `color: #fff;` |
| `src/components/products/larder/larder.css:260` | `color: #fff;` |
| `src/components/products/larder/larder.css:264` | `background: #1f2d13;` |
| `src/components/products/larder/larder.css:322` | `background: #fff;` |
| `src/components/products/larder/larder.css:347` | `background: #fff;` |
| `src/components/products/larder/larder.css:380` | `color: #a23a28;` |
| `src/components/products/larder/larder.css:436` | `color: #1a1f71;` |
| `src/components/products/larder/larder.css:440` | `background: #fff;` |
| `src/components/products/larder/larder.css:448` | `border: 2px solid rgb(255 255 255 / 0.35);` |
| `src/components/products/larder/larder.css:449` | `border-top-color: #fff;` |
| `src/components/products/larder/larder.css:459` | `border: 1px solid #e2b9ad;` |
| `src/components/products/larder/larder.css:460` | `background: #fbefea;` |
| `src/components/products/larder/larder.css:463` | `color: #5f2316;` |
| `src/components/products/larder/larder.css:471` | `background: #fff;` |
| `src/components/products/larder/larder.css:472` | `border: 1px solid #ecd2ca;` |
| `src/components/products/larder/larder.css:477` | `color: #5f2316;` |
| `src/components/products/larder/larder.css:511` | `color: #fff;` |
| `src/components/products/larder/larder.css:549` | `background: #f3efe5;` |
| `src/components/products/larder/larder.css:567` | `color: #a23a28;` |
| `src/components/products/larder/larder.css:573` | `background: #fff;` |
| `src/components/products/larder/larder.css:623` | `background: #fbefea;` |
| `src/components/products/larder/larder.css:624` | `color: #5f2316;` |
| `src/components/products/larder/larder.css:631` | `background: #e8efdf;` |
| `src/components/products/larder/larder.css:637` | `background: #efece6;` |
| `src/components/products/larder/larder.css:671` | `background: #fdf5f1;` |
| `src/components/SloWatchGame.tsx:161` | `className="mt-1 size-4 accent-[var(--drill-signal,#1b6b62)]"` |
| `src/components/SloWatchGame.tsx:176` | `className="mt-1 size-4 accent-[var(--drill-signal,#1b6b62)]"` |
| `src/components/experience/LabIntro.tsx:40` | `: "mt-7 overflow-hidden rounded-2xl border border-[color:var(--exp-line)] bg-[color:var(--exp-panel)] shadow-[0_22px_48px_-30px_rgba(26,35,48,0.2)]"` |
| `src/components/book/reader/BookProgress.tsx:68` | `className="rounded-full border border-[color-mix(in_srgb,var(--reader-fg)_14%,transparent)] bg-[var(--reader-page)] px-2 py-0.5 font-mono text-[0.68rem] tracking-[0.08em] text-[var(--reader-fg)] shado` |
| `src/components/play/TailLatencyGame.tsx:311` | `className="mt-1 size-4 accent-[var(--drill-signal,#1b6b62)]"` |
| `src/components/play/TrafficSurgeGame.tsx:310` | `className="mt-1 size-4 accent-[var(--drill-signal,#1b6b62)]"` |
| `src/components/about/AboutPageView.tsx:62` | `className="absolute inset-0 bg-[#2a1712]"` |
| `src/components/play/PlayChrome.tsx:15` | `className="bg-[#f6f8f7] pb-16 pt-28 text-ink md:pb-24"` |
| `src/components/experience/ProductPreview.tsx:85` | `className="border-t border-[color:color-mix(in_srgb,#1a2330_12%,#fff)] px-4 py-3 text-sm leading-relaxed text-[color:var(--exp-muted)]"` |
| `src/components/experience/OpsMetricsPanel.tsx:208` | `className="pointer-events-none absolute bottom-[calc(100%+6px)] left-0 z-20 hidden w-[min(16rem,70vw)] rounded-lg border border-[color:var(--exp-line-strong)] bg-[color:var(--exp-panel)] px-2.5 py-2 t` |
| `src/components/book/reader/BookContents.tsx:29` | `<div className="w-24 shrink-0 overflow-hidden rounded-[2px_6px_6px_2px] shadow-[0_16px_30px_-18px_rgba(70,40,20,0.55)] md:w-32">` |
| `src/components/play/DrillPreview.tsx:10` | `ok: "text-[color:var(--drill-signal,#2f7a7e)]",` |
| `src/components/play/DrillPreview.tsx:11` | `warn: "text-[color:var(--drill-warn,#b45309)]",` |
| `src/components/play/DrillPreview.tsx:16` | `ok: "bg-[color:var(--drill-signal,#2f7a7e)]",` |
| `src/components/play/DrillPreview.tsx:17` | `warn: "bg-[color:var(--drill-warn,#b45309)]",` |
| `src/components/play/DrillPreview.tsx:48` | `className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[color-mix(in_srgb,#1b6b62_12%,transparent)] bg-[#f7faf8] ${pad}`}` |
| `src/components/play/DrillPreview.tsx:80` | `className={`font-mono ${titleSize} uppercase tracking-[0.14em] text-[color:var(--drill-muted,#3a4656)]`}` |
| `src/components/play/DrillPreview.tsx:110` | `className={`font-mono ${titleSize} uppercase tracking-[0.14em] text-[color:var(--drill-muted,#3a4656)]`}` |
| `src/components/play/DrillPreview.tsx:187` | `className={tone === "ok" ? "stroke-[color:var(--drill-signal,#2f7a7e)]" : "stroke-cinnabar"}` |
| `src/components/book/reader/BookFlipHint.tsx:49` | `className="pointer-events-auto fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-[54] flex w-[min(100vw-1.5rem,22rem)] -translate-x-1/2 items-center gap-3 rounded-full border border-[col` |
| `src/components/book/reader/BookFeedback.tsx:126` | `className="pointer-events-auto fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-[55] w-[min(100vw-1.5rem,18.5rem)] rounded-2xl border border-[color-m` |
| `src/components/book/reader/BookSettings.tsx:22` | `{ id: "light", label: "Light", swatch: "#ffffff" },` |
| `src/components/book/reader/BookSettings.tsx:23` | `{ id: "paper", label: "Paper", swatch: "#f3e8d4" },` |
| `src/components/book/reader/BookSettings.tsx:24` | `{ id: "dark", label: "Dark", swatch: "#0a0908" },` |
| `src/components/book/reader/BookSettings.tsx:107` | `className="book-settings-panel fixed z-[80] w-[min(100vw-1.5rem,18.5rem)] overflow-hidden rounded-2xl border border-[color-mix(in_srgb,var(--reader-fg)_12%,transparent)] bg-[var(--reader-page)] p-3 te` |
| `src/components/book/reader/BookShell.tsx:70` | `<div className="flex h-[100dvh] flex-col bg-[#f6f1ea] pt-[5.5rem]">` |
| `src/components/play/CascadeGame.tsx:340` | `className="mt-1 size-4 accent-[var(--drill-signal,#1b6b62)]"` |
| `src/components/play/CascadeGame.tsx:355` | `className="mt-1 size-4 accent-[var(--drill-signal,#1b6b62)]"` |
| `src/components/play/CascadeGame.tsx:370` | `className="mt-1 size-4 accent-[var(--drill-signal,#1b6b62)]"` |
| `src/components/experience/LatencyBreakdownChart.tsx:12` | `{ key: "caller" as const, label: "Caller time", swatch: "#5b6778" },` |
| `src/components/experience/LatencyBreakdownChart.tsx:13` | `{ key: "wait" as const, label: "Acquire wait", swatch: "#ad4f36" },` |
| `src/components/experience/LatencyBreakdownChart.tsx:14` | `{ key: "hold" as const, label: "Database hold", swatch: "#2f7a7e" },` |
| `src/components/experience/LatencyBreakdownChart.tsx:115` | `fill={series?.swatch ?? "#8a97a8"}` |
| `src/components/experience/chapter/Stage.tsx:51` | `<div key={label} className={`border-t-2 pt-2 ${bad ? "border-[#b03a2e]" : "border-[#e6ddd2]"}`}>` |
| `src/components/experience/chapter/Stage.tsx:52` | `<span className="block text-sm leading-snug text-[#6f625a]">{label}</span>` |
| `src/components/experience/chapter/Stage.tsx:53` | `<strong className={`text-xl tabular-nums ${bad ? "text-[#b03a2e]" : "text-[#241c18]"}`}>{value}</strong>` |
| `src/components/experience/chapter/Stage.tsx:58` | `<section className="rounded-2xl border border-[#e6ddd2] bg-[#fffdf9] p-4 text-[#241c18] sm:p-5">` |
| `src/components/experience/chapter/Stage.tsx:60` | `<div className="inline-flex overflow-hidden rounded-full border border-[#e6ddd2]" role="group" aria-label="View">` |
| `src/components/experience/chapter/Stage.tsx:63` | `className={`px-3.5 py-2 text-[0.95rem] ${view === "customer" ? "bg-[#241c18] text-white" : "bg-white text-[#6f625a]"}`}` |
| `src/components/experience/chapter/Stage.tsx:71` | `className={`px-3.5 py-2 text-[0.95rem] ${view === "xray" ? "bg-[#241c18] text-white" : "bg-white text-[#6f625a]"}`}` |
| `src/components/experience/chapter/Stage.tsx:78` | `<button type="button" className="rounded-lg border border-[#e6ddd2] bg-white px-3.5 py-2 text-[0.95rem]" onClick={onTogglePlay}>` |
| `src/components/experience/chapter/Stage.tsx:81` | `<label className="ml-auto flex items-center gap-2 text-[0.95rem] text-[#6f625a]">` |
| `src/components/experience/chapter/Stage.tsx:84` | `className="rounded-md border border-[#e6ddd2] bg-white px-1.5 py-1"` |
| `src/components/experience/chapter/Stage.tsx:98` | `className="block h-auto w-full rounded-lg bg-[#fbf8f3]"` |
| `src/components/experience/chapter/Stage.tsx:116` | `<p className="mt-3 text-sm leading-relaxed text-[#6f625a]">` |
| `src/components/book/reader/BookEdgeCues.tsx:26` | `className="pointer-events-auto absolute right-1 top-1/2 flex h-14 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--reader-fg)_8%,transparent)] bg-[c` |
| `src/components/book/reader/BookSidebar.tsx:88` | `className="h-14 w-10 shrink-0 rounded-[2px] object-cover shadow-[0_8px_16px_-12px_rgba(40,24,12,0.7)]"` |
| `src/components/book/reader/BookChapterNav.tsx:24` | `className="book-flip-card group relative overflow-hidden rounded-[1.1rem] border border-[color-mix(in_srgb,var(--reader-fg)_10%,transparent)] bg-[color-mix(in_srgb,var(--reader-page)_82%,transparent)]` |
| `src/components/book/reader/BookChapterNav.tsx:57` | `className="book-flip-card group relative overflow-hidden rounded-[1.1rem] border border-[color-mix(in_srgb,var(--reader-fg)_10%,transparent)] bg-[color-mix(in_srgb,var(--reader-page)_82%,transparent)]` |
| `src/components/book/reader/BookPassageNotes.tsx:82` | `style.textContent = "::highlight(baodium-notes){background-color:rgba(184,132,58,.38);color:inherit}";` |
| `src/components/book/reader/BookPassageNotes.tsx:128` | `className="fixed z-[80] w-[min(16.5rem,calc(100vw-1.5rem))] rounded-2xl border border-[color-mix(in_srgb,var(--reader-fg)_12%,transparent)] bg-[var(--reader-page)] p-3 text-[var(--reader-fg)] shadow-[` |
| `src/components/book/reader/BookPassageNotes.tsx:150` | `<button type="submit" className="rounded-full bg-[#241c18] px-3 py-1.5 text-sm text-[#f6f0e8]">` |
| `src/components/play/DrillTip.tsx:141` | `className="fixed z-[80] rounded-xl border border-[color-mix(in_srgb,var(--drill-signal)_35%,transparent)] bg-[color:var(--drill-panel)] px-3 py-2.5 text-left text-[0.78rem] leading-snug text-[color:va` |
| `src/components/hero/HeroScene.tsx:84` | `<div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[#2a1712]">` |
| `src/components/experience/chapter/StoryPanel.tsx:16` | `<em key={index} className="text-[#3e342c]">` |
| `src/components/experience/chapter/StoryPanel.tsx:91` | `className="rounded-lg bg-[#b4532a] px-4 py-2.5 text-[0.95rem] font-semibold text-white disabled:opacity-50"` |
| `src/components/experience/chapter/StoryPanel.tsx:115` | `<fieldset className="mt-3 rounded-lg bg-[#f6f1ea] p-3">` |
| `src/components/experience/chapter/StoryPanel.tsx:134` | `<p className="mt-4 border-l-[3px] border-[#2f7d4f] bg-[#f2f7f2] px-4 py-3 text-[1rem] leading-relaxed">` |
| `src/components/experience/TrainingBrief.tsx:34` | `className="mt-7 overflow-hidden rounded-2xl border border-[color:var(--exp-line)] bg-[color:var(--exp-panel)] shadow-[0_22px_48px_-30px_rgba(26,35,48,0.2)]"` |
| `src/components/experience/chapter/Recap.tsx:7` | `<section className="mt-4 rounded-2xl border border-[#e6ddd2] bg-[#fffdf9] p-6 text-[#241c18] sm:p-7">` |
| `src/components/experience/chapter/Recap.tsx:21` | `<p className="mt-4 text-[1rem] leading-relaxed text-[#6f625a]">` |
| `src/components/experience/chapter/Recap.tsx:25` | `<button type="button" className="rounded-lg border border-[#e6ddd2] px-4 py-2.5 text-[0.95rem]" onClick={onOperate}>` |
| `src/components/experience/chapter/Recap.tsx:28` | `<button type="button" className="rounded-lg border border-[#e6ddd2] px-4 py-2.5 text-[0.95rem]" onClick={onLiveLab}>` |
| `src/components/play/PlayHub.tsx:38` | `<p className="kicker inline-flex items-center gap-2.5 text-[color:var(--drill-kicker,#1b6b62)]">` |
| `src/components/play/PlayHub.tsx:43` | `<span className="absolute inset-0 rounded-full bg-[color:var(--drill-signal,#1b6b62)]" />` |
| `src/components/play/PlayHub.tsx:44` | `<span className="play-cue-ring absolute inset-0 rounded-full bg-[color:var(--drill-signal,#1b6b62)]" />` |
| `src/components/play/PlayHub.tsx:112` | `className="lift-card group relative grid overflow-hidden border border-ink/12 bg-[#f7faf8] no-underline hover:border-[color-mix(in_srgb,#1b6b62_45%,transparent)] md:grid-cols-12 [&_*]:no-underline"` |
| `src/components/play/PlayHub.tsx:114` | `<div className="relative z-[1] border-b border-ink/8 bg-[#eef3f1] p-5 md:col-span-5 md:border-b-0 md:border-r md:p-7">` |
| `src/components/play/PlayHub.tsx:162` | `className="lift-card group relative flex h-full flex-col overflow-hidden border border-ink/10 bg-[#f7faf8] no-underline hover:border-[color-mix(in_srgb,#1b6b62_40%,transparent)] sm:flex-row [&_*]:no-u` |
| `src/components/play/PlayHub.tsx:164` | `<div className="relative z-[1] flex min-h-[10rem] flex-[0.95] flex-col justify-center border-b border-ink/8 bg-[#eef3f1] p-4 sm:min-h-0 sm:border-b-0 sm:border-r sm:p-5">` |
| `src/components/play/PlayHub.tsx:186` | `<span className="text-[color:var(--drill-kicker,#1b6b62)]">{game.system}</span>` |
| `src/components/experience/chapter/GoDeeperCard.tsx:3` | `<section className="rounded-2xl border border-[#e6ddd2] bg-[#fffdf9] p-8 text-[#241c18] sm:p-10">` |
| `src/components/experience/chapter/GoDeeperCard.tsx:7` | `<p className="mt-4 max-w-[42rem] text-lg leading-relaxed text-[#3d322c]">` |
| `src/components/experience/chapter/GoDeeperCard.tsx:15` | `className="mt-8 inline-flex rounded-lg bg-[#b4532a] px-4 py-2.5 text-base font-semibold text-white"` |
| `src/components/experience/chapter/GoDeeperCard.tsx:24` | `<p className="mt-3 text-lg leading-relaxed text-[#3d322c]">` |
| `src/components/experience/chapter/GoDeeperCard.tsx:27` | `<pre className="mt-4 overflow-x-auto rounded-lg bg-[#241c18] p-4 text-base text-[#f6f1ea]">{`./build-lab.sh ../baodium-commerce-base` |
| `src/components/experience/chapter/GoDeeperCard.tsx:29` | `<p className="mt-4 text-lg leading-relaxed text-[#3d322c]">` |
| `src/components/hero/KineticRoles.tsx:25` | `return `rgb(${mix.join(",")})`;` |
| `src/components/hero/KineticRoles.tsx:52` | `<span className="h-2 w-2 rounded-full bg-cinnabar shadow-[0_0_0_5px_rgba(173,79,54,0.18)]" />` |
| `src/components/hero/KineticRoles.tsx:107` | `: "#f5efe5",` |
| `src/components/experience/chapter/ActOnIt.tsx:12` | `<p className="mt-2 text-sm text-[#241c18]" aria-live="polite">` |
| `src/components/experience/chapter/LabPanel.tsx:479` | `<section className="text-[#241c18]" aria-label="The store">` |
| `src/components/experience/chapter/LabPanel.tsx:480` | `{notice ? <p className="mb-3 rounded-lg bg-[#f6f1ea] px-3 py-2 text-sm">{notice}</p> : null}` |
| `src/components/experience/chapter/LabPanel.tsx:481` | `{phase === "boot" ? <p className="text-sm text-[#6f625a]">Checking lab availability…</p> : null}` |
| `src/components/experience/chapter/LabPanel.tsx:483` | `<div className="rounded-2xl border border-[#e6ddd2] bg-[#fffdf9] p-7 sm:p-8">` |
| `src/components/experience/chapter/LabPanel.tsx:484` | `<p className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-[#b4532a]">The store</p>` |
| `src/components/experience/chapter/LabPanel.tsx:486` | `<p className="mt-4 text-lg leading-relaxed text-[#3d322c]">` |
| `src/components/experience/chapter/LabPanel.tsx:492` | `className="mt-6 rounded-lg bg-[#b4532a] px-4 py-2.5 text-[0.98rem] font-semibold text-white"` |
| `src/components/experience/chapter/LabPanel.tsx:500` | `<div className="rounded-2xl border border-[#e6ddd2] bg-[#fffdf9] p-7 sm:p-8">` |
| `src/components/experience/chapter/LabPanel.tsx:502` | `<p className="mt-3 text-[1.05rem] leading-relaxed text-[#6f625a]">Try again in a few minutes, or use the other lab.</p>` |
| `src/components/experience/chapter/LabPanel.tsx:506` | `className="rounded-lg bg-[#b4532a] px-3.5 py-2 text-sm font-semibold text-white"` |
| `src/components/experience/chapter/LabPanel.tsx:517` | `<div className="rounded-2xl border border-[#e6ddd2] bg-[#fffdf9] p-7 sm:p-8">` |
| `src/components/experience/chapter/LabPanel.tsx:530` | `className="mt-4 rounded-lg border border-[#e6ddd2] bg-white px-3.5 py-2 text-sm"` |
| `src/components/experience/chapter/LabPanel.tsx:538` | `<div className="rounded-2xl border border-[#e6ddd2] bg-[#fffdf9] p-7 sm:p-8">` |
| `src/components/experience/chapter/LabPanel.tsx:540` | `<p className="mt-3 text-[1.05rem] leading-relaxed text-[#6f625a]">{error \|\| "Something went wrong starting the lab."}</p>` |
| `src/components/experience/chapter/LabPanel.tsx:544` | `className="rounded-lg bg-[#b4532a] px-3.5 py-2 text-sm font-semibold text-white"` |
| `src/components/experience/chapter/LabPanel.tsx:557` | `<p className="mb-2 flex flex-wrap items-center gap-3 rounded-lg bg-[#f6f1ea] px-3 py-2 text-sm">` |
| `src/components/experience/chapter/LabPanel.tsx:559` | `<button type="button" className="font-semibold text-[#b4532a]" onClick={() => void extendLab()}>` |
| `src/components/experience/chapter/LabPanel.tsx:568` | `className="rounded-full border border-[#e6ddd2] bg-white px-3 py-1"` |
| `src/components/experience/chapter/LabPanel.tsx:574` | `className="rounded-full border border-[#e6ddd2] bg-white px-3 py-1"` |
| `src/components/experience/chapter/LabPanel.tsx:583` | `className="rounded-full border border-[#e6ddd2] bg-white px-3 py-1"` |
| `src/components/experience/chapter/LabPanel.tsx:588` | `{error ? <span className="text-[#6f625a]">{error}</span> : null}` |
| `src/components/experience/chapter/LabPanel.tsx:621` | `<span className="text-[#2f7d4f]">✓ </span>` |
| `src/components/experience/chapter/LabPanel.tsx:623` | `<span className="text-[#6f625a]">{task.id}. </span>` |
| `src/components/experience/chapter/LabPanel.tsx:645` | `<a className="rounded-lg border border-[#e6ddd2] bg-white px-3.5 py-2 text-sm" href={url} target="_blank" rel="noopener noreferrer">` |
| `src/components/experience/chapter/LabPanel.tsx:665` | `<section className="text-[#241c18]" aria-label="The store">` |
| `src/components/experience/chapter/RequestTimeline.tsx:12` | `parts.push({ seconds: catalog, color: "#2e6aa8", label: "catalog" });` |
| `src/components/experience/chapter/RequestTimeline.tsx:14` | `parts.push({ seconds: waited, color: "#c98a0c", label: "waiting for a connection" });` |
| `src/components/experience/chapter/RequestTimeline.tsx:18` | `parts.push({ seconds: Math.min(held, other), color: "#b9aea4", label: "other work" });` |
| `src/components/experience/chapter/RequestTimeline.tsx:21` | `color: "#7a4fb3",` |
| `src/components/experience/chapter/RequestTimeline.tsx:24` | `parts.push({ seconds: Math.max(0, held - other - maya.sql), color: "#b9aea4", label: "other work" });` |
| `src/components/experience/chapter/RequestTimeline.tsx:40` | `<div className="relative h-7 overflow-hidden rounded-md bg-[#f6f1ea]">` |
| `src/components/experience/chapter/RequestTimeline.tsx:56` | `className="absolute -bottom-0.5 -top-0.5 border-l-2 border-dashed border-[#b03a2e]"` |
| `src/components/experience/chapter/RequestTimeline.tsx:61` | `<p className="mt-2 flex flex-wrap gap-3 text-xs text-[#6f625a]">` |
| `src/components/experience/chapter/RequestTimeline.tsx:62` | `<span><i className="mr-1 inline-block h-2.5 w-2.5 bg-[#2e6aa8]" />catalog</span>` |
| `src/components/experience/chapter/RequestTimeline.tsx:63` | `<span><i className="mr-1 inline-block h-2.5 w-2.5 bg-[#c98a0c]" />waiting for a connection</span>` |
| `src/components/experience/chapter/RequestTimeline.tsx:64` | `<span><i className="mr-1 inline-block h-2.5 w-2.5 bg-[#7a4fb3]" />running SQL</span>` |
| `src/components/experience/chapter/RequestTimeline.tsx:65` | `<span><i className="mr-1 inline-block h-2.5 w-2.5 bg-[#b9aea4]" />other work</span>` |
| `src/components/experience/chapter/RequestTimeline.tsx:66` | `<span className="text-[#b03a2e]">300 ms objective</span>` |
| `src/components/experience/chapter/RequestTimeline.tsx:68` | `<p className="mt-1 text-sm text-[#241c18]">{caption}</p>` |
| `src/components/experience/chapter/drawStage.ts:7` | `ink: "#241c18",` |
| `src/components/experience/chapter/drawStage.ts:8` | `muted: "#6f625a",` |
| `src/components/experience/chapter/drawStage.ts:9` | `line: "#e6ddd2",` |
| `src/components/experience/chapter/drawStage.ts:10` | `steel: "#2e6aa8",` |
| `src/components/experience/chapter/drawStage.ts:11` | `amber: "#c98a0c",` |
| `src/components/experience/chapter/drawStage.ts:12` | `oxide: "#b03a2e",` |
| `src/components/experience/chapter/drawStage.ts:13` | `ok: "#2f7d4f",` |
| `src/components/experience/chapter/drawStage.ts:14` | `violet: "#7a4fb3",` |
| `src/components/experience/chapter/drawStage.ts:15` | `copper: "#b4532a",` |
| `src/components/experience/chapter/drawStage.ts:16` | `paper: "#fbf8f3",` |
| `src/components/experience/chapter/drawStage.ts:68` | `ctx.fillStyle = maya ? C.copper : "#8a7b70";` |
| `src/components/experience/chapter/drawStage.ts:93` | `text(ctx, "BAODIUM", 22, 29, 15, "#fff", 700);` |
| `src/components/experience/chapter/drawStage.ts:94` | `text(ctx, "Tents    Packs    Kitchen    Navigation", 150, 29, 13, "#cfc4ba");` |
| `src/components/experience/chapter/drawStage.ts:100` | `ctx.fillStyle = "#fff";` |
| `src/components/experience/chapter/drawStage.ts:198` | `ctx.strokeStyle = "#cbbfb3";` |
| `src/components/experience/chapter/drawStage.ts:210` | `ctx.fillStyle = "#cbbfb3";` |
| `src/components/experience/chapter/drawStage.ts:216` | `ctx.fillStyle = "#fff";` |
| `src/components/experience/chapter/drawStage.ts:251` | `ctx.fillStyle = used ? (full ? C.amber : C.steel) : "#fff";` |
| `src/components/experience/chapter/drawStage.ts:276` | `ctx.fillStyle = "#fff";` |
| `src/components/experience/chapter/drawStage.ts:313` | `ctx.fillStyle = "#b9aea4";` |
| `src/components/experience/Chapter1Experience.tsx:595` | `className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[#eef3f7]/80"` |
| `src/components/hero/LivePathSection.tsx:140` | `<div className="overflow-hidden rounded-[1.25rem] border border-ink/10 bg-[#1a1411] text-cream md:rounded-[1.5rem]">` |
| `src/components/hero/LivePathSection.tsx:163` | `? "rgba(222,162,124,0.85)"` |
| `src/components/hero/LivePathSection.tsx:165` | `? "rgba(245,239,229,0.22)"` |
| `src/components/hero/LivePathSection.tsx:166` | `: "rgba(245,239,229,0.1)",` |
| `src/components/hero/LivePathSection.tsx:168` | `? "rgba(173,79,54,0.28)"` |
| `src/components/hero/LivePathSection.tsx:169` | `: "rgba(245,239,229,0.04)",` |
| `src/components/experience/short/ShortSeriesChart.tsx:110` | `stroke="#ad4f36"` |
| `src/components/experience/short/ShortSeriesChart.tsx:118` | `fill="#ad4f36"` |
| `src/components/experience/chapter/ChapterExperience.tsx:172` | `<p className="mt-1 text-[1.05rem] leading-relaxed text-[#3e342c]">` |
| `src/components/experience/chapter/ChapterExperience.tsx:175` | `<h1 className="lab-title mt-3 max-w-[16em] text-[clamp(2.15rem,3.4vw,3.05rem)] leading-[1.22] tracking-[-0.02em] text-[#241c18]">` |
| `src/components/experience/chapter/ChapterExperience.tsx:190` | `? "border-[#241c18] bg-[#241c18] text-white"` |
| `src/components/experience/chapter/ChapterExperience.tsx:191` | `: "border-[#e6ddd2] bg-[#fffdf9] text-[#3e342c]"` |
| `src/components/experience/chapter/ChapterExperience.tsx:196` | `{done ? <span className="text-[#2f7d4f]"> ✓</span> : null}` |
| `src/components/hero/SignatureTrace.tsx:114` | `<stop offset="0" stopColor="#e2b08e" stopOpacity="0.45" />` |
| `src/components/hero/SignatureTrace.tsx:115` | `<stop offset="0.5" stopColor="#c96446" stopOpacity="0.9" />` |
| `src/components/hero/SignatureTrace.tsx:116` | `<stop offset="1" stopColor="#ad4f36" />` |
| `src/components/hero/SignatureTrace.tsx:139` | `stroke="#f0d2bb"` |
| `src/components/hero/SignatureTrace.tsx:149` | `fill="#e2b08e"` |
| `src/components/hero/SignatureTrace.tsx:169` | `<circle r={10} fill="#ad4f36" opacity={0.18} />` |
| `src/components/hero/SignatureTrace.tsx:170` | `<circle r={3.5} fill="#ad4f36" />` |

**Total raw color / arbitrary hits:** 1336.

---

## 4. Components

Inventory of `src/components/**` by folder. Duplicate jobs called out.

| Folder | Files | Notes |
|---|---:|---|
| `about` | 2 | About page view |
| `book` | 22 | Book landing + reader; mini-nav duplicates site header (B2) |
| `experience` | 38 | Chapter 1/3 + short labs |
| `hero` | 5 | Home hero / HeroScene (H1 circuit traces) |
| `labs` | 7 | Labs shell, coding workspace |
| `learning` | 11 | Interactive concept widgets |
| `motion` | 4 | Motion helpers |
| `play` | 21 | Play drill UIs (+ viz/) |
| `products` | 16 | Product lab workspaces (larder/northlight/porch) |
| `projects` | 1 | Projects page |
| `sre` | 21 | Guided lessons / SRE experience / cascade |
| `ui` | 2 | Shared UI primitives |
| `(root)` | 11 | Shell pieces: SiteHeader, SiteFooter, Providers, Projects, etc. |

### Duplicate jobs

- **Navigation:** site pill header vs book reader mini-nav vs labs-relative Home highlight (G1/G6/B2).
- **Practice indexes:** `/labs`, `/sre-labs`, GuidedLessons, play hub, experience index — overlapping “what to practice” lists (G7).
- **Lab shells:** `LabsShell` vs product workspace chrome vs chapter experience chrome — three workspace frames.
- **Telemetry boards:** product Telemetry vs SRE TelemetryBoard vs play charts — same job, separate implementations.

### File list

#### `(root)`

- `src/components/AlsoStrip.tsx`
- `src/components/Footer.tsx`
- `src/components/Hero.tsx`
- `src/components/Magnetic.tsx`
- `src/components/Navigation.tsx`
- `src/components/ProjectCard.tsx`
- `src/components/Projects.tsx`
- `src/components/Providers.tsx`
- `src/components/SiteHeader.tsx`
- `src/components/SloWatchGame.tsx`
- `src/components/Writing.tsx`

#### `about`

- `src/components/about/AboutListen.tsx`
- `src/components/about/AboutPageView.tsx`

#### `book`

- `src/components/book/Book3D.tsx`
- `src/components/book/BookSection.tsx`
- `src/components/book/reader/BookChapterNav.tsx`
- `src/components/book/reader/BookChapterView.tsx`
- `src/components/book/reader/BookContents.tsx`
- `src/components/book/reader/BookEdgeCues.tsx`
- `src/components/book/reader/BookFeedback.tsx`
- `src/components/book/reader/BookFlipHint.tsx`
- `src/components/book/reader/BookPageOutline.tsx`
- `src/components/book/reader/BookPageTransition.tsx`
- `src/components/book/reader/BookPassageNotes.tsx`
- `src/components/book/reader/BookProgress.tsx`
- `src/components/book/reader/BookResume.tsx`
- `src/components/book/reader/BookSearch.tsx`
- `src/components/book/reader/BookSettings.tsx`
- `src/components/book/reader/BookShell.tsx`
- `src/components/book/reader/BookSidebar.tsx`
- `src/components/book/reader/BookToolbar.tsx`
- `src/components/book/reader/ChapterContent.tsx`
- `src/components/book/reader/FullEditionPanel.tsx`
- `src/components/book/reader/InteractiveConcept.tsx`
- `src/components/book/reader/ReaderProvider.tsx`

#### `experience`

- `src/components/experience/Ch1CodeEditor.tsx`
- `src/components/experience/Chapter1Experience.tsx`
- `src/components/experience/Chapter3Experience.tsx`
- `src/components/experience/CodePanel.tsx`
- `src/components/experience/ConnectionPoolGrid.tsx`
- `src/components/experience/ExperienceHub.tsx`
- `src/components/experience/ExperienceShell.tsx`
- `src/components/experience/FeatureFlagPanel.tsx`
- `src/components/experience/GuidedProgress.tsx`
- `src/components/experience/IdempotencyGraph.tsx`
- `src/components/experience/LabIntro.tsx`
- `src/components/experience/LatencyBreakdownChart.tsx`
- `src/components/experience/LittlesLawCallout.tsx`
- `src/components/experience/LiveNarrator.tsx`
- `src/components/experience/MetricsStrip.tsx`
- `src/components/experience/MitigationControls.tsx`
- `src/components/experience/OpsMetricsPanel.tsx`
- `src/components/experience/PredictionOutcome.tsx`
- `src/components/experience/ProductPreview.tsx`
- `src/components/experience/RequestPath.tsx`
- `src/components/experience/RequestTrace.tsx`
- `src/components/experience/RunningCode.tsx`
- `src/components/experience/ServiceFlowGraph.tsx`
- `src/components/experience/SimControls.tsx`
- `src/components/experience/TeachingOverlay.tsx`
- `src/components/experience/TrainingBrief.tsx`
- `src/components/experience/chapter/ActOnIt.tsx`
- `src/components/experience/chapter/ChapterExperience.tsx`
- `src/components/experience/chapter/GoDeeperCard.tsx`
- `src/components/experience/chapter/LabPanel.tsx`
- `src/components/experience/chapter/Recap.tsx`
- `src/components/experience/chapter/RequestTimeline.tsx`
- `src/components/experience/chapter/Stage.tsx`
- `src/components/experience/chapter/StoryPanel.tsx`
- `src/components/experience/chapter/drawStage.ts`
- `src/components/experience/short/ConceptGraph.tsx`
- `src/components/experience/short/ShortLabExperience.tsx`
- `src/components/experience/short/ShortSeriesChart.tsx`

#### `hero`

- `src/components/hero/HeroScene.tsx`
- `src/components/hero/HomeFrame.tsx`
- `src/components/hero/KineticRoles.tsx`
- `src/components/hero/LivePathSection.tsx`
- `src/components/hero/SignatureTrace.tsx`

#### `labs`

- `src/components/labs/CodingRoadmap.tsx`
- `src/components/labs/CodingWorkspace.tsx`
- `src/components/labs/LabsShell.tsx`
- `src/components/labs/ProductShowcase.tsx`
- `src/components/labs/PythonEditor.tsx`
- `src/components/labs/labs-hub.css`
- `src/components/labs/labs.css`

#### `learning`

- `src/components/learning/ChapterPlate.tsx`
- `src/components/learning/FlowServiceNode.tsx`
- `src/components/learning/LabPathChrome.tsx`
- `src/components/learning/LearningShell.tsx`
- `src/components/learning/LearningWorkbench.tsx`
- `src/components/learning/LessonCraft.tsx`
- `src/components/learning/LessonSteps.tsx`
- `src/components/learning/RequestEdge.tsx`
- `src/components/learning/ReturnToReading.tsx`
- `src/components/learning/ServiceMark.tsx`
- `src/components/learning/lesson-craft.css`

#### `motion`

- `src/components/motion/AmbientField.tsx`
- `src/components/motion/IdleDrift.tsx`
- `src/components/motion/Reveal.tsx`
- `src/components/motion/useTilt.ts`

#### `play`

- `src/components/play/CacheRouletteGame.tsx`
- `src/components/play/CascadeGame.tsx`
- `src/components/play/DrillModeBar.tsx`
- `src/components/play/DrillNarrator.tsx`
- `src/components/play/DrillPreview.tsx`
- `src/components/play/DrillSuccessCriteria.tsx`
- `src/components/play/DrillTeach.tsx`
- `src/components/play/DrillTip.tsx`
- `src/components/play/DrillTransport.tsx`
- `src/components/play/GameResultPanel.tsx`
- `src/components/play/PlayChrome.tsx`
- `src/components/play/PlayHub.tsx`
- `src/components/play/PlayMeter.tsx`
- `src/components/play/TailLatencyGame.tsx`
- `src/components/play/TrafficSurgeGame.tsx`
- `src/components/play/viz/AdmissionQueueViz.tsx`
- `src/components/play/viz/CacheHeatmapViz.tsx`
- `src/components/play/viz/CascadeFlowGraph.tsx`
- `src/components/play/viz/CascadeTopologyViz.tsx`
- `src/components/play/viz/SloWavesViz.tsx`
- `src/components/play/viz/TailDistributionViz.tsx`

#### `products`

- `src/components/products/BrowserFrame.tsx`
- `src/components/products/Chart.tsx`
- `src/components/products/CodePanel.tsx`
- `src/components/products/OpsConsole.tsx`
- `src/components/products/ProductLab.tsx`
- `src/components/products/ReleasesPanel.tsx`
- `src/components/products/larder/LarderApp.tsx`
- `src/components/products/larder/ProductArt.tsx`
- `src/components/products/larder/larder.css`
- `src/components/products/northlight/NorthlightApp.tsx`
- `src/components/products/northlight/Still.tsx`
- `src/components/products/northlight/northlight.css`
- `src/components/products/northlight/scenes.ts`
- `src/components/products/porch/PorchApp.tsx`
- `src/components/products/porch/porch.css`
- `src/components/products/product-labs.css`

#### `projects`

- `src/components/projects/SideProjectsView.tsx`

#### `sre`

- `src/components/sre/AlertRuleWorkbench.tsx`
- `src/components/sre/CascadeLab.tsx`
- `src/components/sre/CascadePortrait.tsx`
- `src/components/sre/CascadeTrends.tsx`
- `src/components/sre/CourseCommand.tsx`
- `src/components/sre/CourseSyllabus.tsx`
- `src/components/sre/CourseWalkthrough.tsx`
- `src/components/sre/GuidedLessons.tsx`
- `src/components/sre/LaboratoryShell.tsx`
- `src/components/sre/ModeTrack.tsx`
- `src/components/sre/OperationsLab.tsx`
- `src/components/sre/SreChrome.tsx`
- `src/components/sre/SreExperience.tsx`
- `src/components/sre/TelemetryBoard.tsx`
- `src/components/sre/catalog.css`
- `src/components/sre/course.css`
- `src/components/sre/foundations.css`
- `src/components/sre/guided.css`
- `src/components/sre/laboratory.css`
- `src/components/sre/operations.css`
- `src/components/sre/refinements.css`

#### `ui`

- `src/components/ui/MetricValue.tsx`
- `src/components/ui/Segmented.tsx`

---

## 5. User-visible strings

Extracted with the same heuristics as `scripts/copy-lint.mjs` (≥12-char string literals / JSX text in `content/`, `src/app`, `src/components`, `src/data`). Banned column uses rule ids from `10-writing.mdc` / copy-lint.

| file:line | string | banned |
|---|---|---|
| `content/experience/ch01/catalog.json:2` | Alpine 2-person tent | — |
| `content/experience/ch01/catalog.json:2` | Two doors, two vestibules, and a frame that shrugs off spring storms. | — |
| `content/experience/ch01/catalog.json:3` | Ridge 40 L pack | — |
| `content/experience/ch01/catalog.json:3` | A frame that carries 15 kg like 10, with a lid that actually closes. | — |
| `content/experience/ch01/catalog.json:4` | ,                 | — |
| `content/experience/ch01/catalog.json:4` | Double-walled steel. Coffee stays hot through the first switchback. | — |
| `content/experience/ch01/catalog.json:5` | Camp lantern | — |
| `content/experience/ch01/catalog.json:5` | Warm light for the whole tent, and a USB-C port to charge your phone. | — |
| `content/experience/ch01/catalog.json:6` | Fieldbook compass | — |
| `content/experience/ch01/catalog.json:6` | Liquid-damped needle and a mirror for sighting distant peaks. | — |
| `content/experience/ch01/catalog.json:7` | Topo map set | — |
| `content/experience/ch01/catalog.json:7` | Waterproof 1:25,000 sheets for the three most-walked ranges. | — |
| `content/experience/ch01/catalog.json:8` | ,               | — |
| `content/experience/ch01/catalog.json:8` | Boils a litre in three minutes and folds smaller than your fist. | — |
| `content/experience/ch01/catalog.json:9` | Dry bag, 20 L | — |
| `content/experience/ch01/catalog.json:9` | Roll-top, welded seams. Your sleeping bag stays dry in the canoe. | — |
| `content/experience/ch01/catalog.json:10` | Glacier sunglasses | — |
| `content/experience/ch01/catalog.json:10` | Category 4 lenses and side shields for snow and high altitude. | — |
| `content/experience/ch01/catalog.json:11` | Storm umbrella | — |
| `content/experience/ch01/catalog.json:11` | Vented canopy that stays the right way out in a 60 km/h gust. | — |
| `content/experience/ch01/catalog.json:12` | 800-fill down jacket | — |
| `content/experience/ch01/catalog.json:12` | Warm at minus ten, packs into its own pocket. | — |
| `content/experience/ch01/catalog.json:13` | Summit binoculars 8x32 | — |
| `content/experience/ch01/catalog.json:13` | Bright, light, and sharp to the edges. Spot the next cairn first. | — |
| `content/experience/ch01/chapter.json:4` | Resource Contention in Production | — |
| `content/experience/ch01/chapter.json:5` | The recommendation row that slowed checkout | — |
| `content/experience/ch01/chapter.json:9` | A personalized 'Recommended for you' row on every product page | — |
| `content/experience/ch01/chapter.json:10` | Recommendations are optional content: 16 permits per Product Page instance, a 150 ms budget, a fallback; Recommendation Service sized within the PostgreSQL session budget with its own admission limit. | — |
| `content/experience/ch01/chapter.json:14` | Recommended for you | — |
| `content/experience/ch01/chapter.json:25` | The product page | — |
| `content/experience/ch01/chapter.json:35` | The recommendation call | — |
| `content/experience/ch01/chapter.json:48` | existing site: /system-design/experience/chapter-1 (Guided, Practice, Challenge) | vague |
| `content/experience/ch01/chapter.json:49` | Keep your current implementation. Start it from the recommendation-call act's state (100% rollout, pool full). | — |
| `content/experience/ch01/chapter.json:66` | https://killercoda.com/<your-killercoda-name>/scenario/ch01-resource-contention | — |
| `content/experience/ch01/chapter.json:67` | Killercoda ends the session when the learner closes the tab or time runs out. Locally: `baodium teardown`. | — |
| `content/experience/ch01/chapter.json:81` | Acquisition is not execution: requests waited for a connection while the SQL stayed fast. | — |
| `content/experience/ch01/chapter.json:82` | Exposure is not traffic: '1% of customers' said nothing about lookups reaching one pool of 40. | — |
| `content/experience/ch01/chapter.json:83` | Optional work must stay optional: bounded permits, a time budget derived from the deadline, and a fallback. | — |
| `content/experience/ch01/chapter.json:87` | Baodium plans capacity for its biggest sale, and you do the arithmetic before the rollout, not after. | x-not-y |
| `content/experience/ch01/lab-guide.json:4` | About 45 minutes · real services · nothing to install | — |
| `content/experience/ch01/lab-guide.json:6` | Meet Baodium | — |
| `content/experience/ch01/lab-guide.json:7` | Ship the feature to everyone | — |
| `content/experience/ch01/lab-guide.json:8` | Find where requests are waiting | — |
| `content/experience/ch01/lab-guide.json:9` | Stop the bleeding | — |
| `content/experience/ch01/lab-guide.json:10` | Make recommendations optional | — |
| `content/experience/ch01/lab-guide.json:11` | Give Recommendation Service capacity | — |
| `content/experience/ch01/lab-guide.json:12` | Break it on purpose | — |
| `content/experience/ch01/sim/model.json:3` | One Recommendation Service instance, as in the chapter. The browser experience, the Killercoda lab (at 1/4 scale) and the book must agree on these numbers. | vague |
| `content/experience/ch01/sim/model.json:17` | about 8 of 40 | — |
| `content/experience/ch01/sim/model.json:18` | 0, with brief bursts | — |
| `content/experience/ch01/sim/model.json:18` | 120-200, still under 300 | — |
| `content/experience/ch01/sim/model.json:19` | dozens to a few hundred | — |
| `content/experience/ch01/sim/model.json:20` | near baseline (book: 'near its pre-release range') | — |
| `content/experience/ch01/sim/model.json:22` | (110 + 447) lookups/s x 0.0715 s = 39.8 connections of 40: no headroom, so bursts queue | — |
| `content/experience/ch01/sim/model.json:24` | all 40 assigned, 0 idle, 80 pending, acquire p99 ~600 ms, query p99 near baseline | — |
| `content/experience/ch01/sim/model.json:25` | The Docker lab runs at 1/4: 10 connections per pool, ~140 lookups/s per instance. Same ratio, same failure. | — |
| `content/experience/ch01/story/scenes.json:4` | A logged-in shopper who opens the Ember stove at 100% rollout. Her request is the one traced in Acts 2-3. | — |
| `content/experience/ch01/story/scenes.json:9` | Monday, 09:00 | — |
| `content/experience/ch01/story/scenes.json:10` | The brief asks for a “Recommended for you” row on every product page. | — |
| `content/experience/ch01/story/scenes.json:11` | Recommendation Service already powers the **home page** and **checkout**. Reusing it is four lines of code. The unit test passes, and code review approves the change.\n\nLook at the store on the right | — |
| `content/experience/ch01/story/scenes.json:17` | 09:02 · 1% of customers | — |
| `content/experience/ch01/story/scenes.json:18` | It ships behind a feature flag, to 1% of customers. | — |
| `content/experience/ch01/story/scenes.json:19` | A feature flag lets the team turn the row on for a small group first. Nothing changes on the dashboards. | filler |
| `content/experience/ch01/story/scenes.json:25` | 09:06 → 09:13 · 25%, then 50% | deco-glyph |
| `content/experience/ch01/story/scenes.json:26` | 25%. Then 50%. The median page doesn't move. | — |
| `content/experience/ch01/story/scenes.json:27` | The slowest pages get a little slower, but still well under the 300 ms objective. Nobody is paged. | — |
| `content/experience/ch01/story/scenes.json:34` | 09:17 · 100% | — |
| `content/experience/ch01/story/scenes.json:35` | Everyone gets the row. Pages crawl. | — |
| `content/experience/ch01/story/scenes.json:36` | Watch the shoppers: their pages take seconds. Home-page and checkout recommendations are slow too, though nobody touched them.\n\nFollow **Maya**, highlighted, as she opens the Ember stove. | — |
| `content/experience/ch01/story/scenes.json:43` | The recommendation call | — |
| `content/experience/ch01/story/scenes.json:44` | The same moment, from the recommendation call. | — |
| `content/experience/ch01/story/scenes.json:45` | Each figure is now a request. Product Page asks Catalog (fast), then calls Recommendation Service, which must **borrow one of 40 database connections** before its query can run.\n\nAll 40 are busy. Ev | — |
| `content/experience/ch01/story/scenes.json:53` | Maya's recommendation call | — |
| `content/experience/ch01/story/scenes.json:54` | Where did Maya's time go? | — |
| `content/experience/ch01/story/scenes.json:55` | The timeline under the picture splits one real request into its parts. The **SQL itself** is quick. Almost all of the time was spent **waiting for a connection**.\n\nThe database isn't slow. The queue | — |
| `content/experience/ch01/story/scenes.json:63` | Turn the flag off, and time how long recovery takes. | — |
| `content/experience/ch01/story/scenes.json:64` | Doubling the pool or adding instances would spend more of PostgreSQL's **shared** session budget, which checkout also depends on. Turning off the optional feature removes the demand.\n\n[button: Turn  | — |
| `content/experience/ch01/story/scenes.json:71` | What you saw | — |
| `content/experience/ch01/story/scenes.json:72` | Three things to carry into the rest of the book. | — |
| `content/experience/ch01/story/scenes.json:73` | **1. Acquisition wait and SQL execution are different intervals.** Requests waited for a connection while the SQL stayed fast. Query metrics alone would have said “database fine.”\n\n**2. Customer exp | — |
| `content/experience/ch01/story/scenes.json:82` | What happens at 100%? | — |
| `content/experience/ch01/story/scenes.json:84` | The recommendation queries get slow | — |
| `content/experience/ch01/story/scenes.json:85` | Requests start waiting for database connections | — |
| `content/experience/ch01/story/scenes.json:86` | Nothing much, it's one extra call | — |
| `content/experience/ch01/story/scenes.json:89` | Requests are waiting for connections. The queries themselves stayed fast. | — |
| `src/app/about/page.tsx:9` | ${site.credit}. engineer, philanthropist, and author. Baodium is his home for products and technical publishing. | — |
| `src/app/about/page.tsx:10` | ${site.url}/about | — |
| `src/app/about/page.tsx:12` | About · ${site.credit} | — |
| `src/app/about/page.tsx:14` | Engineer, philanthropist, and author. Baodium is Adewale Obadimu’s home for products and technical publishing. | — |
| `src/app/about/page.tsx:15` | ${site.url}/about | — |
| `src/app/labs/page.tsx:13` | Practice production engineering on three working products: a pantry shop, a film streaming service, and a neighborhood network, each with logs, traces, code, and releases. | — |
| `src/app/labs/page.tsx:20` | Guided lessons | — |
| `src/app/labs/page.tsx:21` | ${SRE_LESSONS.length} short browser lessons, each on one reliability idea, from instrumenting a slow request to writing an alert and taking back a bad release. | — |
| `src/app/labs/page.tsx:22` | Browse the lessons | — |
| `src/app/labs/page.tsx:26` | Coding exercises | — |
| `src/app/labs/page.tsx:27` | Functions for fleet health, retries, rate limits, and delivery, written in Go, TypeScript, or Python and checked in the browser. | — |
| `src/app/labs/page.tsx:28` | Open coding practice | — |
| `src/app/labs/page.tsx:32` | The payments stack | — |
| `src/app/labs/page.tsx:33` | Express and FastAPI services with Prometheus, Grafana, and Jaeger, running in Codespaces or on your own machine with Docker. You query real signals, inject faults, and confirm recovery. | — |
| `src/app/labs/page.tsx:34` | Set up the stack | — |
| `src/app/labs/page.tsx:38` | Labs from the book | — |
| `src/app/labs/page.tsx:39` | ${CHAPTERS.filter((chapter) => chapter.labKind !== "book").length} labs on the incidents in the book’s chapters, among them the recommendation pool that runs dry and the payment charged twice after a  | anthro |
| `src/app/labs/page.tsx:40` | Open the chapter labs | — |
| `src/app/labs/page.tsx:48` | Baodium Labs | — |
| `src/app/labs/page.tsx:49` | Practice production engineering on three working products. | — |
| `src/app/labs/page.tsx:56` |  aria-labelledby= | — |
| `src/app/labs/page.tsx:63` |  aria-labelledby= | — |
| `src/app/layout.tsx:79` | %s · Baodium | — |
| `src/app/layout.tsx:107` | ${geist.variable} ${geistMono.variable} ${instrument.variable} ${bookSerif.variable} ${labSans.variable} ${labSerif.variable} ${labMono.variable} h-full antialiased | — |
| `src/app/news/page.tsx:10` | Featured news. | — |
| `src/app/news/page.tsx:11` | ${site.url}/news | — |
| `src/app/news/page.tsx:13` | News · Baodium | — |
| `src/app/news/page.tsx:15` | Featured news. | — |
| `src/app/news/page.tsx:16` | ${site.url}/news | — |
| `src/app/news/page.tsx:28` | mt-5 max-w-[18em] font-[family-name:var(--font-lab-serif)] text-[clamp(2.6rem,5vw,4.15rem)] font-medium leading-[1.15] tracking-[-0.02em] | — |
| `src/app/news/page.tsx:60` |  : `grid items-center gap-8 md:grid-cols-2 md:gap-12 ${reverse ?  | — |
| `src/app/news/page.tsx:64` | mt-4 font-[family-name:var(--font-lab-serif)] text-[clamp(2rem,3vw,2.7rem)] font-medium leading-[1.2] tracking-[-0.02em] | — |
| `src/app/news/page.tsx:79` | group grid items-start gap-8 md:grid-cols-[minmax(12rem,18rem)_minmax(0,1fr)] md:gap-14 | — |
| `src/app/news/page.tsx:83` | mt-4 max-w-3xl font-[family-name:var(--font-lab-serif)] text-[clamp(1.85rem,2.4vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.02em] | — |
| `src/app/news/page.tsx:110` | aspect-[4/3] | — |
| `src/app/news/page.tsx:113` | flex ${frame} items-center bg-[#f4efe8] p-8 | — |
| `src/app/news/page.tsx:116` | UA Little Rock, 2020 | — |
| `src/app/news/page.tsx:125` | noopener noreferrer | — |
| `src/app/news/page.tsx:126` | group block bg-[#f4efe8] ${banner \|\| story.fit === "contain" ? "" :  | — |
| `src/app/news/page.tsx:133` | h-auto object-contain | — |
| `src/app/news/page.tsx:134` | h-full object-cover object-top | — |
| `src/app/news/page.tsx:147` | noopener noreferrer | — |
| `src/app/news/page.tsx:152` | (opens in a new tab) | — |
| `src/app/news/page.tsx:160` | (opens in a new tab) | — |
| `src/app/opengraph-image.tsx:3` | Adewale Obadimu · engineer, builder, and author. Baodium. | — |
| `src/app/play/[slug]/page.tsx:25` | ${game.feel} ${game.matters} | — |
| `src/app/play/[slug]/page.tsx:26` | ${site.url}/play/${game.slug} | — |
| `src/app/play/[slug]/page.tsx:28` | ${game.title} · Baodium Play | — |
| `src/app/play/[slug]/page.tsx:30` | ${site.url}/play/${game.slug} | — |
| `src/app/play/page.tsx:9` | Short reliability drills from Practical System Design: SLO Watch, Traffic Surge, Cascade, Cache Roulette, and Tail Latency. | — |
| `src/app/play/page.tsx:10` | ${site.url}/play | — |
| `src/app/play/page.tsx:12` | Drills · Baodium | — |
| `src/app/play/page.tsx:14` | Five reliability drills from Practical System Design, each running on a simulated service you can change while it runs. | — |
| `src/app/play/page.tsx:15` | ${site.url}/play | — |
| `src/app/projects/page.tsx:10` | Interview Coach and UpTo. Practice interviews with follow-up questions, and write one status for every profile. | — |
| `src/app/projects/page.tsx:11` | ${site.url}/projects | — |
| `src/app/projects/page.tsx:13` | Projects · Baodium | — |
| `src/app/projects/page.tsx:15` | Interview Coach and UpTo. Practice interviews with follow-up questions, and write one status for every profile. | — |
| `src/app/projects/page.tsx:16` | ${site.url}/projects | — |
| `src/app/sre-labs/[product]/[incident]/page.tsx:18` | Lab not found | — |
| `src/app/sre-labs/[product]/[incident]/page.tsx:20` | ${item.title} · ${def.name} | — |
| `src/app/sre-labs/[product]/[incident]/page.tsx:22` | /sre-labs/${def.id}/${item.id} | — |
| `src/app/sre-labs/[product]/[incident]/page.tsx:30` | ${def.id}/${incident} | — |
| `src/app/sre-labs/[product]/page.tsx:13` | /sre-labs/${def.id}/${def.incidents[0].id} | — |
| `src/app/sre-labs/alert/page.tsx:7` | Whether this failure should page someone | templated-title |
| `src/app/sre-labs/alert/page.tsx:8` | Compare a CPU threshold with a multiwindow burn-rate alert on search queries. | — |
| `src/app/sre-labs/alert/page.tsx:9` | ${site.url}/sre-labs/alert | — |
| `src/app/sre-labs/analytics/page.tsx:7` | Whether this ingest miss should page someone | templated-title |
| `src/app/sre-labs/analytics/page.tsx:9` | Compare a busy warehouse host with sustained ingest failures, and decide which signal deserves a page. | — |
| `src/app/sre-labs/analytics/page.tsx:10` | ${site.url}/sre-labs/analytics | — |
| `src/app/sre-labs/api/page.tsx:7` | Whether these API calls meet 99.5 percent | templated-title |
| `src/app/sre-labs/api/page.tsx:9` | Practice an API platform SLO: count only gateway calls that succeed under 300 ms, and watch late successes spend the budget. | — |
| `src/app/sre-labs/api/page.tsx:10` | ${site.url}/sre-labs/api | — |
| `src/app/sre-labs/capacity/page.tsx:5` | Origin misses fill the edge queue | — |
| `src/app/sre-labs/capacity/page.tsx:7` | Operate an edge POP through an origin surge using worker replicas and a utilization-based autoscaler. | — |
| `src/app/sre-labs/cascade/page.tsx:7` | A slow card provider fills its slots | — |
| `src/app/sre-labs/cascade/page.tsx:9` | A gateway, checkout, payment, and an external provider on one clock. Provider work, retries, and mitigations change the same spans. | — |
| `src/app/sre-labs/cascade/page.tsx:10` | ${site.url}/sre-labs/cascade | — |
| `src/app/sre-labs/coding/[problem]/page.tsx:20` | ${item.title} · SRE coding | — |
| `src/app/sre-labs/coding/[problem]/page.tsx:20` | Exercise not found | — |
| `src/app/sre-labs/coding/[problem]/page.tsx:23` | https://labs.baodium.com/sre-labs/coding/${problem} | — |
| `src/app/sre-labs/coding/page.tsx:7` | SRE coding roadmap | — |
| `src/app/sre-labs/coding/page.tsx:9` | SRE functions in Go, TypeScript, or Python. The same checks run in the browser, and a stage moves only when the full suite passes. | — |
| `src/app/sre-labs/coding/page.tsx:19` | Write reliability functions in Go, TypeScript, or Python. | — |
| `src/app/sre-labs/deployment/page.tsx:5` | A bad sign-in release has some of the traffic | — |
| `src/app/sre-labs/deployment/page.tsx:7` | Control release exposure, observe customer failures and recover a seeded canary deployment experiment. | — |
| `src/app/sre-labs/instrument/page.tsx:7` | Which call made playback slow | templated-title |
| `src/app/sre-labs/instrument/page.tsx:8` | Add HTTP metrics, an outbound span, trace context, and structured logs on a play start. | — |
| `src/app/sre-labs/instrument/page.tsx:9` | ${site.url}/sre-labs/instrument | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:22` | ${item.title} · Observability course | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:22` | Lab not found | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:24` | /sre-labs/observability/${lesson} | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:46` | Payments stack | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:75` | Local Docker shortcuts: | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:79` | noopener noreferrer | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:86` | noopener noreferrer | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:93` | noopener noreferrer | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:99` | Before you begin | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:102` | In Codespaces, wait for Workspace ready and open a terminal in labs/observability. For local Docker, download and extract the kit, then open its baodium-observability folder. | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:103` | Keep your stack running. In Codespaces, use labs/observability and the Ports tab for tool URLs; locally, use the extracted baodium-observability folder. Earlier exercises establish the signals used he | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:107` | Before you run it | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:112` | Need a hint or a troubleshooting path? | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:116` | Check a common misconception | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:120` | Before you move on | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:122` | What to keep | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:123` | What to explain | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:124` | A question to take further | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:128` | Write what you found | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:132` | Stop the stack when you finish | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:138` | node lab.mjs down | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:139` | noopener noreferrer | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:141` | (opens in a new tab) | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:144` |  aria-label= | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:146` | /sre-labs/observability/${previous.slug} | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:151` | Course overview | — |
| `src/app/sre-labs/observability/[lesson]/page.tsx:154` | /sre-labs/observability/${next.slug} | — |
| `src/app/sre-labs/observability/page.tsx:7` | Hands-on observability course | vague |
| `src/app/sre-labs/observability/page.tsx:9` | Run Express and FastAPI services with Prometheus, Grafana, OpenTelemetry and Jaeger. Eight actionable labs with evidence checkpoints. | vague |
| `src/app/sre-labs/observability/page.tsx:17` | Hands-on course | vague |
| `src/app/sre-labs/observability/page.tsx:18` | Run the payments stack on your own machine. | — |
| `src/app/sre-labs/observability/page.tsx:40` | Recommended, in the browser | — |
| `src/app/sre-labs/observability/page.tsx:41` | Launch the tools in GitHub Codespaces | — |
| `src/app/sre-labs/observability/page.tsx:42` | Create your own workspace from the repository. Its startup task builds the five-service lab and verifies real telemetry. Wait for “Workspace ready” in the creation log, then use the Ports tab to open  | — |
| `src/app/sre-labs/observability/page.tsx:43` | https://codespaces.new/baodium/baodium-home?ref=main | — |
| `src/app/sre-labs/observability/page.tsx:43` | Create SRE workspace ↗ | deco-glyph |
| `src/app/sre-labs/observability/page.tsx:43` | (opens in a new tab) | — |
| `src/app/sre-labs/observability/page.tsx:44` | Requires GitHub and available Codespaces quota or billing. First startup takes several minutes. Keep forwarded ports private. When finished, run node lab.mjs down, then stop or delete the Codespace in | — |
| `src/app/sre-labs/observability/page.tsx:56` | What you need | — |
| `src/app/sre-labs/observability/page.tsx:64` | What the checkpoint checks | — |
| `src/app/sre-labs/observability/page.tsx:75` | /sre-labs/observability/${item.slug} | — |
| `src/app/sre-labs/observability/page.tsx:90` | Prefer to stay in the browser? | — |
| `src/app/sre-labs/page.tsx:9` | Guided lessons | — |
| `src/app/sre-labs/page.tsx:11` | Eight short browser lessons, each on one reliability idea: instrumenting a slow request, error budgets, paging rules, retries, capacity, and canary releases. | — |
| `src/app/sre-labs/page.tsx:12` | ${site.url}/sre-labs | — |
| `src/app/sre-labs/page.tsx:31` | /sre-labs/${product.id}/${incident.id} | — |
| `src/app/sre-labs/slo/page.tsx:7` | Whether these sends meet 99.5 percent | templated-title |
| `src/app/sre-labs/slo/page.tsx:8` | Set a 99.5% SLO for message sends and judge whether this window meets the target. | — |
| `src/app/sre-labs/slo/page.tsx:9` | ${site.url}/sre-labs/slo | — |
| `src/app/system-design/(book)/[slug]/page.tsx:21` | Full edition · ${book.title} | — |
| `src/app/system-design/(book)/[slug]/page.tsx:21` | ${chapter.title} · ${book.title} | — |
| `src/app/system-design/(book)/[slug]/page.tsx:23` | Chapters 1 through 7 of ${book.title} are here. The rest is the full edition. | — |
| `src/app/system-design/(book)/[slug]/page.tsx:24` | Read “${chapter.title}” from ${book.title} by ${book.author}. | — |
| `src/app/system-design/(book)/[slug]/page.tsx:25` | ${book.readPath}/${slug} | — |
| `src/app/system-design/(book)/page.tsx:9` | mx-auto mb-6 w-full max-w-[calc(var(--reader-measure)+3rem)] | — |
| `src/app/system-design/(book)/page.tsx:12` | Adewale Obadimu introducing Practical System Design, beside a path from clients through a load balancer, API, cache, and database. | — |
| `src/app/system-design/(book)/page.tsx:17` | block h-auto w-full rounded-[1.15rem] border border-[color-mix(in_srgb,var(--reader-fg)_8%,transparent)] | — |
| `src/app/system-design/(book)/page.tsx:32` | Reader is building | — |
| `src/app/system-design/(book)/page.tsx:35` | >Baodium_System_Design_Final_Language_Pass_Web.zip</code> to{ | — |
| `src/app/system-design/(book)/page.tsx:35` | Baodium_System_Design_Final_Language_Pass_Web.zip | — |
| `src/app/system-design/experience/[slug]/page.tsx:17` | Chapter ${lab.number} lab · ${lab.title} | — |
| `src/app/system-design/experience/[slug]/page.tsx:19` | /system-design/experience/${lab.slug} | vague |
| `src/app/system-design/experience/chapter-1/page.tsx:5` | Chapter 1 experience · Resource Contention | vague |
| `src/app/system-design/experience/chapter-1/page.tsx:7` | Follow the product page into the recommendation call, the flag, and a full connection pool. | — |
| `src/app/system-design/experience/chapter-3/page.tsx:5` | Chapter 3 experience · State, Identity, and the Cost of Uncertainty | vague |
| `src/app/system-design/experience/chapter-3/page.tsx:7` | Operate a late payment: one client timeout, one retry, and a charge that keeps its identity. | — |
| `src/app/system-design/experience/layout.tsx:5` | Chapter experiences | vague |
| `src/app/system-design/experience/layout.tsx:7` | Guided production scenarios from Practical System Design: feature flags, connection pools, and decisions with consequences. | — |
| `src/app/system-design/experience/page.tsx:5` | Chapter experiences | vague |
| `src/app/system-design/experience/page.tsx:7` | Each chapter of Practical System Design that has a lab also has a production scenario: a guided walkthrough, then open practice. | — |
| `src/app/system-design/layout.tsx:5` | ${book.title}: ${book.subtitle}, by ${book.author}. | — |
| `src/app/system-design/layout.tsx:14` | (book)/layout | — |
| `src/app/twitter-image.tsx:3` | Adewale Obadimu · engineer, builder, and author. Baodium. | — |
| `src/components/AlsoStrip.tsx:16` | Listen · Baodium | — |
| `src/components/AlsoStrip.tsx:23` | noopener noreferrer | — |
| `src/components/AlsoStrip.tsx:36` | (opens in a new tab) | — |
| `src/components/AlsoStrip.tsx:51` | noopener noreferrer | — |
| `src/components/AlsoStrip.tsx:64` | (opens in a new tab) | — |
| `src/components/Magnetic.tsx:24` | inline-block ${className} | — |
| `src/components/Magnetic.tsx:30` | inline-block ${className} | — |
| `src/components/Navigation.tsx:31` |  \|\| pathname.startsWith( | — |
| `src/components/Navigation.tsx:32` |  \|\| pathname.startsWith( | — |
| `src/components/Navigation.tsx:76` | -45% 0px -50% 0px | — |
| `src/components/Navigation.tsx:129` | mx-auto flex max-w-[72rem] items-center justify-between gap-2 rounded-full border border-white/[0.09] bg-[#2a211c]/[0.92] p-1.5 pl-4 shadow-[0_12px_40px_-14px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,2 | — |
| `src/components/Navigation.tsx:133` | Baodium, back to home | — |
| `src/components/Navigation.tsx:156` | hover:bg-white/[0.06] | — |
| `src/components/Navigation.tsx:178` | absolute h-px w-4 bg-cream transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"} | — |
| `src/components/Navigation.tsx:182` | absolute h-px w-4 bg-cream transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"} | — |
| `src/components/Navigation.tsx:213` | bg-white/[0.08] | — |
| `src/components/ProjectCard.tsx:15` | bg-[#faf4f0] | — |
| `src/components/ProjectCard.tsx:16` | bg-[#faf6f1] | — |
| `src/components/ProjectCard.tsx:17` | bg-[#f0f6f6] | — |
| `src/components/ProjectCard.tsx:67` | ${-v * travel}% | — |
| `src/components/ProjectCard.tsx:74` | noopener noreferrer | — |
| `src/components/ProjectCard.tsx:89` | group relative block h-full rounded-[1.75rem] border border-ink/10 bg-white p-px shadow-[0_36px_72px_-36px_rgba(26,35,48,0.22)] transition-[border-color,box-shadow] duration-700 hover:border-ink/18 ho | — |
| `src/components/ProjectCard.tsx:91` | relative flex h-full flex-col overflow-hidden rounded-[calc(1.75rem-1px)] text-ink md:rounded-[calc(2.25rem-1px)] ${tones[project.tone]} | — |
| `src/components/ProjectCard.tsx:94` | block text-[clamp(1.85rem,2.8vw,2.65rem)] font-semibold leading-[0.95] tracking-[-0.045em] | — |
| `src/components/ProjectCard.tsx:105` | block overflow-hidden rounded-t-xl border border-b-0 border-ink/10 bg-white shadow-[0_-16px_40px_-28px_rgba(26,35,48,0.28)] | — |
| `src/components/ProjectCard.tsx:111` | hidden shrink-0 text-ink/55 [@media(hover:hover)]:group-hover:inline | — |
| `src/components/ProjectCard.tsx:119` | Full-page preview of ${project.name} | — |
| `src/components/ProjectCard.tsx:122` | (min-width: 1024px) 1200px, 100vw | — |
| `src/components/Projects.tsx:49` | mt-2 max-w-[22ch] font-serif text-[clamp(1.55rem,2.8vw,2.1rem)] italic leading-[1.08] tracking-[-0.03em] text-ink | — |
| `src/components/Projects.tsx:58` | Baodium Labs | — |
| `src/components/Projects.tsx:62` | relative z-[1] inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-tide/25 bg-[#f3f8f8] px-5 text-[0.92rem] font-medium text-tide transition-[backgrou | — |
| `src/components/Providers.tsx:12` | (prefers-reduced-motion: reduce) | — |
| `src/components/Providers.tsx:13` | (pointer: coarse) | — |
| `src/components/Providers.tsx:28` | .book-reader #book-reader-scroll | — |
| `src/components/Providers.tsx:29` | .book-reader .book-sidebar nav | — |
| `src/components/Providers.tsx:32` | .coding-ide .cm-scroller | — |
| `src/components/Providers.tsx:33` | .coding-ide .coding-plain | — |
| `src/components/Providers.tsx:39` | .laboratory-shell[data-expanded='true'] | — |
| `src/components/Providers.tsx:40` | .coding-ide[data-layout='maximized'] | — |
| `src/components/Providers.tsx:41` | .learn-workbench[data-expanded='true'] | — |
| `src/components/Providers.tsx:42` | .book-lesson-work[data-expanded='true'] | — |
| `src/components/Providers.tsx:43` | .book-lesson-stage[data-expanded='true'] | — |
| `src/components/SiteHeader.tsx:23` |  \|\| pathname.startsWith( | — |
| `src/components/SiteHeader.tsx:38` | fixed inset-x-0 top-0 | — |
| `src/components/SiteHeader.tsx:38` | sticky top-0 | — |
| `src/components/SiteHeader.tsx:45` | Baodium home | — |
| `src/components/SiteHeader.tsx:59` | font-medium text-[#241c18] | — |
| `src/components/SiteHeader.tsx:59` | text-[#6f625a] hover:text-[#241c18] | — |
| `src/components/SloWatchGame.tsx:79` | ${acquireMs.toFixed(0)} ms | — |
| `src/components/SloWatchGame.tsx:136` | Adjust your settings | — |
| `src/components/SloWatchGame.tsx:141` | Percent of product-page traffic that calls Recommendation. | — |
| `src/components/SloWatchGame.tsx:142` | Percent of product-page traffic that calls Recommendation. 100 percent is the whole arrival rate. The pool stays at 40 connections. | — |
| `src/components/SloWatchGame.tsx:143` | ${controls.exposurePct}% | — |
| `src/components/SloWatchGame.tsx:161` | mt-1 size-4 accent-[var(--drill-signal,#1b6b62)] | — |
| `src/components/SloWatchGame.tsx:166` | Flag off for new calls | — |
| `src/components/SloWatchGame.tsx:176` | mt-1 size-4 accent-[var(--drill-signal,#1b6b62)] | — |
| `src/components/SloWatchGame.tsx:329` | ${window.location.origin}/play/slo-watch | — |
| `src/components/SloWatchGame.tsx:336` | SLO Watch · Baodium | — |
| `src/components/SloWatchGame.tsx:341` | Feature flags | — |
| `src/components/SloWatchGame.tsx:341` | Connection pools | — |
| `src/components/SloWatchGame.tsx:341` | Acquire wait | — |
| `src/components/SloWatchGame.tsx:344` | Turning the flag off for new traffic stops fresh recommendation calls. The query stays near 70 ms, and acquire wait is the line that tracked the queue for a connection. | — |
| `src/components/SloWatchGame.tsx:353` | Can you clear the 40-connection pool when the burst lands? | — |
| `src/components/SloWatchGame.tsx:354` | Finish with pending acquisitions at zero and acquire wait under ${ACQUIRE_BAR_MS} ms. The pool size stays at ${POOL}, and the query hold stays at ${QUERY_MS} ms. | — |
| `src/components/SloWatchGame.tsx:356` |  \|\| phase ===  | — |
| `src/components/SloWatchGame.tsx:364` | Change exposure or turn the flag off for new calls, then run the burst again and watch pending acquisitions drain. | — |
| `src/components/SloWatchGame.tsx:395` | Start with full exposure and watch pending acquisitions during the burst. Then cut exposure or turn the flag off and let the queue finish while the query hold stays at 70 ms. | — |
| `src/components/SloWatchGame.tsx:430` | Paused · ${stageName} · ${snap.t.toFixed(1)}s | — |
| `src/components/SloWatchGame.tsx:431` | ${stageName} · ${snap.t.toFixed(1)}s | — |
| `src/components/SloWatchGame.tsx:433` | Pending finished | — |
| `src/components/SloWatchGame.tsx:434` | Still pending | — |
| `src/components/SloWatchGame.tsx:467` | Metric definitions | — |
| `src/components/SloWatchGame.tsx:473` | What it means | — |
| `src/components/SloWatchGame.tsx:480` | Busy connections divided by 40. Utilization stays at or under 100 percent. Extra lookups wait. | — |
| `src/components/SloWatchGame.tsx:485` | The database hold. It stays here while acquire time moves. | — |
| `src/components/SloWatchGame.tsx:490` | Lookups waiting for a connection. | — |
| `src/components/SloWatchGame.tsx:495` | Recommendation calls still being attempted. | — |
| `src/components/SloWatchGame.tsx:498` | Acquire headroom | — |
| `src/components/SloWatchGame.tsx:500` | 100 percent is no queue. 0 percent is the 600 ms acquire tail. | — |
| `src/components/SloWatchGame.tsx:508` | Pool utilization | — |
| `src/components/SloWatchGame.tsx:509` | How full the connection pool is. | — |
| `src/components/SloWatchGame.tsx:511` | ${Math.min(100, Math.round(n * 100))}% | — |
| `src/components/SloWatchGame.tsx:514` | Pending (awaiting conn) | — |
| `src/components/SloWatchGame.tsx:515` | Admitted work waiting for a free pool slot. | — |
| `src/components/SloWatchGame.tsx:518` | ${n.toFixed(0)} | — |
| `src/components/SloWatchGame.tsx:523` | Share of the run under 50 ms | — |
| `src/components/SloWatchGame.tsx:524` | How much of the run so far kept acquire wait under 50 ms. | — |
| `src/components/SloWatchGame.tsx:526` | ${(n * 100).toFixed(0)}% | — |
| `src/components/SloWatchGame.tsx:529` | Clear of the 600 ms tail | — |
| `src/components/SloWatchGame.tsx:530` | Headroom between the current acquire wait and the 600 ms incident. | — |
| `src/components/SloWatchGame.tsx:532` | ${snap.errorBudget.toFixed(0)}% | — |
| `src/components/SloWatchGame.tsx:536` |  \|\| phase ===  | — |
| `src/components/Writing.tsx:41` | 0px 0px -8% 0px | — |
| `src/components/Writing.tsx:53` | block text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.04em] transition-transform duration-500 group-hover:translate-x-2 | — |
| `src/components/about/AboutListen.tsx:19` | grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.75fr)] lg:gap-14 | — |
| `src/components/about/AboutListen.tsx:21` | Listen · Baodium | — |
| `src/components/about/AboutListen.tsx:31` | noopener noreferrer | — |
| `src/components/about/AboutListen.tsx:34` | 0px 0px -8% 0px | — |
| `src/components/about/AboutListen.tsx:84` | (opens in a new tab) | — |
| `src/components/about/AboutListen.tsx:99` | noopener noreferrer | — |
| `src/components/about/AboutListen.tsx:112` | (opens in a new tab) | — |
| `src/components/about/AboutPageView.tsx:92` | shell relative z-[2] grid items-end gap-10 lg:min-h-[calc(92svh-8rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] | — |
| `src/components/about/AboutPageView.tsx:108` | mt-5 max-w-[13ch] text-balance font-serif text-[clamp(3rem,8vw,5.75rem)] italic leading-[0.96] tracking-[-0.04em] text-cream | — |
| `src/components/about/AboutPageView.tsx:135` | mt-7 max-w-lg text-[clamp(1.08rem,1.65vw,1.28rem)] leading-relaxed text-cream/90 | — |
| `src/components/about/AboutPageView.tsx:152` | Write Baodium | — |
| `src/components/about/AboutPageView.tsx:162` | noopener noreferrer | — |
| `src/components/about/AboutPageView.tsx:170` | (opens in a new tab) | — |
| `src/components/about/AboutPageView.tsx:184` | Adewale Obadimu | — |
| `src/components/about/AboutPageView.tsx:213` | mt-5 max-w-[18ch] text-[clamp(2.25rem,5vw,3.85rem)] font-semibold leading-[1.02] tracking-[-0.042em] text-ink | — |
| `src/components/about/AboutPageView.tsx:220` | text-[clamp(1.12rem,1.6vw,1.32rem)] leading-relaxed text-ink/88 | — |
| `src/components/about/AboutPageView.tsx:234` | noopener noreferrer | — |
| `src/components/about/AboutPageView.tsx:245` | (opens in a new tab) | — |
| `src/components/about/AboutPageView.tsx:251` | noopener noreferrer | — |
| `src/components/about/AboutPageView.tsx:255` | (opens in a new tab) | — |
| `src/components/book/Book3D.tsx:30` | relative transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cover:-translate-y-3 group-focus-visible/cover:-translate-y-3 | — |
| `src/components/book/Book3D.tsx:38` | relative w-[min(340px,64vw)] md:w-[min(340px,34vw)] | — |
| `src/components/book/Book3D.tsx:43` | translateZ(${-D}px) | — |
| `src/components/book/Book3D.tsx:48` | rotateY(90deg) | — |
| `src/components/book/Book3D.tsx:52` | ADEWALE OBADIMU | — |
| `src/components/book/Book3D.tsx:60` | rotateY(-90deg) | — |
| `src/components/book/Book3D.tsx:61` | repeating-linear-gradient(90deg, #f7f2ea 0 1px, #d9d0c2 1px 2px, #efe8dc 2px 3px) | — |
| `src/components/book/Book3D.tsx:65` | absolute inset-0 overflow-hidden rounded-r-[4px] bg-white shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)] | — |
| `src/components/book/Book3D.tsx:70` | (min-width: 768px) 340px, 64vw | — |
| `src/components/book/Book3D.tsx:77` | absolute inset-0 bg-[linear-gradient(105deg,transparent_30%,rgba(255,255,255,0.55)_45%,rgba(255,255,255,0.1)_52%,transparent_62%)] bg-[length:300%_100%] mix-blend-soft-light | — |
| `src/components/book/BookSection.tsx:101` | block text-[clamp(3.1rem,7.2vw,7.25rem)] font-bold uppercase leading-[0.86] tracking-[-0.045em] | — |
| `src/components/book/BookSection.tsx:104` | 0px 0px 18% 0px | — |
| `src/components/book/BookSection.tsx:113` | block ${line.flame ? "text-flame" : ""} | — |
| `src/components/book/BookSection.tsx:129` | mt-8 max-w-lg font-serif text-[clamp(1.45rem,2.4vw,2rem)] italic leading-[1.15] text-cream/88 | — |
| `src/components/book/BookSection.tsx:143` | pressable group relative inline-flex min-h-14 items-center gap-3 overflow-hidden rounded-full bg-cream py-2 pl-7 pr-2 text-base font-medium tracking-[-0.012em] text-ink shadow-[inset_0_1px_0_rgba(255, | — |
| `src/components/book/BookSection.tsx:145` | absolute inset-0 origin-left scale-x-0 bg-cinnabar transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 | — |
| `src/components/book/BookSection.tsx:167` | noopener noreferrer | — |
| `src/components/book/BookSection.tsx:172` | (opens in a new tab) | — |
| `src/components/book/BookSection.tsx:184` | Open ${book.title} | — |
| `src/components/book/BookSection.tsx:191` | absolute bottom-2 left-1/2 inline-flex h-11 w-11 -translate-x-1/2 translate-y-2 items-center justify-center rounded-full bg-cream text-ink opacity-0 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.5)] transiti | — |
| `src/components/book/reader/BookChapterNav.tsx:16` | book-flip-nav mt-14 grid gap-3 border-t border-[color-mix(in_srgb,var(--reader-fg)_12%,transparent)] pt-8 sm:grid-cols-2 | — |
| `src/components/book/reader/BookChapterNav.tsx:17` | Chapter navigation | — |
| `src/components/book/reader/BookChapterNav.tsx:21` | /system-design/${prev.slug} | — |
| `src/components/book/reader/BookChapterNav.tsx:24` | book-flip-card group relative overflow-hidden rounded-[1.1rem] border border-[color-mix(in_srgb,var(--reader-fg)_10%,transparent)] bg-[color-mix(in_srgb,var(--reader-page)_82%,transparent)] px-4 py-4  | — |
| `src/components/book/reader/BookChapterNav.tsx:54` | /system-design/${next.slug} | — |
| `src/components/book/reader/BookChapterNav.tsx:57` | book-flip-card group relative overflow-hidden rounded-[1.1rem] border border-[color-mix(in_srgb,var(--reader-fg)_10%,transparent)] bg-[color-mix(in_srgb,var(--reader-page)_82%,transparent)] px-4 py-4  | — |
| `src/components/book/reader/BookChapterView.tsx:114` | /system-design/${next.slug} | — |
| `src/components/book/reader/BookChapterView.tsx:118` | /system-design/${prev.slug} | — |
| `src/components/book/reader/BookChapterView.tsx:187` |  \|\| tag ===  | — |
| `src/components/book/reader/BookChapterView.tsx:189` | /system-design/${next.slug} | — |
| `src/components/book/reader/BookChapterView.tsx:192` | /system-design/${prev.slug} | — |
| `src/components/book/reader/BookChapterView.tsx:202` | a, button, input, textarea, pre, .book-listing, [data-no-flip] | — |
| `src/components/book/reader/BookChapterView.tsx:266` | chapter-${FREE_THROUGH_CHAPTER} | — |
| `src/components/book/reader/BookChapterView.tsx:267` | /system-design/${prev.slug} | — |
| `src/components/book/reader/BookChapterView.tsx:268` | /system-design/${next.slug} | — |
| `src/components/book/reader/BookChapterView.tsx:309` | items-end text-right | — |
| `src/components/book/reader/BookChapterView.tsx:309` | items-start text-left | — |
| `src/components/book/reader/BookChapterView.tsx:334` | left-0 [transform:scaleX(-1)] | — |
| `src/components/book/reader/BookChapterView.tsx:350` | mb-12 flex flex-wrap items-end justify-between gap-8 border-b border-[color-mix(in_srgb,var(--reader-fg)_8%,transparent)] pb-8 | — |
| `src/components/book/reader/BookChapterView.tsx:358` | mt-4 font-serif text-[clamp(2.1rem,4vw,3rem)] leading-[1.05] tracking-[-0.03em] | — |
| `src/components/book/reader/BookChapterView.tsx:364` | mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--cinnabar)_45%,transparent)] bg-[color-mix(in_srgb,var(--cinnabar)_10%,transparent)] px-4 text-sm font-m | — |
| `src/components/book/reader/BookContents.tsx:22` | book-contents-wrap mx-auto w-full max-w-[calc(var(--reader-measure)+3rem)] pt-2 md:pt-3 | — |
| `src/components/book/reader/BookContents.tsx:29` | w-24 shrink-0 overflow-hidden rounded-[2px_6px_6px_2px] shadow-[0_16px_30px_-18px_rgba(70,40,20,0.55)] md:w-32 | — |
| `src/components/book/reader/BookContents.tsx:32` | Cover of ${book.title} by ${book.author} | — |
| `src/components/book/reader/BookContents.tsx:35` | (max-width: 768px) 96px, 128px | — |
| `src/components/book/reader/BookContents.tsx:41` | font-serif text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.05] tracking-[-0.03em] | — |
| `src/components/book/reader/BookContents.tsx:60` | /system-design/${start.slug} | — |
| `src/components/book/reader/BookContents.tsx:65` |  aria-hidden= | — |
| `src/components/book/reader/BookContents.tsx:71` | inline-flex min-h-12 items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--reader-fg)_18%,transparent)] px-6 text-sm font-medium text-[var(--reader-fg)] transition-colors hover:border | — |
| `src/components/book/reader/BookContents.tsx:73` |  aria-hidden= | — |
| `src/components/book/reader/BookContents.tsx:74` | The product page and the pool | — |
| `src/components/book/reader/BookContents.tsx:76` | All chapter experiences | vague |
| `src/components/book/reader/BookContents.tsx:80` | noopener noreferrer | — |
| `src/components/book/reader/BookContents.tsx:84` |  aria-hidden= | — |
| `src/components/book/reader/BookContents.tsx:85` | (opens in a new tab) | — |
| `src/components/book/reader/BookContents.tsx:89` | mt-12 border-t border-[color-mix(in_srgb,var(--reader-fg)_10%,transparent)] pt-8 | — |
| `src/components/book/reader/BookContents.tsx:100` | grid grid-cols-[2.4rem_minmax(0,1fr)_auto] items-center gap-3 rounded-lg py-2 sm:grid-cols-[2.4rem_4.75rem_minmax(0,1fr)_auto] | — |
| `src/components/book/reader/BookContents.tsx:115` | /system-design/${chapter.slug} | — |
| `src/components/book/reader/BookContents.tsx:119` | ${chapter.title}, full edition | — |
| `src/components/book/reader/BookContents.tsx:146` | mt-10 border-t border-[color-mix(in_srgb,var(--reader-fg)_8%,transparent)] pt-6 text-sm text-[var(--reader-muted)] | — |
| `src/components/book/reader/BookContents.tsx:151` | noopener noreferrer | — |
| `src/components/book/reader/BookContents.tsx:155` |  aria-hidden= | — |
| `src/components/book/reader/BookContents.tsx:156` | (opens in a new tab) | — |
| `src/components/book/reader/BookContents.tsx:166` | Follow a feature rollout into connection-pool contention, and learn what actually bounds demand. | — |
| `src/components/book/reader/BookContents.tsx:167` | Separate arrival rate, work in progress and request duration before choosing a capacity limit. | — |
| `src/components/book/reader/BookContents.tsx:168` | Reason about retries, idempotency and ambiguous outcomes when a timed-out operation may have committed. | — |
| `src/components/book/reader/BookContents.tsx:169` | Carry deadlines and cancellation across service boundaries to contain cascading failure. | — |
| `src/components/book/reader/BookContents.tsx:170` | Trade freshness against latency and load, and reason about behavior when cached data misses. | — |
| `src/components/book/reader/BookContents.tsx:171` | Make deployment artifacts reproducible and understand the boundaries containers provide. | — |
| `src/components/book/reader/BookContents.tsx:172` | Choose replication, partitioning and sharding strategies around ownership and failure behavior. | — |
| `src/components/book/reader/BookContents.tsx:173` | Use metrics, logs and traces to explain the health of a request path. | — |
| `src/components/book/reader/BookContents.tsx:174` | Set admission limits so one failure cannot take the shared pool. | — |
| `src/components/book/reader/BookContents.tsx:175` | Treat rollouts as controlled experiments with observable evidence and a recovery path. | — |
| `src/components/book/reader/BookContents.tsx:176` | Find service boundaries by examining state, ownership and the cost of coordination. | — |
| `src/components/book/reader/BookContents.tsx:177` | Reason about asynchronous processing, delivery semantics, lag and backpressure. | — |
| `src/components/book/reader/BookContents.tsx:178` | Operate machine-learning systems with attention to data, model behavior and production feedback. | — |
| `src/components/book/reader/BookContents.tsx:179` | Bring the tradeoffs together and build a design from explicit production constraints. | — |
| `src/components/book/reader/BookEdgeCues.tsx:24` | Next chapter · → | deco-glyph |
| `src/components/book/reader/BookEdgeCues.tsx:25` | Next chapter | — |
| `src/components/book/reader/BookEdgeCues.tsx:26` | pointer-events-auto absolute right-1 top-1/2 flex h-14 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--reader-fg)_8%,transparent)] bg-[color-mix(in | — |
| `src/components/book/reader/BookFeedback.tsx:41` | https://baodium.com/system-design/${chapterSlug} | — |
| `src/components/book/reader/BookFeedback.tsx:71` | Copy chapter link | — |
| `src/components/book/reader/BookFeedback.tsx:77` | mt-12 border-t border-[color-mix(in_srgb,var(--reader-fg)_8%,transparent)] pt-7 | — |
| `src/components/book/reader/BookFeedback.tsx:85` | noopener noreferrer | — |
| `src/components/book/reader/BookFeedback.tsx:91` | Rate on Amazon (opens in a new tab) | — |
| `src/components/book/reader/BookFeedback.tsx:95` | inline-flex min-h-10 items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--reader-fg)_16%,transparent)] px-3.5 text-sm font-medium text-[var(--reader-fg)] transition-colors hover:bord | — |
| `src/components/book/reader/BookFeedback.tsx:97` |  aria-hidden= | — |
| `src/components/book/reader/BookFeedback.tsx:104` | Chapter link copied | — |
| `src/components/book/reader/BookFeedback.tsx:104` | Share chapter | — |
| `src/components/book/reader/BookFeedback.tsx:109` |  aria-hidden= | — |
| `src/components/book/reader/BookFeedback.tsx:126` | pointer-events-auto fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-[55] w-[min(100vw-1.5rem,18.5rem)] rounded-2xl border border-[color-mix(in_srgb, | — |
| `src/components/book/reader/BookFeedback.tsx:128` | Enjoying this chapter? | — |
| `src/components/book/reader/BookFeedback.tsx:140` | noopener noreferrer | — |
| `src/components/book/reader/BookFeedback.tsx:145` |  aria-hidden= | — |
| `src/components/book/reader/BookFeedback.tsx:146` | (opens in a new tab) | — |
| `src/components/book/reader/BookFlipHint.tsx:49` | pointer-events-auto fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-[54] flex w-[min(100vw-1.5rem,22rem)] -translate-x-1/2 items-center gap-3 rounded-full border border-[color-mix(in_s | — |
| `src/components/book/reader/BookFlipHint.tsx:55` | rounded border border-[color-mix(in_srgb,var(--reader-fg)_14%,transparent)] bg-[color-mix(in_srgb,var(--reader-fg)_4%,transparent)] px-1 py-0.5 font-mono text-[0.65rem] | — |
| `src/components/book/reader/BookFlipHint.tsx:58` | rounded border border-[color-mix(in_srgb,var(--reader-fg)_14%,transparent)] bg-[color-mix(in_srgb,var(--reader-fg)_4%,transparent)] px-1 py-0.5 font-mono text-[0.65rem] | — |
| `src/components/book/reader/BookFlipHint.tsx:66` | rounded border border-[color-mix(in_srgb,var(--reader-fg)_14%,transparent)] bg-[color-mix(in_srgb,var(--reader-fg)_4%,transparent)] px-1 py-0.5 font-mono text-[0.65rem] | — |
| `src/components/book/reader/BookFlipHint.tsx:69` | rounded border border-[color-mix(in_srgb,var(--reader-fg)_14%,transparent)] bg-[color-mix(in_srgb,var(--reader-fg)_4%,transparent)] px-1 py-0.5 font-mono text-[0.65rem] | — |
| `src/components/book/reader/BookFlipHint.tsx:79` | inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--reader-muted)] transition-colors hover:bg-[color-mix(in_srgb,var(--reader-fg)_6%,transparent)] hover:text-[var(--reade | — |
| `src/components/book/reader/BookFlipHint.tsx:80` | Dismiss flip hint | — |
| `src/components/book/reader/BookFlipHint.tsx:82` |  aria-hidden= | — |
| `src/components/book/reader/BookPageOutline.tsx:25` | -18% 0px -68% 0px | — |
| `src/components/book/reader/BookPageOutline.tsx:35` | cursor-pointer list-none rounded-md px-3 py-1.5 font-mono text-[0.75rem] uppercase tracking-[0.1em] text-[var(--reader-muted)] transition-colors hover:text-[var(--reader-fg)] [&::-webkit-details-marke | — |
| `src/components/book/reader/BookPageOutline.tsx:47` | #${section.id} | — |
| `src/components/book/reader/BookPageOutline.tsx:50` | border-cinnabar/70 font-medium text-[var(--reader-fg)] | — |
| `src/components/book/reader/BookPageOutline.tsx:51` | border-transparent text-[var(--reader-muted)] | — |
| `src/components/book/reader/BookPassageNotes.tsx:28` | pre, code, script, style, button | — |
| `src/components/book/reader/BookPassageNotes.tsx:82` | ::highlight(baodium-notes){background-color:rgba(184,132,58,.38);color:inherit} | — |
| `src/components/book/reader/BookPassageNotes.tsx:93` | [data-note-form] | — |
| `src/components/book/reader/BookPassageNotes.tsx:102` | ) \|\| element.closest( | — |
| `src/components/book/reader/BookPassageNotes.tsx:128` | fixed z-[80] w-[min(16.5rem,calc(100vw-1.5rem))] rounded-2xl border border-[color-mix(in_srgb,var(--reader-fg)_12%,transparent)] bg-[var(--reader-page)] p-3 text-[var(--reader-fg)] shadow-[0_18px_40px | — |
| `src/components/book/reader/BookPassageNotes.tsx:146` | w-full resize-none rounded-xl border border-[color-mix(in_srgb,var(--reader-fg)_14%,transparent)] bg-transparent px-2.5 py-2 text-sm outline-none | — |
| `src/components/book/reader/BookPassageNotes.tsx:172` | border-t border-[color-mix(in_srgb,var(--reader-fg)_10%,transparent)] px-4 py-4 | — |
| `src/components/book/reader/BookPassageNotes.tsx:183` | rounded-lg bg-[color-mix(in_srgb,var(--reader-fg)_5%,transparent)] px-2 py-1.5 | — |
| `src/components/book/reader/BookProgress.tsx:47` |  && typeof total ===  | — |
| `src/components/book/reader/BookProgress.tsx:52` | ${chapterNumberLabel(slug)} · ${index + 1}/${total} · ${pct}% | — |
| `src/components/book/reader/BookProgress.tsx:64` | translate-y-0 opacity-100 | — |
| `src/components/book/reader/BookProgress.tsx:64` | translate-y-1 opacity-0 | — |
| `src/components/book/reader/BookProgress.tsx:68` | rounded-full border border-[color-mix(in_srgb,var(--reader-fg)_14%,transparent)] bg-[var(--reader-page)] px-2 py-0.5 font-mono text-[0.68rem] tracking-[0.08em] text-[var(--reader-fg)] shadow-[0_4px_12 | — |
| `src/components/book/reader/BookProgress.tsx:69` | Book ${bookPct}% complete | — |
| `src/components/book/reader/BookProgress.tsx:75` | h-[3px] w-full bg-[color-mix(in_srgb,var(--reader-fg)_7%,transparent)] | — |
| `src/components/book/reader/BookProgress.tsx:77` | Book reading progress | — |
| `src/components/book/reader/BookProgress.tsx:84` | ${fill * 100}% | — |
| `src/components/book/reader/BookResume.tsx:31` | /system-design/${slug} | — |
| `src/components/book/reader/BookResume.tsx:36` | mb-4 rounded-2xl border border-[color-mix(in_srgb,var(--cinnabar)_25%,transparent)] bg-[color-mix(in_srgb,var(--cinnabar)_8%,var(--reader-page))] px-4 py-3 | — |
| `src/components/book/reader/BookResume.tsx:38` |  aria-hidden= | — |
| `src/components/book/reader/BookResume.tsx:42` | /system-design/${slug} | — |
| `src/components/book/reader/BookSearch.tsx:64` | Search chapters… | ellipsis |
| `src/components/book/reader/BookSearch.tsx:71` | Close search | — |
| `src/components/book/reader/BookSearch.tsx:79` | Type to search chapter text. | — |
| `src/components/book/reader/BookSearch.tsx:87` | /system-design/${hit.slug} | — |
| `src/components/book/reader/BookSearch.tsx:93` | Full edition | — |
| `src/components/book/reader/BookSettings.tsx:101` | Reading settings | — |
| `src/components/book/reader/BookSettings.tsx:107` | book-settings-panel fixed z-[80] w-[min(100vw-1.5rem,18.5rem)] overflow-hidden rounded-2xl border border-[color-mix(in_srgb,var(--reader-fg)_12%,transparent)] bg-[var(--reader-page)] p-3 text-[var(--r | — |
| `src/components/book/reader/BookSettings.tsx:115` |  aria-label= | — |
| `src/components/book/reader/BookSettings.tsx:123` | border-cinnabar/50 bg-[color-mix(in_srgb,var(--cinnabar)_10%,transparent)] | — |
| `src/components/book/reader/BookSettings.tsx:124` | border-[color-mix(in_srgb,var(--reader-fg)_12%,transparent)] hover:border-[color-mix(in_srgb,var(--reader-fg)_28%,transparent)] | — |
| `src/components/book/reader/BookSettings.tsx:143` |  aria-label= | — |
| `src/components/book/reader/BookSettings.tsx:151` | bg-ink text-[var(--reader-page)] | — |
| `src/components/book/reader/BookSettings.tsx:152` | border border-[color-mix(in_srgb,var(--reader-fg)_14%,transparent)] hover:border-[color-mix(in_srgb,var(--reader-fg)_30%,transparent)] | — |
| `src/components/book/reader/BookSettings.tsx:166` |  aria-label= | — |
| `src/components/book/reader/BookSettings.tsx:174` | bg-ink text-[var(--reader-page)] | — |
| `src/components/book/reader/BookSettings.tsx:175` | border border-[color-mix(in_srgb,var(--reader-fg)_14%,transparent)] hover:border-[color-mix(in_srgb,var(--reader-fg)_30%,transparent)] | — |
| `src/components/book/reader/BookShell.tsx:24` | /system-design/${c.slug} | — |
| `src/components/book/reader/BookShell.tsx:43` |  \|\| tag ===  | — |
| `src/components/book/reader/BookShell.tsx:75` | reader-sheet relative z-[1] mx-auto flex h-full w-full max-w-[calc(var(--reader-measure)+24rem)] | — |
| `src/components/book/reader/BookSidebar.tsx:18` | (min-width: 1024px) | — |
| `src/components/book/reader/BookSidebar.tsx:24` | (min-width: 1024px) | — |
| `src/components/book/reader/BookSidebar.tsx:38` | /system-design/${c.slug} | — |
| `src/components/book/reader/BookSidebar.tsx:56` | pointer-events-none opacity-0 | — |
| `src/components/book/reader/BookSidebar.tsx:66` | w-[min(100%,18.5rem)] lg:w-[4.5rem] | — |
| `src/components/book/reader/BookSidebar.tsx:67` | w-[min(100%,20rem)] lg:w-[18rem] | — |
| `src/components/book/reader/BookSidebar.tsx:69` | Table of contents | — |
| `src/components/book/reader/BookSidebar.tsx:78` | lg:justify-center lg:px-1 | — |
| `src/components/book/reader/BookSidebar.tsx:78` | justify-between px-5 | — |
| `src/components/book/reader/BookSidebar.tsx:80` | max(1rem, env(safe-area-inset-top)) | — |
| `src/components/book/reader/BookSidebar.tsx:82` | flex min-w-0 items-center gap-2.5 ${collapsed ? "lg:hidden" : ""} | — |
| `src/components/book/reader/BookSidebar.tsx:88` | h-14 w-10 shrink-0 rounded-[2px] object-cover shadow-[0_8px_16px_-12px_rgba(40,24,12,0.7)] | — |
| `src/components/book/reader/BookSidebar.tsx:100` | Expand table of contents | — |
| `src/components/book/reader/BookSidebar.tsx:100` | Collapse table of contents | — |
| `src/components/book/reader/BookSidebar.tsx:108` | Close contents | — |
| `src/components/book/reader/BookSidebar.tsx:110` |  aria-hidden= | — |
| `src/components/book/reader/BookSidebar.tsx:135` | flex-1 overflow-y-auto pb-6 pt-3 ${collapsed ? "px-1" : "px-3"} | — |
| `src/components/book/reader/BookSidebar.tsx:143` | justify-center px-1 | — |
| `src/components/book/reader/BookSidebar.tsx:146` | bg-[color-mix(in_srgb,var(--reader-fg)_6%,transparent)] font-medium text-[var(--reader-fg)] | — |
| `src/components/book/reader/BookSidebar.tsx:147` | text-[var(--reader-muted)] | — |
| `src/components/book/reader/BookSidebar.tsx:161` | /system-design/${chapter.slug} | — |
| `src/components/book/reader/BookSidebar.tsx:173` | ${chapter.title}. Full edition | — |
| `src/components/book/reader/BookSidebar.tsx:174` | ${chapter.title}, full edition | — |
| `src/components/book/reader/BookSidebar.tsx:178` | justify-center px-1 | — |
| `src/components/book/reader/BookSidebar.tsx:181` | bg-[color-mix(in_srgb,var(--reader-fg)_6%,transparent)] font-medium text-[var(--reader-fg)] | — |
| `src/components/book/reader/BookSidebar.tsx:182` | text-[var(--reader-muted)] | — |
| `src/components/book/reader/BookSidebar.tsx:189` | text-[var(--reader-muted)] | — |
| `src/components/book/reader/BookSidebar.tsx:194` | min-w-0 ${collapsed ? "sr-only" : ""} | — |
| `src/components/book/reader/BookToolbar.tsx:42` | https://baodium.com/system-design/${chapterSlug} | — |
| `src/components/book/reader/BookToolbar.tsx:52` | https://baodium.com/system-design/${chapterSlug} | — |
| `src/components/book/reader/BookToolbar.tsx:68` | Copy chapter link | — |
| `src/components/book/reader/BookToolbar.tsx:75` | book-reader-hud relative flex w-full items-center gap-2 overflow-visible border-b border-[color-mix(in_srgb,var(--reader-fg)_10%,transparent)] bg-[var(--reader-page)] px-4 py-2 sm:px-5 | — |
| `src/components/book/reader/BookToolbar.tsx:82` | Open table of contents | — |
| `src/components/book/reader/BookToolbar.tsx:84` |  aria-hidden= | — |
| `src/components/book/reader/BookToolbar.tsx:96` |  aria-hidden= | — |
| `src/components/book/reader/BookToolbar.tsx:108` | Reading settings | — |
| `src/components/book/reader/BookToolbar.tsx:111` |  aria-hidden= | — |
| `src/components/book/reader/BookToolbar.tsx:117` | Chapter link copied | — |
| `src/components/book/reader/BookToolbar.tsx:117` | Share chapter | — |
| `src/components/book/reader/BookToolbar.tsx:122` |  aria-hidden= | — |
| `src/components/book/reader/BookToolbar.tsx:129` | Report a problem in ${chapterTitle} | — |
| `src/components/book/reader/BookToolbar.tsx:131` |  aria-hidden= | — |
| `src/components/book/reader/BookToolbar.tsx:137` | noopener noreferrer | — |
| `src/components/book/reader/BookToolbar.tsx:140` | Rate Practical System Design on Amazon | — |
| `src/components/book/reader/BookToolbar.tsx:142` |  aria-hidden= | — |
| `src/components/book/reader/BookToolbar.tsx:146` | (opens in a new tab) | — |
| `src/components/book/reader/ChapterContent.tsx:58` | pre:not(.shiki) | — |
| `src/components/book/reader/ChapterContent.tsx:64` | <span class="code-copy-label">Copy</span> | — |
| `src/components/book/reader/ChapterContent.tsx:67` | )?.textContent ?? pre.textContent ??  | — |
| `src/components/book/reader/ChapterContent.tsx:70` | h2[id], h3[id] | — |
| `src/components/book/reader/ChapterContent.tsx:77` | , `Copy link to ${heading.textContent ??  | — |
| `src/components/book/reader/ChapterContent.tsx:82` | ${window.location.origin}${window.location.pathname}#${heading.id} | — |
| `src/components/book/reader/ChapterContent.tsx:92` | Copy section link | — |
| `src/components/book/reader/ChapterContent.tsx:107` | img[data-zoomable], img | — |
| `src/components/book/reader/ChapterContent.tsx:132` | html-${index} | — |
| `src/components/book/reader/ChapterContent.tsx:145` | Close enlarged figure | — |
| `src/components/book/reader/FullEditionPanel.tsx:10` | mt-16 border-t border-[color-mix(in_srgb,var(--reader-fg)_12%,transparent)] pt-12 | — |
| `src/components/book/reader/FullEditionPanel.tsx:13` | Full edition | — |
| `src/components/book/reader/FullEditionPanel.tsx:15` | max-w-[18ch] font-serif text-[clamp(2rem,4vw,2.75rem)] leading-[1.08] tracking-[-0.03em] | — |
| `src/components/book/reader/FullEditionPanel.tsx:31` | noopener noreferrer | — |
| `src/components/book/reader/FullEditionPanel.tsx:35` | (opens in a new tab) | — |
| `src/components/book/reader/InteractiveConcept.tsx:15` | Practice: ${concept.concept} | — |
| `src/components/book/reader/InteractiveConcept.tsx:31` | ${concept.id}-${target.href} | — |
| `src/components/book/reader/ReaderProvider.tsx:71` | useReader must be used within ReaderProvider | — |
| `src/components/experience/Ch1CodeEditor.tsx:79` | Product handler source, linked to the simulation | — |
| `src/components/experience/Chapter1Experience.tsx:73` | cleared as demand fell under 40 | — |
| `src/components/experience/Chapter1Experience.tsx:75` | held near ${snap.waitingCount} while demand stayed elevated | — |
| `src/components/experience/Chapter1Experience.tsx:76` | shifted with traffic | — |
| `src/components/experience/Chapter1Experience.tsx:79` | {waiterOutcome} | — |
| `src/components/experience/Chapter1Experience.tsx:83` |  \|\| mode ===  | — |
| `src/components/experience/Chapter1Experience.tsx:148` |  \|\| challengeStatus ===  | — |
| `src/components/experience/Chapter1Experience.tsx:148` | ) markChapterFinished( | — |
| `src/components/experience/Chapter1Experience.tsx:183` |  \|\| challengeStatus ===  | — |
| `src/components/experience/Chapter1Experience.tsx:184` |  \|\| challengeStatus ===  | — |
| `src/components/experience/Chapter1Experience.tsx:194` |  \|\| next ===  | — |
| `src/components/experience/Chapter1Experience.tsx:204` | t=${engineRef.current.t.toFixed(1)}s. ${msg} | — |
| `src/components/experience/Chapter1Experience.tsx:222` |  \|\| live.phase ===  | — |
| `src/components/experience/Chapter1Experience.tsx:222` |  \|\| live.phase ===  | — |
| `src/components/experience/Chapter1Experience.tsx:222` |  \|\| live.phase ===  | — |
| `src/components/experience/Chapter1Experience.tsx:229` |  \|\| caught.phase ===  | — |
| `src/components/experience/Chapter1Experience.tsx:239` | Ran get_product_page as ${req.id}. The call took a connection. | — |
| `src/components/experience/Chapter1Experience.tsx:240` | Ran get_product_page as ${req.id}. Recommendation was not called. | — |
| `src/components/experience/Chapter1Experience.tsx:256` | Deployed with flag ON at 0% exposure | — |
| `src/components/experience/Chapter1Experience.tsx:272` | Traced request ${req.id} | — |
| `src/components/experience/Chapter1Experience.tsx:281` | = 5 && engineRef.current.controls.arrivalRate | — |
| `src/components/experience/Chapter1Experience.tsx:289` | Exposure → ${pct}% | deco-glyph |
| `src/components/experience/Chapter1Experience.tsx:307` | Pressure: ~550 req/s, full exposure, ~90ms rec holds | — |
| `src/components/experience/Chapter1Experience.tsx:314` | Decision: pause exposure at ${engineRef.current.controls.exposurePct}% (traffic continues; cohort frozen) | — |
| `src/components/experience/Chapter1Experience.tsx:323` | Decision: disable feature for new traffic | — |
| `src/components/experience/Chapter1Experience.tsx:325` | Decision: investigate. Left traffic running | — |
| `src/components/experience/Chapter1Experience.tsx:431` | Challenge started under live pressure | — |
| `src/components/experience/Chapter1Experience.tsx:454` | Replay from seed ${replaySeed}. Queue and clock restored. | — |
| `src/components/experience/Chapter1Experience.tsx:520` |  \|\| stepId ===  | — |
| `src/components/experience/Chapter1Experience.tsx:546` |  \|\| stepId ===  | — |
| `src/components/experience/Chapter1Experience.tsx:546` |  \|\| stepId ===  | — |
| `src/components/experience/Chapter1Experience.tsx:567` | timeout ${(patch.acquireTimeoutSec * 1000).toFixed(0)}ms | — |
| `src/components/experience/Chapter1Experience.tsx:574` | shed@${Math.round(patch.shedAtUtil * 100)}% | — |
| `src/components/experience/Chapter1Experience.tsx:578` | cache ${Math.round(patch.cacheHitRate * 100)}% | — |
| `src/components/experience/Chapter1Experience.tsx:580` | Mitigation: ${bits.join(" · ")} | — |
| `src/components/experience/Chapter1Experience.tsx:590` | book-lab relative mx-auto w-full max-w-[88rem] px-4 py-4 sm:px-6 sm:py-5${embedded ? " book-lab-embedded" : ""} | — |
| `src/components/experience/Chapter1Experience.tsx:610` | mt-2 font-serif text-[clamp(1.95rem,4.2vw,2.9rem)] leading-[1.05] tracking-[-0.03em] text-[color:var(--exp-fg)] | — |
| `src/components/experience/Chapter1Experience.tsx:666` | In Guided, you finish the current step before the next one opens. | — |
| `src/components/experience/Chapter1Experience.tsx:674` | Finish the guided decision first. | — |
| `src/components/experience/Chapter1Experience.tsx:675` | In Practice, the controls stay open after you have seen the incident once. | — |
| `src/components/experience/Chapter1Experience.tsx:683` | Finish the guided path first. | — |
| `src/components/experience/Chapter1Experience.tsx:684` | Challenge starts mid-incident. The prompt does not name the fix. A pass comes from the numbers. | — |
| `src/components/experience/Chapter1Experience.tsx:727` | guided-${stepId} | — |
| `src/components/experience/Chapter1Experience.tsx:728` | exp-panel border-[color-mix(in_srgb,var(--exp-accent)_28%,transparent)] | — |
| `src/components/experience/Chapter1Experience.tsx:764` | Expected answer: | — |
| `src/components/experience/Chapter1Experience.tsx:772` |  onClick={onRunPage} className= | — |
| `src/components/experience/Chapter1Experience.tsx:788` |  onClick={onTrace} className= | — |
| `src/components/experience/Chapter1Experience.tsx:830` | Pause exposure | — |
| `src/components/experience/Chapter1Experience.tsx:831` | Disable feature | — |
| `src/components/experience/Chapter1Experience.tsx:832` | Keep investigating | — |
| `src/components/experience/Chapter1Experience.tsx:867` | ${(snap.utilization * 100).toFixed(0)}% | — |
| `src/components/experience/Chapter1Experience.tsx:868` | ${snap.waitingCount} | — |
| `src/components/experience/Chapter1Experience.tsx:869` | ${(snap.acquireWaitP99 * 1000).toFixed(0)} ms | — |
| `src/components/experience/Chapter1Experience.tsx:870` | ${snap.timeoutCount} | — |
| `src/components/experience/Chapter1Experience.tsx:911` | Open practice | — |
| `src/components/experience/Chapter1Experience.tsx:917` | exp-panel border-[color-mix(in_srgb,var(--exp-accent)_28%,transparent)] | — |
| `src/components/experience/Chapter1Experience.tsx:954` | ${challengeRemaining.toFixed(1)} s | — |
| `src/components/experience/Chapter1Experience.tsx:955` | ${snap.waitingCount} | — |
| `src/components/experience/Chapter1Experience.tsx:956` | ${(snap.utilization * 100).toFixed(0)}% | — |
| `src/components/experience/Chapter1Experience.tsx:957` | End-to-end p99 | — |
| `src/components/experience/Chapter1Experience.tsx:957` | ${(snap.latencyP99 * 1000).toFixed(0)} ms | — |
| `src/components/experience/Chapter1Experience.tsx:958` | ${(snap.acquireWaitP99 * 1000).toFixed(0)} ms | — |
| `src/components/experience/Chapter1Experience.tsx:968` |  \|\| challengeStatus ===  | — |
| `src/components/experience/Chapter1Experience.tsx:972` | text-[color:var(--exp-amber-text)] | — |
| `src/components/experience/Chapter1Experience.tsx:973` | text-[color:var(--exp-accent-text)] | — |
| `src/components/experience/Chapter1Experience.tsx:984` | Start challenge | — |
| `src/components/experience/Chapter1Experience.tsx:984` | Restart challenge | — |
| `src/components/experience/Chapter1Experience.tsx:1008` | Practice demo pressure preset | — |
| `src/components/experience/Chapter1Experience.tsx:1019` | Practice exposure 25% under pressure | — |
| `src/components/experience/Chapter1Experience.tsx:1053` | Practice calm preset | — |
| `src/components/experience/Chapter1Experience.tsx:1133` | What this sim assumes | — |
| `src/components/experience/Chapter1Experience.tsx:1189` | Flag ${on ? "ON" : "OFF"} | — |
| `src/components/experience/Chapter3Experience.tsx:85` |  \|\| read.challengePassed) markChapterFinished( | — |
| `src/components/experience/Chapter3Experience.tsx:126` | lab-title mt-3 max-w-[16em] text-[clamp(2.15rem,3.4vw,3.05rem)] leading-[1.22] tracking-[-0.02em] text-[color:var(--exp-fg)] | — |
| `src/components/experience/Chapter3Experience.tsx:132` | The client stopped waiting | — |
| `src/components/experience/Chapter3Experience.tsx:133` | The provider may still settle the charge. The timeout is not the provider’s outcome. | — |
| `src/components/experience/Chapter3Experience.tsx:136` | The retry went out with a new operation id | — |
| `src/components/experience/Chapter3Experience.tsx:137` | That settlement is a second charge. The first timeout stays unresolved. | — |
| `src/components/experience/Chapter3Experience.tsx:140` | The receipt belongs with the charge | — |
| `src/components/experience/Chapter3Experience.tsx:141` | Written later, the charge can exist with no proof the customer was told. | — |
| `src/components/experience/Chapter3Experience.tsx:163` | In Guided, you finish the current step before the next one opens. | — |
| `src/components/experience/Chapter3Experience.tsx:170` | In Practice, the controls stay open after you have seen the incident once. | — |
| `src/components/experience/Chapter3Experience.tsx:171` | Choose the identity on the retry first. | — |
| `src/components/experience/Chapter3Experience.tsx:178` | Challenge starts mid-incident. The prompt does not name the fix. A pass comes from the numbers. | — |
| `src/components/experience/Chapter3Experience.tsx:179` | Choose the identity on the retry first. | — |
| `src/components/experience/Chapter3Experience.tsx:230` |  aria-label= | — |
| `src/components/experience/Chapter3Experience.tsx:231` | Live metrics | — |
| `src/components/experience/Chapter3Experience.tsx:234` | Checkouts sent | — |
| `src/components/experience/Chapter3Experience.tsx:235` | Unique charges | — |
| `src/components/experience/Chapter3Experience.tsx:236` | Duplicate charges | — |
| `src/components/experience/Chapter3Experience.tsx:238` | Lost notifications | — |
| `src/components/experience/Chapter3Experience.tsx:239` | Clean streak | — |
| `src/components/experience/Chapter3Experience.tsx:274` | exp-btn w-full justify-start ${read.controls.reuseOperationId ? "exp-btn-primary" : "exp-btn-ghost"} | — |
| `src/components/experience/Chapter3Experience.tsx:284` | exp-btn w-full justify-start ${read.controls.reuseOperationId ? "exp-btn-ghost" : "exp-btn-primary"} | — |
| `src/components/experience/Chapter3Experience.tsx:325` | Open practice | — |
| `src/components/experience/Chapter3Experience.tsx:336` | Passed. Clean streak ${read.cleanStreak}. | — |
| `src/components/experience/Chapter3Experience.tsx:338` | Time ran out. Clean streak ${read.cleanStreak} of ${read.window}. | — |
| `src/components/experience/Chapter3Experience.tsx:339` | ${(read.remainingMs / 1000).toFixed(1)} seconds left. Clean streak ${read.cleanStreak} of ${read.window}. | — |
| `src/components/experience/Chapter3Experience.tsx:357` | After the lesson | — |
| `src/components/experience/Chapter3Experience.tsx:361` | What did the client know at the timeout, and what did the provider still do after that? | — |
| `src/components/experience/Chapter3Experience.tsx:365` | Which retry created the second charge, and what was different about its operation id? | templated-title |
| `src/components/experience/Chapter3Experience.tsx:371` | Which call made playback slow | templated-title |
| `src/components/experience/Chapter3Experience.tsx:395` | Recent checkouts from this run | — |
| `src/components/experience/Chapter3Experience.tsx:402` | Notification | — |
| `src/components/experience/Chapter3Experience.tsx:446` |  aria-label= | — |
| `src/components/experience/Chapter3Experience.tsx:447` | Adjust your settings | — |
| `src/components/experience/Chapter3Experience.tsx:451` | Provider time | — |
| `src/components/experience/Chapter3Experience.tsx:455` | Fixed for this run. | — |
| `src/components/experience/Chapter3Experience.tsx:464` | Provider time | — |
| `src/components/experience/Chapter3Experience.tsx:474` | Client timeout | — |
| `src/components/experience/Chapter3Experience.tsx:478` | Fixed for this run. | — |
| `src/components/experience/Chapter3Experience.tsx:487` | Client timeout | — |
| `src/components/experience/Chapter3Experience.tsx:503` | Reuse the operation id | — |
| `src/components/experience/Chapter3Experience.tsx:517` | Write the notification with the charge | — |
| `src/components/experience/CodePanel.tsx:29` | exp-panel overflow-hidden !p-0 | — |
| `src/components/experience/CodePanel.tsx:31` | get_product_page | — |
| `src/components/experience/ConnectionPoolGrid.tsx:35` | Disable draining. In-flight holds finishing | — |
| `src/components/experience/ConnectionPoolGrid.tsx:37` | ${snap.timeoutCount} acquire timeout${snap.timeoutCount === 1 ? "" : "s"} | — |
| `src/components/experience/ConnectionPoolGrid.tsx:39` | ${read.waiting} pending acquisitions. Acquire p99 ${(read.acquireWaitP99Sec * 1000).toFixed(0)} ms. | — |
| `src/components/experience/ConnectionPoolGrid.tsx:41` | ${read.busy} of ${read.poolSize} connections are assigned. | — |
| `src/components/experience/ConnectionPoolGrid.tsx:45` | exp-panel ${wall ? "exp-panel-pressure" : ""} | — |
| `src/components/experience/ConnectionPoolGrid.tsx:47` | Connection pool | — |
| `src/components/experience/ConnectionPoolGrid.tsx:55` | text-[color:var(--exp-accent-text)] | — |
| `src/components/experience/ConnectionPoolGrid.tsx:71` |  value={read.queryP99Sec === null ?  | — |
| `src/components/experience/ConnectionPoolGrid.tsx:74` | no completed query | — |
| `src/components/experience/ConnectionPoolGrid.tsx:85` | bg-[color:var(--exp-accent)] | — |
| `src/components/experience/ConnectionPoolGrid.tsx:87` | bg-[color:var(--exp-amber)] | — |
| `src/components/experience/ConnectionPoolGrid.tsx:88` | bg-[color:var(--exp-slot-base)] | — |
| `src/components/experience/ConnectionPoolGrid.tsx:91` | ${Math.min(100, fillRatio * 100)}% | — |
| `src/components/experience/ConnectionPoolGrid.tsx:104` | 0 0 ${width} ${height} | — |
| `src/components/experience/ConnectionPoolGrid.tsx:107` | ${read.busy} of ${read.poolSize} connections occupied | — |
| `src/components/experience/ConnectionPoolGrid.tsx:117` | var(--exp-slot-free) | — |
| `src/components/experience/ConnectionPoolGrid.tsx:118` | var(--exp-slot-recs) | — |
| `src/components/experience/ConnectionPoolGrid.tsx:128` | var(--exp-fg) | — |
| `src/components/experience/ConnectionPoolGrid.tsx:128` | color-mix(in srgb, var(--exp-fg) 10%, transparent) | — |
| `src/components/experience/ConnectionPoolGrid.tsx:134` | fill 320ms linear | — |
| `src/components/experience/ConnectionPoolGrid.tsx:140` | Slot ${slot.index + 1}: recommendation | — |
| `src/components/experience/ConnectionPoolGrid.tsx:141` | Slot ${slot.index + 1}: free | — |
| `src/components/experience/ConnectionPoolGrid.tsx:149` | exp-kicker !tracking-[0.16em] | — |
| `src/components/experience/ConnectionPoolGrid.tsx:151` | Queue empty. | — |
| `src/components/experience/ConnectionPoolGrid.tsx:180` | mt-3 rounded-lg border border-[color:var(--exp-line)] bg-[color-mix(in_srgb,var(--exp-accent)_6%,transparent)] px-3 py-2 text-xs leading-relaxed text-[color:var(--exp-fg)] | — |
| `src/components/experience/ConnectionPoolGrid.tsx:191` | ${(seconds * 1000).toFixed(0)} ms | — |
| `src/components/experience/ConnectionPoolGrid.tsx:219` | border-[color:var(--exp-fg)] bg-[color-mix(in_srgb,var(--exp-fg)_8%,transparent)] text-[color:var(--exp-fg)] | — |
| `src/components/experience/ConnectionPoolGrid.tsx:220` | border-[color:var(--exp-line)] text-[color:var(--exp-muted)] hover:border-[color:var(--exp-line-strong)] | — |
| `src/components/experience/ExperienceHub.tsx:22` | Lab finished | — |
| `src/components/experience/ExperienceHub.tsx:42` | Practical System Design | — |
| `src/components/experience/ExperienceHub.tsx:43` | lab-title mt-3 max-w-[18em] text-balance text-[clamp(2.15rem,4vw,3.15rem)] leading-[1.16] tracking-[-0.02em] text-[color:var(--exp-fg)] | — |
| `src/components/experience/ExperienceHub.tsx:53` |  Finished on this device: ${finished}. | — |
| `src/components/experience/ExperienceHub.tsx:109` | (min-width: 768px) 52vw, 100vw | — |
| `src/components/experience/ExperienceHub.tsx:109` | (min-width: 1280px) 30vw, (min-width: 640px) 46vw, 100vw | — |
| `src/components/experience/ExperienceHub.tsx:116` | lift-card grid overflow-hidden border border-[color:var(--exp-line)] bg-[color:var(--exp-panel-raise)] md:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] | — |
| `src/components/experience/ExperienceHub.tsx:121` |  · ${progress} | — |
| `src/components/experience/ExperienceHub.tsx:123` | mt-2 font-serif text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-[color:var(--exp-fg)] | — |
| `src/components/experience/ExperienceHub.tsx:149` |  · ${progress} | — |
| `src/components/experience/ExperienceHub.tsx:166` | Read the chapter | — |
| `src/components/experience/ExperienceShell.tsx:7` | Practical System Design | — |
| `src/components/experience/FeatureFlagPanel.tsx:30` | Feature flag | — |
| `src/components/experience/FeatureFlagPanel.tsx:53` | Disabled for new | — |
| `src/components/experience/FeatureFlagPanel.tsx:53` | Disable for new traffic | — |
| `src/components/experience/FeatureFlagPanel.tsx:73` | exp-kicker !tracking-[0.16em] | — |
| `src/components/experience/FeatureFlagPanel.tsx:90` | exp-kicker !tracking-[0.16em] | — |
| `src/components/experience/FeatureFlagPanel.tsx:90` | Stable assignment preview | — |
| `src/components/experience/FeatureFlagPanel.tsx:106` | border-[color-mix(in_srgb,var(--exp-accent)_45%,transparent)] bg-[color-mix(in_srgb,var(--exp-accent)_10%,transparent)] text-[color:var(--exp-fg)] | — |
| `src/components/experience/FeatureFlagPanel.tsx:107` | border-[color:var(--exp-line)] text-[color:var(--exp-faint)] | — |
| `src/components/experience/FeatureFlagPanel.tsx:120` | exp-kicker !tracking-[0.16em] | — |
| `src/components/experience/GuidedProgress.tsx:23` |  aria-label= | — |
| `src/components/experience/GuidedProgress.tsx:34` | ${s.letter}. ${s.title} | — |
| `src/components/experience/GuidedProgress.tsx:35` | ${s.letter}. ${s.title}${done ? ", done" : active ? ", current" : ""} | — |
| `src/components/experience/GuidedProgress.tsx:42` | Practice. The controls stay open. | — |
| `src/components/experience/GuidedProgress.tsx:44` | Challenge. The prompt does not name the fix. | — |
| `src/components/experience/GuidedProgress.tsx:45` | Step ${activeIdx + 1} of ${total}. ${guided[activeIdx]?.title ?? ""} | — |
| `src/components/experience/IdempotencyGraph.tsx:25` | ${node.id}\|${node.detail}\|${node.tone} | — |
| `src/components/experience/IdempotencyGraph.tsx:26` | ${edge.id}\|${edge.flow}\|${edge.label} | — |
| `src/components/experience/IdempotencyGraph.tsx:67` | Client to checkout and the provider, with the operation record and the outbox beside the charge. | — |
| `src/components/experience/LabIntro.tsx:33` | Lab overview | — |
| `src/components/experience/LabIntro.tsx:39` | overflow-hidden rounded-2xl border border-[color:var(--exp-line)] bg-[color:var(--exp-panel)] | — |
| `src/components/experience/LabIntro.tsx:40` | mt-7 overflow-hidden rounded-2xl border border-[color:var(--exp-line)] bg-[color:var(--exp-panel)] shadow-[0_22px_48px_-30px_rgba(26,35,48,0.2)] | — |
| `src/components/experience/LatencyBreakdownChart.tsx:12` |  as const, label:  | — |
| `src/components/experience/LatencyBreakdownChart.tsx:13` |  as const, label:  | — |
| `src/components/experience/LatencyBreakdownChart.tsx:14` |  as const, label:  | — |
| `src/components/experience/LatencyBreakdownChart.tsx:65` | exp-panel !p-0 overflow-hidden | — |
| `src/components/experience/LatencyBreakdownChart.tsx:68` | Where the time goes | — |
| `src/components/experience/LatencyBreakdownChart.tsx:83` | 0 0 ${w} ${h} | — |
| `src/components/experience/LatencyBreakdownChart.tsx:86` | Stacked latency chart of caller time, acquire wait, and database hold. | — |
| `src/components/experience/LatencyBreakdownChart.tsx:95` | var(--exp-line) | — |
| `src/components/experience/LatencyBreakdownChart.tsx:101` | var(--exp-faint) | — |
| `src/components/experience/LatencyBreakdownChart.tsx:103` | ui-monospace, monospace | — |
| `src/components/experience/LatencyBreakdownChart.tsx:123` | var(--exp-faint) | — |
| `src/components/experience/LatencyBreakdownChart.tsx:125` | ui-monospace, monospace | — |
| `src/components/experience/LatencyBreakdownChart.tsx:133` | var(--exp-faint) | — |
| `src/components/experience/LatencyBreakdownChart.tsx:135` | ui-monospace, monospace | — |
| `src/components/experience/LittlesLawCallout.tsx:27` | Little&apos;s Law | — |
| `src/components/experience/LittlesLawCallout.tsx:62` |  Offered demand is past the pool. The extra requests wait. Busy connections stay at 40. | — |
| `src/components/experience/LittlesLawCallout.tsx:63` |  Offered demand fits in the pool. Waiters should stay near zero. | — |
| `src/components/experience/LittlesLawCallout.tsx:68` | Offered demand | — |
| `src/components/experience/LittlesLawCallout.tsx:76` | bg-[color:var(--exp-accent)] | — |
| `src/components/experience/LittlesLawCallout.tsx:76` | bg-[color:var(--exp-slot-base)] | — |
| `src/components/experience/LittlesLawCallout.tsx:79` | ${demandWidth}% | — |
| `src/components/experience/LittlesLawCallout.tsx:85` | Pool capacity (40) | — |
| `src/components/experience/LittlesLawCallout.tsx:89` | translateX(-50%) | — |
| `src/components/experience/LittlesLawCallout.tsx:98` | mt-2 rounded-lg border border-[color-mix(in_srgb,var(--exp-accent)_30%,transparent)] bg-[color-mix(in_srgb,var(--exp-accent)_10%,var(--exp-panel-raise))] px-3 py-2 text-sm leading-relaxed text-[color: | — |
| `src/components/experience/LittlesLawCallout.tsx:132` | text-[color:var(--exp-accent-text)] | — |
| `src/components/experience/LittlesLawCallout.tsx:132` | text-[color:var(--exp-fg)] | — |
| `src/components/experience/LiveNarrator.tsx:17` | Live system state | — |
| `src/components/experience/MetricsStrip.tsx:32` |  data-hot={tailHot ?  | — |
| `src/components/experience/MetricsStrip.tsx:53` | The median can stay calm while p99 stretches. That stretch is usually acquire wait on the recommendations path, which the chart shows as its own band. | — |
| `src/components/experience/MetricsStrip.tsx:54` | Under contention the spread opens before the pool grid fills. Pair p99 with pool.pending. | — |
| `src/components/experience/MitigationControls.tsx:29` | Acquire timeout | — |
| `src/components/experience/MitigationControls.tsx:38` | Acquire timeout | — |
| `src/components/experience/MitigationControls.tsx:39` | connectionTimeout / pool borrow deadline | — |
| `src/components/experience/MitigationControls.tsx:93` | border-[color-mix(in_srgb,var(--exp-amber)_45%,transparent)] bg-[color-mix(in_srgb,var(--exp-amber)_6%,transparent)] | — |
| `src/components/experience/MitigationControls.tsx:94` | border-[color:var(--exp-line)] bg-[color:var(--exp-chip)] | — |
| `src/components/experience/OpsMetricsPanel.tsx:39` | ${read.busy} | — |
| `src/components/experience/OpsMetricsPanel.tsx:40` | / ${read.poolSize} | — |
| `src/components/experience/OpsMetricsPanel.tsx:41` | Connections currently held. Never exceeds pool size. Overflow waits instead of inventing a 41st slot. | — |
| `src/components/experience/OpsMetricsPanel.tsx:42` | Headroom under the cap (often aim ~60–70% busy under load). | — |
| `src/components/experience/OpsMetricsPanel.tsx:47` | ${read.idle} | — |
| `src/components/experience/OpsMetricsPanel.tsx:49` | Slots available to acquire right now. | — |
| `src/components/experience/OpsMetricsPanel.tsx:50` | Some idle left so the next arrival does not queue. | — |
| `src/components/experience/OpsMetricsPanel.tsx:54` | ${read.waiting} | — |
| `src/components/experience/OpsMetricsPanel.tsx:56` | Requests waiting for a free connection. Appears when demand (λ×W) exceeds the pool. | — |
| `src/components/experience/OpsMetricsPanel.tsx:57` | Near zero. Sustained pending = saturation, not a slow SQL string alone. | x-not-y |
| `src/components/experience/OpsMetricsPanel.tsx:62` | ${utilPct.toFixed(0)}% | — |
| `src/components/experience/OpsMetricsPanel.tsx:64` | Busy ÷ pool size. Thin headroom means the next traffic bump creates waiters. | — |
| `src/components/experience/OpsMetricsPanel.tsx:65` | Usually keep under ~80% for bursty arrivals. | — |
| `src/components/experience/OpsMetricsPanel.tsx:70` | ${acqP50.toFixed(0)} | — |
| `src/components/experience/OpsMetricsPanel.tsx:72` | Median time spent waiting for a connection before the hold starts. | — |
| `src/components/experience/OpsMetricsPanel.tsx:73` | Near 0 ms when the pool has headroom. | — |
| `src/components/experience/OpsMetricsPanel.tsx:77` | ${acqP99.toFixed(0)} | — |
| `src/components/experience/OpsMetricsPanel.tsx:79` | Worst-case acquire wait. This stretches p99 latency first under contention. | — |
| `src/components/experience/OpsMetricsPanel.tsx:80` | Well below connectionTimeout; climbing toward it is the error cliff. | — |
| `src/components/experience/OpsMetricsPanel.tsx:85` | ${snap.timeoutCount} | — |
| `src/components/experience/OpsMetricsPanel.tsx:86` | to ${timeoutMs.toFixed(0)}ms | — |
| `src/components/experience/OpsMetricsPanel.tsx:87` | Requests that exceeded connectionTimeout while waiting for a slot. Hard failures. | — |
| `src/components/experience/OpsMetricsPanel.tsx:88` | Zero while the flag is the response. A timeout only ends a wait that already started. | — |
| `src/components/experience/OpsMetricsPanel.tsx:95` | Completions per second right now (simulated). | — |
| `src/components/experience/OpsMetricsPanel.tsx:96` | Stable under load; a drop with rising pending means the pool is the bottleneck. | — |
| `src/components/experience/OpsMetricsPanel.tsx:102` | baseline path | — |
| `src/components/experience/OpsMetricsPanel.tsx:123` | border-[color-mix(in_srgb,var(--exp-accent)_35%,transparent)] bg-[color-mix(in_srgb,var(--exp-accent)_8%,transparent)] | — |
| `src/components/experience/OpsMetricsPanel.tsx:124` | border-[color:var(--exp-line)] bg-[color:var(--exp-chip)] | — |
| `src/components/experience/OpsMetricsPanel.tsx:134` | text-[color:var(--exp-accent-text)] | — |
| `src/components/experience/OpsMetricsPanel.tsx:135` | text-[color:var(--exp-fg)] | — |
| `src/components/experience/OpsMetricsPanel.tsx:145` | bg-[color:var(--exp-accent)] | — |
| `src/components/experience/OpsMetricsPanel.tsx:146` | bg-[color:var(--exp-slot-base)] | — |
| `src/components/experience/OpsMetricsPanel.tsx:150` | ${Math.min(100, (snap.slo.burnRatio / 2) * 100)}% | — |
| `src/components/experience/OpsMetricsPanel.tsx:157` | The tail is the wait for a connection. The query stays near its baseline. Check acquire.wait.p99 and pool.pending. | — |
| `src/components/experience/OpsMetricsPanel.tsx:158` | When the pool fills, watch acquire.wait.p99. That wait is the line that moved in the incident. | — |
| `src/components/experience/OpsMetricsPanel.tsx:182` | Good: ${good} | — |
| `src/components/experience/OpsMetricsPanel.tsx:194` | text-[color:var(--exp-accent-text)] | — |
| `src/components/experience/OpsMetricsPanel.tsx:194` | text-[color:var(--exp-fg)] | — |
| `src/components/experience/OpsMetricsPanel.tsx:208` | pointer-events-none absolute bottom-[calc(100%+6px)] left-0 z-20 hidden w-[min(16rem,70vw)] rounded-lg border border-[color:var(--exp-line-strong)] bg-[color:var(--exp-panel)] px-2.5 py-2 text-left te | — |
| `src/components/experience/OpsMetricsPanel.tsx:242` | ${p50.toFixed(0)} ms | — |
| `src/components/experience/OpsMetricsPanel.tsx:249` | text-[color:var(--exp-accent-text)] | — |
| `src/components/experience/OpsMetricsPanel.tsx:249` | text-[color:var(--exp-fg)] | — |
| `src/components/experience/OpsMetricsPanel.tsx:252` | ${p99.toFixed(0)} ms | — |
| `src/components/experience/PredictionOutcome.tsx:29` | border-[color-mix(in_srgb,#3d6b4f_35%,transparent)] bg-[color-mix(in_srgb,#3d6b4f_8%,transparent)] | — |
| `src/components/experience/PredictionOutcome.tsx:30` | border-[color-mix(in_srgb,var(--exp-accent)_35%,transparent)] bg-[color-mix(in_srgb,var(--exp-accent)_8%,transparent)] | — |
| `src/components/experience/PredictionOutcome.tsx:41` | Demand fits. waiters should stay near zero at this mix. | — |
| `src/components/experience/PredictionOutcome.tsx:42` | Demand exceeds capacity. expect pool.pending > 0; busy stays capped at 40. | — |
| `src/components/experience/ProductPreview.tsx:7` | Paper filters, 100 pack | — |
| `src/components/experience/ProductPreview.tsx:7` | Gooseneck scale mat | — |
| `src/components/experience/ProductPreview.tsx:7` | Single-origin sampler | — |
| `src/components/experience/ProductPreview.tsx:27` | Product page | — |
| `src/components/experience/ProductPreview.tsx:30` |  onClick={onRun} className= | — |
| `src/components/experience/ProductPreview.tsx:46` | No response yet | — |
| `src/components/experience/ProductPreview.tsx:46` | Returned by build_response | — |
| `src/components/experience/ProductPreview.tsx:50` | Ceramic pour-over kettle | — |
| `src/components/experience/ProductPreview.tsx:51` | $68 · in stock | — |
| `src/components/experience/ProductPreview.tsx:54` | No product on this response | — |
| `src/components/experience/ProductPreview.tsx:74` | Recommended for you | — |
| `src/components/experience/ProductPreview.tsx:80` | Returned by recommendation_service.get. | — |
| `src/components/experience/ProductPreview.tsx:85` | border-t border-[color:color-mix(in_srgb,#1a2330_12%,#fff)] px-4 py-3 text-sm leading-relaxed text-[color:var(--exp-muted)] | — |
| `src/components/experience/ProductPreview.tsx:105` | The next run has neither call in the handler, so the response is empty and the pool is untouched. | — |
| `src/components/experience/ProductPreview.tsx:108` | The next run fetches the product and does not call Recommendation. No connection is taken. | — |
| `src/components/experience/ProductPreview.tsx:111` | The flag is checked before recommendation_service.get. New calls are stopped, so the next page returns from Catalog alone. | — |
| `src/components/experience/ProductPreview.tsx:114` | The flag is on and exposure is 0%, so the next page stays on Catalog and takes no connection. | — |
| `src/components/experience/ProductPreview.tsx:116` | The flag lets ${snap.controls.exposurePct}% of users through. Those calls take one of ${handler.poolSize} connections inside Recommendation, and the page waits for that call. | filler |
| `src/components/experience/ProductPreview.tsx:130` | No response yet. Run the handler. The page returns only after the calls in the listing finish. | — |
| `src/components/experience/ProductPreview.tsx:138` | catalog_service.fetch has the product. recommendation_service.get is waiting for a free connection, so build_response has not run. | — |
| `src/components/experience/ProductPreview.tsx:142` | a connection | — |
| `src/components/experience/ProductPreview.tsx:142` | connection ${request.slotIndex + 1} | — |
| `src/components/experience/ProductPreview.tsx:147` | catalog_service.fetch has the product. The query is on ${slot}. The page stays open until that connection is released. | — |
| `src/components/experience/ProductPreview.tsx:155` | catalog_service.fetch is running. That lookup does not take a connection. | — |
| `src/components/experience/ProductPreview.tsx:166` | This response did not call recommendation_service.get, because that line is not in the handler. | — |
| `src/components/experience/ProductPreview.tsx:174` | The shed gate skipped recommendation_service.get. This response took no connection. | — |
| `src/components/experience/ProductPreview.tsx:181` | The flag check skipped recommendation_service.get. This response took no connection. | — |
| `src/components/experience/RequestPath.tsx:23` | exp-panel-flat !p-0 overflow-hidden | — |
| `src/components/experience/RequestPath.tsx:26` | Service path | — |
| `src/components/experience/RequestPath.tsx:29` | New callers stay on Catalog | — |
| `src/components/experience/RequestPath.tsx:32` | Exposure ${c.exposurePct}% propagating | — |
| `src/components/experience/RequestPath.tsx:33` | Exposure ${snap.appliedExposurePct}% | — |
| `src/components/experience/RequestTrace.tsx:19` | Request trace | — |
| `src/components/experience/RequestTrace.tsx:34` | This request hit connectionTimeout while waiting to acquire. Saturation became an error instead of an unbounded wait. | — |
| `src/components/experience/RequestTrace.tsx:36` | Load shed skipped the recommendation lookup because pool util was over the gate. The page stayed on Catalog and did not take a pool slot. | — |
| `src/components/experience/RequestTrace.tsx:38` | Cache hit on the recommendation path. The lookup never acquired a pool slot, so it does not add to W. | — |
| `src/components/experience/RequestTrace.tsx:40` | Most of this request’s extra latency is acquire wait, time spent beside the pool, not inside the query. | x-not-y |
| `src/components/experience/RequestTrace.tsx:42` | The database hold is the recommendation lookup on a shared connection. Catalog time is separate and does not occupy a slot. | — |
| `src/components/experience/RequestTrace.tsx:43` | Baseline path: Product Page calls Catalog and releases. No recommendation query, no pool slot. | — |
| `src/components/experience/RequestTrace.tsx:58` |  · exposed to recommendations | — |
| `src/components/experience/RequestTrace.tsx:58` |  · baseline path | — |
| `src/components/experience/RequestTrace.tsx:59` |  · slot ${req.slotIndex + 1} | — |
| `src/components/experience/RequestTrace.tsx:62` | ${callerMs.toFixed(0)} ms | — |
| `src/components/experience/RequestTrace.tsx:63` | Acquire wait | — |
| `src/components/experience/RequestTrace.tsx:63` | ${waitMs.toFixed(0)} ms | — |
| `src/components/experience/RequestTrace.tsx:64` | ${holdMs.toFixed(0)} ms | — |
| `src/components/experience/RequestTrace.tsx:65` | ${totalMs.toFixed(0)} ms | — |
| `src/components/experience/RequestTrace.tsx:70` | inline-block h-2 w-2 rounded-sm bg-[color-mix(in_srgb,var(--exp-fg)_28%,transparent)] | — |
| `src/components/experience/RequestTrace.tsx:93` | text-[color:var(--exp-accent-text)] | — |
| `src/components/experience/RequestTrace.tsx:93` | text-[color:var(--exp-fg)] | — |
| `src/components/experience/RequestTrace.tsx:118` | bg-[color-mix(in_srgb,var(--exp-fg)_28%,transparent)] | — |
| `src/components/experience/RequestTrace.tsx:120` | , pct: (wait / sum) * 100, className:  | — |
| `src/components/experience/RequestTrace.tsx:121` | , pct: (hold / sum) * 100, className:  | — |
| `src/components/experience/RunningCode.tsx:7` | Lookups per second | — |
| `src/components/experience/RunningCode.tsx:8` | Query time in milliseconds | — |
| `src/components/experience/RunningCode.tsx:9` | Payload build in milliseconds | — |
| `src/components/experience/RunningCode.tsx:10` | Build while holding the connection | — |
| `src/components/experience/RunningCode.tsx:11` | Time checkout has left, in milliseconds | — |
| `src/components/experience/RunningCode.tsx:12` | Provider time in milliseconds | — |
| `src/components/experience/RunningCode.tsx:13` | Reserve after risk, in milliseconds | — |
| `src/components/experience/RunningCode.tsx:14` | Outbound permit | — |
| `src/components/experience/RunningCode.tsx:15` | Pass cancellation | — |
| `src/components/experience/RunningCode.tsx:16` | Readers on this key | — |
| `src/components/experience/RunningCode.tsx:17` | Entry is fresh | — |
| `src/components/experience/RunningCode.tsx:18` | Share one loader | — |
| `src/components/experience/RunningCode.tsx:19` | Replica lag in milliseconds | — |
| `src/components/experience/RunningCode.tsx:20` | Replica available | — |
| `src/components/experience/RunningCode.tsx:21` | Lag sample is current | — |
| `src/components/experience/RunningCode.tsx:22` | How the read is chosen | — |
| `src/components/experience/RunningCode.tsx:23` | Allow primary fallback | — |
| `src/components/experience/RunningCode.tsx:24` | Messages produced per second | — |
| `src/components/experience/RunningCode.tsx:27` | Handler time in milliseconds | — |
| `src/components/experience/RunningCode.tsx:28` | Claim the message id | — |
| `src/components/experience/RunningCode.tsx:29` | Commit the offset after the task exists | — |
| `src/components/experience/RunningCode.tsx:30` | Reads per second | — |
| `src/components/experience/RunningCode.tsx:31` | Occupancy in milliseconds | — |
| `src/components/experience/RunningCode.tsx:32` | Extra reads, percent | — |
| `src/components/experience/RunningCode.tsx:34` | Connections per instance | — |
| `src/components/experience/RunningCode.tsx:35` | One instance is down | — |
| `src/components/experience/RunningCode.tsx:36` | Exposure percent | — |
| `src/components/experience/RunningCode.tsx:37` | Flag off for new calls | — |
| `src/components/experience/RunningCode.tsx:38` | Client timeout in milliseconds | — |
| `src/components/experience/RunningCode.tsx:39` | Reuse the operation id | — |
| `src/components/experience/RunningCode.tsx:40` | Write the notification with the charge | — |
| `src/components/experience/RunningCode.tsx:41` | Admission limit per second | — |
| `src/components/experience/RunningCode.tsx:71` | ${index}-${entry.spans.map(spanKey).join("")} | — |
| `src/components/experience/RunningCode.tsx:117` | Run this listing | — |
| `src/components/experience/RunningCode.tsx:120` |  \|\| event.key ===  | — |
| `src/components/experience/ServiceFlowGraph.tsx:44` | Product Page | — |
| `src/components/experience/ServiceFlowGraph.tsx:60` | ) return tr.path ===  | — |
| `src/components/experience/ServiceFlowGraph.tsx:67` | = 0.2 && frac | — |
| `src/components/experience/ServiceFlowGraph.tsx:83` | ) \|\| snap.waiting.some((r) => r.path ===  | — |
| `src/components/experience/ServiceFlowGraph.tsx:91` | ${Math.round(c.arrivalRate)} req/s arriving | — |
| `src/components/experience/ServiceFlowGraph.tsx:93` | Handler does not call Recommendation | — |
| `src/components/experience/ServiceFlowGraph.tsx:95` | Routes ${c.exposurePct}% to recommendations | — |
| `src/components/experience/ServiceFlowGraph.tsx:96` | Catalog path only | — |
| `src/components/experience/ServiceFlowGraph.tsx:97` | Catalog lookup, no pool slot | — |
| `src/components/experience/ServiceFlowGraph.tsx:97` | fetch is not in the handler | — |
| `src/components/experience/ServiceFlowGraph.tsx:99` | Call is not in the handler | — |
| `src/components/experience/ServiceFlowGraph.tsx:101` | Returns without pool.acquire | — |
| `src/components/experience/ServiceFlowGraph.tsx:103` | Closed to new callers | — |
| `src/components/experience/ServiceFlowGraph.tsx:105` | Owns the pool acquire | — |
| `src/components/experience/ServiceFlowGraph.tsx:107` | ${snap.activeCount}/${snap.poolSize} busy · ${snap.waitingCount} waiting | — |
| `src/components/experience/ServiceFlowGraph.tsx:108` | Last hold ${holdMs} ms | — |
| `src/components/experience/ServiceFlowGraph.tsx:168` |  \|\| active ===  | — |
| `src/components/experience/ServiceFlowGraph.tsx:172` |  && snap.handler.acquiresPool && (active ===  | — |
| `src/components/experience/ServiceFlowGraph.tsx:207` | Service graph. Client to Product Page, then Catalog or Recommendation, shared pool, and database. | — |
| `src/components/experience/SimControls.tsx:34` | exp-btn exp-btn-solid !gap-2 | — |
| `src/components/experience/SimControls.tsx:35` | Pause simulation | — |
| `src/components/experience/SimControls.tsx:35` | Play simulation | — |
| `src/components/experience/SimControls.tsx:37` |  /> : <Play className= | — |
| `src/components/experience/SimControls.tsx:43` | exp-btn exp-btn-ghost !gap-2 | — |
| `src/components/experience/SimControls.tsx:52` | exp-btn exp-btn-ghost !gap-2 | — |
| `src/components/experience/SimControls.tsx:53` | Replay from start | — |
| `src/components/experience/SimControls.tsx:61` | Logical simulation time | — |
| `src/components/experience/SimControls.tsx:63` |  · seed ${seed} | — |
| `src/components/experience/SimControls.tsx:69` | Simulation speed | — |
| `src/components/experience/SimControls.tsx:76` | Simulation speed ${s}× | — |
| `src/components/experience/TeachingOverlay.tsx:7` | border-[color:var(--exp-line-strong)] | — |
| `src/components/experience/TeachingOverlay.tsx:8` | border-[color-mix(in_srgb,var(--exp-accent)_45%,transparent)] | — |
| `src/components/experience/TeachingOverlay.tsx:9` | border-[color-mix(in_srgb,var(--exp-amber)_55%,transparent)] | — |
| `src/components/experience/TeachingOverlay.tsx:10` | border-[color-mix(in_srgb,#3d6b4f_40%,transparent)] | — |
| `src/components/experience/TeachingOverlay.tsx:36` | exp-teach relative overflow-hidden border ${toneBorder[lesson.tone]} | — |
| `src/components/experience/TeachingOverlay.tsx:85` | cursor-pointer list-none font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[color:var(--exp-faint)] marker:content-none [&::-webkit-details-marker]:hidden | — |
| `src/components/experience/TrainingBrief.tsx:34` | mt-7 overflow-hidden rounded-2xl border border-[color:var(--exp-line)] bg-[color:var(--exp-panel)] shadow-[0_22px_48px_-30px_rgba(26,35,48,0.2)] | — |
| `src/components/experience/chapter/ChapterExperience.tsx:23` | , index: 0, act:  | — |
| `src/components/experience/chapter/ChapterExperience.tsx:24` | , index: 1, act:  | — |
| `src/components/experience/chapter/ChapterExperience.tsx:25` | , index: 2, act:  | — |
| `src/components/experience/chapter/ChapterExperience.tsx:26` | , index: 3, act:  | — |
| `src/components/experience/chapter/ChapterExperience.tsx:27` | , index: 4, act:  | — |
| `src/components/experience/chapter/ChapterExperience.tsx:28` | , index: 5, act:  | — |
| `src/components/experience/chapter/ChapterExperience.tsx:30` | , index: 6, act:  | — |
| `src/components/experience/chapter/ChapterExperience.tsx:32` | , index: 7, act:  | — |
| `src/components/experience/chapter/ChapterExperience.tsx:36` | Recommended for you | — |
| `src/components/experience/chapter/ChapterExperience.tsx:37` | The product page | — |
| `src/components/experience/chapter/ChapterExperience.tsx:38` | The recommendation call | — |
| `src/components/experience/chapter/ChapterExperience.tsx:42` | What you saw | — |
| `src/components/experience/chapter/ChapterExperience.tsx:54` | The next page waits on a pool of 40 | — |
| `src/components/experience/chapter/ChapterExperience.tsx:156` |  \|\| tag ===  | — |
| `src/components/experience/chapter/ChapterExperience.tsx:156` |  \|\| tag ===  | — |
| `src/components/experience/chapter/ChapterExperience.tsx:175` | lab-title mt-3 max-w-[16em] text-[clamp(2.15rem,3.4vw,3.05rem)] leading-[1.22] tracking-[-0.02em] text-[#241c18] | — |
| `src/components/experience/chapter/ChapterExperience.tsx:190` | border-[#241c18] bg-[#241c18] text-white | — |
| `src/components/experience/chapter/ChapterExperience.tsx:191` | border-[#e6ddd2] bg-[#fffdf9] text-[#3e342c] | — |
| `src/components/experience/chapter/ChapterExperience.tsx:201` |  \|\| step.kind ===  | — |
| `src/components/experience/chapter/ChapterExperience.tsx:206` |  aria-label= | — |
| `src/components/experience/chapter/ChapterExperience.tsx:207` | Full workspace | — |
| `src/components/experience/chapter/ChapterExperience.tsx:213` | Exit full screen | — |
| `src/components/experience/chapter/ChapterExperience.tsx:222` | Back to the story | — |
| `src/components/experience/chapter/ChapterExperience.tsx:223` | Continue the chapter | — |
| `src/components/experience/chapter/ChapterExperience.tsx:231` |  aria-label= | — |
| `src/components/experience/chapter/ChapterExperience.tsx:232` | Full workspace | — |
| `src/components/experience/chapter/ChapterExperience.tsx:232` | Chapter workspace | — |
| `src/components/experience/chapter/ChapterExperience.tsx:238` | Exit full screen | — |
| `src/components/experience/chapter/ChapterExperience.tsx:241` | grid gap-8 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-10 | — |
| `src/components/experience/chapter/ChapterExperience.tsx:273` | All 40 connections are busy. | — |
| `src/components/experience/chapter/ChapterExperience.tsx:274` | The same product page, on real services. | — |
| `src/components/experience/chapter/ChapterExperience.tsx:277` | The flag is at 100%. The product page calls Recommendation Service, and every lookup waits on the pool.\n\nWork the pool from this state. The story stays here. | — |
| `src/components/experience/chapter/ChapterExperience.tsx:278` | The product page calls Recommendation Service. Every lookup waits on the pool of 40. Start the store and turn the flag on. | — |
| `src/components/experience/chapter/ChapterExperience.tsx:306` | After the lesson | — |
| `src/components/experience/chapter/ChapterExperience.tsx:308` | Requests waited for a connection. The SQL stayed fast. | — |
| `src/components/experience/chapter/ChapterExperience.tsx:309` | One percent of customers can still fill one pool of 40. | — |
| `src/components/experience/chapter/ChapterExperience.tsx:310` | The flag stops new lookups. Connections already held still finish. | — |
| `src/components/experience/chapter/GoDeeperCard.tsx:5` | The lab machine is not answering | — |
| `src/components/experience/chapter/GoDeeperCard.tsx:5` | Start the store | — |
| `src/components/experience/chapter/GoDeeperCard.tsx:9` | This page will not start a machine here. Start the store on your own machine. The product page still calls Recommendation Service, and that call still waits on the pool of 40. | — |
| `src/components/experience/chapter/GoDeeperCard.tsx:10` | The product page calls Recommendation Service. Each lookup borrows one of 40 connections. Start the store and turn the flag on. | — |
| `src/components/experience/chapter/GoDeeperCard.tsx:17` | noopener noreferrer | — |
| `src/components/experience/chapter/GoDeeperCard.tsx:20` | (opens in a new tab) | — |
| `src/components/experience/chapter/GoDeeperCard.tsx:23` | On your own machine | — |
| `src/components/experience/chapter/GoDeeperCard.tsx:30` | baodium teardown | — |
| `src/components/experience/chapter/LabPanel.tsx:121` | ${url}${join}embed=1 | — |
| `src/components/experience/chapter/LabPanel.tsx:128` | ${minutes}:${String(rest).padStart(2, "0")} | — |
| `src/components/experience/chapter/LabPanel.tsx:178` | ${base}/api/labs/${stored.id} | — |
| `src/components/experience/chapter/LabPanel.tsx:181` |  \|\| body.status ===  | — |
| `src/components/experience/chapter/LabPanel.tsx:184` | The lab runner sent an unexpected reply. | — |
| `src/components/experience/chapter/LabPanel.tsx:195` | The lab is still starting after 4 minutes. | — |
| `src/components/experience/chapter/LabPanel.tsx:204` | The lab runner did not answer. | — |
| `src/components/experience/chapter/LabPanel.tsx:214` | ${base}/api/health | — |
| `src/components/experience/chapter/LabPanel.tsx:227` | The lab runner did not answer the availability check. You can still try Start lab. | — |
| `src/components/experience/chapter/LabPanel.tsx:232` | The lab runner did not answer the availability check. You can still try Start lab. | — |
| `src/components/experience/chapter/LabPanel.tsx:248` | The lab is still starting after 4 minutes. | — |
| `src/components/experience/chapter/LabPanel.tsx:253` | ${runnerBase(runnerUrl)}/api/labs/${current.id} | — |
| `src/components/experience/chapter/LabPanel.tsx:256` | The lab could not be checked. | — |
| `src/components/experience/chapter/LabPanel.tsx:262` | The lab runner sent an unexpected reply. | — |
| `src/components/experience/chapter/LabPanel.tsx:273` | The lab did not start. | — |
| `src/components/experience/chapter/LabPanel.tsx:283` | The lab runner did not answer. | — |
| `src/components/experience/chapter/LabPanel.tsx:300` | Your lab session ended. Your task progress is saved. | — |
| `src/components/experience/chapter/LabPanel.tsx:350` | ${runnerBase(runnerUrl)}/api/labs/${session.id} | — |
| `src/components/experience/chapter/LabPanel.tsx:359` | ${runnerBase(runnerUrl)}/api/labs | — |
| `src/components/experience/chapter/LabPanel.tsx:370` | No lab is installed for this chapter. | — |
| `src/components/experience/chapter/LabPanel.tsx:375` | The lab could not be started. | — |
| `src/components/experience/chapter/LabPanel.tsx:381` | The lab runner sent an unexpected reply. | — |
| `src/components/experience/chapter/LabPanel.tsx:388` | The lab did not start. | — |
| `src/components/experience/chapter/LabPanel.tsx:392` | The lab runner did not answer. | — |
| `src/components/experience/chapter/LabPanel.tsx:400` | ${runnerBase(runnerUrl)}/api/labs/${session.id}/extend | — |
| `src/components/experience/chapter/LabPanel.tsx:404` | The lab could not be extended. | — |
| `src/components/experience/chapter/LabPanel.tsx:410` | The lab runner did not answer. | — |
| `src/components/experience/chapter/LabPanel.tsx:417` | ${runnerBase(runnerUrl)}/api/labs/${session.id} | — |
| `src/components/experience/chapter/LabPanel.tsx:433` | ${runnerBase(runnerUrl)}/api/health | — |
| `src/components/experience/chapter/LabPanel.tsx:442` | The lab runner did not answer. | — |
| `src/components/experience/chapter/LabPanel.tsx:481` |  ? <p className= | — |
| `src/components/experience/chapter/LabPanel.tsx:481` | Checking lab availability… | ellipsis |
| `src/components/experience/chapter/LabPanel.tsx:485` | A private copy of the store | — |
| `src/components/experience/chapter/LabPanel.tsx:501` | All lab machines are busy right now | — |
| `src/components/experience/chapter/LabPanel.tsx:502` | Try again in a few minutes, or use the other lab. | — |
| `src/components/experience/chapter/LabPanel.tsx:518` | Starting your lab | — |
| `src/components/experience/chapter/LabPanel.tsx:539` | The lab did not start | — |
| `src/components/experience/chapter/LabPanel.tsx:565` | ${formatLeft(secondsLeft)} left | — |
| `src/components/experience/chapter/LabPanel.tsx:577` | noopener noreferrer | — |
| `src/components/experience/chapter/LabPanel.tsx:594` | Chapter 1 live lab | — |
| `src/components/experience/chapter/LabPanel.tsx:675` | Chapter 1 live lab | — |
| `src/components/experience/chapter/Recap.tsx:11` | Where did the wait show up, and where did the SQL stay fast? | — |
| `src/components/experience/chapter/Recap.tsx:12` | What did a small share of customers fail to tell you about the pool of 40? | — |
| `src/components/experience/chapter/Recap.tsx:13` | What has to be true before an optional recommendation is allowed to slow the page? | — |
| `src/components/experience/chapter/Recap.tsx:17` | Chapter 3 lab | — |
| `src/components/experience/chapter/Recap.tsx:18` | Chapter ${chapter.next_teaser.chapter} stays in the book: ${chapter.next_teaser.text} The next lab you can run is chapter 3. A customer gives up before the card provider answers, and a second try can  | — |
| `src/components/experience/chapter/Recap.tsx:22` | Read chapter 2 in the book | — |
| `src/components/experience/chapter/RequestTimeline.tsx:8` | ${(100 * Math.max(0, seconds)) / span}% | — |
| `src/components/experience/chapter/RequestTimeline.tsx:14` | waiting for a connection | — |
| `src/components/experience/chapter/RequestTimeline.tsx:15` |  \|\| (maya.state ===  | — |
| `src/components/experience/chapter/RequestTimeline.tsx:15` |  && maya.outcome ===  | — |
| `src/components/experience/chapter/RequestTimeline.tsx:29` | Maya is browsing. Her page view starts in a moment. | — |
| `src/components/experience/chapter/RequestTimeline.tsx:32` | Maya's page took ${Math.round(maya.total * 1000)} ms: ${Math.round(maya.wait * 1000)} ms waiting for a connection, ${Math.round(maya.sql * 1000)} ms running SQL. | — |
| `src/components/experience/chapter/RequestTimeline.tsx:33` | Maya waited the full second for a connection and her page failed. | — |
| `src/components/experience/chapter/RequestTimeline.tsx:35` | Maya is waiting in line for a connection. ${Math.round((engine.t - maya.qAt) * 1000)} ms so far. | — |
| `src/components/experience/chapter/RequestTimeline.tsx:36` | Maya's page is loading. | — |
| `src/components/experience/chapter/RequestTimeline.tsx:48` | ${part.label}-${left} | — |
| `src/components/experience/chapter/RequestTimeline.tsx:58` | 300 ms objective | — |
| `src/components/experience/chapter/RequestTimeline.tsx:63` | waiting for a connection | — |
| `src/components/experience/chapter/RequestTimeline.tsx:66` | 300 ms objective | — |
| `src/components/experience/chapter/Stage.tsx:51` | border-t-2 pt-2 ${bad ? "border-[#b03a2e]" : "border-[#e6ddd2]"} | — |
| `src/components/experience/chapter/Stage.tsx:53` | text-xl tabular-nums ${bad ? "text-[#b03a2e]" : "text-[#241c18]"} | — |
| `src/components/experience/chapter/Stage.tsx:60` |  aria-label= | — |
| `src/components/experience/chapter/Stage.tsx:63` | px-3.5 py-2 text-[0.95rem] ${view === "customer" ? "bg-[#241c18] text-white" : "bg-white text-[#6f625a]"} | — |
| `src/components/experience/chapter/Stage.tsx:71` | px-3.5 py-2 text-[0.95rem] ${view === "xray" ? "bg-[#241c18] text-white" : "bg-white text-[#6f625a]"} | — |
| `src/components/experience/chapter/Stage.tsx:99` | Animated view of Baodium | — |
| `src/components/experience/chapter/Stage.tsx:102` | Product page p99 | — |
| `src/components/experience/chapter/Stage.tsx:102` | ${Math.round(stats.page)} ms | — |
| `src/components/experience/chapter/Stage.tsx:103` | Waiting for a connection p99 | — |
| `src/components/experience/chapter/Stage.tsx:103` | ${Math.round(stats.acq)} ms | — |
| `src/components/experience/chapter/Stage.tsx:104` | , stats.sql == null ?  | — |
| `src/components/experience/chapter/Stage.tsx:104` | ${Math.round(stats.sql)} ms | — |
| `src/components/experience/chapter/Stage.tsx:105` | Connections busy | — |
| `src/components/experience/chapter/Stage.tsx:105` | ${stats.busy} / ${CHAPTER1_MODEL.pool} | — |
| `src/components/experience/chapter/Stage.tsx:106` | Requests waiting | — |
| `src/components/experience/chapter/StoryPanel.tsx:11` | ) && part.endsWith( | — |
| `src/components/experience/chapter/StoryPanel.tsx:14` | ) && part.endsWith( | — |
| `src/components/experience/chapter/StoryPanel.tsx:95` | Flag is off: watch the instances | — |
| `src/components/experience/chapter/StoryPanel.tsx:95` | Turn personalization off | — |
| `src/components/experience/chapter/StoryPanel.tsx:99` | Work the pool | — |
| `src/components/experience/chapter/StoryPanel.tsx:137` | You predicted it.  | — |
| `src/components/experience/chapter/StoryPanel.tsx:138` | You predicted something else, and that's the point of looking.  | — |
| `src/components/experience/chapter/StoryPanel.tsx:147` |  aria-label= | — |
| `src/components/experience/chapter/StoryPanel.tsx:154` | Step ${itemIndex + 1} | — |
| `src/components/experience/chapter/drawStage.ts:20` | Summit binoculars 8x32 | — |
| `src/components/experience/chapter/drawStage.ts:20` | Summit binoculars | — |
| `src/components/experience/chapter/drawStage.ts:21` | $${item.price} | — |
| `src/components/experience/chapter/drawStage.ts:49` | ${weight} ${size}px system-ui, -apple-system, "Segoe UI", sans-serif | — |
| `src/components/experience/chapter/drawStage.ts:93` | , 22, 29, 15,  | — |
| `src/components/experience/chapter/drawStage.ts:94` | Tents    Packs    Kitchen    Navigation | — |
| `src/components/experience/chapter/drawStage.ts:121` | ${waitingPages} shoppers' pages are stuck loading | — |
| `src/components/experience/chapter/drawStage.ts:121` | Pages load quickly | — |
| `src/components/experience/chapter/drawStage.ts:164` | Maya · ${Math.round(request.total * 1000)} ms | — |
| `src/components/experience/chapter/drawStage.ts:165` | Maya · ${Math.round(age * 1000)} ms… | ellipsis |
| `src/components/experience/chapter/drawStage.ts:238` | Product Page | — |
| `src/components/experience/chapter/drawStage.ts:238` | flag ${exposure}% · ${CHAPTER1_MODEL.ppInstances} instances | — |
| `src/components/experience/chapter/drawStage.ts:239` | fast, no pool | — |
| `src/components/experience/chapter/drawStage.ts:244` | Recommendation Service | — |
| `src/components/experience/chapter/drawStage.ts:245` | pool: ${CHAPTER1_MODEL.pool} database connections | — |
| `src/components/experience/chapter/drawStage.ts:259` | waiting for a connection | — |
| `src/components/experience/chapter/drawStage.ts:273` | +${waiting - 180} | — |
| `src/components/experience/chapter/drawStage.ts:274` | no one waiting | — |
| `src/components/experience/chapter/drawStage.ts:289` | shared with Checkout | — |
| `src/components/experience/chapter/drawStage.ts:290` | Home page + checkout also borrow from this pool | — |
| `src/components/experience/chapter/drawStage.ts:323` | ${seen} of 8 Product Page instances have seen the flag change · ${Math.round(engine.t - engine.flagOffAt)} s since you flipped it | — |
| `src/components/experience/chapter/drawStage.ts:353` | = (request.hold - request.sql) / 2 && heldFor | — |
| `src/components/experience/short/ShortLabExperience.tsx:20` | ) return value === true ?  | — |
| `src/components/experience/short/ShortLabExperience.tsx:25` | ${Number(value).toFixed(digits)} ${control.unit} | — |
| `src/components/experience/short/ShortLabExperience.tsx:35` | Unknown lab ${slug} | — |
| `src/components/experience/short/ShortLabExperience.tsx:111` | lab-title mt-2 max-w-[16em] text-[clamp(2.05rem,3.4vw,2.9rem)] leading-[1.22] tracking-[-0.02em] text-[color:var(--exp-fg)] | — |
| `src/components/experience/short/ShortLabExperience.tsx:122` | short-lab-mode-${lab.slug} | — |
| `src/components/experience/short/ShortLabExperience.tsx:129` | In Guided, you finish the current step before the next one opens. | — |
| `src/components/experience/short/ShortLabExperience.tsx:134` | In Practice, the controls stay open after you have seen the incident once. | — |
| `src/components/experience/short/ShortLabExperience.tsx:139` | Challenge starts mid-incident. The prompt does not name the fix. A pass comes from the numbers. | — |
| `src/components/experience/short/ShortLabExperience.tsx:149` | exp-panel !p-0 overflow-hidden | — |
| `src/components/experience/short/ShortLabExperience.tsx:157` | exp-btn exp-btn-primary !min-h-9 | — |
| `src/components/experience/short/ShortLabExperience.tsx:163` | exp-btn exp-btn-primary !min-h-9 | — |
| `src/components/experience/short/ShortLabExperience.tsx:169` | exp-btn exp-btn-ghost !min-h-9 | — |
| `src/components/experience/short/ShortLabExperience.tsx:202` | This run meets the objective. | — |
| `src/components/experience/short/ShortLabExperience.tsx:202` | This run has not met the objective yet. | — |
| `src/components/experience/short/ShortLabExperience.tsx:213` | Your objective | — |
| `src/components/experience/short/ShortLabExperience.tsx:217` | Situation and terms | — |
| `src/components/experience/short/ShortLabExperience.tsx:270` | exp-btn exp-btn-primary mt-4 !min-h-10 | — |
| `src/components/experience/short/ShortLabExperience.tsx:281` | Something to keep in mind | — |
| `src/components/experience/short/ShortLabExperience.tsx:283` | exp-btn exp-btn-ghost mt-4 !min-h-10 | — |
| `src/components/experience/short/ShortLabExperience.tsx:289` |  aria-label= | — |
| `src/components/experience/short/ShortLabExperience.tsx:290` | Live metrics | — |
| `src/components/experience/short/ShortLabExperience.tsx:305` |  ${metric.unit} | — |
| `src/components/experience/short/ShortLabExperience.tsx:313` | What each metric means | — |
| `src/components/experience/short/ShortLabExperience.tsx:316` | explain-${metric.id} | — |
| `src/components/experience/short/ShortLabExperience.tsx:327` | Adjust your settings | — |
| `src/components/experience/short/ShortLabExperience.tsx:328` | mt-3 ${mode === "guided" ? "space-y-4" : "space-y-5"} | — |
| `src/components/experience/short/ShortLabExperience.tsx:335` | ${lab.slug}-${control.id} | — |
| `src/components/experience/short/ShortLabExperience.tsx:350` | ${lab.slug}-${control.id} | — |
| `src/components/experience/short/ShortLabExperience.tsx:363` | ${lab.slug}-${control.id} | — |
| `src/components/experience/short/ShortLabExperience.tsx:368` | exp-btn exp-btn-ghost mt-2 !min-h-9 disabled:opacity-40 | — |
| `src/components/experience/short/ShortLabExperience.tsx:374` | ${lab.slug}-${control.id} | — |
| `src/components/experience/short/ShortLabExperience.tsx:387` | border-[color:var(--exp-fg)] text-[color:var(--exp-fg)] | — |
| `src/components/experience/short/ShortLabExperience.tsx:388` | border-[color:var(--exp-line)] text-[color:var(--exp-muted)] | — |
| `src/components/experience/short/ShortLabExperience.tsx:405` | Something to keep in mind | — |
| `src/components/experience/short/ShortLabExperience.tsx:411` | /system-design/${lab.slug} | — |
| `src/components/experience/short/ShortSeriesChart.tsx:57` | exp-panel !p-0 overflow-hidden | — |
| `src/components/experience/short/ShortSeriesChart.tsx:66` | ${item.label} ${(latest[item.key] ?? 0).toFixed(item.key.endsWith("Pct") ? 0 : 1)} | — |
| `src/components/experience/short/ShortSeriesChart.tsx:76` | 0 0 ${w} ${h} | — |
| `src/components/experience/short/ShortSeriesChart.tsx:80` | ${gid}-${tick} | — |
| `src/components/experience/short/ShortSeriesChart.tsx:97` | ui-monospace, SFMono-Regular, Menlo, monospace | — |
| `src/components/experience/short/ShortSeriesChart.tsx:120` | ui-monospace, SFMono-Regular, Menlo, monospace | — |
| `src/components/hero/HeroScene.tsx:119` | flex w-full flex-col gap-8 lg:ml-[max(2.5rem,calc((100vw-84rem)/2))] lg:mr-[max(1.5rem,calc((100vw-84rem)/2))] lg:max-w-[84rem] lg:flex-row lg:items-end lg:justify-between lg:gap-10 | — |
| `src/components/hero/HeroScene.tsx:133` | block text-[clamp(2rem,min(6.4vw,8vh),5.5rem)] font-semibold leading-[0.9] tracking-[-0.055em] text-cream | — |
| `src/components/hero/HeroScene.tsx:144` | mt-4 max-w-[28rem] text-[clamp(0.95rem,min(1.45vw,2.4vh),1.18rem)] leading-relaxed text-cream/90 lg:mt-6 | — |
| `src/components/hero/HeroScene.tsx:161` | Read the book for free | — |
| `src/components/hero/HeroScene.tsx:183` | object-[72%_0%] lg:object-[88%_38%] | — |
| `src/components/hero/HeroScene.tsx:189` | absolute inset-0 h-full w-full object-cover ${position} | — |
| `src/components/hero/HeroScene.tsx:196` | Adewale Obadimu | — |
| `src/components/hero/HeroScene.tsx:205` | Adewale Obadimu | — |
| `src/components/hero/HeroScene.tsx:208` | (min-width: 1024px) 92vw, 100vw | — |
| `src/components/hero/HeroScene.tsx:209` | object-cover ${position} | — |
| `src/components/hero/KineticRoles.tsx:25` | rgb(${mix.join(",")}) | — |
| `src/components/hero/KineticRoles.tsx:48` | ${(Math.max(active, 0) * 100) / roles.length + 100 / roles.length / 2}% | — |
| `src/components/hero/KineticRoles.tsx:52` | h-2 w-2 rounded-full bg-cinnabar shadow-[0_0_0_5px_rgba(173,79,54,0.18)] | — |
| `src/components/hero/KineticRoles.tsx:57` | ${role.word}. | — |
| `src/components/hero/KineticRoles.tsx:69` | w-6 shrink-0 font-mono text-[0.68rem] tracking-[0.1em] transition-colors duration-300 md:w-8 md:text-xs ${isActive ? "text-amber" : "text-cream/88 group-hover/role:text-cream"} | — |
| `src/components/hero/KineticRoles.tsx:74` | block pb-[0.08em] text-[clamp(1.7rem,min(5.1vw,6.6vh),4.85rem)] font-semibold leading-[1.02] tracking-[-0.05em] [filter:none] | — |
| `src/components/hero/KineticRoles.tsx:110` | color 0.28s ease ${isActive ? (letters.length - 1 - k) * 0.018 : 0}s | — |
| `src/components/hero/LivePathSection.tsx:32` | A request enters the product page. | — |
| `src/components/hero/LivePathSection.tsx:39` | The product page calls Recommendation. | — |
| `src/components/hero/LivePathSection.tsx:46` | Recommendation borrows from the shared 40-connection pool. | — |
| `src/components/hero/LivePathSection.tsx:53` | The pool fills. Callers wait on acquire. | — |
| `src/components/hero/LivePathSection.tsx:60` | The database holds connections. Tail latency climbs. | — |
| `src/components/hero/LivePathSection.tsx:67` | Dial back exposure and wait time falls. | — |
| `src/components/hero/LivePathSection.tsx:103` | mt-4 font-serif text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.05] tracking-[-0.035em] text-ink | — |
| `src/components/hero/LivePathSection.tsx:163` | rgba(222,162,124,0.85) | — |
| `src/components/hero/LivePathSection.tsx:165` | rgba(245,239,229,0.22) | — |
| `src/components/hero/LivePathSection.tsx:166` | rgba(245,239,229,0.1) | — |
| `src/components/hero/LivePathSection.tsx:168` | rgba(173,79,54,0.28) | — |
| `src/components/hero/LivePathSection.tsx:169` | rgba(245,239,229,0.04) | — |
| `src/components/hero/LivePathSection.tsx:192` | ${phase.pool}/40 | — |
| `src/components/hero/LivePathSection.tsx:194` | Acquire wait | — |
| `src/components/hero/LivePathSection.tsx:195` | ${phase.waitMs} ms | — |
| `src/components/hero/LivePathSection.tsx:198` | ${phase.p99} ms | — |
| `src/components/hero/LivePathSection.tsx:204` | ${(phase.pool / 40) * 100}% | — |
| `src/components/hero/SignatureTrace.tsx:32` | M${geo.sx.toFixed(1)} ${geo.sy.toFixed(1)} H${xa.toFixed(1)} V${(target.y + r).toFixed(1)} L${(xa - Math.abs(r)).toFixed(1)} ${target.y.toFixed(1)} H${xe.toFixed(1)} | — |
| `src/components/hero/SignatureTrace.tsx:53` | (min-width: 1024px) | — |
| `src/components/hero/SignatureTrace.tsx:74` | [data-hero-line] | — |
| `src/components/hero/SignatureTrace.tsx:109` | 0 0 ${geo.w} ${geo.h} | — |
| `src/components/hero/SignatureTrace.tsx:114` |  stopOpacity= | — |
| `src/components/hero/SignatureTrace.tsx:115` |  stopOpacity= | — |
| `src/components/hero/SignatureTrace.tsx:121` | url(#sig-stroke) | — |
| `src/components/labs/CodingRoadmap.tsx:39` | All exercises | — |
| `src/components/labs/CodingRoadmap.tsx:45` | ${problem.title} ${problem.category} | — |
| `src/components/labs/CodingRoadmap.tsx:49` | All exercises | — |
| `src/components/labs/CodingRoadmap.tsx:65` | Coding exercises completed | — |
| `src/components/labs/CodingRoadmap.tsx:71` | /sre-labs/coding/${next.id}?lang=${language} | — |
| `src/components/labs/CodingRoadmap.tsx:74` | Review an exercise | — |
| `src/components/labs/CodingRoadmap.tsx:75` | Continue practice | — |
| `src/components/labs/CodingRoadmap.tsx:79` |  aria-label= | — |
| `src/components/labs/CodingRoadmap.tsx:127` | Logs, retries, deployment… | ellipsis |
| `src/components/labs/CodingRoadmap.tsx:148` | All exercises | — |
| `src/components/labs/CodingRoadmap.tsx:157` | ${filtered.length} of ${problems.length} exercises match. | — |
| `src/components/labs/CodingRoadmap.tsx:161` | No matching exercises | — |
| `src/components/labs/CodingRoadmap.tsx:167` | All exercises | — |
| `src/components/labs/CodingRoadmap.tsx:201` | /sre-labs/coding/${problem.id}?lang=${language} | — |
| `src/components/labs/CodingRoadmap.tsx:203` | coding-status ${passedIn(problem.id) ? "passed" : ""} | — |
| `src/components/labs/CodingRoadmap.tsx:206` | Full suite passed | — |
| `src/components/labs/CodingWorkspace.tsx:44` | Loading editor… | ellipsis |
| `src/components/labs/CodingWorkspace.tsx:122` |  \|\| value ===  | — |
| `src/components/labs/CodingWorkspace.tsx:122` |  \|\| value ===  | — |
| `src/components/labs/CodingWorkspace.tsx:136` | ) setLayout( | — |
| `src/components/labs/CodingWorkspace.tsx:139` | ) document.body.style.overflow =  | — |
| `src/components/labs/CodingWorkspace.tsx:206` | Execution failed. Please retry. | — |
| `src/components/labs/CodingWorkspace.tsx:217` |  : language ===  | — |
| `src/components/labs/CodingWorkspace.tsx:222` | ${problem.id}.${extension} | — |
| `src/components/labs/CodingWorkspace.tsx:237` | Go solution editor | — |
| `src/components/labs/CodingWorkspace.tsx:239` | TypeScript solution editor | — |
| `src/components/labs/CodingWorkspace.tsx:240` | Python solution editor | — |
| `src/components/labs/CodingWorkspace.tsx:242` |  : language ===  | — |
| `src/components/labs/CodingWorkspace.tsx:255` | The examples pass. Run all checks to mark this exercise passed. | — |
| `src/components/labs/CodingWorkspace.tsx:257` | ${firstMiss.title} does not match yet. ${failureCoach(problem, firstMiss)} | — |
| `src/components/labs/CodingWorkspace.tsx:265` |  aria-label= | — |
| `src/components/labs/CodingWorkspace.tsx:279` | Expand editor | — |
| `src/components/labs/CodingWorkspace.tsx:290` | Exit full screen | — |
| `src/components/labs/CodingWorkspace.tsx:299` | In production | — |
| `src/components/labs/CodingWorkspace.tsx:302` | What it must return | — |
| `src/components/labs/CodingWorkspace.tsx:377` | Reference solution | — |
| `src/components/labs/CodingWorkspace.tsx:384` | The reference is written in Python. | — |
| `src/components/labs/CodingWorkspace.tsx:390` | The reference solution opens after the last hint. | — |
| `src/components/labs/CodingWorkspace.tsx:395` | A question to take further | — |
| `src/components/labs/CodingWorkspace.tsx:405` | Practice language | — |
| `src/components/labs/CodingWorkspace.tsx:480` |  aria-label= | — |
| `src/components/labs/CodingWorkspace.tsx:481` | Replace this saved draft with the starter? | — |
| `src/components/labs/CodingWorkspace.tsx:498` |  aria-label= | — |
| `src/components/labs/CodingWorkspace.tsx:548` | Loading Python. The first run downloads a cached runtime. | — |
| `src/components/labs/CodingWorkspace.tsx:550` | Loading Go. The first run downloads a cached runtime. | — |
| `src/components/labs/CodingWorkspace.tsx:551` | Checking TypeScript in this browser. | — |
| `src/components/labs/CodingWorkspace.tsx:578` |  · Full suite passed | — |
| `src/components/labs/CodingWorkspace.tsx:614` | Program output | — |
| `src/components/labs/CodingWorkspace.tsx:629` | /sre-labs/coding/${next.id}?lang=${language} | — |
| `src/components/labs/LabsShell.tsx:14` | labs-root${wide ? " labs-ide-shell" : " pt-[5.5rem]"} | — |
| `src/components/labs/LabsShell.tsx:16` |  className={wide ?  | — |
| `src/components/labs/ProductShowcase.tsx:26` | Arbequina olive oil | — |
| `src/components/labs/ProductShowcase.tsx:27` | Flaky sea salt | — |
| `src/components/labs/ProductShowcase.tsx:49` | We couldn’t take payment for this order. Reference chk_7f3a2c. | — |
| `src/components/labs/ProductShowcase.tsx:62` | ✦ Northlight | deco-glyph |
| `src/components/labs/ProductShowcase.tsx:85` | Sign in to Porch | — |
| `src/components/labs/ProductShowcase.tsx:86` | Ravenswood, Chicago | — |
| `src/components/labs/ProductShowcase.tsx:87` | Your session ended. Sign in again. | — |
| `src/components/labs/ProductShowcase.tsx:88` | theo.park@fastmail.com | — |
| `src/components/labs/ProductShowcase.tsx:89` | •••••••••••• | — |
| `src/components/labs/ProductShowcase.tsx:113` | /sre-labs/${id}/${next.id} | — |
| `src/components/labs/ProductShowcase.tsx:122` | ${def.name} incidents | — |
| `src/components/labs/ProductShowcase.tsx:125` | /sre-labs/${id}/${item.id} | — |
| `src/components/labs/ProductShowcase.tsx:141` | /sre-labs/${id}/${next.id} | — |
| `src/components/labs/ProductShowcase.tsx:142` | Open ${def.name} again | — |
| `src/components/labs/ProductShowcase.tsx:142` | Continue in ${def.name} | — |
| `src/components/labs/ProductShowcase.tsx:142` | Open ${def.name} | — |
| `src/components/labs/PythonEditor.tsx:31` | Go solution editor | — |
| `src/components/labs/PythonEditor.tsx:33` | TypeScript solution editor | — |
| `src/components/labs/PythonEditor.tsx:34` | Python solution editor | — |
| `src/components/learning/ChapterPlate.tsx:19` | chapter-plate relative overflow-hidden ${className} | — |
| `src/components/learning/FlowServiceNode.tsx:64` |  position={Position.Left} id= | — |
| `src/components/learning/FlowServiceNode.tsx:67` |  position={Position.Top} id= | — |
| `src/components/learning/FlowServiceNode.tsx:69` |  aria-hidden= | — |
| `src/components/learning/FlowServiceNode.tsx:77` |  aria-hidden= | — |
| `src/components/learning/FlowServiceNode.tsx:78` | ${meter * 100}% | — |
| `src/components/learning/FlowServiceNode.tsx:82` |  aria-hidden= | — |
| `src/components/learning/FlowServiceNode.tsx:90` |  position={Position.Right} id= | — |
| `src/components/learning/FlowServiceNode.tsx:93` |  position={Position.Bottom} id= | — |
| `src/components/learning/FlowServiceNode.tsx:176` | ${edge.id}\|${data?.flow ?? ""}\|${data?.label ?? ""}\|${edge.style?.stroke ?? ""} | — |
| `src/components/learning/FlowServiceNode.tsx:187` | ${node.id}\|${node.position.x}\|${node.position.y}\|${node.data.tone}\|${node.data.detail}\|${node.data.meter ?? ""}\|${node.data.selected ? 1 : 0}\|${node.data.target ?? ""}\|${node.data.sourceRight ? 1 : 0} | — |
| `src/components/learning/FlowServiceNode.tsx:266` | translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.zoom}) | — |
| `src/components/learning/LabPathChrome.tsx:20` | exp-btn exp-btn-ghost !min-h-9 !px-3 text-sm | — |
| `src/components/learning/LabPathChrome.tsx:26` | Chapter ${chapter.number} · ${chapter.shortTitle} | — |
| `src/components/learning/LearningShell.tsx:15` | Practical System Design | — |
| `src/components/learning/LearningShell.tsx:28` | ${kicker}. ${title} | — |
| `src/components/learning/LearningWorkbench.tsx:14` | Lab workspace | — |
| `src/components/learning/LearningWorkbench.tsx:42` | learn-workbench mt-8 ${className} | — |
| `src/components/learning/LearningWorkbench.tsx:52` | Exit full screen | — |
| `src/components/learning/LessonCraft.tsx:20` | Lesson ${index} of ${total} | — |
| `src/components/learning/LessonCraft.tsx:21` | ${minutes} min | — |
| `src/components/learning/LessonCraft.tsx:29` | By the end of this lesson | — |
| `src/components/learning/LessonCraft.tsx:94` | Key takeaways | — |
| `src/components/learning/LessonSteps.tsx:36` |  lesson-steps-collapsed | — |
| `src/components/learning/LessonSteps.tsx:49` |  · ${beat.title} | — |
| `src/components/learning/LessonSteps.tsx:58` | ${beat.title}-${index} | — |
| `src/components/learning/LessonSteps.tsx:87` | ${item.title}-${itemIndex} | — |
| `src/components/learning/LessonSteps.tsx:91` | ${item.title}, step ${itemIndex + 1} | — |
| `src/components/learning/RequestEdge.tsx:55` |  \|\| flow ===  | — |
| `src/components/learning/RequestEdge.tsx:56` | arch-port-${id.replace(/[^a-zA-Z0-9_-]/g, "")} | — |
| `src/components/learning/RequestEdge.tsx:70` |  stroke={color} strokeWidth= | — |
| `src/components/learning/RequestEdge.tsx:85` | url(#${markerId}) | — |
| `src/components/learning/RequestEdge.tsx:88` |  \|\| flow ===  | — |
| `src/components/learning/RequestEdge.tsx:116` | translate(${x}, ${y}) | — |
| `src/components/learning/RequestEdge.tsx:118` |  dominantBaseline= | — |
| `src/components/learning/RequestEdge.tsx:142` | ${path}\|${dur} | — |
| `src/components/learning/RequestEdge.tsx:157` | } data-strain={slow ?  | — |
| `src/components/learning/ReturnToReading.tsx:18` | Return to chapter section | — |
| `src/components/learning/ReturnToReading.tsx:19` | Return to chapter | — |
| `src/components/learning/ReturnToReading.tsx:22` | border-b border-[color:var(--learn-line,var(--exp-line))] bg-[color:var(--exp-panel)] | — |
| `src/components/learning/ReturnToReading.tsx:28` |  aria-hidden= | — |
| `src/components/learning/ServiceMark.tsx:50` | product page | — |
| `src/components/learning/ServiceMark.tsx:185` | M12.2 8.2a5.2 5.2 0 0 1 0 7.6 | — |
| `src/components/learning/ServiceMark.tsx:186` | M15.1 5.6a8.4 8.4 0 0 1 0 12.8 | — |
| `src/components/learning/ServiceMark.tsx:192` | M4.2 6.2h2.3l1.8 8.6h9.4 | — |
| `src/components/learning/ServiceMark.tsx:193` | M8.4 8.2h11l-1.5 4.8H9.2 | — |
| `src/components/learning/ServiceMark.tsx:202` | M8.5 10.6V8a3.5 3.5 0 0 1 7 0v2.6 | — |
| `src/components/learning/ServiceMark.tsx:210` | M3.8 10.1h16.4 | — |
| `src/components/learning/ServiceMark.tsx:218` | M5.8 7v9.6c0 1.35 2.75 2.45 6.2 2.45s6.2-1.1 6.2-2.45V7 | — |
| `src/components/learning/ServiceMark.tsx:219` | M5.8 12c0 1.35 2.75 2.45 6.2 2.45s6.2-1.1 6.2-2.45 | — |
| `src/components/learning/ServiceMark.tsx:226` | M7.2 18.4v-.3a4.8 4.8 0 0 1 9.6 0v.3 | — |
| `src/components/learning/ServiceMark.tsx:255` | M8.7 13.7 10.6 9.1 | — |
| `src/components/learning/ServiceMark.tsx:256` | M15.3 13.7 13.4 9.1 | — |
| `src/components/learning/ServiceMark.tsx:271` | M9.2 5.4c-2.1.2-2.8 1.5-2.8 3.1v1.2c0 .9-.5 1.4-1.4 1.6.9.2 1.4.8 1.4 1.6v1.2c0 1.6.7 2.9 2.8 3.1 | — |
| `src/components/learning/ServiceMark.tsx:272` | M14.8 5.4c2.1.2 2.8 1.5 2.8 3.1v1.2c0 .9.5 1.4 1.4 1.6-.9.2-1.4.8-1.4 1.6v1.2c0 1.6-.7 2.9-2.8 3.1 | — |
| `src/components/learning/ServiceMark.tsx:280` | M4.6 17.6v-.2a3.4 3.4 0 0 1 6.8 0 | — |
| `src/components/learning/ServiceMark.tsx:281` | M12.6 17.6v-.2a3.4 3.4 0 0 1 6.8 0 | — |
| `src/components/learning/ServiceMark.tsx:289` | M15.2 9.4 18.6 12l-3.4 2.6 | — |
| `src/components/learning/ServiceMark.tsx:295` | M6 18.5V9.2L12 5.2l6 4v9.3 | — |
| `src/components/learning/ServiceMark.tsx:296` | M10 18.5v-4.2h4v4.2 | — |
| `src/components/learning/ServiceMark.tsx:302` | M12 3.6 19 6.2v5.4c0 4.2-2.8 7.2-7 8.8-4.2-1.6-7-4.6-7-8.8V6.2L12 3.6z | — |
| `src/components/learning/ServiceMark.tsx:303` | M9.2 12.1 11.1 14l3.8-4.2 | — |
| `src/components/learning/ServiceMark.tsx:312` | M8.6 16.6h4.4 | — |
| `src/components/learning/ServiceMark.tsx:318` | M4.8 11.2h14.4v6.2a1.6 1.6 0 0 1-1.6 1.6H6.4a1.6 1.6 0 0 1-1.6-1.6v-6.2z | — |
| `src/components/learning/ServiceMark.tsx:319` | M12 14.2V5.2 | — |
| `src/components/learning/ServiceMark.tsx:320` | M9.1 7.8 12 4.8l2.9 3 | — |
| `src/components/learning/ServiceMark.tsx:326` | M6.4 16.4h11.2 | — |
| `src/components/learning/ServiceMark.tsx:327` | M7.2 16.2V11a4.8 4.8 0 0 1 9.6 0v5.2 | — |
| `src/components/learning/ServiceMark.tsx:328` | M10.2 16.6a1.8 1.8 0 0 0 3.6 0 | — |
| `src/components/learning/ServiceMark.tsx:334` | M4.6 9.2 9.2 7l4.6 2.2-4.6 2.2-4.6-2.2z | — |
| `src/components/learning/ServiceMark.tsx:335` | M4.6 9.2v5.2l4.6 2.2v-5.2 | — |
| `src/components/learning/ServiceMark.tsx:336` | M13.8 9.2v5.2 | — |
| `src/components/learning/ServiceMark.tsx:337` | M12.2 14.6 16.6 12.4l4.4 2.2-4.4 2.2-4.4-2.2z | — |
| `src/components/learning/ServiceMark.tsx:338` | M12.2 14.6v4.6l4.4 2.2 | — |
| `src/components/learning/ServiceMark.tsx:339` | M21 14.6v4.6 | — |
| `src/components/learning/ServiceMark.tsx:355` | M7.6 12.2h6.4 | — |
| `src/components/learning/ServiceMark.tsx:362` | M6.2 9.2h11.6 | — |
| `src/components/learning/ServiceMark.tsx:363` | M6.2 14.6h11.6 | — |
| `src/components/learning/ServiceMark.tsx:374` | M5.8 7.2v9.2c0 1.3 2.75 2.4 6.2 2.4s6.2-1.1 6.2-2.4v-9.2 | — |
| `src/components/learning/ServiceMark.tsx:381` | M4.9 8v6c0 .8 1.45 1.45 3.3 1.45s3.3-.65 3.3-1.45V8 | — |
| `src/components/learning/ServiceMark.tsx:383` | M12.5 11.2v6c0 .8 1.45 1.45 3.3 1.45s3.3-.65 3.3-1.45v-6 | — |
| `src/components/learning/ServiceMark.tsx:390` | M5.5 10.5h9.5 | — |
| `src/components/learning/ServiceMark.tsx:391` | M5.5 14.5h13 | — |
| `src/components/learning/ServiceMark.tsx:401` | M4.8 15.2h14.4 | — |
| `src/components/learning/ServiceMark.tsx:402` | M6.6 15.2v2.4 | — |
| `src/components/learning/ServiceMark.tsx:403` | M17.4 15.2v2.4 | — |
| `src/components/learning/ServiceMark.tsx:409` | M12 20.4s5.6-4.8 5.6-8.6a5.6 5.6 0 1 0-11.2 0c0 3.8 5.6 8.6 5.6 8.6z | — |
| `src/components/motion/AmbientField.tsx:11` | rgba(222,162,124,0.85) | — |
| `src/components/motion/AmbientField.tsx:12` | rgba(173,79,54,0.28) | — |
| `src/components/motion/AmbientField.tsx:15` | rgba(94,168,168,0.9) | — |
| `src/components/motion/AmbientField.tsx:16` | rgba(58,120,128,0.32) | — |
| `src/components/motion/AmbientField.tsx:19` | rgba(148,168,196,0.9) | — |
| `src/components/motion/AmbientField.tsx:20` | rgba(90,112,148,0.3) | — |
| `src/components/motion/AmbientField.tsx:23` | rgba(150,168,110,0.88) | — |
| `src/components/motion/AmbientField.tsx:24` | rgba(100,120,72,0.28) | — |
| `src/components/motion/AmbientField.tsx:51` | pointer-events-none absolute inset-0 overflow-hidden ${className} | — |
| `src/components/motion/AmbientField.tsx:56` | xMidYMid slice | — |
| `src/components/motion/Reveal.tsx:26` | 0px 0px 12% 0px | — |
| `src/components/motion/Reveal.tsx:41` | font-serif font-normal italic text-flame | — |
| `src/components/motion/Reveal.tsx:60` | 0px 0px -8% 0px | — |
| `src/components/motion/Reveal.tsx:64` | ${word}-${index} | — |
| `src/components/motion/Reveal.tsx:65` | )) ? `${accentClassName} pr-[0.06em]` :  | — |
| `src/components/motion/useTilt.ts:20` | ${(x * 100).toFixed(2)}% | — |
| `src/components/motion/useTilt.ts:21` | ${(y * 100).toFixed(2)}% | — |
| `src/components/play/CacheRouletteGame.tsx:68` | ${unavailable} | — |
| `src/components/play/CacheRouletteGame.tsx:135` | The key has missed. Count catalog reads against the reader count. | — |
| `src/components/play/CacheRouletteGame.tsx:178` | ${typeof window !== "undefined" ? window.location.origin : "https://baodium.com"}/play/cache-roulette | — |
| `src/components/play/CacheRouletteGame.tsx:179` | Cache Roulette on Baodium. ${result.takeaway} ${url} | — |
| `src/components/play/CacheRouletteGame.tsx:181` | Cache Roulette · Baodium | — |
| `src/components/play/CacheRouletteGame.tsx:186` | Shared loader | — |
| `src/components/play/CacheRouletteGame.tsx:186` | Source permits | — |
| `src/components/play/CacheRouletteGame.tsx:189` | A fresh entry returns from cache without calling Catalog. A miss shares one loader, and that loader needs a source permit before it may read Catalog. | — |
| `src/components/play/CacheRouletteGame.tsx:197` | Can one catalog read fill a missed product-metadata key? | — |
| `src/components/play/CacheRouletteGame.tsx:198` | Hold Catalog to one read for the miss, with unavailable responses at zero, for the full ${CACHE_DURATION_S}-second run. | — |
| `src/components/play/CacheRouletteGame.tsx:200` |  \|\| phase ===  | — |
| `src/components/play/CacheRouletteGame.tsx:202` | Cache Roulette | — |
| `src/components/play/CacheRouletteGame.tsx:209` | Compare catalog reads with the reader count, then share one loader and keep the source permit. | — |
| `src/components/play/CacheRouletteGame.tsx:211` | Turn the shared loader off once and watch Catalog see every reader on the miss. | — |
| `src/components/play/CacheRouletteGame.tsx:212` | Either each reader is still loading alone, or the source-read permit is missing. | — |
| `src/components/play/CacheRouletteGame.tsx:218` | Cache Roulette | — |
| `src/components/play/CacheRouletteGame.tsx:255` | Start on the miss, share one loader, and keep the source-read permit available. | — |
| `src/components/play/CacheRouletteGame.tsx:256` | Start with each reader loading alone. Then share one loader and watch Catalog fall to a single read for the miss. | — |
| `src/components/play/CacheRouletteGame.tsx:266` | Paused · ${snap.t.toFixed(1)}s${snap.stampeded ? " · stampede" : ""} | — |
| `src/components/play/CacheRouletteGame.tsx:267` | ${snap.t.toFixed(1)}s${snap.stampeded ? " · stampede" : ""} | — |
| `src/components/play/CacheRouletteGame.tsx:287` | Adjust your settings | — |
| `src/components/play/CacheRouletteGame.tsx:291` | Readers on this key | — |
| `src/components/play/CacheRouletteGame.tsx:292` | How many requests miss product-metadata:v1 together. | — |
| `src/components/play/CacheRouletteGame.tsx:293` | How many requests miss product-metadata:v1 together. Without a shared loader, each one calls Catalog. | — |
| `src/components/play/CacheRouletteGame.tsx:310` | mt-1 size-4 accent-[var(--drill-signal,#1b6b62)] | — |
| `src/components/play/CacheRouletteGame.tsx:315` | Entry is fresh | — |
| `src/components/play/CacheRouletteGame.tsx:325` | mt-1 size-4 accent-[var(--drill-signal,#1b6b62)] | — |
| `src/components/play/CacheRouletteGame.tsx:332` | Share one loader | — |
| `src/components/play/CacheRouletteGame.tsx:342` | mt-1 size-4 accent-[var(--drill-signal,#1b6b62)] | — |
| `src/components/play/CacheRouletteGame.tsx:347` | Source permit | — |
| `src/components/play/CacheRouletteGame.tsx:357` | mt-1 size-4 accent-[var(--drill-signal,#1b6b62)] | — |
| `src/components/play/CacheRouletteGame.tsx:441` | Metric definitions | — |
| `src/components/play/CacheRouletteGame.tsx:447` | What it means | — |
| `src/components/play/CacheRouletteGame.tsx:452` | Catalog reads | — |
| `src/components/play/CacheRouletteGame.tsx:454` | fetch_metadata calls this miss produces. | — |
| `src/components/play/CacheRouletteGame.tsx:459` | Readers who got source_read_limit. | — |
| `src/components/play/CacheRouletteGame.tsx:464` | How long a fresh product-metadata entry is kept. | — |
| `src/components/play/CacheRouletteGame.tsx:469` | Requests on this one key. | — |
| `src/components/play/CacheRouletteGame.tsx:477` | Catalog reads | — |
| `src/components/play/CacheRouletteGame.tsx:478` | fetch_metadata calls this missed key produces. The pass is one. | — |
| `src/components/play/CacheRouletteGame.tsx:481` | ${n.toFixed(0)} | — |
| `src/components/play/CacheRouletteGame.tsx:487` | Readers who got source_read_limit because the permit was missing. | — |
| `src/components/play/CacheRouletteGame.tsx:490` | ${n.toFixed(0)} | — |
| `src/components/play/CacheRouletteGame.tsx:496` | How long a fresh product-metadata entry is kept. This drill is the miss. | — |
| `src/components/play/CacheRouletteGame.tsx:499` | ${n.toFixed(0)} s | — |
| `src/components/play/CacheRouletteGame.tsx:505` | Requests on product-metadata:v1. | — |
| `src/components/play/CacheRouletteGame.tsx:508` | ${n.toFixed(0)} | — |
| `src/components/play/CacheRouletteGame.tsx:514` |  \|\| phase ===  | — |
| `src/components/play/CascadeGame.tsx:59` | Still running | — |
| `src/components/play/CascadeGame.tsx:60` |  : orphan ?  | — |
| `src/components/play/CascadeGame.tsx:67` | Inside the time left | — |
| `src/components/play/CascadeGame.tsx:67` | Past the time left | — |
| `src/components/play/CascadeGame.tsx:68` |  : callerOk ?  | — |
| `src/components/play/CascadeGame.tsx:135` | The provider is slower than the time checkout has left. | — |
| `src/components/play/CascadeGame.tsx:178` | ${typeof window !== "undefined" ? window.location.origin : "https://baodium.com"}/play/cascade | — |
| `src/components/play/CascadeGame.tsx:179` | Cascade on Baodium. ${result.takeaway} ${url} | — |
| `src/components/play/CascadeGame.tsx:181` | Cascade · Baodium | — |
| `src/components/play/CascadeGame.tsx:187` | Outbound permits | — |
| `src/components/play/CascadeGame.tsx:187` | Fraud provider | — |
| `src/components/play/CascadeGame.tsx:190` | evaluate_risk receives the child deadline and request.cancellation. The provider stops when checkout is out of time. | — |
| `src/components/play/CascadeGame.tsx:195` | Can you stop the fraud provider when checkout is out of time? | — |
| `src/components/play/CascadeGame.tsx:196` | Over ${CASCADE_DURATION_S} seconds, leftover provider work stays at 0 ms and checkout returns inside the time it had left. | — |
| `src/components/play/CascadeGame.tsx:198` |  \|\| phase ===  | — |
| `src/components/play/CascadeGame.tsx:207` | Run it again without cancellation and watch leftover provider work continue after checkout returns. | — |
| `src/components/play/CascadeGame.tsx:208` | Read which line failed. Cancellation stops a call that already started. Refusing the outbound permit never starts the call. | — |
| `src/components/play/CascadeGame.tsx:240` | Start from a provider that outlasts checkout. Pass cancellation and keep the outbound permit, then refuse the permit once and compare the deferred path. | — |
| `src/components/play/CascadeGame.tsx:250` | Paused · ${snap.t.toFixed(1)}s | — |
| `src/components/play/CascadeGame.tsx:251` | ${snap.t.toFixed(1)}s | — |
| `src/components/play/CascadeGame.tsx:253` | Provider stopped | — |
| `src/components/play/CascadeGame.tsx:254` | Provider still running | — |
| `src/components/play/CascadeGame.tsx:281` | Adjust your settings | — |
| `src/components/play/CascadeGame.tsx:285` | Provider work | — |
| `src/components/play/CascadeGame.tsx:286` | How long the fraud provider takes if it is allowed to finish. | — |
| `src/components/play/CascadeGame.tsx:287` | How long the fraud provider takes if it is allowed to finish. | — |
| `src/components/play/CascadeGame.tsx:288` | ${controls.providerMs} ms | — |
| `src/components/play/CascadeGame.tsx:303` | Time checkout has left | — |
| `src/components/play/CascadeGame.tsx:304` | The budget the child deadline is cut from. | — |
| `src/components/play/CascadeGame.tsx:305` | The budget the child deadline is cut from. | — |
| `src/components/play/CascadeGame.tsx:306` | ${controls.remainingMs} ms | — |
| `src/components/play/CascadeGame.tsx:321` | Reserve after risk | — |
| `src/components/play/CascadeGame.tsx:322` | Time kept back before the child deadline is computed. | — |
| `src/components/play/CascadeGame.tsx:323` | checkout_policy.after_risk_budget_ms. This time is kept back before the child deadline is computed. | — |
| `src/components/play/CascadeGame.tsx:324` | ${controls.reserveMs} ms | — |
| `src/components/play/CascadeGame.tsx:340` | mt-1 size-4 accent-[var(--drill-signal,#1b6b62)] | — |
| `src/components/play/CascadeGame.tsx:345` | Outbound permit | — |
| `src/components/play/CascadeGame.tsx:355` | mt-1 size-4 accent-[var(--drill-signal,#1b6b62)] | — |
| `src/components/play/CascadeGame.tsx:360` | Pass cancellation | — |
| `src/components/play/CascadeGame.tsx:370` | mt-1 size-4 accent-[var(--drill-signal,#1b6b62)] | — |
| `src/components/play/CascadeGame.tsx:456` | Metric definitions | — |
| `src/components/play/CascadeGame.tsx:462` | What it means | — |
| `src/components/play/CascadeGame.tsx:467` | Child deadline | — |
| `src/components/play/CascadeGame.tsx:469` | min(1000, time left minus the reserve). | — |
| `src/components/play/CascadeGame.tsx:474` | How long checkout waits. It should finish inside the time it had left. | — |
| `src/components/play/CascadeGame.tsx:477` | Still running | — |
| `src/components/play/CascadeGame.tsx:479` | Provider work after checkout returns. Pass when this is 0. | — |
| `src/components/play/CascadeGame.tsx:484` | A missing permit defers the call. That is not the same as stopping it. | — |
| `src/components/play/CascadeGame.tsx:492` | Still running | — |
| `src/components/play/CascadeGame.tsx:493` | Provider work that continues after checkout returns. | — |
| `src/components/play/CascadeGame.tsx:496` | ${n.toFixed(0)} ms | — |
| `src/components/play/CascadeGame.tsx:502` | How long checkout waits, against the time it had left. | — |
| `src/components/play/CascadeGame.tsx:505` | ${n.toFixed(0)} ms | — |
| `src/components/play/CascadeGame.tsx:511` |  \|\| phase ===  | — |
| `src/components/play/DrillModeBar.tsx:29` | In Practice, the metrics are explained and the levers stay open. | — |
| `src/components/play/DrillModeBar.tsx:35` | In Challenge, you get the metrics and no recommended fix. | — |
| `src/components/play/DrillNarrator.tsx:11` | Live drill state | — |
| `src/components/play/DrillPreview.tsx:10` | text-[color:var(--drill-signal,#2f7a7e)] | — |
| `src/components/play/DrillPreview.tsx:11` | text-[color:var(--drill-warn,#b45309)] | — |
| `src/components/play/DrillPreview.tsx:16` | bg-[color:var(--drill-signal,#2f7a7e)] | — |
| `src/components/play/DrillPreview.tsx:17` | bg-[color:var(--drill-warn,#b45309)] | — |
| `src/components/play/DrillPreview.tsx:37` |  : size ===  | — |
| `src/components/play/DrillPreview.tsx:38` | text-[0.68rem] | — |
| `src/components/play/DrillPreview.tsx:38` | text-[0.72rem] | — |
| `src/components/play/DrillPreview.tsx:41` | text-[1.35rem] md:text-[1.55rem] | — |
| `src/components/play/DrillPreview.tsx:43` | text-[1.05rem] | — |
| `src/components/play/DrillPreview.tsx:44` | text-[1.2rem] md:text-[1.35rem] | — |
| `src/components/play/DrillPreview.tsx:48` | relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[color-mix(in_srgb,#1b6b62_12%,transparent)] bg-[#f7faf8] ${pad} | — |
| `src/components/play/DrillPreview.tsx:65` | text-[0.95rem] | — |
| `src/components/play/DrillPreview.tsx:65` | text-[1.05rem] md:text-[1.15rem] | — |
| `src/components/play/DrillPreview.tsx:80` | font-mono ${titleSize} uppercase tracking-[0.14em] text-[color:var(--drill-muted,#3a4656)] | — |
| `src/components/play/DrillPreview.tsx:110` | font-mono ${titleSize} uppercase tracking-[0.14em] text-[color:var(--drill-muted,#3a4656)] | — |
| `src/components/play/DrillPreview.tsx:115` | mt-1 font-serif tabular-nums tracking-[-0.03em] ${valueSize} ${toneClass[tone]} | — |
| `src/components/play/DrillPreview.tsx:145` | ${i === 0 ? "M" : "L"} ${c.x.toFixed(1)} ${c.y.toFixed(1)} | — |
| `src/components/play/DrillPreview.tsx:151` | 0 0 ${w} ${h} | — |
| `src/components/play/DrillPreview.tsx:167` | ${barClass[tone]} opacity-25 | — |
| `src/components/play/DrillPreview.tsx:187` | stroke-[color:var(--drill-signal,#2f7a7e)] | — |
| `src/components/play/DrillSuccessCriteria.tsx:18` | Success criteria | — |
| `src/components/play/DrillSuccessCriteria.tsx:30` | border-[color-mix(in_srgb,var(--drill-signal)_40%,transparent)] bg-[color-mix(in_srgb,var(--drill-signal)_8%,var(--drill-panel))] | — |
| `src/components/play/DrillSuccessCriteria.tsx:32` | border-[color-mix(in_srgb,var(--drill-accent)_40%,transparent)] bg-[color-mix(in_srgb,var(--drill-accent)_8%,var(--drill-panel))] | — |
| `src/components/play/DrillSuccessCriteria.tsx:33` | border-[color:var(--drill-line)] bg-[color:var(--drill-panel-soft)] | — |
| `src/components/play/DrillSuccessCriteria.tsx:35` |  : item.met === false ?  | — |
| `src/components/play/DrillSuccessCriteria.tsx:38` | text-[color:var(--drill-signal)] | — |
| `src/components/play/DrillSuccessCriteria.tsx:40` | text-[color:var(--drill-accent-text)] | — |
| `src/components/play/DrillSuccessCriteria.tsx:41` | text-[color:var(--drill-faint)] | — |
| `src/components/play/DrillSuccessCriteria.tsx:45` | rounded-xl border px-3.5 py-3 ${toneClass} | — |
| `src/components/play/DrillSuccessCriteria.tsx:56` | font-mono text-[0.72rem] uppercase tracking-[0.08em] ${markColor} | — |
| `src/components/play/DrillTeach.tsx:46` | ${compact ? "c" : airyIntro ? "a" : "f"}\|${prose.challenge.slice(0, 32)} | — |
| `src/components/play/DrillTeach.tsx:49` |  data-density={compact ?  | — |
| `src/components/play/DrillTeach.tsx:49` |  : airyIntro ?  | — |
| `src/components/play/DrillTeach.tsx:52` | mt-3 font-serif text-[clamp(1.85rem,4.2vw,2.85rem)] leading-[1.08] tracking-[-0.03em] text-[color:var(--drill-fg)] | — |
| `src/components/play/DrillTeach.tsx:77` | Drill context | — |
| `src/components/play/DrillTeach.tsx:85` | cursor-pointer list-none px-4 py-3.5 marker:content-none sm:px-5 [&::-webkit-details-marker]:hidden | — |
| `src/components/play/DrillTeach.tsx:121` | Getting started | — |
| `src/components/play/DrillTeach.tsx:128` | cursor-pointer list-none px-4 py-3.5 marker:content-none sm:px-5 [&::-webkit-details-marker]:hidden | — |
| `src/components/play/DrillTeach.tsx:154` | rounded-md border border-[color:var(--drill-line)] bg-[color:var(--drill-panel-raise,#fff)] px-2.5 py-1 font-mono text-[0.68rem] tracking-[0.02em] text-[color:var(--drill-muted)] | — |
| `src/components/play/DrillTeach.tsx:173` | Your objective | — |
| `src/components/play/DrillTeach.tsx:188` | Technologies | — |
| `src/components/play/DrillTeach.tsx:202` | Getting started | — |
| `src/components/play/DrillTip.tsx:38` |  = show ? only when there is no text child;  | — |
| `src/components/play/DrillTip.tsx:49` |  \|\| (mark ===  | — |
| `src/components/play/DrillTip.tsx:109` | border-b border-dotted border-[color:var(--drill-line-strong)] pb-px text-[inherit] hover:border-[color:var(--drill-signal)] | — |
| `src/components/play/DrillTip.tsx:114` | About ${label} | — |
| `src/components/play/DrillTip.tsx:114` | What this means | — |
| `src/components/play/DrillTip.tsx:141` | fixed z-[80] rounded-xl border border-[color-mix(in_srgb,var(--drill-signal)_35%,transparent)] bg-[color:var(--drill-panel)] px-3 py-2.5 text-left text-[0.78rem] leading-snug text-[color:var(--drill-f | — |
| `src/components/play/DrillTip.tsx:146` | translateY(-100%) | — |
| `src/components/play/DrillTransport.tsx:45` | Advance one simulation step | — |
| `src/components/play/DrillTransport.tsx:68` | Resume drill | — |
| `src/components/play/GameResultPanel.tsx:55` | border-[color-mix(in_srgb,var(--drill-signal)_45%,transparent)] bg-[color-mix(in_srgb,var(--drill-signal)_7%,var(--drill-panel))] | — |
| `src/components/play/GameResultPanel.tsx:56` | border-[color-mix(in_srgb,var(--drill-accent)_45%,transparent)] bg-[color-mix(in_srgb,var(--drill-accent)_7%,var(--drill-panel))] | — |
| `src/components/play/GameResultPanel.tsx:63` | Could not share this result. Check your browser permissions and try again. | — |
| `src/components/play/GameResultPanel.tsx:65` | Objective met | — |
| `src/components/play/GameResultPanel.tsx:65` | Objective missed | — |
| `src/components/play/GameResultPanel.tsx:85` | text-[color:var(--drill-accent-text)] | — |
| `src/components/play/GameResultPanel.tsx:87` | text-[color:var(--drill-warn)] | — |
| `src/components/play/GameResultPanel.tsx:89` | text-[color:var(--drill-signal)] | — |
| `src/components/play/GameResultPanel.tsx:90` | text-[color:var(--drill-fg)] | — |
| `src/components/play/GameResultPanel.tsx:128` | Chapter $1:  | — |
| `src/components/play/GameResultPanel.tsx:137` | Share result | — |
| `src/components/play/PlayHub.tsx:38` | kicker inline-flex items-center gap-2.5 text-[color:var(--drill-kicker,#1b6b62)] | — |
| `src/components/play/PlayHub.tsx:43` | absolute inset-0 rounded-full bg-[color:var(--drill-signal,#1b6b62)] | — |
| `src/components/play/PlayHub.tsx:44` | play-cue-ring absolute inset-0 rounded-full bg-[color:var(--drill-signal,#1b6b62)] | — |
| `src/components/play/PlayHub.tsx:48` | mt-5 max-w-3xl text-balance font-serif text-[clamp(2.4rem,5.6vw,4rem)] leading-[1.02] tracking-[-0.04em] text-ink | — |
| `src/components/play/PlayHub.tsx:53` | Practical System Design | — |
| `src/components/play/PlayHub.tsx:73` | mt-10 h-px origin-left bg-[color-mix(in_srgb,#1b6b62_55%,transparent)] md:mt-12 | — |
| `src/components/play/PlayHub.tsx:111` | /play/${game.slug} | — |
| `src/components/play/PlayHub.tsx:112` | lift-card group relative grid overflow-hidden border border-ink/12 bg-[#f7faf8] no-underline hover:border-[color-mix(in_srgb,#1b6b62_45%,transparent)] md:grid-cols-12 [&_*]:no-underline | — |
| `src/components/play/PlayHub.tsx:122` | mt-3 font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.05] tracking-[-0.03em] text-ink | — |
| `src/components/play/PlayHub.tsx:161` | /play/${game.slug} | — |
| `src/components/play/PlayHub.tsx:162` | lift-card group relative flex h-full flex-col overflow-hidden border border-ink/10 bg-[#f7faf8] no-underline hover:border-[color-mix(in_srgb,#1b6b62_40%,transparent)] sm:flex-row [&_*]:no-underline | — |
| `src/components/play/PlayHub.tsx:186` | text-[color:var(--drill-kicker,#1b6b62)] | — |
| `src/components/play/PlayHub.tsx:187` | Chapter $1:  | — |
| `src/components/play/PlayHub.tsx:196` | chapter-plate relative w-full ${className} | — |
| `src/components/play/PlayMeter.tsx:23` | bg-[color:var(--drill-accent)] | — |
| `src/components/play/PlayMeter.tsx:25` | bg-[color:var(--drill-warn)] | — |
| `src/components/play/PlayMeter.tsx:26` | bg-[color:var(--drill-signal)] | — |
| `src/components/play/PlayMeter.tsx:41` | h-full rounded-full ${tone} | — |
| `src/components/play/PlayMeter.tsx:42` | ${Math.min(100, ratio * 100)}% | — |
| `src/components/play/TailLatencyGame.tsx:48` | The query hold stays at 70 ms. Acquire p95 is the line that moves with the offered lookup rate. | anthro |
| `src/components/play/TailLatencyGame.tsx:109` | Collecting latency samples… | ellipsis |
| `src/components/play/TailLatencyGame.tsx:152` | ${typeof window !== "undefined" ? window.location.origin : "https://baodium.com"}/play/tail-latency | — |
| `src/components/play/TailLatencyGame.tsx:153` | Tail Latency on Baodium. ${result.takeaway} ${url} | — |
| `src/components/play/TailLatencyGame.tsx:155` | Tail Latency · Baodium | — |
| `src/components/play/TailLatencyGame.tsx:161` | Little's Law | — |
| `src/components/play/TailLatencyGame.tsx:161` | The 40-connection pool | — |
| `src/components/play/TailLatencyGame.tsx:164` | The query stays near its baseline. Acquire p95 is the tail the pass bar measures. | — |
| `src/components/play/TailLatencyGame.tsx:166` |  \|\| phase ===  | — |
| `src/components/play/TailLatencyGame.tsx:166` |  \|\| phase ===  | — |
| `src/components/play/TailLatencyGame.tsx:173` | ${p95.toFixed(0)} ms | — |
| `src/components/play/TailLatencyGame.tsx:174` | ${query.toFixed(0)} ms | — |
| `src/components/play/TailLatencyGame.tsx:190` | Can you keep acquire p95 under 50 ms while the query stays at 70? | — |
| `src/components/play/TailLatencyGame.tsx:191` | Keep acquire p95 under ${P99_BUDGET_MS} ms for the full ${TAIL_DURATION_S}-second run while the query hold stays at 70 ms. | — |
| `src/components/play/TailLatencyGame.tsx:194` |  \|\| phase ===  | — |
| `src/components/play/TailLatencyGame.tsx:196` | Tail Latency | — |
| `src/components/play/TailLatencyGame.tsx:203` | Run it again at a higher lookup rate and watch acquire p95 cross 50 ms while the query hold stays at 70. | — |
| `src/components/play/TailLatencyGame.tsx:204` | Read which line failed. The query hold stays put; the offered lookup rate is what moves acquire wait. | — |
| `src/components/play/TailLatencyGame.tsx:209` | Tail Latency | — |
| `src/components/play/TailLatencyGame.tsx:221` | Set the lookup rate, start the run, and read acquire p95 against the flat query line. | — |
| `src/components/play/TailLatencyGame.tsx:226` |  \|\| phase ===  | — |
| `src/components/play/TailLatencyGame.tsx:228` | Tail Latency | — |
| `src/components/play/TailLatencyGame.tsx:235` | Raise the offered rate once to a row the load-test table marks as failed, then bring it back under 400. | — |
| `src/components/play/TailLatencyGame.tsx:236` | Lower the lookup rate and run again. The query hold stays at 70 ms either way. | — |
| `src/components/play/TailLatencyGame.tsx:241` | Tail Latency | — |
| `src/components/play/TailLatencyGame.tsx:261` | The 95th percentile of the wait to get a connection. In this chapter that wait is the tail the pass bar measures. | — |
| `src/components/play/TailLatencyGame.tsx:270` | Set lookups per second, then start the run. 400 a second is a passing stage; 480 and 560 are not. Watch the query stay at 70 ms while acquire p95 moves. | — |
| `src/components/play/TailLatencyGame.tsx:280` | Paused · ${snap.t.toFixed(1)}s | — |
| `src/components/play/TailLatencyGame.tsx:281` | ${snap.t.toFixed(1)}s | — |
| `src/components/play/TailLatencyGame.tsx:283` | Inside the bar | — |
| `src/components/play/TailLatencyGame.tsx:284` | Past the bar | — |
| `src/components/play/TailLatencyGame.tsx:288` | Adjust your settings | — |
| `src/components/play/TailLatencyGame.tsx:292` | Lookups per second | — |
| `src/components/play/TailLatencyGame.tsx:293` | How many recommendation lookups ask the 40-connection pool for a connection. | — |
| `src/components/play/TailLatencyGame.tsx:294` | How many recommendation lookups ask the 40-connection pool for a connection. 400 a second passes. 560 a second does not. | — |
| `src/components/play/TailLatencyGame.tsx:295` | ${controls.lookupsPerSec}/s | — |
| `src/components/play/TailLatencyGame.tsx:311` | mt-1 size-4 accent-[var(--drill-signal,#1b6b62)] | — |
| `src/components/play/TailLatencyGame.tsx:354` |  \|\| phase ===  | — |
| `src/components/play/TailLatencyGame.tsx:354` |  \|\| phase ===  | — |
| `src/components/play/TailLatencyGame.tsx:396` | mb-5 [&_.drill-narrator]:mt-0 | — |
| `src/components/play/TailLatencyGame.tsx:409` | Metric definitions | — |
| `src/components/play/TailLatencyGame.tsx:415` | What it means | — |
| `src/components/play/TailLatencyGame.tsx:422` | Time a connection is held. This stays at 70 ms. | — |
| `src/components/play/TailLatencyGame.tsx:432` | Offered to the 40-connection pool. 400/s passes. 560/s does not. | — |
| `src/components/play/TailLatencyGame.tsx:437` | Lookups per second times 70 ms, in connections. The pool holds 40. | — |
| `src/components/play/TailLatencyGame.tsx:446` | Time a connection is held for the recommendation lookup. It stays at 70 ms. | — |
| `src/components/play/TailLatencyGame.tsx:449` | ${n.toFixed(0)} ms | — |
| `src/components/play/TailLatencyGame.tsx:455` | 95th percentile of the wait for a connection. The pass bar is 50 ms. | — |
| `src/components/play/TailLatencyGame.tsx:458` | ${n.toFixed(0)} ms | — |
| `src/components/play/TailLatencyGame.tsx:464` | Lookups per second offered to the pool. 400 passes. 560 does not. | — |
| `src/components/play/TailLatencyGame.tsx:467` | ${n.toFixed(0)}/s | — |
| `src/components/play/TailLatencyGame.tsx:473` | Connections implied by lookups per second times a 70 ms hold. The pool has 40. | — |
| `src/components/play/TailLatencyGame.tsx:482` |  \|\| phase ===  | — |
| `src/components/play/TrafficSurgeGame.tsx:49` | 300 a second passes. 400 a second passes. 480 a second does not. | — |
| `src/components/play/TrafficSurgeGame.tsx:111` | The table starts at 300 lookups a second. | — |
| `src/components/play/TrafficSurgeGame.tsx:155` | ${typeof window !== "undefined" ? window.location.origin : "https://baodium.com"}/play/traffic-surge | — |
| `src/components/play/TrafficSurgeGame.tsx:156` | Traffic Surge on Baodium. ${result.takeaway} ${url} | — |
| `src/components/play/TrafficSurgeGame.tsx:158` | Traffic Surge · Baodium | — |
| `src/components/play/TrafficSurgeGame.tsx:164` | Little's Law | — |
| `src/components/play/TrafficSurgeGame.tsx:164` | Admission limits | — |
| `src/components/play/TrafficSurgeGame.tsx:167` | 400 lookups a second is the last passing stage. That is where the admission limit sits. | — |
| `src/components/play/TrafficSurgeGame.tsx:169` |  \|\| phase ===  | — |
| `src/components/play/TrafficSurgeGame.tsx:169` |  \|\| phase ===  | — |
| `src/components/play/TrafficSurgeGame.tsx:170` | = 390 && controls.admitPerSec | — |
| `src/components/play/TrafficSurgeGame.tsx:176` | ${snap.p95.toFixed(0)} ms | — |
| `src/components/play/TrafficSurgeGame.tsx:180` | ${(rejectFrac * 100).toFixed(1)}% | — |
| `src/components/play/TrafficSurgeGame.tsx:184` | ${controls.admitPerSec.toFixed(0)}/s | — |
| `src/components/play/TrafficSurgeGame.tsx:201` | Can you keep acquire p95 under 50 ms on the last passing stage? | — |
| `src/components/play/TrafficSurgeGame.tsx:202` | Over ${SURGE_DURATION_S} seconds, acquire p95 stays under ${P95_LIMIT_MS} ms, rejections stay under 1 percent, and the admission limit sits on the ${CAPACITY} lookups per second stage. | — |
| `src/components/play/TrafficSurgeGame.tsx:204` |  \|\| phase ===  | — |
| `src/components/play/TrafficSurgeGame.tsx:206` | Traffic Surge | — |
| `src/components/play/TrafficSurgeGame.tsx:213` | Raise the admission limit once and watch a later stage fail at least one bar, then bring the limit back to 400. | — |
| `src/components/play/TrafficSurgeGame.tsx:214` | Read which bar failed. A stage can show acquire p95 under 50 ms and still fail because rejections crossed 1 percent. | — |
| `src/components/play/TrafficSurgeGame.tsx:221` | Traffic Surge | — |
| `src/components/play/TrafficSurgeGame.tsx:232` | Set the admission limit, start the run, and read both bars on the highest stage the test is allowed to reach. | — |
| `src/components/play/TrafficSurgeGame.tsx:238` | Traffic Surge | — |
| `src/components/play/TrafficSurgeGame.tsx:257` | The 95th percentile of the wait for a connection from the 40-connection pool. | — |
| `src/components/play/TrafficSurgeGame.tsx:267` | Set the admission limit, then start. The test spends about 9 seconds on each stage it is allowed to reach, beginning at 300 lookups a second. | — |
| `src/components/play/TrafficSurgeGame.tsx:277` | Paused · ${snap.t.toFixed(1)}s | — |
| `src/components/play/TrafficSurgeGame.tsx:278` | ${snap.t.toFixed(1)}s | — |
| `src/components/play/TrafficSurgeGame.tsx:280` | On the passing stage | — |
| `src/components/play/TrafficSurgeGame.tsx:281` | Past the passing stage | — |
| `src/components/play/TrafficSurgeGame.tsx:285` | Adjust your settings | — |
| `src/components/play/TrafficSurgeGame.tsx:289` | Admission limit | — |
| `src/components/play/TrafficSurgeGame.tsx:290` | Highest lookups per second the load test is allowed to reach. | — |
| `src/components/play/TrafficSurgeGame.tsx:291` | Highest lookups per second the load test is allowed to reach. The test walks 300, 400, 480, and 560, and it stops at this limit. | — |
| `src/components/play/TrafficSurgeGame.tsx:292` | ${controls.admitPerSec}/s | — |
| `src/components/play/TrafficSurgeGame.tsx:310` | mt-1 size-4 accent-[var(--drill-signal,#1b6b62)] | — |
| `src/components/play/TrafficSurgeGame.tsx:353` |  \|\| phase ===  | — |
| `src/components/play/TrafficSurgeGame.tsx:353` |  \|\| phase ===  | — |
| `src/components/play/TrafficSurgeGame.tsx:398` | mb-5 [&_.drill-narrator]:mt-0 | — |
| `src/components/play/TrafficSurgeGame.tsx:413` | Metric definitions | — |
| `src/components/play/TrafficSurgeGame.tsx:419` | What it means | — |
| `src/components/play/TrafficSurgeGame.tsx:426` | The load-test row running now. The ladder is 300, 400, 480, 560. | — |
| `src/components/play/TrafficSurgeGame.tsx:436` | Must stay under 1 percent. 480 fails this bar even when p95 looks fine. | — |
| `src/components/play/TrafficSurgeGame.tsx:450` | Lookups per second on the current load-test row. | — |
| `src/components/play/TrafficSurgeGame.tsx:453` | ${n.toFixed(0)}/s | — |
| `src/components/play/TrafficSurgeGame.tsx:459` | 95th percentile of the wait for a connection. The bar is 50 ms. | — |
| `src/components/play/TrafficSurgeGame.tsx:462` | ${n.toFixed(0)} ms | — |
| `src/components/play/TrafficSurgeGame.tsx:468` | Share of requests this stage turns away. The bar is 1 percent. | — |
| `src/components/play/TrafficSurgeGame.tsx:471` | ${(n * 100).toFixed(1)}% | — |
| `src/components/play/TrafficSurgeGame.tsx:477` | Highest stage the test may reach. 400 per second is the last row that passes both bars. | — |
| `src/components/play/TrafficSurgeGame.tsx:480` | ${n.toFixed(0)}/s | — |
| `src/components/play/TrafficSurgeGame.tsx:486` |  \|\| phase ===  | — |
| `src/components/play/viz/AdmissionQueueViz.tsx:49` | 0 0 ${W} ${H} | — |
| `src/components/play/viz/AdmissionQueueViz.tsx:52` | Load test stages. Current stage ${stage.toFixed(0)} lookups per second. Admission limit ${limit.toFixed(0)}. Acquire p95 ${p95.toFixed(0)} milliseconds. Rejections ${(reject * 100).toFixed(1)} percent | — |
| `src/components/play/viz/AdmissionQueueViz.tsx:59` | var(--drill-signal) | — |
| `src/components/play/viz/AdmissionQueueViz.tsx:67` | var(--drill-signal) | — |
| `src/components/play/viz/AdmissionQueueViz.tsx:69` | ui-monospace, monospace | — |
| `src/components/play/viz/AdmissionQueueViz.tsx:88` | var(--drill-accent) | — |
| `src/components/play/viz/AdmissionQueueViz.tsx:88` | var(--drill-signal) | — |
| `src/components/play/viz/AdmissionQueueViz.tsx:95` | var(--drill-fg) | — |
| `src/components/play/viz/AdmissionQueueViz.tsx:97` | ui-monospace, monospace | — |
| `src/components/play/viz/AdmissionQueueViz.tsx:105` | var(--drill-muted) | — |
| `src/components/play/viz/AdmissionQueueViz.tsx:107` | ui-monospace, monospace | — |
| `src/components/play/viz/AdmissionQueueViz.tsx:109` | ${stats.p95.toFixed(0)} ms | — |
| `src/components/play/viz/CacheHeatmapViz.tsx:51` | Product metadata key. Catalog reads ${inFlightMisses}. Readers turned away ${waitingOnFill}. | — |
| `src/components/play/viz/CacheHeatmapViz.tsx:57` | var(--drill-muted) | — |
| `src/components/play/viz/CacheHeatmapViz.tsx:63` | var(--drill-line) | — |
| `src/components/play/viz/CacheHeatmapViz.tsx:69` | var(--drill-panel-soft) | — |
| `src/components/play/viz/CacheHeatmapViz.tsx:69` | var(--drill-fg) | — |
| `src/components/play/viz/CacheHeatmapViz.tsx:70` | var(--drill-fg) | — |
| `src/components/play/viz/CacheHeatmapViz.tsx:71` |  : singleflight ?  | — |
| `src/components/play/viz/CacheHeatmapViz.tsx:73` | var(--drill-line) | — |
| `src/components/play/viz/CacheHeatmapViz.tsx:74` | var(--drill-signal) | — |
| `src/components/play/viz/CacheHeatmapViz.tsx:75` | var(--drill-fg) | — |
| `src/components/play/viz/CacheHeatmapViz.tsx:82` | The entry is inside its TTL. Catalog is not called. | — |
| `src/components/play/viz/CacheHeatmapViz.tsx:84` | try_acquire returned nothing. ${waitingOnFill} readers got source_read_limit. | — |
| `src/components/play/viz/CacheHeatmapViz.tsx:86` | The readers share one loader. Catalog sees one read. | — |
| `src/components/play/viz/CacheHeatmapViz.tsx:87` | ${inFlightMisses} readers each call catalog_db.fetch_metadata for this missed key. | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:53` | Risk ${(cascadeRisk * 100).toFixed(0)}% | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:54` | Child deadline ${(util.auth * 1000).toFixed(0)} ms | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:54` | Deadline without cancellation | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:55` | Still running | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:55` | Stopped with the caller | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:56` | Permit acquired | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:56` | Permit missing | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:68` |  && (circuitOpen.auth \|\| health.auth < 0.55)) return  | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:69` |  && (circuitOpen.pay \|\| health.pay < 0.55)) return  | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:70` |  && (circuitOpen.db \|\| health.db < 0.55)) return  | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:71` |  && health.edge < 0.5) return  | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:72` |  && cascadeRisk > 0.55) return  | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:129` |  : health.auth < 0.55 ?  | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:139` |  : health.pay < 0.55 ?  | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:149` |  : health.db < 0.55 ?  | — |
| `src/components/play/viz/CascadeFlowGraph.tsx:159` | Checkout calls fraud. Fraud calls the provider when a permit was acquired. Cancellation stops the provider when checkout is out of time. | — |
| `src/components/play/viz/CascadeTopologyViz.tsx:41` | Provider still running | — |
| `src/components/play/viz/CascadeTopologyViz.tsx:41` | Provider stopped | — |
| `src/components/play/viz/SloWavesViz.tsx:98` | 0 0 ${W} ${H} | — |
| `src/components/play/viz/SloWavesViz.tsx:101` | Lookups and acquire headroom over time | — |
| `src/components/play/viz/SloWavesViz.tsx:110` | var(--drill-line-strong) | — |
| `src/components/play/viz/SloWavesViz.tsx:114` | var(--drill-fg) | — |
| `src/components/play/viz/SloWavesViz.tsx:114` |  fontFamily= | — |
| `src/components/play/viz/SloWavesViz.tsx:117` | var(--drill-fg) | — |
| `src/components/play/viz/SloWavesViz.tsx:117` | var(--drill-faint) | — |
| `src/components/play/viz/SloWavesViz.tsx:117` |  fontFamily= | — |
| `src/components/play/viz/SloWavesViz.tsx:120` | var(--drill-accent) | — |
| `src/components/play/viz/SloWavesViz.tsx:124` | var(--drill-accent) | — |
| `src/components/play/viz/SloWavesViz.tsx:131` | var(--drill-signal) | — |
| `src/components/play/viz/SloWavesViz.tsx:139` | var(--drill-signal) | — |
| `src/components/play/viz/SloWavesViz.tsx:145` | var(--drill-accent) | — |
| `src/components/play/viz/SloWavesViz.tsx:147` | var(--drill-faint) | — |
| `src/components/play/viz/SloWavesViz.tsx:147` |  fontFamily= | — |
| `src/components/play/viz/SloWavesViz.tsx:154` | var(--drill-faint) | — |
| `src/components/play/viz/SloWavesViz.tsx:156` | ui-monospace, monospace | — |
| `src/components/play/viz/TailDistributionViz.tsx:55` | 0 0 ${W} ${H} | — |
| `src/components/play/viz/TailDistributionViz.tsx:58` | Acquire time histogram. Query ${queryMs.toFixed(0)} milliseconds. Acquire p95 ${p95.toFixed(0)} milliseconds. Bar ${budgetMs} milliseconds. | — |
| `src/components/play/viz/TailDistributionViz.tsx:71` | var(--drill-accent) | — |
| `src/components/play/viz/TailDistributionViz.tsx:71` | var(--drill-signal) | — |
| `src/components/play/viz/TailDistributionViz.tsx:76` | var(--drill-muted) | — |
| `src/components/play/viz/TailDistributionViz.tsx:77` | var(--drill-accent) | — |
| `src/components/play/viz/TailDistributionViz.tsx:78` | var(--drill-signal) | — |
| `src/components/play/viz/TailDistributionViz.tsx:79` | var(--drill-faint) | — |
| `src/components/play/viz/TailDistributionViz.tsx:79` |  fontFamily= | — |
| `src/components/play/viz/TailDistributionViz.tsx:86` | var(--drill-faint) | — |
| `src/components/play/viz/TailDistributionViz.tsx:88` | ui-monospace, monospace | — |
| `src/components/play/viz/TailDistributionViz.tsx:110` |  fontFamily= | — |
| `src/components/products/BrowserFrame.tsx:22` | pl-browser${dark ? " is-dark" : ""} | — |
| `src/components/products/BrowserFrame.tsx:22` | ${domain} in a browser | — |
| `src/components/products/Chart.tsx:13` | ${value < 10 ? value.toFixed(1) : value.toFixed(0)}% | — |
| `src/components/products/Chart.tsx:14` | ${(value / 1000).toFixed(1)} s | — |
| `src/components/products/Chart.tsx:14` | ${Math.round(value)} ms | — |
| `src/components/products/Chart.tsx:15` | ${(value / 60).toFixed(0)} min | — |
| `src/components/products/Chart.tsx:15` | ${value.toFixed(0)} s | — |
| `src/components/products/Chart.tsx:16` | ${value.toFixed(0)}/min | — |
| `src/components/products/Chart.tsx:17` | ${value < 10 && value % 1 ? value.toFixed(1) : value.toFixed(0)}/s | — |
| `src/components/products/Chart.tsx:18` | ${value.toFixed(1)}× | — |
| `src/components/products/Chart.tsx:19` | ${(value / 1e6).toFixed(1)}M | — |
| `src/components/products/Chart.tsx:19` | ${(value / 1e3).toFixed(value >= 1e4 ? 0 : 1)}k | — |
| `src/components/products/Chart.tsx:27` | point.t + BUCKET | — |
| `src/components/products/Chart.tsx:45` | ${open ? "L" : "M"}${x(point.t + 7_500).toFixed(1)},${y(point.v).toFixed(1)} | — |
| `src/components/products/Chart.tsx:56` | = from && item.t | — |
| `src/components/products/Chart.tsx:57` | Math.abs(x(item.t) - x(marker.t)) | — |
| `src/components/products/Chart.tsx:85` | 0 0 ${W} ${H} | — |
| `src/components/products/Chart.tsx:87` | ${spec.title}, last 20 minutes | — |
| `src/components/products/Chart.tsx:97` |  textAnchor= | — |
| `src/components/products/Chart.tsx:103` |  textAnchor= | — |
| `src/components/products/Chart.tsx:116` | ${marker.t}-${marker.label} | — |
| `src/components/products/Chart.tsx:125` | ${shortClock(marker.t)} ${marker.label} | — |
| `src/components/products/CodePanel.tsx:11` | ; label: string; state:  | — |
| `src/components/products/CodePanel.tsx:56` | Canary replay | — |
| `src/components/products/CodePanel.tsx:57` | Roll out to 100 percent | — |
| `src/components/products/CodePanel.tsx:78` | ${failed} of ${run.results.length} failing. Nothing was deployed. | — |
| `src/components/products/CodePanel.tsx:82` | ${run.results.length} of ${run.results.length} passing | — |
| `src/components/products/CodePanel.tsx:88` | ${verdict.summary}. Rollout stopped. | — |
| `src/components/products/CodePanel.tsx:94` | No replay for this service | — |
| `src/components/products/CodePanel.tsx:99` | Fix from the incident | — |
| `src/components/products/CodePanel.tsx:102` | Release ${version} is live | — |
| `src/components/products/CodePanel.tsx:111` |  aria-label= | — |
| `src/components/products/CodePanel.tsx:113` |  aria-current={item.path === file?.path ?  | — |
| `src/components/products/CodePanel.tsx:114` | ).slice(0, -1).join( | — |
| `src/components/products/CodePanel.tsx:124` |  · live in ${live.service} ${live.version} | — |
| `src/components/products/CodePanel.tsx:124` |  · read only | — |
| `src/components/products/CodePanel.tsx:134` | Running tests… | ellipsis |
| `src/components/products/CodePanel.tsx:153` | ${file?.path} editor | — |
| `src/components/products/CodePanel.tsx:153` | ${file?.path}, read only | — |
| `src/components/products/CodePanel.tsx:158` | This incident has no code change. The levers are in Releases and config. | — |
| `src/components/products/CodePanel.tsx:161` |  aria-label= | — |
| `src/components/products/CodePanel.tsx:173` |  aria-label= | — |
| `src/components/products/CodePanel.tsx:176` | >{row.passed ?  | — |
| `src/components/products/OpsConsole.tsx:17` | Releases and config | — |
| `src/components/products/OpsConsole.tsx:35` |  aria-label= | — |
| `src/components/products/OpsConsole.tsx:37` |  aria-label= | — |
| `src/components/products/OpsConsole.tsx:43` | pl-tab-${item.id} | — |
| `src/components/products/OpsConsole.tsx:45` | pl-panel-${item.id} | — |
| `src/components/products/OpsConsole.tsx:52` |  aria-label= | — |
| `src/components/products/OpsConsole.tsx:57` | pl-panel-${tab} | — |
| `src/components/products/OpsConsole.tsx:57` | pl-tab-${tab} | — |
| `src/components/products/OpsConsole.tsx:58` |  ? <Overview runtime={runtime} onSearch={(q) => { setLogQuery(q); setTab( | — |
| `src/components/products/OpsConsole.tsx:74` | ${line.service}: ${line.message}${line.attrs.reason ?  | — |
| `src/components/products/OpsConsole.tsx:85` | Changes in the last 20 minutes | — |
| `src/components/products/OpsConsole.tsx:89` | ${marker.t}-${marker.label} | — |
| `src/components/products/OpsConsole.tsx:96` | No deploys or config changes. | — |
| `src/components/products/OpsConsole.tsx:100` | Most frequent errors, last 5 minutes | — |
| `src/components/products/OpsConsole.tsx:105` |  onClick={() => onSearch(key.split( | — |
| `src/components/products/OpsConsole.tsx:113` | No error logs. | — |
| `src/components/products/OpsConsole.tsx:123` | ${line.service} ${line.message} ${Object.entries(line.attrs).map(([k, v]) =>  | — |
| `src/components/products/OpsConsole.tsx:123` | ).join(" ")} | — |
| `src/components/products/OpsConsole.tsx:149` | = 0 && rows.length | — |
| `src/components/products/OpsConsole.tsx:153` |  && line.level !==  | — |
| `src/components/products/OpsConsole.tsx:154` |  && line.level ===  | — |
| `src/components/products/OpsConsole.tsx:168` | Search words or key=value, e.g. chk_7f3a2c | — |
| `src/components/products/OpsConsole.tsx:175` | All services | — |
| `src/components/products/OpsConsole.tsx:185` | Warnings and errors | — |
| `src/components/products/OpsConsole.tsx:194` | Resume live tail | — |
| `src/components/products/OpsConsole.tsx:198` | Newest 250 matching lines | — |
| `src/components/products/OpsConsole.tsx:198` | ${rows.length} matching lines | — |
| `src/components/products/OpsConsole.tsx:225` | No lines match. Clear the search or widen the level. | — |
| `src/components/products/OpsConsole.tsx:237` | = 0 && list.length | — |
| `src/components/products/OpsConsole.tsx:243` | ${trace.name} ${Object.entries(trace.attrs).map(([k, v]) =>  | — |
| `src/components/products/OpsConsole.tsx:243` | ).join(" ")} | — |
| `src/components/products/OpsConsole.tsx:253` |  aria-label= | — |
| `src/components/products/OpsConsole.tsx:268` | Search traces | — |
| `src/components/products/OpsConsole.tsx:269` |  value={query} onChange={(event) => setQuery(event.target.value)} placeholder= | — |
| `src/components/products/OpsConsole.tsx:291` | ${(trace.duration / 1000).toFixed(2)} s | — |
| `src/components/products/OpsConsole.tsx:291` | ${Math.round(trace.duration)} ms | — |
| `src/components/products/OpsConsole.tsx:297` | ${key}=${value} | — |
| `src/components/products/OpsConsole.tsx:304` | No traces match. | — |
| `src/components/products/OpsConsole.tsx:324` | ${(trace.duration / 1000).toFixed(2)} s | — |
| `src/components/products/OpsConsole.tsx:324` | ${Math.round(trace.duration)} ms | — |
| `src/components/products/OpsConsole.tsx:339` | ${depth(span.id) * 14}px | — |
| `src/components/products/OpsConsole.tsx:349` | ${(span.start / total) * 100}% | — |
| `src/components/products/OpsConsole.tsx:349` | max(2px, ${(span.duration / total) * 100}%) | — |
| `src/components/products/OpsConsole.tsx:352` | ${(span.duration / 1000).toFixed(2)} s | — |
| `src/components/products/OpsConsole.tsx:352` | ${span.duration < 1 ? span.duration.toFixed(1) : Math.round(span.duration)} ms | — |
| `src/components/products/ProductLab.tsx:25` | ) return (incident ===  | — |
| `src/components/products/ProductLab.tsx:98` |  aria-label= | — |
| `src/components/products/ProductLab.tsx:111` | ${def.name} incidents | — |
| `src/components/products/ProductLab.tsx:116` | /sre-labs/${def.id}/${item.id} | — |
| `src/components/products/ProductLab.tsx:133` |  aria-label= | — |
| `src/components/products/ProductLab.tsx:136` |  aria-hidden= | — |
| `src/components/products/ProductLab.tsx:152` | Your objective | — |
| `src/components/products/ProductLab.tsx:154` | Getting started | — |
| `src/components/products/ProductLab.tsx:163` | pl-workspace${max ? " is-max" : ""} | — |
| `src/components/products/ProductLab.tsx:163` | ${def.name} and its operations console | — |
| `src/components/products/ProductLab.tsx:166` | Resolved at ${clock(resolved)} | — |
| `src/components/products/ProductLab.tsx:172` |  /> : <Maximize2 size={14} aria-hidden= | — |
| `src/components/products/ProductLab.tsx:173` | Exit full screen | — |
| `src/components/products/ProductLab.tsx:180` |  aria-hidden= | — |
| `src/components/products/ProductLab.tsx:191` | Loading telemetry… | ellipsis |
| `src/components/products/ProductLab.tsx:196` |  aria-labelledby= | — |
| `src/components/products/ProductLab.tsx:197` | Incident review | — |
| `src/components/products/ProductLab.tsx:209` | In production | — |
| `src/components/products/ProductLab.tsx:215` | /sre-labs/${def.id}/${next.id} | — |
| `src/components/products/ProductLab.tsx:226` |  aria-labelledby= | — |
| `src/components/products/ProductLab.tsx:227` | How this lab runs | — |
| `src/components/products/ReleasesPanel.tsx:9` | Today ${clock(t).slice(0, 5)} | — |
| `src/components/products/ReleasesPanel.tsx:9` | Yesterday ${clock(t).slice(0, 5)} | — |
| `src/components/products/ReleasesPanel.tsx:9` | ${days} days ago | — |
| `src/components/products/ReleasesPanel.tsx:18` | rel-${service} | — |
| `src/components/products/ReleasesPanel.tsx:19` | rel-${service} | — |
| `src/components/products/ReleasesPanel.tsx:24` |  \|\| release.state ===  | — |
| `src/components/products/ReleasesPanel.tsx:31` | >{release.state}{release.traffic !== undefined && live ? `, ${release.traffic}%` :  | — |
| `src/components/products/ReleasesPanel.tsx:41` | Rollback unavailable. | — |
| `src/components/products/larder/LarderApp.tsx:32` | Coffee and tea | — |
| `src/components/products/larder/LarderApp.tsx:35` | /products/${route.sku} | — |
| `src/components/products/larder/LarderApp.tsx:38` | /orders/${route.result.orderId} | — |
| `src/components/products/larder/LarderApp.tsx:41` | /shop/${route.shelf.toLowerCase().replace(/ /g, "-")} | — |
| `src/components/products/larder/LarderApp.tsx:45` | 2231 W Roscoe St | — |
| `src/components/products/larder/LarderApp.tsx:45` | Chicago, IL 60618 | — |
| `src/components/products/larder/LarderApp.tsx:46` | Ruth Abernathy | — |
| `src/components/products/larder/LarderApp.tsx:46` | 5240 N Wayne Ave | — |
| `src/components/products/larder/LarderApp.tsx:46` | Chicago, IL 60640 | — |
| `src/components/products/larder/LarderApp.tsx:47` | Test Customer | — |
| `src/components/products/larder/LarderApp.tsx:47` | 1 Support Way | — |
| `src/components/products/larder/LarderApp.tsx:47` | Chicago, IL 60607 | — |
| `src/components/products/larder/LarderApp.tsx:120` |  onClick={() => go({ name:  | — |
| `src/components/products/larder/LarderApp.tsx:125` |  aria-current={route.name ===  | — |
| `src/components/products/larder/LarderApp.tsx:125` |  && route.shelf === shelf ?  | — |
| `src/components/products/larder/LarderApp.tsx:125` |  : undefined} onClick={() => go({ name:  | — |
| `src/components/products/larder/LarderApp.tsx:129` |  aria-current={route.name ===  | — |
| `src/components/products/larder/LarderApp.tsx:129` |  : undefined} onClick={() => go({ name:  | — |
| `src/components/products/larder/LarderApp.tsx:133` | Cart, ${count} items | — |
| `src/components/products/larder/LarderApp.tsx:146` | Winter pantry | — |
| `src/components/products/larder/LarderApp.tsx:147` | ${items.length} things on this shelf. | — |
| `src/components/products/larder/LarderApp.tsx:147` | New-harvest olive oil, tinned fish from Matosinhos, and coffee roasted on Monday. Free shipping from $50. | — |
| `src/components/products/larder/LarderApp.tsx:152` |  onClick={() => go({ name:  | — |
| `src/components/products/larder/LarderApp.tsx:152` | ${item.name}, details | — |
| `src/components/products/larder/LarderApp.tsx:162` |  className={added === item.sku ?  | — |
| `src/components/products/larder/LarderApp.tsx:192` | Added to cart | — |
| `src/components/products/larder/LarderApp.tsx:194` |  onClick={() => go({ name:  | — |
| `src/components/products/larder/LarderApp.tsx:218` | ${item.name} quantity | — |
| `src/components/products/larder/LarderApp.tsx:219` |  onClick={() => setQuantity(line.sku, line.quantity - 1)} aria-label= | — |
| `src/components/products/larder/LarderApp.tsx:223` |  onClick={() => setQuantity(line.sku, line.quantity + 1)} aria-label= | — |
| `src/components/products/larder/LarderApp.tsx:228` | Remove ${item.name} | — |
| `src/components/products/larder/LarderApp.tsx:247` | That code isn’t valid. | — |
| `src/components/products/larder/LarderApp.tsx:252` |  value={promoDraft} onChange={(event) => setPromoDraft(event.target.value)} placeholder= | — |
| `src/components/products/larder/LarderApp.tsx:265` | Your cart is empty. | — |
| `src/components/products/larder/LarderApp.tsx:266` |  onClick={() => go({ name:  | — |
| `src/components/products/larder/LarderApp.tsx:291` | Standard shipping, arrives in two business days. | — |
| `src/components/products/larder/LarderApp.tsx:304` | Support reproductions only. Never settled. The processor answers after 2.6 seconds. | — |
| `src/components/products/larder/LarderApp.tsx:316` | We couldn’t take payment. | — |
| `src/components/products/larder/LarderApp.tsx:329` |  /> {copied ?  | — |
| `src/components/products/larder/LarderApp.tsx:329` | Copy reference | — |
| `src/components/products/larder/LarderApp.tsx:336` |  aria-hidden= | — |
| `src/components/products/larder/LarderApp.tsx:339` | Pay ${shownTotal === null ? "" : dollars(shownTotal)} | — |
| `src/components/products/larder/LarderApp.tsx:358` |  onClick={() => go({ name:  | — |
| `src/components/products/larder/LarderApp.tsx:403` |  onClick={() => go(route.viewing ? { name:  | — |
| `src/components/products/larder/LarderApp.tsx:403` |  } : { name:  | — |
| `src/components/products/larder/LarderApp.tsx:404` | Back to orders | — |
| `src/components/products/larder/LarderApp.tsx:404` | Keep shopping | — |
| `src/components/products/larder/LarderApp.tsx:425` | ${itemBySku[line.sku].name} × ${line.quantity} | — |
| `src/components/products/larder/LarderApp.tsx:430` | Charged twice | — |
| `src/components/products/larder/LarderApp.tsx:430` | Extra charge refunded | — |
| `src/components/products/larder/LarderApp.tsx:438` | No orders on this account yet. | — |
| `src/components/products/larder/LarderApp.tsx:457` |  aria-current={route.name ===  | — |
| `src/components/products/larder/LarderApp.tsx:457` |  : undefined} onClick={() => go({ name:  | — |
| `src/components/products/larder/LarderApp.tsx:465` | Larder, Chicago | — |
| `src/components/products/larder/LarderApp.tsx:466` | Pantry goods from small producers | — |
| `src/components/products/larder/LarderApp.tsx:474` | runtime.now) return | — |
| `src/components/products/larder/LarderApp.tsx:475` |  data-tone={charge.status ===  | — |
| `src/components/products/larder/LarderApp.tsx:475` |  : undefined}>{charge.status ===  | — |
| `src/components/products/larder/LarderApp.tsx:482` |  aria-label= | — |
| `src/components/products/larder/LarderApp.tsx:484` | Processor charges | — |
| `src/components/products/larder/LarderApp.tsx:493` |  /> {copied ?  | — |
| `src/components/products/larder/LarderApp.tsx:503` | paid for ${charge.orderId} | — |
| `src/components/products/larder/LarderApp.tsx:522` | Card activity | — |
| `src/components/products/larder/LarderApp.tsx:523` | Every charge the processor holds for this customer today, newest first, with the order it paid for. | — |
| `src/components/products/larder/LarderApp.tsx:544` | Visa ${charge.card.slice(-4)} | — |
| `src/components/products/larder/LarderApp.tsx:555` | No charges today. | — |
| `src/components/products/larder/LarderApp.tsx:567` |  aria-labelledby= | — |
| `src/components/products/larder/LarderApp.tsx:568` | Card processor | — |
| `src/components/products/larder/LarderApp.tsx:570` | Degraded since 10:30. | — |
| `src/components/products/larder/LarderApp.tsx:575` | Extra charges not yet refunded | — |
| `src/components/products/larder/LarderApp.tsx:583` | Charged twice for one order | — |
| `src/components/products/larder/LarderApp.tsx:589` | Charged with no order | — |
| `src/components/products/larder/LarderApp.tsx:597` | Customers see a refund on their statement in 5 to 10 business days. | — |
| `src/components/products/larder/LarderApp.tsx:607` | Refund ${refundable} extra ${refundable === 1 ? "charge" : "charges"} | — |
| `src/components/products/larder/LarderApp.tsx:607` | Nothing to refund | — |
| `src/components/products/larder/ProductArt.tsx:24` |  className={className} role= | — |
| `src/components/products/larder/ProductArt.tsx:24` |  aria-hidden= | — |
| `src/components/products/larder/ProductArt.tsx:25` |  fill={BG[sku] ??  | — |
| `src/components/products/larder/ProductArt.tsx:31` | M91 62 Q76 74 76 92 L76 166 Q76 174 84 174 L116 174 Q124 174 124 166 L124 92 Q124 74 109 62 Z | — |
| `src/components/products/larder/ProductArt.tsx:44` | M70 166 l6 -9 l6 9 z M128 60 l5 -8 l5 8 z M140 168 l4 -6 l4 6 z | — |
| `src/components/products/larder/ProductArt.tsx:61` | rotate(${i % 2 ? 12 : -10} ${82 + (i % 3) * 17} ${99 + Math.floor(i / 3) * 22}) | — |
| `src/components/products/larder/ProductArt.tsx:85` |  strokeWidth= | — |
| `src/components/products/larder/ProductArt.tsx:92` | M70 107 Q96 88 126 107 Q96 126 70 107 Z | — |
| `src/components/products/larder/ProductArt.tsx:93` | M126 107 l14 -9 l0 18 z | — |
| `src/components/products/larder/ProductArt.tsx:95` |  strokeWidth= | — |
| `src/components/products/larder/ProductArt.tsx:103` | M92 112 Q100 104 108 112 Q100 122 92 112 Z | — |
| `src/components/products/northlight/NorthlightApp.tsx:27` |  } \| { name:  | — |
| `src/components/products/northlight/NorthlightApp.tsx:50` | = 15 && item.positionS | — |
| `src/components/products/northlight/NorthlightApp.tsx:57` |  : resume ?  | — |
| `src/components/products/northlight/NorthlightApp.tsx:86` | Saved at ${fmt(lastSave.positionS)} | — |
| `src/components/products/northlight/NorthlightApp.tsx:87` | Save at ${fmt(lastSave.positionS)} timed out after 1 s | — |
| `src/components/products/northlight/NorthlightApp.tsx:88` | Not saved yet | — |
| `src/components/products/northlight/NorthlightApp.tsx:190` |  ? `/watch/${view.title.id}` :  | — |
| `src/components/products/northlight/NorthlightApp.tsx:230` |  onClick={onDismiss} aria-label= | — |
| `src/components/products/northlight/NorthlightApp.tsx:256` |  aria-current= | — |
| `src/components/products/northlight/NorthlightApp.tsx:261` |  aria-label= | — |
| `src/components/products/northlight/NorthlightApp.tsx:286` | Continue watching | — |
| `src/components/products/northlight/NorthlightApp.tsx:293` | Continue ${title.name} from ${fmt(positionS)} | — |
| `src/components/products/northlight/NorthlightApp.tsx:297` | ${Math.min(100, (positionS / length) * 100)}% | — |
| `src/components/products/northlight/NorthlightApp.tsx:311` | Watch ${LIVE_TITLE.name} live | — |
| `src/components/products/northlight/NorthlightApp.tsx:317` | Bodø to Moskenes, arriving 14:05 · 3,412 watching | — |
| `src/components/products/northlight/NorthlightApp.tsx:321` |  aria-labelledby= | — |
| `src/components/products/northlight/NorthlightApp.tsx:322` | New this week | — |
| `src/components/products/northlight/NorthlightApp.tsx:326` | Play ${title.name} | — |
| `src/components/products/northlight/NorthlightApp.tsx:345` | ${h}:${pad(m)}:${pad(s % 60)} | — |
| `src/components/products/northlight/NorthlightApp.tsx:345` | ${m}:${pad(s % 60)} | — |
| `src/components/products/northlight/NorthlightApp.tsx:374` |  onClick={rest.onBack} aria-label= | — |
| `src/components/products/northlight/NorthlightApp.tsx:379` | Resume ${title.name} | — |
| `src/components/products/northlight/NorthlightApp.tsx:382` | ${Math.min(100, (prompt / length) * 100)}% | — |
| `src/components/products/northlight/NorthlightApp.tsx:398` | ${title.id}-${playerKey}-${rest.start ?? 0} | — |
| `src/components/products/northlight/NorthlightApp.tsx:400` | About ${title.name} | — |
| `src/components/products/northlight/NorthlightApp.tsx:402` | Live · Bridge camera, MS Lofoten | — |
| `src/components/products/northlight/NorthlightApp.tsx:402` | ${title.kind} · ${title.year} · ${title.length} | — |
| `src/components/products/northlight/NorthlightApp.tsx:411` | Play ${item.name} | — |
| `src/components/products/northlight/NorthlightApp.tsx:530` |  aria-label={`${title.name} video`} role= | — |
| `src/components/products/northlight/NorthlightApp.tsx:540` |  onClick={onBack} aria-label= | — |
| `src/components/products/northlight/NorthlightApp.tsx:555` |  aria-label= | — |
| `src/components/products/northlight/NorthlightApp.tsx:556` |  aria-hidden= | — |
| `src/components/products/northlight/NorthlightApp.tsx:560` |  aria-label= | — |
| `src/components/products/northlight/NorthlightApp.tsx:571` | ${(session.startupMs / 1000).toFixed(1)} s | — |
| `src/components/products/northlight/NorthlightApp.tsx:581` | ${(session.estimateBps / 1e6).toFixed(1)} Mbps measured | — |
| `src/components/products/northlight/NorthlightApp.tsx:599` | ${edge}, ${EDGES.find((item) => item.id === edge)?.city} | — |
| `src/components/products/northlight/NorthlightApp.tsx:602` | Last segment | — |
| `src/components/products/northlight/NorthlightApp.tsx:606` | #${lastSegment.index}, failed after ${(lastSegment.ms / 1000).toFixed(2)} s | — |
| `src/components/products/northlight/NorthlightApp.tsx:607` | #${lastSegment.index}, ${(lastSegment.ms / 1000).toFixed(2)} s for 4 s of video | — |
| `src/components/products/northlight/NorthlightApp.tsx:615` | HIT, served by the edge | — |
| `src/components/products/northlight/NorthlightApp.tsx:615` | MISS, fetched from origin | — |
| `src/components/products/northlight/NorthlightApp.tsx:616` | , origin returned 503 | — |
| `src/components/products/northlight/NorthlightApp.tsx:629` |  aria-hidden= | — |
| `src/components/products/northlight/NorthlightApp.tsx:630` |  style={{ width: live ?  | — |
| `src/components/products/northlight/NorthlightApp.tsx:630` | ${(((session?.position ?? 0) + (session?.buffer ?? 0)) / length) * 100}% | — |
| `src/components/products/northlight/NorthlightApp.tsx:631` |  style={{ width: live ?  | — |
| `src/components/products/northlight/NorthlightApp.tsx:631` | ${((session?.position ?? 0) / length) * 100}% | — |
| `src/components/products/northlight/NorthlightApp.tsx:642` |  /> : <Pause size={18} fill= | — |
| `src/components/products/northlight/NorthlightApp.tsx:642` |  aria-hidden= | — |
| `src/components/products/northlight/NorthlightApp.tsx:651` | >{rendition?.id ===  | — |
| `src/components/products/northlight/NorthlightApp.tsx:651` |  : rendition?.id ??  | — |
| `src/components/products/northlight/NorthlightApp.tsx:653` |  onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label= | — |
| `src/components/products/northlight/NorthlightApp.tsx:684` |  aria-labelledby= | — |
| `src/components/products/northlight/NorthlightApp.tsx:685` | CDN steering | — |
| `src/components/products/northlight/NorthlightApp.tsx:686` | Each metro splits its viewers evenly across its open edges. Draining an edge moves its share to the others in the same metro. | — |
| `src/components/products/northlight/NorthlightApp.tsx:692` | Health check | — |
| `src/components/products/northlight/NorthlightApp.tsx:693` | RUM first byte p95 | — |
| `src/components/products/northlight/NorthlightApp.tsx:703` | seg.ttfb.${edge.id} | — |
| `src/components/products/northlight/NorthlightApp.tsx:712` | Passing (TCP) | — |
| `src/components/products/northlight/NorthlightApp.tsx:713` | >{ttfb === null ?  | — |
| `src/components/products/northlight/NorthlightApp.tsx:713` | ${Math.round(ttfb).toLocaleString()} ms | — |
| `src/components/products/northlight/NorthlightApp.tsx:750` |  aria-labelledby= | — |
| `src/components/products/northlight/NorthlightApp.tsx:751` | CDN cache rules | — |
| `src/components/products/northlight/NorthlightApp.tsx:773` | Rule ${index + 1} path | — |
| `src/components/products/northlight/NorthlightApp.tsx:780` | Rule ${index + 1} cache key | — |
| `src/components/products/northlight/NorthlightApp.tsx:790` | Rule ${index + 1} keep for | — |
| `src/components/products/northlight/NorthlightApp.tsx:803` | Move rule ${index + 1} up | — |
| `src/components/products/northlight/NorthlightApp.tsx:806` | Move rule ${index + 1} down | — |
| `src/components/products/northlight/NorthlightApp.tsx:809` | Delete rule ${index + 1} | — |
| `src/components/products/northlight/NorthlightApp.tsx:818` |  onClick={() => setDraft([{ path:  | — |
| `src/components/products/northlight/NorthlightApp.tsx:829` | Viewers keep the deployed rules until you deploy. | — |
| `src/components/products/northlight/NorthlightApp.tsx:840` | Last film segment you played | — |
| `src/components/products/northlight/NorthlightApp.tsx:840` | A film segment | — |
| `src/components/products/northlight/NorthlightApp.tsx:851` | No rule matches, so the CDN does not cache this URL. | — |
| `src/components/products/northlight/NorthlightApp.tsx:856` | Not cached: every request goes to ${live ? "the live packager" : "origin"}. | — |
| `src/components/products/northlight/NorthlightApp.tsx:877` | ${seconds.toFixed(1)} s | — |
| `src/components/products/northlight/NorthlightApp.tsx:880` | ${Math.floor(total / 60)} min ${String(total % 60).padStart(2, "0")} s | — |
| `src/components/products/northlight/NorthlightApp.tsx:886` |  aria-labelledby= | — |
| `src/components/products/northlight/NorthlightApp.tsx:887` | Progress database | — |
| `src/components/products/northlight/NorthlightApp.tsx:890` | , and with the pool empty they read from pg-main | — |
| `src/components/products/northlight/NorthlightApp.tsx:897` | Replication lag | — |
| `src/components/products/northlight/NorthlightApp.tsx:899` | Standby delay | — |
| `src/components/products/northlight/NorthlightApp.tsx:912` | Streaming replica | — |
| `src/components/products/northlight/NorthlightApp.tsx:914` |  data-label= | — |
| `src/components/products/northlight/NorthlightApp.tsx:917` |  data-label= | — |
| `src/components/products/northlight/NorthlightApp.tsx:920` | Standby delay | — |
| `src/components/products/northlight/NorthlightApp.tsx:925` | ${instance.id} standby delay | — |
| `src/components/products/northlight/NorthlightApp.tsx:943` | ${share}% of viewers | — |
| `src/components/products/northlight/NorthlightApp.tsx:943` | Out of the pool | — |
| `src/components/products/northlight/NorthlightApp.tsx:953` | Queries running on the replicas | — |
| `src/components/products/northlight/NorthlightApp.tsx:969` | No queries are running on the replicas. | — |
| `src/components/products/northlight/scenes.ts:36` | rgba(255,255,255,${a}) | — |
| `src/components/products/northlight/scenes.ts:42` | rgba(240,244,248,0.8) | — |
| `src/components/products/northlight/scenes.ts:63` | rgba(240,194,122,0.16) | — |
| `src/components/products/northlight/scenes.ts:77` | rgba(205,218,226,${0.07 + i * 0.006}) | — |
| `src/components/products/northlight/scenes.ts:90` | rgba(242,194,126,${0.5 - i * 0.025}) | — |
| `src/components/products/northlight/scenes.ts:126` | rgba(120,240,190,0.32) | — |
| `src/components/products/northlight/scenes.ts:126` | rgba(90,200,170,0.2) | — |
| `src/components/products/northlight/scenes.ts:133` | rgba(90,110,140,0.35) | — |
| `src/components/products/northlight/scenes.ts:145` | rgba(60,75,100,0.5) | — |
| `src/components/products/northlight/scenes.ts:158` | rgba(255,240,200,0.18) | — |
| `src/components/products/northlight/scenes.ts:178` | rgba(${warm},${0.06 + hash(i + 3) * 0.12}) | — |
| `src/components/products/northlight/scenes.ts:185` | rgba(40,25,30,0.9) | — |
| `src/components/products/northlight/scenes.ts:199` | rgba(255,210,150,0.12) | — |
| `src/components/products/northlight/scenes.ts:214` | rgba(230,220,210,0.12) | — |
| `src/components/products/northlight/scenes.ts:230` | rgba(240,140,60,0.25) | — |
| `src/components/products/northlight/scenes.ts:243` | rgba(95,196,184,0.7) | — |
| `src/components/products/northlight/scenes.ts:244` | rgba(95,196,184,0.12) | — |
| `src/components/products/northlight/scenes.ts:302` | rgba(226,118,58,0.18) | — |
| `src/components/products/northlight/scenes.ts:319` | rgba(255,${180 + Math.floor(hash(i) * 60)},120,${1 - life}) | — |
| `src/components/products/porch/PorchApp.tsx:20` |  } \| { name:  | — |
| `src/components/products/porch/PorchApp.tsx:24` | ${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"} | — |
| `src/components/products/porch/PorchApp.tsx:51` | Your session ended. Sign in again. | — |
| `src/components/products/porch/PorchApp.tsx:56` |  : view.name ===  | — |
| `src/components/products/porch/PorchApp.tsx:56` |  ? `/neighbors/${view.id}` :  | — |
| `src/components/products/porch/PorchApp.tsx:68` |  aria-hidden= | — |
| `src/components/products/porch/PorchApp.tsx:71` | Sign in to Porch | — |
| `src/components/products/porch/PorchApp.tsx:72` | Ravenswood, Chicago | — |
| `src/components/products/porch/PorchApp.tsx:80` |  defaultValue= | — |
| `src/components/products/porch/PorchApp.tsx:80` |  autoComplete= | — |
| `src/components/products/porch/PorchApp.tsx:84` |  defaultValue= | — |
| `src/components/products/porch/PorchApp.tsx:84` |  autoComplete= | — |
| `src/components/products/porch/PorchApp.tsx:89` | New to the neighborhood? Ask a neighbor for an invite. | — |
| `src/components/products/porch/PorchApp.tsx:99` |  aria-hidden= | — |
| `src/components/products/porch/PorchApp.tsx:105` |  aria-current={view.name ===  | — |
| `src/components/products/porch/PorchApp.tsx:105` |  : undefined} onClick={() => setView({ name:  | — |
| `src/components/products/porch/PorchApp.tsx:153` | local-${items.length} | — |
| `src/components/products/porch/PorchApp.tsx:153` | , createdAt:  | — |
| `src/components/products/porch/PorchApp.tsx:158` | Share something with Ravenswood | — |
| `src/components/products/porch/PorchApp.tsx:164` | ${viewer}-${generation} | — |
| `src/components/products/porch/PorchApp.tsx:172` | This week in Ravenswood | — |
| `src/components/products/porch/PorchApp.tsx:185` | 29°F, light snow after 4 PM. | — |
| `src/components/products/porch/PorchApp.tsx:202` | Support view | — |
| `src/components/products/porch/PorchApp.tsx:212` | Theo Park, Winchester Ave | — |
| `src/components/products/porch/PorchApp.tsx:213` | June Whitaker, Hermitage Ave | — |
| `src/components/products/porch/PorchApp.tsx:237` | Something went wrong loading posts. Refresh to try again. | — |
| `src/components/products/porch/PorchApp.tsx:260` |  aria-label= | — |
| `src/components/products/porch/PorchApp.tsx:270` | You’re all caught up. That’s everything from the last day. | — |
| `src/components/products/porch/PorchApp.tsx:282` | Show more posts | — |
| `src/components/products/porch/PorchApp.tsx:292` |  style={{ background: person.tone, width: size, height: size, fontSize: size * 0.36 }} aria-hidden= | — |
| `src/components/products/porch/PorchApp.tsx:308` | Shared with ${count} neighbors | — |
| `src/components/products/porch/PorchApp.tsx:308` | Sharing with ${count} neighbors… | ellipsis |
| `src/components/products/porch/PorchApp.tsx:312` |  aria-label= | — |
| `src/components/products/porch/PorchApp.tsx:326` | You’re all caught up. That’s everything from the last day. | — |
| `src/components/products/porch/PorchApp.tsx:339` |  onClick={() => open( | — |
| `src/components/products/porch/PorchApp.tsx:377` | ${timeOf(post.createdAt)}, ${post.createdAt.slice(11, 19)} | — |
| `src/components/products/porch/PorchApp.tsx:404` |  aria-label= | — |
| `src/components/products/porch/PorchApp.tsx:410` | M168 66 L174 40 L190 58 Z M232 66 L226 40 L210 58 Z | — |
| `src/components/products/porch/PorchApp.tsx:411` | M172 72 h56 M168 84 h64 | — |
| `src/components/products/porch/PorchApp.tsx:411` |  strokeWidth= | — |
| `src/components/products/porch/PorchApp.tsx:414` | M196 102 l4 4 l4 -4 | — |
| `src/components/products/porch/PorchApp.tsx:414` |  strokeWidth= | — |
| `src/components/products/porch/PorchApp.tsx:415` | M270 150 q40 -10 30 -50 | — |
| `src/components/products/porch/PorchApp.tsx:415` |  strokeWidth= | — |
| `src/components/products/porch/PorchApp.tsx:415` |  strokeLinecap= | — |
| `src/components/products/porch/PorchApp.tsx:421` |  aria-label= | — |
| `src/components/products/porch/PorchApp.tsx:437` |  aria-label= | — |
| `src/components/products/porch/PorchApp.tsx:441` | translate(${30 + i * 125} 60) | — |
| `src/components/products/porch/PorchApp.tsx:442` | M0 30 L50 0 L100 30 Z | — |
| `src/components/products/porch/PorchApp.tsx:457` |  aria-labelledby= | — |
| `src/components/products/porch/PorchApp.tsx:458` | Auth rollout | — |
| `src/components/products/porch/PorchApp.tsx:459` | Share of new sign-ins that auth 2.14.0 handles. The rest go to 2.13.4. A browser keeps its group between attempts. | — |
| `src/components/products/porch/PorchApp.tsx:460` |  aria-label= | — |
| `src/components/products/porch/PorchApp.tsx:468` |  aria-labelledby= | — |
| `src/components/products/porch/PorchApp.tsx:469` | Session signing keys | — |
| `src/components/products/porch/PorchApp.tsx:470` | Published keys go into the JWKS document that feed-api reads every 30 seconds. | — |
| `src/components/products/porch/PorchApp.tsx:485` | porch-2026-09 | — |
| `src/components/products/porch/PorchApp.tsx:493` | porch-2026-11 | — |
| `src/components/products/porch/PorchApp.tsx:496` | Published, in feed-api cache | — |
| `src/components/products/porch/PorchApp.tsx:496` | Published, waiting for feed-api refresh | — |
| `src/components/products/porch/PorchApp.tsx:496` | Not published | — |
| `src/components/products/porch/PorchApp.tsx:518` | ${NEIGHBORS[id].name} (${account.followers.toLocaleString()}) | — |
| `src/components/products/porch/PorchApp.tsx:519` | ${Math.round(seconds / 60)} min | — |
| `src/components/products/porch/PorchApp.tsx:519` | ${Math.round(seconds)} s | — |
| `src/components/products/porch/PorchApp.tsx:522` |  aria-labelledby= | — |
| `src/components/products/porch/PorchApp.tsx:530` | Writes waiting | — |
| `src/components/products/porch/PorchApp.tsx:532` | Writes per second | — |
| `src/components/products/porch/PorchApp.tsx:546` | idle-${index} | — |
| `src/components/products/porch/PorchApp.tsx:549` | Idle, no partition assigned | — |
| `src/components/products/porch/PorchApp.tsx:556` | Consumers in the group | — |
| `src/components/products/porch/PorchApp.tsx:567` |  aria-labelledby= | — |
| `src/components/products/porch/PorchApp.tsx:568` | Events import | — |
| `src/components/products/porch/PorchApp.tsx:570` |  : runtime.importPaused ?  | — |
| `src/components/products/porch/PorchApp.tsx:575` | Resume import | — |
| `src/components/products/porch/PorchApp.tsx:575` | Pause import | — |
| `src/components/products/porch/PorchApp.tsx:579` |  aria-labelledby= | — |
| `src/components/products/porch/PorchApp.tsx:580` | Fan out on read | — |
| `src/components/products/porch/PorchApp.tsx:581` | Accounts above the threshold skip the fanout. Feed-api merges their posts in when a feed loads, which adds about 12 ms per account to each feed page. | — |
| `src/components/products/porch/PorchApp.tsx:582` |  aria-label= | — |
| `src/components/products/porch/PorchApp.tsx:585` | Over ${value.toLocaleString()} | — |
| `src/components/products/porch/PorchApp.tsx:591` | ${accounts.toLocaleString()} ${accounts === 1 ? "account is" : "accounts are"} read at request time${named.length && accounts <= 4 ?  | — |
| `src/components/products/porch/PorchApp.tsx:592` | Every post is copied into followers’ feeds. | — |
| `src/components/projects/SideProjectsView.tsx:12` | mt-5 max-w-[16em] font-[family-name:var(--font-geist)] text-[clamp(2.6rem,5vw,4.15rem)] font-medium leading-[1.15] tracking-[-0.02em] | — |
| `src/components/projects/SideProjectsView.tsx:20` | noopener noreferrer | — |
| `src/components/projects/SideProjectsView.tsx:21` | group grid gap-8 border-b border-[#e6ddd2] py-12 transition-colors duration-200 hover:bg-[#fffdf9] md:grid-cols-[minmax(0,1.4fr)_auto] md:items-end md:py-16 | — |
| `src/components/projects/SideProjectsView.tsx:25` | mt-5 block font-[family-name:var(--font-geist)] text-[clamp(2.2rem,3.5vw,3.1rem)] font-medium leading-[1.2] tracking-[-0.02em] | — |
| `src/components/projects/SideProjectsView.tsx:35` | (opens in a new tab) | — |
| `src/components/projects/SideProjectsView.tsx:44` | noopener noreferrer | — |
| `src/components/projects/SideProjectsView.tsx:45` | group grid gap-6 border-b border-[#e6ddd2] py-12 transition-colors duration-200 hover:bg-[#fffdf9] md:grid-cols-[minmax(0,1.4fr)_auto] md:items-end | — |
| `src/components/projects/SideProjectsView.tsx:49` | mt-4 block font-[family-name:var(--font-geist)] text-[clamp(1.85rem,2.4vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.02em] | — |
| `src/components/projects/SideProjectsView.tsx:59` | (opens in a new tab) | — |
| `src/components/projects/SideProjectsView.tsx:67` | group grid gap-6 border-b border-[#e6ddd2] py-12 transition-colors duration-200 hover:bg-[#fffdf9] md:grid-cols-[minmax(0,1.4fr)_auto] md:items-end | — |
| `src/components/projects/SideProjectsView.tsx:70` | In the browser | — |
| `src/components/projects/SideProjectsView.tsx:71` | mt-4 block font-[family-name:var(--font-geist)] text-[clamp(1.85rem,2.4vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.02em] | — |
| `src/components/sre/AlertRuleWorkbench.tsx:51` | Enter valid JSON with signal, threshold and forSeconds. | — |
| `src/components/sre/AlertRuleWorkbench.tsx:62` | Rule experiment, outside the graded lab | — |
| `src/components/sre/AlertRuleWorkbench.tsx:63` | Test an alert rule before it pages someone. | — |
| `src/components/sre/AlertRuleWorkbench.tsx:67` | Warehouse util uses a 0–1 fraction. | — |
| `src/components/sre/AlertRuleWorkbench.tsx:68` | CPU uses a 0–1 fraction. | — |
| `src/components/sre/AlertRuleWorkbench.tsx:85` | Multiwindow burn rate | — |
| `src/components/sre/AlertRuleWorkbench.tsx:87` | Warehouse util fraction | — |
| `src/components/sre/AlertRuleWorkbench.tsx:87` | CPU fraction | — |
| `src/components/sre/AlertRuleWorkbench.tsx:101` | 0 && value | — |
| `src/components/sre/AlertRuleWorkbench.tsx:116` | = 0 && value | — |
| `src/components/sre/AlertRuleWorkbench.tsx:149` | Rule applied. | — |
| `src/components/sre/AlertRuleWorkbench.tsx:154` | Test alert scenario | — |
| `src/components/sre/AlertRuleWorkbench.tsx:158` | Warehouse busy | — |
| `src/components/sre/AlertRuleWorkbench.tsx:159` | Late batches | — |
| `src/components/sre/AlertRuleWorkbench.tsx:160` | Short ingest spike | — |
| `src/components/sre/AlertRuleWorkbench.tsx:161` | Sustained rejects | — |
| `src/components/sre/AlertRuleWorkbench.tsx:162` | Missing metrics | — |
| `src/components/sre/AlertRuleWorkbench.tsx:166` | Short failure spike | — |
| `src/components/sre/AlertRuleWorkbench.tsx:167` | Sustained failure | — |
| `src/components/sre/AlertRuleWorkbench.tsx:168` | Missing metrics | — |
| `src/components/sre/AlertRuleWorkbench.tsx:184` | No eligible measurements. Missing data cannot satisfy the rule. | — |
| `src/components/sre/AlertRuleWorkbench.tsx:185` | At ${current.t.toFixed(0)}s, signal ${current.value.toFixed(2)} / threshold ${rule.threshold}. Condition held ${current.heldSeconds.toFixed(0)}s; requires ${rule.forSeconds}s. | — |
| `src/components/sre/AlertRuleWorkbench.tsx:194` |  · signal ${row.value.toFixed(2)} | — |
| `src/components/sre/CascadeLab.tsx:47` | In Guided, you finish the current step before the next one opens. | — |
| `src/components/sre/CascadeLab.tsx:52` | In Practice, the controls stay open after you have seen the incident once. | — |
| `src/components/sre/CascadeLab.tsx:57` | Challenge starts mid-incident. The prompt does not name the fix. A pass comes from the numbers. | — |
| `src/components/sre/CascadeLab.tsx:70` | Provider work (ms) | — |
| `src/components/sre/CascadeLab.tsx:72` | Attempt timeout (ms) | — |
| `src/components/sre/CascadeLab.tsx:73` | Client deadline (ms) | — |
| `src/components/sre/CascadeLab.tsx:74` | Backoff (ms) | — |
| `src/components/sre/CascadeLab.tsx:75` | Cancel abandoned work | — |
| `src/components/sre/CascadeLab.tsx:76` | Propagate deadline | — |
| `src/components/sre/CascadeLab.tsx:77` | Shed at open checkouts | — |
| `src/components/sre/CascadeLab.tsx:96` | The gateway is quiet until the clock moves. A healthy window is one provider call per checkout, and the call finishes well inside the attempt timeout. | — |
| `src/components/sre/CascadeLab.tsx:97` | Run a healthy baseline | — |
| `src/components/sre/CascadeLab.tsx:102` | Healthy checkouts are succeeding. Each trace has one provider span, and the provider slots are mostly free. | — |
| `src/components/sre/CascadeLab.tsx:103` | Slow the provider, and keep the timeout long enough to cover it | — |
| `src/components/sre/CascadeLab.tsx:115` | Provider work is now hundreds of milliseconds. Success still holds, because payment waits long enough for that one call and does not retry. | — |
| `src/components/sre/CascadeLab.tsx:116` | Shorten the timeout and allow four retries | — |
| `src/components/sre/CascadeLab.tsx:121` | Payment is giving up before the provider finishes, then calling again. The log says the slot was kept. Open a trace and count the provider spans. The timeline uses those same events. | — |
| `src/components/sre/CascadeLab.tsx:122` | Cap retries, and release the slot on timeout | — |
| `src/components/sre/CascadeLab.tsx:132` | The extra calls stopped, and the slots drained. Success is still low, because the attempt timeout is shorter than the provider work. The shopper never receives the slow answer. | — |
| `src/components/sre/CascadeLab.tsx:133` | Wait long enough for the provider work | — |
| `src/components/sre/CascadeLab.tsx:138` | The first provider call now finishes, so payment does not retry. Success is back, and the slots are no longer pinned full. Check this run when the last 5 seconds agree. | — |
| `src/components/sre/CascadeLab.tsx:147` | ${mode}-${nonce} | — |
| `src/components/sre/CascadeLab.tsx:262` | ${CONTROL_LABELS[key as keyof CascadeControls]} → ${value === null ? "off" : value} | deco-glyph |
| `src/components/sre/CascadeLab.tsx:278` | Guided configuration change | — |
| `src/components/sre/CascadeLab.tsx:378` | Charge success collapsed. | — |
| `src/components/sre/CascadeLab.tsx:389` | Assessment passed · paused | — |
| `src/components/sre/CascadeLab.tsx:390` | Review needed · paused | — |
| `src/components/sre/CascadeLab.tsx:398` |  aria-label= | — |
| `src/components/sre/CascadeLab.tsx:438` | Your objective. | — |
| `src/components/sre/CascadeLab.tsx:448` | Your objective. | — |
| `src/components/sre/CascadeLab.tsx:456` | What counts as recovery? | — |
| `src/components/sre/CascadeLab.tsx:458` | At least 8 completed checkouts in the last 5 seconds. | — |
| `src/components/sre/CascadeLab.tsx:510` | Simulation speed | — |
| `src/components/sre/CascadeLab.tsx:530` | cascade-result ${grade.ok ? "is-ok" : ""} | — |
| `src/components/sre/CascadeLab.tsx:534` |  Completion saved in this browser. | — |
| `src/components/sre/CascadeLab.tsx:535` |  Change a control, advance the clock, then check again. | — |
| `src/components/sre/CascadeLab.tsx:548` | The clock has not started. | — |
| `src/components/sre/CascadeLab.tsx:582` | Open checkouts | — |
| `src/components/sre/CascadeLab.tsx:589` | Finished in 5s | — |
| `src/components/sre/CascadeLab.tsx:595` | Checkout p99 | — |
| `src/components/sre/CascadeLab.tsx:608` | Checkout failed | — |
| `src/components/sre/CascadeLab.tsx:609` | Failed share | — |
| `src/components/sre/CascadeLab.tsx:615` | ${Math.round((1 - view.successRate) * 100)}% | — |
| `src/components/sre/CascadeLab.tsx:618` | ${Math.round(service.errorRate * 100)}% | — |
| `src/components/sre/CascadeLab.tsx:624` | Slots in use | — |
| `src/components/sre/CascadeLab.tsx:636` | Measured work | — |
| `src/components/sre/CascadeLab.tsx:640` | ${Math.round(view.measuredProviderMs)} ms | — |
| `src/components/sre/CascadeLab.tsx:659` | Your hypothesis and evidence | — |
| `src/components/sre/CascadeLab.tsx:665` | Which dependency is slow? What evidence supports your next action? | templated-title |
| `src/components/sre/CascadeLab.tsx:673` | Adjust the checkout | — |
| `src/components/sre/CascadeLab.tsx:678` | still waiting for a sample | — |
| `src/components/sre/CascadeLab.tsx:679` | ${Math.round(view.measuredProviderMs)} ms | — |
| `src/components/sre/CascadeLab.tsx:684` | Provider work | — |
| `src/components/sre/CascadeLab.tsx:685` | How long the external provider keeps a slot once it starts. New attempts use this value. Work already running keeps the duration it started with. | — |
| `src/components/sre/CascadeLab.tsx:696` | Extra provider calls after the first attempt times out. Zero means payment makes one call and stops. | — |
| `src/components/sre/CascadeLab.tsx:705` | Attempt timeout | — |
| `src/components/sre/CascadeLab.tsx:706` | Payment gives up on a provider attempt after this long. If the provider is still working, a retry starts only while the retry limit allows it. | — |
| `src/components/sre/CascadeLab.tsx:715` | Client deadline | — |
| `src/components/sre/CascadeLab.tsx:716` | The gateway returns a timeout if the checkout is still open after this long. | — |
| `src/components/sre/CascadeLab.tsx:729` | Release the provider slot when the attempt times out | — |
| `src/components/sre/CascadeLab.tsx:736` | Refuse a provider call that cannot finish before the client deadline | — |
| `src/components/sre/CascadeLab.tsx:745` | Shed a new checkout when too many are already open | — |
| `src/components/sre/CascadeLab.tsx:749` | Open checkouts before shedding | — |
| `src/components/sre/CascadeLab.tsx:750` | At this many open checkouts, the gateway rejects the new one and does not call checkout. | — |
| `src/components/sre/CascadeLab.tsx:764` |  aria-label= | — |
| `src/components/sre/CascadeLab.tsx:770` | telemetry-tab-${item.id} | — |
| `src/components/sre/CascadeLab.tsx:790` | telemetry-tab-${TABS[next].id} | — |
| `src/components/sre/CascadeLab.tsx:803` | telemetry-tab-${tab} | — |
| `src/components/sre/CascadeLab.tsx:828` | All services | — |
| `src/components/sre/CascadeLab.tsx:864` | e.g. tr-1 or timeout | — |
| `src/components/sre/CascadeLab.tsx:877` | ${row.traceId} ${row.message} | — |
| `src/components/sre/CascadeLab.tsx:883` | No events match these filters. Broaden the service, event or text filter. | — |
| `src/components/sre/CascadeLab.tsx:884` | No log events yet. Play or step the clock. | — |
| `src/components/sre/CascadeLab.tsx:892` | Your operational decisions | — |
| `src/components/sre/CascadeLab.tsx:909` | System events | — |
| `src/components/sre/CascadeLab.tsx:912` | The timeline fills from the same events as the log. | — |
| `src/components/sre/CascadeLab.tsx:923` |  aria-label= | — |
| `src/components/sre/CascadeLab.tsx:925` | Investigation in progress | — |
| `src/components/sre/CascadeLab.tsx:931` | Finished / successful in 5s | — |
| `src/components/sre/CascadeLab.tsx:937` | Provider calls / checkout | — |
| `src/components/sre/CascadeLab.tsx:941` | Checkout p99 | — |
| `src/components/sre/CascadeLab.tsx:944` | ${Math.round(view.gatewayP99Ms)} ms | — |
| `src/components/sre/CascadeLab.tsx:949` | Provider slots / queued | — |
| `src/components/sre/CascadeLab.tsx:958` | No configuration changes | — |
| `src/components/sre/CascadeLab.tsx:964` | Your hypothesis: | — |
| `src/components/sre/CascadeLab.tsx:980` | After the lesson | — |
| `src/components/sre/CascadeLab.tsx:994` | ${(view.successRate * 100).toFixed(1)}% | — |
| `src/components/sre/CascadeLab.tsx:1000` | Checkout success | — |
| `src/components/sre/CascadeLab.tsx:1002` | Finished checkouts that returned in time, divided by every checkout that finished, including timeouts and sheds. | — |
| `src/components/sre/CascadeLab.tsx:1005` | Provider calls per checkout | — |
| `src/components/sre/CascadeLab.tsx:1007` | Provider spans on those finished checkouts, divided by the number of finished checkouts. | — |
| `src/components/sre/CascadeLab.tsx:1010` | Provider slot use | — |
| `src/components/sre/CascadeLab.tsx:1011` | ${Math.round(view.providerUtilization * 100)}% | — |
| `src/components/sre/CascadeLab.tsx:1012` | Slots running provider work, divided by ${view.providerSlots}. This stays at or under 100%. Extra attempts wait in the queue. | — |
| `src/components/sre/CascadeLab.tsx:1016` | ${Math.round(view.gatewayP99Ms)} ms | — |
| `src/components/sre/CascadeLab.tsx:1017` | The slow end of checkout duration, from accept to the gateway result, over the same finished checkouts. | — |
| `src/components/sre/CascadeLab.tsx:1020` | Successful arrivals | — |
| `src/components/sre/CascadeLab.tsx:1021` | ${view.okPerSec.toFixed(1)} /s | — |
| `src/components/sre/CascadeLab.tsx:1022` | Checkouts that returned in time, per second. The arrival rate is ${view.controls.arrivalRate} per second. | — |
| `src/components/sre/CascadeLab.tsx:1025` | Measured provider work | — |
| `src/components/sre/CascadeLab.tsx:1029` | ${Math.round(view.measuredProviderMs)} ms | — |
| `src/components/sre/CascadeLab.tsx:1031` | The middle of provider work durations started in this window. | — |
| `src/components/sre/CascadeLab.tsx:1103` | Spans for ${trace.traceId} | — |
| `src/components/sre/CascadeLab.tsx:1118` | Inspect ${span.service} | — |
| `src/components/sre/CascadeLab.tsx:1124` | parent ${span.parentId} | — |
| `src/components/sre/CascadeLab.tsx:1133` | ${Math.min(100 - left, width)}% | — |
| `src/components/sre/CascadeLab.tsx:1142` |  · work ${Math.round(span.workMs)} ms | — |
| `src/components/sre/CascadeLab.tsx:1144` |  · queued ${Math.round(span.queueMs)} ms | — |
| `src/components/sre/CascadeLab.tsx:1159` |  tabIndex={0} aria-label= | — |
| `src/components/sre/CascadeLab.tsx:1162` | ${row.t}-${row.spanId}-${row.kind}-${index} | — |
| `src/components/sre/CascadePortrait.tsx:35` | Topology view | — |
| `src/components/sre/CascadePortrait.tsx:37` | Service dependencies | — |
| `src/components/sre/CascadePortrait.tsx:42` | Zoom out topology | — |
| `src/components/sre/CascadePortrait.tsx:46` | Topology zoom | — |
| `src/components/sre/CascadePortrait.tsx:51` | Zoom in topology | — |
| `src/components/sre/CascadePortrait.tsx:74` | Service map; scroll to pan when zoomed | — |
| `src/components/sre/CascadePortrait.tsx:78` | Checkout service dependencies | — |
| `src/components/sre/CascadePortrait.tsx:148` | ${Math.round(read.meter * 100)}% | — |
| `src/components/sre/CascadePortrait.tsx:182` |  : success < 0.8 ?  | — |
| `src/components/sre/CascadePortrait.tsx:182` | = 0.95 ? "good" : success | — |
| `src/components/sre/CascadePortrait.tsx:199` |  : p99Ms > 0 ?  | — |
| `src/components/sre/CascadePortrait.tsx:206` | of ${view.providerSlots} | — |
| `src/components/sre/CascadePortrait.tsx:224` | ${view.providerQueue} waiting | — |
| `src/components/sre/CascadePortrait.tsx:224` | none waiting | — |
| `src/components/sre/CascadePortrait.tsx:227` | no sample yet | — |
| `src/components/sre/CascadePortrait.tsx:228` | ${Math.round(view.measuredProviderMs)} ms measured | — |
| `src/components/sre/CascadePortrait.tsx:229` | ${waiting} · ${measured} | — |
| `src/components/sre/CascadePortrait.tsx:233` | no finishes yet | — |
| `src/components/sre/CascadePortrait.tsx:234` | ${view.openJourneys} open | — |
| `src/components/sre/CascadePortrait.tsx:236` | p99 ${Math.round(p99Ms)} ms | — |
| `src/components/sre/CascadePortrait.tsx:237` | ${view.openByService.payment} open | — |
| `src/components/sre/CascadePortrait.tsx:248` | ${Math.round(success * 100)} | — |
| `src/components/sre/CascadePortrait.tsx:250` | in the last 5 seconds | — |
| `src/components/sre/CascadePortrait.tsx:267` | spans per checkout | — |
| `src/components/sre/CascadePortrait.tsx:280` | ${Math.round(util * 100)} | — |
| `src/components/sre/CascadePortrait.tsx:282` | ${view.providerBusy} of ${view.providerSlots} running | — |
| `src/components/sre/CascadePortrait.tsx:283` |  : util > 0 ?  | — |
| `src/components/sre/CascadePortrait.tsx:287` | ${Math.round(view.gatewayP99Ms)} | — |
| `src/components/sre/CascadePortrait.tsx:289` | shopper's wait | — |
| `src/components/sre/CascadePortrait.tsx:326` | Provider slots | — |
| `src/components/sre/CascadePortrait.tsx:331` | ${view.providerQueue} waiting | — |
| `src/components/sre/CascadePortrait.tsx:332` | none waiting | — |
| `src/components/sre/CascadePortrait.tsx:337` | ${view.providerBusy} of ${view.providerSlots} provider slots in use | — |
| `src/components/sre/CascadeTrends.tsx:24` | Checkout evidence | — |
| `src/components/sre/CascadeTrends.tsx:28` | Chart time range | — |
| `src/components/sre/CascadeTrends.tsx:40` | At ${lastRow.t.toFixed(1)}s: success ${lastRow.successRate == null ? "not measured" :  | — |
| `src/components/sre/CascadeTrends.tsx:40` | }, provider slots ${(lastRow.providerUtilization * 100).toFixed(0)}% full, checkout p99 ${Math.round(lastRow.gatewayP99Ms)} ms. Each point summarizes the trailing 5 seconds. | — |
| `src/components/sre/CascadeTrends.tsx:41` | Step or play the clock to collect measurements. Missing success samples stay empty. | — |
| `src/components/sre/CascadeTrends.tsx:53` | % · trailing 5s | — |
| `src/components/sre/CascadeTrends.tsx:58` | Checkout success and provider utilization percentages over simulation time | — |
| `src/components/sre/CascadeTrends.tsx:124` | Checkout latency p99 | — |
| `src/components/sre/CascadeTrends.tsx:125` | ms · finished checkouts in trailing 5s | — |
| `src/components/sre/CascadeTrends.tsx:130` | Checkout p99 latency in milliseconds over simulation time | — |
| `src/components/sre/CascadeTrends.tsx:165` | Exact recent measurements | — |
| `src/components/sre/CascadeTrends.tsx:168` | Latest ten samples; time is simulation seconds | — |
| `src/components/sre/CascadeTrends.tsx:174` | Checkout p99 (ms) | — |
| `src/components/sre/CourseCommand.tsx:13` | Copy command | — |
| `src/components/sre/CourseCommand.tsx:29` | Select the command and copy it manually. | — |
| `src/components/sre/CourseSyllabus.tsx:21` | Hide course contents | — |
| `src/components/sre/CourseSyllabus.tsx:21` | Show course contents | — |
| `src/components/sre/CourseSyllabus.tsx:28` | /sre-labs/observability/${item.slug} | — |
| `src/components/sre/CourseWalkthrough.tsx:12` | ) throw new Error( | — |
| `src/components/sre/CourseWalkthrough.tsx:14` | This lesson needs reports/${checkpoint}.json. Run the checkpoint below first. | — |
| `src/components/sre/CourseWalkthrough.tsx:15` | This checkpoint failed. Resolve the reported issue and rerun the command before importing a new report. | — |
| `src/components/sre/CourseWalkthrough.tsx:16` |  \|\| !Number.isFinite(Date.parse(row.checkedAt)) \|\| !Array.isArray(row.checks) \|\| !row.checks.length \|\| row.checks.length > 50 \|\| !row.checks.every(check => typeof check ===  | — |
| `src/components/sre/CourseWalkthrough.tsx:16` |  && check.length > 0 && check.length <= 4000)) throw new Error( | — |
| `src/components/sre/CourseWalkthrough.tsx:16` | 0 && check.length | — |
| `src/components/sre/CourseWalkthrough.tsx:27` | baodium-course-notes-v1:${lesson.slug} | — |
| `src/components/sre/CourseWalkthrough.tsx:34` | = 0 && saved.step | — |
| `src/components/sre/CourseWalkthrough.tsx:52` | Check the evidence | — |
| `src/components/sre/CourseWalkthrough.tsx:53` |  key={title} aria-current={step === index ?  | — |
| `src/components/sre/CourseWalkthrough.tsx:58` | Check the evidence | — |
| `src/components/sre/CourseWalkthrough.tsx:61` |  && step === 0 && <div className= | — |
| `src/components/sre/CourseWalkthrough.tsx:62` | https://codespaces.new/baodium/baodium-home?ref=main | — |
| `src/components/sre/CourseWalkthrough.tsx:62` | noopener noreferrer | — |
| `src/components/sre/CourseWalkthrough.tsx:62` | Create a Codespace ↗ | deco-glyph |
| `src/components/sre/CourseWalkthrough.tsx:63` | Download Docker lab ↓ | — |
| `src/components/sre/CourseWalkthrough.tsx:64` | Codespaces opens a real workspace in GitHub. Sign-in is required; account quotas and billing apply. Wait for “Workspace ready”, then return here. Keep forwarded ports private. Stop or delete the Codes | — |
| `src/components/sre/CourseWalkthrough.tsx:67` | What you should see | — |
| `src/components/sre/CourseWalkthrough.tsx:69` | Run this checkpoint against your running stack, then import its JSON report. | — |
| `src/components/sre/CourseWalkthrough.tsx:73` | .json,application/json | — |
| `src/components/sre/CourseWalkthrough.tsx:78` | Choose a checkpoint JSON report smaller than 100 KB. | — |
| `src/components/sre/CourseWalkthrough.tsx:80` | This file is not valid JSON. | — |
| `src/components/sre/CourseWalkthrough.tsx:80` | Could not read this report. | — |
| `src/components/sre/CourseWalkthrough.tsx:85` | Passing report imported | — |
| `src/components/sre/CourseWalkthrough.tsx:86` | The report stays in this browser. It records the checkpoint run, not the current health of your stack. | x-not-y |
| `src/components/sre/CourseWalkthrough.tsx:88` | Help with this exercise | — |
| `src/components/sre/CourseWalkthrough.tsx:91` | Your lab notebook | — |
| `src/components/sre/CourseWalkthrough.tsx:92` | Write down what you expect before each step, then what you saw and how it differed. | — |
| `src/components/sre/CourseWalkthrough.tsx:93` | What I expect…\n\nWhat I saw…\n\nWhat I would try next… | ellipsis |
| `src/components/sre/CourseWalkthrough.tsx:94` | Saved on this browser when storage is available. Export to keep a copy. | — |
| `src/components/sre/CourseWalkthrough.tsx:96` | # ${lesson.title}\n\n${notes}\n | — |
| `src/components/sre/CourseWalkthrough.tsx:97` | ${lesson.slug}-notes.md | — |
| `src/components/sre/CourseWalkthrough.tsx:98` | Download notes ↓ | — |
| `src/components/sre/CourseWalkthrough.tsx:102` | ← Previous task | deco-glyph |
| `src/components/sre/GuidedLessons.tsx:24` | Guided lessons | — |
| `src/components/sre/GuidedLessons.tsx:27` | Guided lessons | — |
| `src/components/sre/GuidedLessons.tsx:28` | Learn one reliability idea at a time on a small simulated service. | — |
| `src/components/sre/GuidedLessons.tsx:39` | No lessons passed on this device yet. | — |
| `src/components/sre/GuidedLessons.tsx:39` | ${passed} of ${SRE_LESSONS.length} lessons passed on this device. | — |
| `src/components/sre/GuidedLessons.tsx:41` | Guided lessons passed | — |
| `src/components/sre/GuidedLessons.tsx:43` | /sre-labs/${next.id} | — |
| `src/components/sre/GuidedLessons.tsx:44` | Start with lesson 1 | — |
| `src/components/sre/GuidedLessons.tsx:44` | Revisit lesson 1 | — |
| `src/components/sre/GuidedLessons.tsx:44` | Continue with lesson ${SRE_LESSONS.indexOf(next) + 1} | — |
| `src/components/sre/GuidedLessons.tsx:52` |  : state?.opened ?  | — |
| `src/components/sre/GuidedLessons.tsx:59` | /sre-labs/${lesson.id} | — |
| `src/components/sre/GuidedLessons.tsx:79` |  aria-labelledby= | — |
| `src/components/sre/GuidedLessons.tsx:86` | The payments stack course | — |
| `src/components/sre/GuidedLessons.tsx:97` | Product labs | — |
| `src/components/sre/GuidedLessons.tsx:98` | Larder, Northlight, and Porch, each with incidents open in a working product with its own logs, traces, charts, code, and releases. | — |
| `src/components/sre/GuidedLessons.tsx:106` | Coding exercises | — |
| `src/components/sre/GuidedLessons.tsx:107` | Functions for fleet health, retries, rate limits, and safe delivery, written in Go, TypeScript, or Python and checked in the browser. | — |
| `src/components/sre/GuidedLessons.tsx:115` | Shorter drills | — |
| `src/components/sre/GuidedLessons.tsx:116` | Five experiments from the book on admission limits, connection pools, caching, tail latency, and deadlines between services. | — |
| `src/components/sre/GuidedLessons.tsx:123` | These lessons simulate their services in the browser. None of them deploys or changes real infrastructure. | — |
| `src/components/sre/LaboratoryShell.tsx:77` | ← Guided lessons | deco-glyph |
| `src/components/sre/LaboratoryShell.tsx:78` | Intermediate · Browser simulation | — |
| `src/components/sre/LaboratoryShell.tsx:83` | Dark workspace | — |
| `src/components/sre/LaboratoryShell.tsx:83` | Light workspace | — |
| `src/components/sre/LaboratoryShell.tsx:86` | Show guidance | — |
| `src/components/sre/LaboratoryShell.tsx:86` | Focus workspace | — |
| `src/components/sre/LaboratoryShell.tsx:92` | Exit full screen | — |
| `src/components/sre/LaboratoryShell.tsx:109` | Workspace panels | — |
| `src/components/sre/ModeTrack.tsx:10` | In Guided, you finish the current step before the next one opens. | — |
| `src/components/sre/ModeTrack.tsx:15` | In Practice, the controls stay open after you have seen the incident once. | — |
| `src/components/sre/ModeTrack.tsx:20` | Challenge starts mid-incident. The prompt does not name the fix. A pass comes from the numbers. | — |
| `src/components/sre/ModeTrack.tsx:44` | Guided, Practice, and Challenge | — |
| `src/components/sre/OperationsLab.tsx:141` |  aria-label= | — |
| `src/components/sre/OperationsLab.tsx:151` | In Guided, you finish the current step before the next one opens. | — |
| `src/components/sre/OperationsLab.tsx:153` | In Practice, the controls stay open after you have seen the incident once. | — |
| `src/components/sre/OperationsLab.tsx:154` | Challenge starts mid-incident. The prompt does not name the fix. A pass comes from the numbers. | — |
| `src/components/sre/OperationsLab.tsx:162` |  : state.t ?  | — |
| `src/components/sre/OperationsLab.tsx:164` | Simulation clock | — |
| `src/components/sre/OperationsLab.tsx:185` | Introduce origin surge | — |
| `src/components/sre/OperationsLab.tsx:185` | Deploy canary to 50% | — |
| `src/components/sre/OperationsLab.tsx:196` |  className={`ops-verdict ${grade.ok ?  | — |
| `src/components/sre/OperationsLab.tsx:198` |  Progress saved in this browser. | — |
| `src/components/sre/OperationsLab.tsx:201` |  aria-label= | — |
| `src/components/sre/OperationsLab.tsx:223` | Origin demand, the edge queue, and the replicas | — |
| `src/components/sre/OperationsLab.tsx:224` | The failures, the share, and the recovery | — |
| `src/components/sre/OperationsLab.tsx:228` | Step the healthy edge path to establish a baseline. | — |
| `src/components/sre/OperationsLab.tsx:231` | Introduce 600 origin fetches/s and observe the edge queue and failures. | — |
| `src/components/sre/OperationsLab.tsx:232` | Deploy to 50% of traffic and observe failed requests. | — |
| `src/components/sre/OperationsLab.tsx:236` | Add edge replicas or enable autoscaling. Keep traffic at 500 fetches/s or higher. | — |
| `src/components/sre/OperationsLab.tsx:237` | Roll back, or repair the release’s failure rate before increasing its exposure. | — |
| `src/components/sre/OperationsLab.tsx:247` | Recover an origin surge of at least 500 fetches/s. Keep the edge queue empty and finish five seconds without failures. | — |
| `src/components/sre/OperationsLab.tsx:248` | Demonstrate the release’s failures, then recover five seconds without failed requests. More than one configuration can succeed. | — |
| `src/components/sre/OperationsLab.tsx:258` | Successful completions · 5s | — |
| `src/components/sre/OperationsLab.tsx:262` | ${Math.round(summary.success * 100)}% | — |
| `src/components/sre/OperationsLab.tsx:266` | Failed requests · 5s | — |
| `src/components/sre/OperationsLab.tsx:270` | Queued requests | — |
| `src/components/sre/OperationsLab.tsx:270` | Canary exposure | — |
| `src/components/sre/OperationsLab.tsx:274` | ${state.controls.canaryPct}% | — |
| `src/components/sre/OperationsLab.tsx:278` | Offered requests /s | — |
| `src/components/sre/OperationsLab.tsx:290` | Origin fetches enter a bounded FIFO edge queue and are served by edge worker replicas | — |
| `src/components/sre/OperationsLab.tsx:291` | Traffic router sends requests to stable and canary releases | — |
| `src/components/sre/OperationsLab.tsx:297` | Offered traffic | — |
| `src/components/sre/OperationsLab.tsx:304` | ${recent?.queued ?? 0} queued | — |
| `src/components/sre/OperationsLab.tsx:305` | ${state.controls.canaryPct}% canary | — |
| `src/components/sre/OperationsLab.tsx:309` | FIFO · 500-request limit | — |
| `src/components/sre/OperationsLab.tsx:310` | Weighted request routing | — |
| `src/components/sre/OperationsLab.tsx:332` | ${state.controls.replicas * 100} requests/s | — |
| `src/components/sre/OperationsLab.tsx:333` | ${state.controls.releaseErrorPct}% canary faults | — |
| `src/components/sre/OperationsLab.tsx:337` | Configured edge capacity | — |
| `src/components/sre/OperationsLab.tsx:338` | Stable release is error-free | — |
| `src/components/sre/OperationsLab.tsx:345` | Evidence views | — |
| `src/components/sre/OperationsLab.tsx:359` | Edge utilization | — |
| `src/components/sre/OperationsLab.tsx:359` | Observed error rate | — |
| `src/components/sre/OperationsLab.tsx:363` | percentage of configured edge capacity used | — |
| `src/components/sre/OperationsLab.tsx:364` | failed / completed requests | — |
| `src/components/sre/OperationsLab.tsx:370` | Edge worker utilization over simulation time | — |
| `src/components/sre/OperationsLab.tsx:371` | Request error rate over simulation time | — |
| `src/components/sre/OperationsLab.tsx:426` | What this model includes | — |
| `src/components/sre/OperationsLab.tsx:429` | A bounded FIFO queue, 100 requests/s of capacity per replica, a three-second queue deadline, and rejected arrivals when the 500-request queue is full. The controller checks every five seconds and scal | — |
| `src/components/sre/OperationsLab.tsx:430` | Seeded individual request assignment to stable and canary versions. Stable requests always succeed; each canary request independently fails with the configured probability. It does not model request l | — |
| `src/components/sre/OperationsLab.tsx:441` | noopener noreferrer | — |
| `src/components/sre/OperationsLab.tsx:450` | Configuration | — |
| `src/components/sre/OperationsLab.tsx:451` | Capacity policy | — |
| `src/components/sre/OperationsLab.tsx:451` | Rollout policy | — |
| `src/components/sre/OperationsLab.tsx:456` | Offered traffic | — |
| `src/components/sre/OperationsLab.tsx:472` | Edge replicas | — |
| `src/components/sre/OperationsLab.tsx:494` | Utilization target | — |
| `src/components/sre/OperationsLab.tsx:516` | Canary exposure | — |
| `src/components/sre/OperationsLab.tsx:530` | Canary failure probability | — |
| `src/components/sre/OperationsLab.tsx:554` | After the lesson | — |
| `src/components/sre/SreChrome.tsx:22` | Payments stack course | — |
| `src/components/sre/SreChrome.tsx:26` | Guided lessons | — |
| `src/components/sre/SreChrome.tsx:27` | Guided lessons | — |
| `src/components/sre/SreChrome.tsx:40` |  aria-label= | — |
| `src/components/sre/SreExperience.tsx:68` | In Guided, you finish the current step before the next one opens. | — |
| `src/components/sre/SreExperience.tsx:73` | In Practice, the controls stay open after you have seen the incident once. | — |
| `src/components/sre/SreExperience.tsx:78` | Challenge starts mid-incident. The prompt does not name the fix. A pass comes from the numbers. | — |
| `src/components/sre/SreExperience.tsx:129` |  && nextMode ===  | — |
| `src/components/sre/SreExperience.tsx:229` | sre-mode-${lab} | — |
| `src/components/sre/SreExperience.tsx:250` |  && mode ===  | — |
| `src/components/sre/SreExperience.tsx:260` | lab-grade${grade.ok ? " lab-grade-pass" : ""} | — |
| `src/components/sre/SreExperience.tsx:271` | Back to guided lessons → | deco-glyph |
| `src/components/sre/SreExperience.tsx:285` |  aria-hidden= | — |
| `src/components/sre/SreExperience.tsx:365` | After the lesson | — |
| `src/components/sre/SreExperience.tsx:426` |  && mode ===  | — |
| `src/components/sre/SreExperience.tsx:429` |  && mode ===  | — |
| `src/components/sre/SreExperience.tsx:466` |  && mode ===  | — |
| `src/components/sre/SreExperience.tsx:484` |  && mode ===  | — |
| `src/components/sre/SreExperience.tsx:493` |  && mode ===  | — |
| `src/components/sre/SreExperience.tsx:553` | HTTP metrics | — |
| `src/components/sre/SreExperience.tsx:558` | Outbound span | — |
| `src/components/sre/SreExperience.tsx:563` | Trace context | — |
| `src/components/sre/SreExperience.tsx:568` | Structured logs | — |
| `src/components/sre/SreExperience.tsx:591` | Warehouse busy | — |
| `src/components/sre/SreExperience.tsx:592` | Short ingest spike | — |
| `src/components/sre/SreExperience.tsx:593` | Sustained ${story.noun} rejects | — |
| `src/components/sre/SreExperience.tsx:594` | Missing ${story.noun} metrics | — |
| `src/components/sre/SreExperience.tsx:599` | Sustained ${story.noun} failure | — |
| `src/components/sre/SreExperience.tsx:600` | Missing ${story.noun} metrics | — |
| `src/components/sre/SreExperience.tsx:632` | Run scenes on the rule board, including late batches. Then name which situation deserves a page under the burn-rate rule. | — |
| `src/components/sre/SreExperience.tsx:633` | Which situation deserves a page under the burn-rate rule? | templated-title |
| `src/components/sre/SreExperience.tsx:674` | exp-btn ${on ? "exp-btn-primary" : "exp-btn-ghost"} w-full justify-start | — |
| `src/components/sre/SreExperience.tsx:768` |  && mode ===  | — |
| `src/components/sre/SreExperience.tsx:779` |  && mode ===  | — |
| `src/components/sre/SreExperience.tsx:787` |  && mode !==  | — |
| `src/components/sre/SreExperience.tsx:790` |  && mode ===  | — |
| `src/components/sre/SreExperience.tsx:834` | Playback, before any signal is on | — |
| `src/components/sre/SreExperience.tsx:855` | Add HTTP metrics | — |
| `src/components/sre/SreExperience.tsx:868` | HTTP metrics | — |
| `src/components/sre/SreExperience.tsx:887` | Add the outbound span | — |
| `src/components/sre/SreExperience.tsx:905` | Outbound span | — |
| `src/components/sre/SreExperience.tsx:927` | The manifest span joins the playback trace | — |
| `src/components/sre/SreExperience.tsx:943` | Trace context | — |
| `src/components/sre/SreExperience.tsx:954` | Write a structured log | — |
| `src/components/sre/SreExperience.tsx:969` | Structured logs | — |
| `src/components/sre/SreExperience.tsx:991` | The manifest fetch is 400 ms slower | — |
| `src/components/sre/SreExperience.tsx:1028` | ${articleLabel(story.noun)} is the journey, not the host | vague |
| `src/components/sre/SreExperience.tsx:1047` | Good means success in under 300 ms | — |
| `src/components/sre/SreExperience.tsx:1066` | Docs lag spends the budget without a 500 | — |
| `src/components/sre/SreExperience.tsx:1098` | Contract mismatches are a second miss class | — |
| `src/components/sre/SreExperience.tsx:1136` | A warehouse alert pages with no failed ingest | — |
| `src/components/sre/SreExperience.tsx:1166` | The same alert misses warehouse rejects | — |
| `src/components/sre/SreExperience.tsx:1191` | Late batches spend the budget without a reject | — |
| `src/components/sre/SreExperience.tsx:1215` | The burn-rate rule, instead of warehouse util | — |
| `src/components/sre/SreExperience.tsx:1238` | A short ingest spike does not page | — |
| `src/components/sre/SreExperience.tsx:1263` | Sustained ingest rejects page | — |
| `src/components/sre/SreExperience.tsx:1296` | ${articleLabel(story.noun)} is the journey, not the CPU | vague |
| `src/components/sre/SreExperience.tsx:1316` | Good means success in under 300 ms | — |
| `src/components/sre/SreExperience.tsx:1335` | The line stays at 99.5 percent | — |
| `src/components/sre/SreExperience.tsx:1352` | The window misses 99.5 percent | — |
| `src/components/sre/SreExperience.tsx:1389` | A CPU alert pages with no failed ${story.noun} | — |
| `src/components/sre/SreExperience.tsx:1413` | The same alert misses ${story.noun} timeouts | — |
| `src/components/sre/SreExperience.tsx:1436` | The burn-rate rule, instead of CPU | — |
| `src/components/sre/SreExperience.tsx:1460` | A short spike does not page | — |
| `src/components/sre/SreExperience.tsx:1483` | A sustained failure pages | — |
| `src/components/sre/SreExperience.tsx:1505` | No samples is not a healthy window | — |
| `src/components/sre/SreExperience.tsx:1626` | Playback is slow. Turn on the missing signal and name the hop that holds the time. | — |
| `src/components/sre/SreExperience.tsx:1627` | Turn on HTTP metrics, the outbound span, trace context, and a structured log. Then show that the extra latency sits on the manifest fetch. | — |
| `src/components/sre/SreExperience.tsx:1631` | The stated target is on the chart. Decide whether this window of ${story.plural} meets that target. | — |
| `src/components/sre/SreExperience.tsx:1634` | Keep the ${story.product} SLO at 99.5%, count only ${articleFor(story.noun)} ${story.noun} that succeeds under 300 ms, and spend the budget with docs lag or contract mismatches. | — |
| `src/components/sre/SreExperience.tsx:1636` | Keep the ${story.product} SLO at 99.5%, count only ${articleFor(story.noun)} ${story.noun} that succeeds under 300 ms, and raise failures until the window spends the budget. | — |
| `src/components/sre/SreExperience.tsx:1639` | Something paged. From the ${story.product.toLowerCase()} telemetry, decide whether a ${story.client.toLowerCase()} is failing badly enough to wake someone. | — |
| `src/components/sre/SreExperience.tsx:1641` | Choose the burn-rate alert, then name the situation that deserves a page: sustained warehouse rejects, not a busy warehouse alone. | x-not-y |
| `src/components/sre/SreExperience.tsx:1642` | Choose the burn-rate alert, then name the situation that deserves a page: the sustained ${story.noun} failure. | — |
| `src/components/sre/SreExperience.tsx:1649` | Run a play start, turn the four signals on, open a trace, and choose the hop that holds the extra time. | — |
| `src/components/sre/SreExperience.tsx:1651` |  && mode ===  | — |
| `src/components/sre/SreExperience.tsx:1653` | Open a trace. Decide whether late docs upstream responses or contract mismatches left this window under 99.5 percent. | — |
| `src/components/sre/SreExperience.tsx:1655` | Read the good count against the stated target. Then mark the window as meeting it or missing it. | — |
| `src/components/sre/SreExperience.tsx:1659` | Run the ${story.plural}. Then raise docs lag or introduce contract mismatches. The allowed bad count is 0.5% of the window, because the target is 99.5%. | — |
| `src/components/sre/SreExperience.tsx:1661` | Run the ${story.plural}, then raise failures. The allowed bad count is 0.5% of the window, because the target is 99.5%. | — |
| `src/components/sre/SreExperience.tsx:1665` | Read the warehouse util line, the two burn windows, and a trace before you decide. | — |
| `src/components/sre/SreExperience.tsx:1666` | Read the CPU line, the two burn windows, and a trace before you decide. | — |
| `src/components/sre/SreExperience.tsx:1669` | On the rule board, run late batches and the other scenes. Select the burn-rate alert. A busy warehouse, a short ingest spike, and missing metrics do not deserve a page. | — |
| `src/components/sre/SreExperience.tsx:1670` | Select the burn-rate alert. The CPU spike, the short spike, and the missing metrics do not deserve a page. | — |
| `src/components/sre/TelemetryBoard.tsx:35` | ${(window.goodRate * 100).toFixed(1)}% | — |
| `src/components/sre/TelemetryBoard.tsx:37` | ${window.spent.toFixed(2)} budgets | — |
| `src/components/sre/TelemetryBoard.tsx:40` | Warehouse util over 80% | — |
| `src/components/sre/TelemetryBoard.tsx:40` | CPU over 80% | — |
| `src/components/sre/TelemetryBoard.tsx:74` | ${story.path} · ${snapshot.httpVisible ?  | — |
| `src/components/sre/TelemetryBoard.tsx:74` |  : "metrics off"} | — |
| `src/components/sre/TelemetryBoard.tsx:92` | No ${story.noun} has finished in this window yet. | — |
| `src/components/sre/TelemetryBoard.tsx:93` | ${window.good} good and ${window.bad} bad out of ${window.total}. The target allows ${window.allowedBad.toFixed(1)} bad ${story.plural} in a window of this size. Spent ${spentText}. | — |
| `src/components/sre/TelemetryBoard.tsx:112` | ${Math.round(snapshot.cpu * 100)}% | — |
| `src/components/sre/TelemetryBoard.tsx:131` | ${snapshot.t.toFixed(0)}s | — |
| `src/components/sre/TelemetryBoard.tsx:143` | No trace yet. ${story.run}. | — |
| `src/components/sre/TelemetryBoard.tsx:144` | Telemetry for ${story.plural} is off, so there is no trace to open. | — |
| `src/components/sre/TelemetryBoard.tsx:147` | mt-3 grid gap-3 sm:grid-cols-[9rem_minmax(0,1fr)] | — |
| `src/components/sre/TelemetryBoard.tsx:156` | border-[color:var(--exp-fg)] text-[color:var(--exp-fg)] | — |
| `src/components/sre/TelemetryBoard.tsx:157` | border-[color:var(--exp-line)] text-[color:var(--exp-muted)] | — |
| `src/components/sre/TelemetryBoard.tsx:178` | Structured logs are off. A plain sentence would not carry the trace id or the ${story.dependency} time. | — |
| `src/components/sre/TelemetryBoard.tsx:179` | Telemetry for ${story.plural} is off, so no log line is being recorded. | — |
| `src/components/sre/TelemetryBoard.tsx:202` | ${story.service} burn rate | — |
| `src/components/sre/TelemetryBoard.tsx:225` | CPU is how busy the host is. A high reading does not, by itself, mean customers are failing. | — |
| `src/components/sre/TelemetryBoard.tsx:226` | Warehouse util | — |
| `src/components/sre/TelemetryBoard.tsx:227` | Warehouse util is how busy the warehouse writers are. A high reading does not, by itself, mean ingest batches are failing. | — |
| `src/components/sre/TelemetryBoard.tsx:228` | Short burn is the 12-second window against the 99.5 percent budget. | — |
| `src/components/sre/TelemetryBoard.tsx:229` | Long burn is the 60-second window. A page waits until it agrees with the short window. | — |
| `src/components/sre/TelemetryBoard.tsx:230` | Clock is simulation seconds, not wall time. | x-not-y |
| `src/components/sre/TelemetryBoard.tsx:320` | exp-btn ${on ? "exp-btn-primary" : "exp-btn-ghost"} !min-h-9 !px-3 text-sm | — |
| `src/components/sre/TelemetryBoard.tsx:332` | text-[color:var(--exp-accent-text)] | — |
| `src/components/sre/TelemetryBoard.tsx:334` | text-[color:var(--exp-amber-text)] | — |
| `src/components/sre/TelemetryBoard.tsx:335` | text-[color:var(--exp-fg)] | — |
| `src/components/sre/TelemetryBoard.tsx:340` | mt-2 font-mono text-[0.75rem] uppercase tracking-[0.12em] ${tone} | — |
| `src/components/sre/TelemetryBoard.tsx:427` | Miss scale 0–${Math.round(drawing.missCeiling * 100)}% (copper, right) | — |
| `src/components/sre/TelemetryBoard.tsx:428` | Miss scale 0–100% (copper) | — |
| `src/components/sre/TelemetryBoard.tsx:439` | 0 0 ${drawing.width} ${drawing.height} | — |
| `src/components/sre/TelemetryBoard.tsx:442` | ${service} SLI miss rate on a ${Math.round(drawing.missCeiling * 100)} percent scale and ${hostLabel} over the last minute | — |
| `src/components/sre/TelemetryBoard.tsx:445` | host-${value} | — |
| `src/components/sre/TelemetryBoard.tsx:451` | var(--exp-line) | — |
| `src/components/sre/TelemetryBoard.tsx:456` | var(--exp-muted) | — |
| `src/components/sre/TelemetryBoard.tsx:465` | miss-${tick} | — |
| `src/components/sre/TelemetryBoard.tsx:469` | var(--exp-miss, #b85a3a) | — |
| `src/components/sre/TelemetryBoard.tsx:473` | ${(tick * 100).toFixed(1)}% | — |
| `src/components/sre/TelemetryBoard.tsx:474` | ${Math.round(tick * 100)}% | — |
| `src/components/sre/TelemetryBoard.tsx:477` | var(--exp-muted) | — |
| `src/components/sre/TelemetryBoard.tsx:484` | var(--exp-muted) | — |
| `src/components/sre/TelemetryBoard.tsx:494` | var(--exp-line-strong) | — |
| `src/components/sre/TelemetryBoard.tsx:501` | var(--exp-host, #1b6b62) | — |
| `src/components/sre/TelemetryBoard.tsx:509` | var(--exp-miss, #b85a3a) | — |
| `src/components/sre/TelemetryBoard.tsx:514` | ${mark.cx}-${index} | — |
| `src/components/sre/TelemetryBoard.tsx:521` | var(--exp-miss, #b85a3a) | — |
| `src/components/sre/TelemetryBoard.tsx:530` | var(--exp-miss, #b85a3a) | — |
| `src/components/ui/MetricValue.tsx:36` | instrument-value ${className} | — |
| `src/components/ui/MetricValue.tsx:38` | ml-1 text-[0.62em] font-normal tracking-normal text-[color:var(--exp-faint,var(--drill-faint))] | — |
| `src/components/ui/Segmented.tsx:39` | seg ${size === "sm" ? "seg-sm" : ""} ${className} | — |
| `src/components/ui/Segmented.tsx:52` | ${layoutId}-${option.id}-tip | — |
| `src/components/ui/Segmented.tsx:71` | seg-label ${active ? "is-active" : ""} | — |
| `src/components/ui/Segmented.tsx:73` | ${layoutId}-${option.id}-tip | — |
| `src/data/book-toc.json:12` | Resource Contention in Production | — |
| `src/data/book-toc.json:16` | Modeling Requests, Latency, and Throughput | — |
| `src/data/book-toc.json:20` | State, Identity, and the Cost of Uncertainty | — |
| `src/data/book-toc.json:24` | Service Communication and Cascading Failure | — |
| `src/data/book-toc.json:28` | Caching and Data Freshness | — |
| `src/data/book-toc.json:32` | Containers and the Reproducible Deployment | — |
| `src/data/book-toc.json:36` | Replicas, Partitions, and Shards | — |
| `src/data/book-toc.json:40` | Observability and Path Health | — |
| `src/data/book-toc.json:44` | Guardrails and Failure Containment | — |
| `src/data/book-toc.json:48` | Deployments as Controlled Experiments | — |
| `src/data/book-toc.json:52` | Service Decomposition | — |
| `src/data/book-toc.json:56` | Event-Driven Systems and Stream Processing | — |
| `src/data/book-toc.json:60` | Machine Learning Systems in Production | — |
| `src/data/book-toc.json:64` | Designing From Production Experience | vague |
| `src/data/book-toc.json:72` | Appendix A: Recovery Instrumentation and Auditing | — |
| `src/data/book-toc.json:76` | Appendix B: Four Practical System Designs | — |
| `src/data/book-toc.json:80` | Appendix C: Security, Privacy, and Cost Review | — |
| `src/data/book-toc.json:84` | Hidden Assumptions: A Blank Worksheet | — |
| `src/data/book-toc.json:92` | Further Reading | — |
| `src/data/book-toc.json:96` | Concept Guide | — |
| `src/data/book-toc.json:100` | About the Author | — |
| `src/data/news.ts:27` | Practical System Design, in the COSMOS corner | — |
| `src/data/news.ts:29` | On October 25, 2026, COSMOS published a corner on the book. Adewale Obadimu writes about production failures, from connection pools and retries through deployment. | — |
| `src/data/news.ts:30` | COSMOS, UA Little Rock | — |
| `src/data/news.ts:32` | October 25, 2026 | — |
| `src/data/news.ts:34` | Read the COSMOS corner | — |
| `src/data/news.ts:37` | COSMOS graphic for From COSMOS to Production Systems, with a portrait of Adewale Obadimu and the Practical System Design cover. | — |
| `src/data/news.ts:38` | Image from the COSMOS newsletter, October 2026. | — |
| `src/data/news.ts:40` | Buy the book | — |
| `src/data/news.ts:45` | Annual awards at Obafemi Awolowo University | — |
| `src/data/news.ts:47` | He funds an annual scholarship for students in the Faculty of Computing Science and Engineering at Obafemi Awolowo University, where he studied computer science. The September 22 note recognizes the 2 | — |
| `src/data/news.ts:48` | Adewale Obadimu on LinkedIn | — |
| `src/data/news.ts:50` | September 1, 2026 | — |
| `src/data/news.ts:52` | Read the announcement | — |
| `src/data/news.ts:55` | Poster of the 2023/2024 Academic Excellence Scholarship recipients in the Faculty of Computing Science and Engineering at Obafemi Awolowo University. | — |
| `src/data/news.ts:56` | Graphic from the September 22, 2026 LinkedIn note. | — |
| `src/data/news.ts:60` | Recipients note | — |
| `src/data/news.ts:64` | Campus listing | — |
| `src/data/news.ts:72` | Queen Tonight | — |
| `src/data/news.ts:74` | Queen Tonight is a single released under the name Baodium. Apple Music lists the recording in 2025. | — |
| `src/data/news.ts:79` | Listen on Apple Music | — |
| `src/data/news.ts:81` | Cover art for Queen Tonight, a portrait outdoors in a red hat. | — |
| `src/data/news.ts:82` | Artwork from Apple Music. | — |
| `src/data/news.ts:88` | The COSMOS team page | — |
| `src/data/news.ts:90` | The page notes a computer science degree from Obafemi Awolowo University in 2013, software work before Little Rock, and research on social bots. | — |
| `src/data/news.ts:91` | COSMOS, UA Little Rock | — |
| `src/data/news.ts:93` | September 5, 2024 | — |
| `src/data/news.ts:95` | Open the team page | — |
| `src/data/news.ts:97` | Portrait of Adewale Obadimu published on the COSMOS team page. | — |
| `src/data/news.ts:98` | Photograph from the COSMOS team page. | — |
| `src/data/news.ts:104` | Assessing the Role of Social Media Platforms in the Propagation of Toxicity | — |
| `src/data/news.ts:106` | The 2020 PhD in computer science, advised by Nitin Agarwal, studies how toxicity spreads on social platforms. | — |
| `src/data/news.ts:107` | UA Little Rock ScholarWorks | — |
| `src/data/news.ts:111` | Open the dissertation | — |
| `src/data/news.ts:113` | The repository page has no portrait. | — |
| `src/data/news.ts:118` | Outstanding COSMOS Research Award | — |
| `src/data/news.ts:120` | COSMOS posted the UA Little Rock Open House results. The Outstanding COSMOS Research Award went to Nihal Hussain Muhammad, Adewale Obadimu, and Zachary Stine. | — |
| `src/data/news.ts:121` | COSMOS Research Center | — |
| `src/data/news.ts:123` | May 10, 2019 | — |
| `src/data/news.ts:125` | Read the COSMOS post | — |
| `src/data/news.ts:128` | Group photograph from the COSMOS post about the UA Little Rock Open House awards ceremony. | — |
| `src/data/news.ts:129` | Photograph from the COSMOS Research Center post. | — |
| `src/data/news.ts:135` | Second place in Make Your Mark | — |
| `src/data/news.ts:137` | UA Little Rock reported a $1,000 award for his second-place essay in the LewerMark contest. The story also records his software engineering teaching and his research with Nitin Agarwal. | — |
| `src/data/news.ts:138` | UA Little Rock News | — |
| `src/data/news.ts:140` | May 30, 2017 | — |
| `src/data/news.ts:142` | Read the university story | — |
| `src/data/news.ts:144` | Portrait of Adewale Obadimu published with the UA Little Rock story. | — |
| `src/data/news.ts:145` | Photograph from UA Little Rock News, May 30, 2017. | — |
| `src/data/play-games.ts:32` | Can you clear the 40-connection pool when the burst lands? | — |
| `src/data/play-games.ts:33` | Recommendation Service shares a pool of 40 database connections with the home page and checkout. At about 400 lookups a second and a 70 ms hold, Little's Law puts roughly 28 connections in use, which  | — |
| `src/data/play-games.ts:34` | Watch pending acquisitions and acquire wait as the arrival rate rises. The recommendation query itself stays near 70 ms, so a slower database call is not what fills the pool. | — |
| `src/data/play-games.ts:35` | When the burst ends, pending acquisitions are at zero and acquire wait stays under 50 ms. The pool size stays at 40. | — |
| `src/data/play-games.ts:36` | Cutting exposure or turning the feature flag off stops new recommendation calls from entering the pool. Growing the pool is outside the response this incident uses. | — |
| `src/data/play-games.ts:37` | Lower exposure, or a flag that is off for new traffic, drops new demand immediately. Connections already held still finish on their own clock. | — |
| `src/data/play-games.ts:38` | Acquire wait near 600 ms while the query stays near baseline means the time is spent waiting for a free connection, not running SQL. | x-not-y |
| `src/data/play-games.ts:39` | Feature flags | — |
| `src/data/play-games.ts:39` | Connection pools | — |
| `src/data/play-games.ts:39` | Little's Law | — |
| `src/data/play-games.ts:39` | Acquire wait | — |
| `src/data/play-games.ts:40` | Recommendation Service | — |
| `src/data/play-games.ts:41` | )?.chapterHref ??  | — |
| `src/data/play-games.ts:42` | )?.chapterLabel ??  | — |
| `src/data/play-games.ts:44` | Turning the flag off for new traffic stops fresh recommendation calls. The query stays near 70 ms, and acquire wait is the line that tracked the queue for a connection. | — |
| `src/data/play-games.ts:49` | 40 connections assigned. Query still near 70 ms. | — |
| `src/data/play-games.ts:54` | Traffic Surge | — |
| `src/data/play-games.ts:55` | Can you keep acquire p95 under 50 ms on the last passing stage? | — |
| `src/data/play-games.ts:56` | The chapter load test walks four stages: 300, 400, 480, and 560 lookups a second. Two of those stages pass both bars. Two do not. You choose the admission limit that stops the walk. | — |
| `src/data/play-games.ts:57` | Read acquire p95 and the rejection share on every stage the test reaches. A stage can show acquire p95 under 50 ms and still fail because rejections crossed 1 percent. | — |
| `src/data/play-games.ts:58` | The admission limit sits at 400 lookups a second. Acquire p95 stays under 50 ms and rejections stay under 1 percent on every stage the test is allowed to reach. | — |
| `src/data/play-games.ts:59` | Both bars have to clear on the same stage. The admission limit belongs on the last stage that clears both, which the table marks as 400 per second. | — |
| `src/data/play-games.ts:60` | Stopping the walk at 400 lookups a second keeps the run on the passing rows. A higher limit includes a stage the table already marks as failed. | — |
| `src/data/play-games.ts:61` | At 480 lookups a second the chapter records about 2 percent rejected, even while acquire p95 is still about 25 ms. | — |
| `src/data/play-games.ts:62` | Little's Law | — |
| `src/data/play-games.ts:62` | Admission limits | — |
| `src/data/play-games.ts:63` | Recommendation load test | — |
| `src/data/play-games.ts:65` | Ch.2 · Requests, latency, throughput | — |
| `src/data/play-games.ts:67` | 400 lookups a second is the last stage that clears both bars. That is where the admission limit belongs. | — |
| `src/data/play-games.ts:72` | 560/s rejects 120. 400/s does not. | — |
| `src/data/play-games.ts:78` | Can you stop the fraud provider when checkout is out of time? | — |
| `src/data/play-games.ts:79` | Checkout calls Fraud Service with a child deadline cut from the time it still has left, after a reserve and with a 1000 ms cap. A slow provider can still be running after checkout has already returned | — |
| `src/data/play-games.ts:80` | Watch caller time, the child deadline, and any provider work that continues after the caller returns. Those three numbers tell you whether the outbound call stopped with checkout. | — |
| `src/data/play-games.ts:81` | Leftover provider work is 0 ms for the full run, and checkout returns inside the time it had left. | — |
| `src/data/play-games.ts:82` | Passing cancellation with the child deadline stops a provider call that already started. Refusing the outbound permit is a different branch: the call never leaves. | — |
| `src/data/play-games.ts:83` | When evaluate_risk receives request.cancellation with the deadline, provider work ends when checkout is out of time. Without that signal, the provider keeps running after the caller returns. | — |
| `src/data/play-games.ts:84` | A missing outbound permit defers the assessment instead of starting the provider. That is a separate path from cancelling an in-flight call. | — |
| `src/data/play-games.ts:85` | Outbound permits | — |
| `src/data/play-games.ts:85` | Fraud provider | — |
| `src/data/play-games.ts:86` | Checkout and Fraud Service | — |
| `src/data/play-games.ts:87` | )?.chapterHref ??  | — |
| `src/data/play-games.ts:88` | )?.chapterLabel ??  | — |
| `src/data/play-games.ts:90` | evaluate_risk receives the child deadline and request.cancellation together. With those in place, the provider stops when checkout is out of time. | — |
| `src/data/play-games.ts:92` | Still running | — |
| `src/data/play-games.ts:93` | Child deadline | — |
| `src/data/play-games.ts:95` | Provider work continues after checkout returns. | — |
| `src/data/play-games.ts:100` | Cache Roulette | — |
| `src/data/play-games.ts:101` | Can one catalog read fill a missed product-metadata key? | — |
| `src/data/play-games.ts:102` | product-metadata:v1 is a cache-aside entry with a 300 second TTL. While the entry is fresh, Catalog is not called. On a miss, every concurrent reader would call Catalog unless they share one loader. | — |
| `src/data/play-games.ts:103` | Count catalog reads against the reader count, and watch for TemporarilyUnavailable(source_read_limit) when the source permit is missing. | — |
| `src/data/play-games.ts:104` | One catalog read fills the miss, and unavailable responses stay at zero for the full run. | — |
| `src/data/play-games.ts:105` | singleflight.run shares one in-flight loader for the key. That loader calls source_reads.try_acquire before it reads Catalog. | — |
| `src/data/play-games.ts:106` | Sharing the loader drops catalog reads from one-per-reader down to a single fetch for the miss. | — |
| `src/data/play-games.ts:107` | When the source permit is missing, the loader returns TemporarilyUnavailable(source_read_limit) instead of opening another catalog query. | — |
| `src/data/play-games.ts:108` | Shared loader | — |
| `src/data/play-games.ts:108` | Source permits | — |
| `src/data/play-games.ts:109` | Catalog cache | — |
| `src/data/play-games.ts:111` | Ch.5 · Caching | — |
| `src/data/play-games.ts:113` | A fresh entry returns from cache without calling Catalog. A miss shares one loader, and that loader needs a source permit before it may read Catalog. | — |
| `src/data/play-games.ts:115` | Catalog reads | — |
| `src/data/play-games.ts:118` | One missed key. Many readers. | — |
| `src/data/play-games.ts:123` | Tail Latency | — |
| `src/data/play-games.ts:124` | Can you keep acquire p95 under 50 ms while the query stays at 70? | — |
| `src/data/play-games.ts:125` | The recommendation query holds a connection for about 70 ms and stays at that hold time for the whole drill. What changes is how long a lookup waits to acquire a connection from the pool of 40. | — |
| `src/data/play-games.ts:126` | The histogram is acquire time. Keep the query line flat at 70 ms while you move the lookup rate across the chapter's load-test stages. | — |
| `src/data/play-games.ts:127` | Acquire p95 stays under 50 ms for the full run at a lookup rate the load-test table marks as passing. | — |
| `src/data/play-games.ts:128` | The tail this chapter measures is the wait for a connection. It is not a second copy of the query time. | — |
| `src/data/play-games.ts:129` | Lowering the offered lookup rate brings acquire p95 back under 50 ms. The query stays at 70 ms either way. | — |
| `src/data/play-games.ts:130` | At 400 lookups a second, acquire p95 is about 8 ms. At 560 it is about 80 ms, which is past the pass bar. | — |
| `src/data/play-games.ts:131` | Little's Law | — |
| `src/data/play-games.ts:131` | The 40-connection pool | — |
| `src/data/play-games.ts:132` | Recommendation Service | — |
| `src/data/play-games.ts:134` | Ch.2 · Requests, latency, throughput | — |
| `src/data/play-games.ts:135` | The query stays near its baseline. Acquire p95 is the tail the pass bar measures. | — |
| `src/data/play-games.ts:140` | Query flat. Acquire time climbs. | — |
| `src/data/projects.ts:16` | Interview Coach | — |
| `src/data/projects.ts:19` | Practice a technical or behavioral interview. Follow-up questions and notes are there for the next round. | — |
| `src/data/projects.ts:31` | Write a status once. The same words go to Instagram, LinkedIn, X, and the other profiles. | — |
| `src/data/site.ts:2` | Adewale Obadimu | — |
| `src/data/site.ts:3` | Adewale Obadimu, PhD | — |
| `src/data/site.ts:6` | Baodium · products and technical publishing | — |
| `src/data/site.ts:8` | Baodium is Adewale Obadimu’s home for products and technical publishing: reliability, infrastructure, and AI. | — |
| `src/data/site.ts:12` | https://scholar.google.com/citations?user=qcbM1kAAAAAJ&hl=en | — |
| `src/data/site.ts:28` | Queen Tonight | — |
| `src/data/site.ts:40` | Mami Say Boom Boom | — |
| `src/data/writing.ts:3` | Practical System Design | — |
| `src/data/writing.ts:4` | Building Reliable Systems Through Production Failures | — |
| `src/data/writing.ts:5` | Adewale Obadimu | — |
| `src/data/writing.ts:9` | https://www.amazon.com/review/create-review?asin=B0H8KKBJRH | — |

**Strings extracted:** 2739. **With banned hits:** 54.

---

## 6. Hard-coded counts

| file:line | string | Future registry field (Phase 2) |
|---|---|---|
| `src/components/sre/GuidedLessons.tsx:88` | Eight exercises on an Express checkout… | `counts.observabilityExercises` |
| `src/components/sre/GuidedLessons.tsx:116` | Five experiments from the book… | `counts.playDrills / shortLabs` |
| `src/app/sre-labs/page.tsx:11` | Eight short browser lessons… | `counts.guidedLessons` |
| `src/app/sre-labs/observability/page.tsx:9` | Eight actionable labs… | `counts.observabilityExercises` |
| `src/app/sre-labs/observability/page.tsx:92` | These eight exercises run real services… | `counts.observabilityExercises` |
| `src/components/projects/SideProjectsView.tsx:75` | 36 coding exercises… | `counts.codingExercises (functions×modes)` |
| `src/components/book/reader/BookContents.tsx:52` | Fourteen production incidents… | `counts.bookChapters / incidents` |

Also numbered lesson titles (“Lesson 1 of 2”) and padStart indexes in syllabi — replace with registry ordinals in Phase 2.

---

## 7. Lab engines

Product engines live under `src/lib/products/`. Characterization: `src/lib/products/product-labs.characterization.test.ts` (ported from `scripts/verify-product-labs.ts`). Determinism via `seeded()` / fixed constructor seeds.

| Incident | Module | State held | Resolution detection | Deterministic |
|---|---|---|---|---|
| larder/checkout-errors | src/lib/products/larder.ts (+ larder-code.ts) | pricing/reserve modules, releases, telemetry, carts | checks(): mismatch window + Maya order; resolvedAt | yes (seed 142) |
| larder/slow-checkout | src/lib/products/larder.ts | inventory RTT, releases, p95 charts | checks(): p95 window + multi-SKU order ms | yes (seed 151) |
| larder/double-charge | src/lib/products/larder.ts | charger module, charge records, refunds | checks(): extras + refunds + test-card order | yes (seed 158) |
| northlight/stalls | src/lib/products/northlight.ts (+ northlight-code.ts) | ABR module, sessions, edges, rebuffer charts | checks(): rebuffer % + mine session stalls | yes (seeded runtime) |
| northlight/frankfurt | src/lib/products/northlight.ts | edge drain, metro ratios | checks(): Frankfurt ratio + mine session | yes |
| northlight/cache-key | src/lib/products/northlight.ts | CDN rules, origin RPS, startup | checks(): start/live/mine | yes |
| northlight/resume | src/lib/products/northlight-resume.ts (+ progress code) | replicas, LSN lag, devices | checks(): stale/primary/mine | yes (seed 731) |
| porch/signin | src/lib/products/porch.ts | canary %, JWKS publish, sessions | checks(): bounces + mine sign-in | yes |
| porch/missing-posts | src/lib/products/porch.ts (+ porch-code.ts) | paginate module, feed audit | checks(): audit missing + Rosa post | yes |
| porch/slow-posts | src/lib/products/porch.ts | fan-out threshold, partitions, consumers | checks(): lag/reads/delivery | yes |

### Other lab engines (non-product)

| Engine | Module | Notes |
|---|---|---|
| Chapter 1 experience | `src/lib/experience/*` + ch1 program | verify: `npm run verify:ch1` |
| Chapter 3 ledger | chapter-3 scenarios | verify: `npm run verify:ch3` |
| Cascade (SRE + play) | `src/lib/experience/engine.ts`, play/cascade | verify: `npm run verify:cascade` / `verify:play` |
| Play drills | `src/lib/play/*` | verify: `npm run verify:play` |
| Short labs | `src/lib/experience/short-labs/*` | verify: `npm run verify:labs` |
| Coding exercises | `src/lib/labs/coding*` + workers | verify: `npm run verify:sre-coding` |

Cross-check: `npm run verify:products` and `npm test` (Vitest characterization) both green on this branch.

---

## 8. Bundle sizes (First Load JS)

Next.js 16.4.6 no longer prints the classic First Load JS column in `next build` output (Turbopack or webpack). Sizes below come from `.next/diagnostics/route-bundle-stats.json` after `next build` (Turbopack): `firstLoadUncompressedJsBytes`. Copied to `artifacts/phase-0/route-bundle-stats.json`.

| Route | First Load JS (uncompressed) |
|---|---:|
| `/sre-labs/[product]/[incident]` | 1383.4 kB |
| `/system-design/experience/chapter-1` | 1070.6 kB |
| `/play/[slug]` | 977.6 kB |
| `/system-design/experience/[slug]` | 940.8 kB |
| `/system-design/experience/chapter-3` | 898.5 kB |
| `/sre-labs/coding/[problem]` | 813.2 kB |
| `/labs` | 779.8 kB |
| `/sre-labs/alert` | 738.6 kB |
| `/sre-labs/analytics` | 738.6 kB |
| `/sre-labs/api` | 738.6 kB |
| `/sre-labs/instrument` | 738.6 kB |
| `/sre-labs/slo` | 738.6 kB |
| `/sre-labs/cascade` | 736.5 kB |
| `/system-design/[slug]` | 720.9 kB |
| `/sre-labs/capacity` | 683.8 kB |
| `/sre-labs/deployment` | 683.8 kB |
| `/play` | 672.7 kB |
| `/system-design` | 671.8 kB |
| `/sre-labs/coding` | 665.3 kB |
| `/system-design/experience` | 660.9 kB |
| `/about` | 660.7 kB |
| `/` | 654.8 kB |
| `/sre-labs/observability/[lesson]` | 651.2 kB |
| `/sre-labs/observability` | 642.7 kB |
| `/sre-labs` | 633.2 kB |
| `/news` | 621.4 kB |
| `/projects` | 621.4 kB |
| `/_not-found` | 471.3 kB |
| `/sre-labs/[product]` | 471.3 kB |

Largest: product incident workspace (~1.38 MB uncompressed First Load JS). Book chapter HTML also dominates document weight (chapter-7 HTML ~300 kB) — separate from JS First Load.

---

## 9. Baselines

Playwright driver: `e2e/phase-0-baselines.spec.ts`. Artifacts: `artifacts/phase-0/before-<route-slug>-1440x900.png` and `...-390x844.png` for every expanded public route (228 files).

---

## 10. Phase 0 stop

No UI/layout/copy changes. Pack files committed. Characterization green. Ready for Phase 1 on a new branch after merge.
