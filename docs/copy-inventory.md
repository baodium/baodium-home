# Copy inventory (Phase 2)

## [verify] list
- [verify: Interview Coach — confirm follow-up questions and notes behavior on interview.baodium.com]
- [verify: UpTo — how many networks beyond Instagram, LinkedIn, and X? replace "other networks" with that number]
- [verify: Local lab — what does a checkpoint check? Add one sentence to the Labs projects blurb after owner answers]
- [verify: E2 near-duplicate lessons — Phase 7 default: retitled (no Phase 2 merge decision); slo/api and alert/analytics kept distinct]
- [verify: incident minutes — minutes in content/data/registry-data.ts are estimates; confirm per incident]

## §5 required rewrites

| file:line | old | new | rule |
|---|---|---|---|
| `src/components/hero/HeroScene.tsx` | BAODIUM / Engineer. Philanthropist. Author. | Adewale Obadimu | §5 Home H1 |
| `src/components/hero/HeroScene.tsx` | Products, a system-design book… operate the failures… | I'm a site reliability engineer. I wrote Practical System Design… | §5 Home paragraph |
| `src/components/hero/HeroScene.tsx` | Chapter 1 lab | Try an incident | §5 Home CTA |
| `content/copy/labs.ts` | Each one runs in your browser… | All three run in your browser… | §5 Labs paragraph |
| `src/lib/products/larder.ts` | Find out why payments declines… | Find out why the payments service declines… | §5 Lab objective |
| `content/data/registry-data.ts` | Lesson titles Whether/Which… | Imperative §5 titles for lessons 01–08 | §5 Lessons |
| `src/components/sre/GuidedLessons.tsx` | Guided mode walks… / points to… decides the outcome | Guided shows every step… / links… same technique | §5 Lessons intro |
| `content/copy/labs.ts` | 8 labs… pool that runs dry… | {bookLabCount} labs from the book… pool reaching its limit… | §5 Labs card |
| `src/lib/experience/pedagogy.ts + narrator + ChapterExperience + LatencyBreakdownChart` | Ch1 metaphor/couplet strings | §5 Ch1 mechanism rewrites; delete product-change-looks-small | §5 Ch1 |
| `src/components/projects/SideProjectsView.tsx` | Interview Coach, UpTo, and the labs | Projects | §5 Projects H1 |
| `src/data/projects.ts + content/copy/projects.ts` | old project blurbs + 36 coding… | §5 Interview Coach / UpTo / Labs counts blurbs | §5 Projects |
| `src/app/news/page.tsx` | Featured news | Press and milestones | §5 News H1 |

## Format renames (sitewide)

| old | new | rule |
|---|---|---|
| Guided lessons | Lessons | §3.2 |
| Coding exercises / SRE coding roadmap | Exercises | §3.2 |
| Labs from the book / Chapter labs | Book labs | §3.2 |
| The payments stack / Hands-on course | Local lab | §3.2 |
| Product labs (as format name) | Incidents | §3.2 |
| Shorter drills / Drills | merged into Book labs | §3.2 |

## Audit seed rows (selected marketing / page copy)

| file:line | old | new | rule |
|---|---|---|---|
| `src/app/about/page.tsx:9` | ${site.credit}. engineer, philanthropist, and author. Baodium is his home for products and technical publishing. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/about/page.tsx:12` | About · ${site.credit} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/about/page.tsx:14` | Engineer, philanthropist, and author. Baodium is Adewale Obadimu’s home for products and technical publishing. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/labs/page.tsx:13` | Practice production engineering on three working products: a pantry shop, a film streaming service, and a neighborhood network, each with lo | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/labs/page.tsx:21` | ${SRE_LESSONS.length} short browser lessons, each on one reliability idea, from instrumenting a slow request to writing an alert and taking  | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/labs/page.tsx:27` | Functions for fleet health, retries, rate limits, and delivery, written in Go, TypeScript, or Python and checked in the browser. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/labs/page.tsx:28` | Open coding practice | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/labs/page.tsx:33` | Express and FastAPI services with Prometheus, Grafana, and Jaeger, running in Codespaces or on your own machine with Docker. You query real  | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/labs/page.tsx:39` | ${CHAPTERS.filter((chapter) => chapter.labKind !== "book").length} labs on the incidents in the book’s chapters, among them the recommendati | rewritten in content/ or in place (Phase 2) | anthro |
| `src/app/labs/page.tsx:40` | Open the chapter labs | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/labs/page.tsx:49` | Practice production engineering on three working products. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/layout.tsx:107` | ${geist.variable} ${geistMono.variable} ${instrument.variable} ${bookSerif.variable} ${labSans.variable} ${labSerif.variable} ${labMono.vari | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/news/page.tsx:28` | mt-5 max-w-[18em] font-[family-name:var(--font-lab-serif)] text-[clamp(2.6rem,5vw,4.15rem)] font-medium leading-[1.15] tracking-[-0.02em] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/news/page.tsx:60` | : `grid items-center gap-8 md:grid-cols-2 md:gap-12 ${reverse ? | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/news/page.tsx:64` | mt-4 font-[family-name:var(--font-lab-serif)] text-[clamp(2rem,3vw,2.7rem)] font-medium leading-[1.2] tracking-[-0.02em] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/news/page.tsx:79` | group grid items-start gap-8 md:grid-cols-[minmax(12rem,18rem)_minmax(0,1fr)] md:gap-14 | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/news/page.tsx:83` | mt-4 max-w-3xl font-[family-name:var(--font-lab-serif)] text-[clamp(1.85rem,2.4vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.02em] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/news/page.tsx:113` | flex ${frame} items-center bg-[#f4efe8] p-8 | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/news/page.tsx:116` | UA Little Rock, 2020 | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/news/page.tsx:126` | group block bg-[#f4efe8] ${banner \ | rewritten in content/ or in place (Phase 2) | \ |
| `src/app/news/page.tsx:133` | h-auto object-contain | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/news/page.tsx:134` | h-full object-cover object-top | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/news/page.tsx:152` | (opens in a new tab) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/news/page.tsx:160` | (opens in a new tab) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/opengraph-image.tsx:3` | Adewale Obadimu · engineer, builder, and author. Baodium. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/play/[slug]/page.tsx:25` | ${game.feel} ${game.matters} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/play/[slug]/page.tsx:26` | ${site.url}/play/${game.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/play/[slug]/page.tsx:28` | ${game.title} · Baodium Play | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/play/[slug]/page.tsx:30` | ${site.url}/play/${game.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/play/page.tsx:9` | Short reliability drills from Practical System Design: SLO Watch, Traffic Surge, Cascade, Cache Roulette, and Tail Latency. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/play/page.tsx:14` | Five reliability drills from Practical System Design, each running on a simulated service you can change while it runs. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/projects/page.tsx:10` | Interview Coach and UpTo. Practice interviews with follow-up questions, and write one status for every profile. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/projects/page.tsx:11` | ${site.url}/projects | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/projects/page.tsx:15` | Interview Coach and UpTo. Practice interviews with follow-up questions, and write one status for every profile. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/projects/page.tsx:16` | ${site.url}/projects | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/[product]/[incident]/page.tsx:20` | ${item.title} · ${def.name} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/[product]/[incident]/page.tsx:22` | /sre-labs/${def.id}/${item.id} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/[product]/[incident]/page.tsx:30` | ${def.id}/${incident} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/[product]/page.tsx:13` | /sre-labs/${def.id}/${def.incidents[0].id} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/alert/page.tsx:7` | Whether this failure should page someone | rewritten in content/ or in place (Phase 2) | templated-title |
| `src/app/sre-labs/alert/page.tsx:8` | Compare a CPU threshold with a multiwindow burn-rate alert on search queries. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/alert/page.tsx:9` | ${site.url}/sre-labs/alert | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/analytics/page.tsx:7` | Whether this ingest miss should page someone | rewritten in content/ or in place (Phase 2) | templated-title |
| `src/app/sre-labs/analytics/page.tsx:9` | Compare a busy warehouse host with sustained ingest failures, and decide which signal deserves a page. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/analytics/page.tsx:10` | ${site.url}/sre-labs/analytics | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/api/page.tsx:7` | Whether these API calls meet 99.5 percent | rewritten in content/ or in place (Phase 2) | templated-title |
| `src/app/sre-labs/api/page.tsx:9` | Practice an API platform SLO: count only gateway calls that succeed under 300 ms, and watch late successes spend the budget. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/api/page.tsx:10` | ${site.url}/sre-labs/api | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/capacity/page.tsx:5` | Origin misses fill the edge queue | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/capacity/page.tsx:7` | Operate an edge POP through an origin surge using worker replicas and a utilization-based autoscaler. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/cascade/page.tsx:7` | A slow card provider fills its slots | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/cascade/page.tsx:9` | A gateway, checkout, payment, and an external provider on one clock. Provider work, retries, and mitigations change the same spans. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/cascade/page.tsx:10` | ${site.url}/sre-labs/cascade | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/coding/[problem]/page.tsx:20` | ${item.title} · SRE coding | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/coding/[problem]/page.tsx:23` | https://labs.baodium.com/sre-labs/coding/${problem} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/coding/page.tsx:9` | SRE functions in Go, TypeScript, or Python. The same checks run in the browser, and a stage moves only when the full suite passes. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/coding/page.tsx:19` | Write reliability functions in Go, TypeScript, or Python. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/deployment/page.tsx:5` | A bad sign-in release has some of the traffic | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/deployment/page.tsx:7` | Control release exposure, observe customer failures and recover a seeded canary deployment experiment. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/instrument/page.tsx:7` | Which call made playback slow | rewritten in content/ or in place (Phase 2) | templated-title |
| `src/app/sre-labs/instrument/page.tsx:8` | Add HTTP metrics, an outbound span, trace context, and structured logs on a play start. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/instrument/page.tsx:9` | ${site.url}/sre-labs/instrument | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/[lesson]/page.tsx:22` | ${item.title} · Observability course | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/[lesson]/page.tsx:24` | /sre-labs/observability/${lesson} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/[lesson]/page.tsx:75` | Local Docker shortcuts: | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/[lesson]/page.tsx:102` | In Codespaces, wait for Workspace ready and open a terminal in labs/observability. For local Docker, download and extract the kit, then open | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/[lesson]/page.tsx:103` | Keep your stack running. In Codespaces, use labs/observability and the Ports tab for tool URLs; locally, use the extracted baodium-observabi | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/[lesson]/page.tsx:112` | Need a hint or a troubleshooting path? | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/[lesson]/page.tsx:116` | Check a common misconception | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/[lesson]/page.tsx:124` | A question to take further | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/[lesson]/page.tsx:128` | Write what you found | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/[lesson]/page.tsx:132` | Stop the stack when you finish | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/[lesson]/page.tsx:141` | (opens in a new tab) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/[lesson]/page.tsx:146` | /sre-labs/observability/${previous.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/[lesson]/page.tsx:154` | /sre-labs/observability/${next.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/page.tsx:7` | Hands-on observability course | rewritten in content/ or in place (Phase 2) | vague |
| `src/app/sre-labs/observability/page.tsx:9` | Run Express and FastAPI services with Prometheus, Grafana, OpenTelemetry and Jaeger. Eight actionable labs with evidence checkpoints. | rewritten in content/ or in place (Phase 2) | vague |
| `src/app/sre-labs/observability/page.tsx:18` | Run the payments stack on your own machine. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/page.tsx:40` | Recommended, in the browser | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/page.tsx:41` | Launch the tools in GitHub Codespaces | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/page.tsx:42` | Create your own workspace from the repository. Its startup task builds the five-service lab and verifies real telemetry. Wait for “Workspace | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/page.tsx:43` | https://codespaces.new/baodium/baodium-home?ref=main | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/page.tsx:43` | Create SRE workspace ↗ | rewritten in content/ or in place (Phase 2) | deco-glyph |
| `src/app/sre-labs/observability/page.tsx:43` | (opens in a new tab) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/page.tsx:44` | Requires GitHub and available Codespaces quota or billing. First startup takes several minutes. Keep forwarded ports private. When finished, | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/page.tsx:64` | What the checkpoint checks | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/page.tsx:75` | /sre-labs/observability/${item.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/observability/page.tsx:90` | Prefer to stay in the browser? | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/page.tsx:11` | Eight short browser lessons, each on one reliability idea: instrumenting a slow request, error budgets, paging rules, retries, capacity, and | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/page.tsx:12` | ${site.url}/sre-labs | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/page.tsx:31` | /sre-labs/${product.id}/${incident.id} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/slo/page.tsx:7` | Whether these sends meet 99.5 percent | rewritten in content/ or in place (Phase 2) | templated-title |
| `src/app/sre-labs/slo/page.tsx:8` | Set a 99.5% SLO for message sends and judge whether this window meets the target. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/sre-labs/slo/page.tsx:9` | ${site.url}/sre-labs/slo | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/(book)/[slug]/page.tsx:21` | Full edition · ${book.title} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/(book)/[slug]/page.tsx:21` | ${chapter.title} · ${book.title} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/(book)/[slug]/page.tsx:23` | Chapters 1 through 7 of ${book.title} are here. The rest is the full edition. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/(book)/[slug]/page.tsx:24` | Read “${chapter.title}” from ${book.title} by ${book.author}. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/(book)/[slug]/page.tsx:25` | ${book.readPath}/${slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/(book)/page.tsx:9` | mx-auto mb-6 w-full max-w-[calc(var(--reader-measure)+3rem)] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/(book)/page.tsx:12` | Adewale Obadimu introducing Practical System Design, beside a path from clients through a load balancer, API, cache, and database. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/(book)/page.tsx:17` | block h-auto w-full rounded-[1.15rem] border border-[color-mix(in_srgb,var(--reader-fg)_8%,transparent)] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/(book)/page.tsx:35` | >Baodium_System_Design_Final_Language_Pass_Web.zip</code> to{ | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/(book)/page.tsx:35` | Baodium_System_Design_Final_Language_Pass_Web.zip | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/experience/[slug]/page.tsx:17` | Chapter ${lab.number} lab · ${lab.title} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/experience/[slug]/page.tsx:19` | /system-design/experience/${lab.slug} | rewritten in content/ or in place (Phase 2) | vague |
| `src/app/system-design/experience/chapter-1/page.tsx:5` | Chapter 1 experience · Resource Contention | rewritten in content/ or in place (Phase 2) | vague |
| `src/app/system-design/experience/chapter-1/page.tsx:7` | Follow the product page into the recommendation call, the flag, and a full connection pool. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/experience/chapter-3/page.tsx:5` | Chapter 3 experience · State, Identity, and the Cost of Uncertainty | rewritten in content/ or in place (Phase 2) | vague |
| `src/app/system-design/experience/chapter-3/page.tsx:7` | Operate a late payment: one client timeout, one retry, and a charge that keeps its identity. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/experience/layout.tsx:7` | Guided production scenarios from Practical System Design: feature flags, connection pools, and decisions with consequences. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/experience/page.tsx:7` | Each chapter of Practical System Design that has a lab also has a production scenario: a guided walkthrough, then open practice. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/system-design/layout.tsx:5` | ${book.title}: ${book.subtitle}, by ${book.author}. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/app/twitter-image.tsx:3` | Adewale Obadimu · engineer, builder, and author. Baodium. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/AlsoStrip.tsx:36` | (opens in a new tab) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/AlsoStrip.tsx:64` | (opens in a new tab) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Navigation.tsx:129` | mx-auto flex max-w-[72rem] items-center justify-between gap-2 rounded-full border border-white/[0.09] bg-[#2a211c]/[0.92] p-1.5 pl-4 shadow- | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Navigation.tsx:133` | Baodium, back to home | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Navigation.tsx:156` | hover:bg-white/[0.06] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Navigation.tsx:178` | absolute h-px w-4 bg-cream transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Navigation.tsx:182` | absolute h-px w-4 bg-cream transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/ProjectCard.tsx:89` | group relative block h-full rounded-[1.75rem] border border-ink/10 bg-white p-px shadow-[0_36px_72px_-36px_rgba(26,35,48,0.22)] transition-[ | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/ProjectCard.tsx:91` | relative flex h-full flex-col overflow-hidden rounded-[calc(1.75rem-1px)] text-ink md:rounded-[calc(2.25rem-1px)] ${tones[project.tone]} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/ProjectCard.tsx:94` | block text-[clamp(1.85rem,2.8vw,2.65rem)] font-semibold leading-[0.95] tracking-[-0.045em] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/ProjectCard.tsx:105` | block overflow-hidden rounded-t-xl border border-b-0 border-ink/10 bg-white shadow-[0_-16px_40px_-28px_rgba(26,35,48,0.28)] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/ProjectCard.tsx:111` | hidden shrink-0 text-ink/55 [@media(hover:hover)]:group-hover:inline | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/ProjectCard.tsx:119` | Full-page preview of ${project.name} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/ProjectCard.tsx:122` | (min-width: 1024px) 1200px, 100vw | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Projects.tsx:49` | mt-2 max-w-[22ch] font-serif text-[clamp(1.55rem,2.8vw,2.1rem)] italic leading-[1.08] tracking-[-0.03em] text-ink | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Projects.tsx:62` | relative z-[1] inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-tide/25 bg-[#f3f8f8] px | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Providers.tsx:12` | (prefers-reduced-motion: reduce) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Providers.tsx:28` | .book-reader #book-reader-scroll | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Providers.tsx:29` | .book-reader .book-sidebar nav | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Providers.tsx:32` | .coding-ide .cm-scroller | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Providers.tsx:33` | .coding-ide .coding-plain | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Providers.tsx:39` | .laboratory-shell[data-expanded='true'] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Providers.tsx:40` | .coding-ide[data-layout='maximized'] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Providers.tsx:41` | .learn-workbench[data-expanded='true'] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Providers.tsx:42` | .book-lesson-work[data-expanded='true'] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Providers.tsx:43` | .book-lesson-stage[data-expanded='true'] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SiteHeader.tsx:38` | fixed inset-x-0 top-0 | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SiteHeader.tsx:59` | font-medium text-[#241c18] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SiteHeader.tsx:59` | text-[#6f625a] hover:text-[#241c18] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:79` | ${acquireMs.toFixed(0)} ms | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:136` | Adjust your settings | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:141` | Percent of product-page traffic that calls Recommendation. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:142` | Percent of product-page traffic that calls Recommendation. 100 percent is the whole arrival rate. The pool stays at 40 connections. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:143` | ${controls.exposurePct}% | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:161` | mt-1 size-4 accent-[var(--drill-signal,#1b6b62)] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:166` | Flag off for new calls | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:176` | mt-1 size-4 accent-[var(--drill-signal,#1b6b62)] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:329` | ${window.location.origin}/play/slo-watch | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:344` | Turning the flag off for new traffic stops fresh recommendation calls. The query stays near 70 ms, and acquire wait is the line that tracked | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:353` | Can you clear the 40-connection pool when the burst lands? | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:354` | Finish with pending acquisitions at zero and acquire wait under ${ACQUIRE_BAR_MS} ms. The pool size stays at ${POOL}, and the query hold sta | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:364` | Change exposure or turn the flag off for new calls, then run the burst again and watch pending acquisitions drain. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:395` | Start with full exposure and watch pending acquisitions during the burst. Then cut exposure or turn the flag off and let the queue finish wh | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:430` | Paused · ${stageName} · ${snap.t.toFixed(1)}s | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:431` | ${stageName} · ${snap.t.toFixed(1)}s | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:480` | Busy connections divided by 40. Utilization stays at or under 100 percent. Extra lookups wait. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:485` | The database hold. It stays here while acquire time moves. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:490` | Lookups waiting for a connection. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:495` | Recommendation calls still being attempted. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:500` | 100 percent is no queue. 0 percent is the 600 ms acquire tail. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:509` | How full the connection pool is. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:511` | ${Math.min(100, Math.round(n * 100))}% | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:514` | Pending (awaiting conn) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:515` | Admitted work waiting for a free pool slot. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:523` | Share of the run under 50 ms | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:524` | How much of the run so far kept acquire wait under 50 ms. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:526` | ${(n * 100).toFixed(0)}% | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:529` | Clear of the 600 ms tail | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:530` | Headroom between the current acquire wait and the 600 ms incident. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/SloWatchGame.tsx:532` | ${snap.errorBudget.toFixed(0)}% | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/Writing.tsx:53` | block text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.04em] transition-transform duration-500 group-hover:tran | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/about/AboutListen.tsx:19` | grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.75fr)] lg:gap-14 | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/about/AboutListen.tsx:84` | (opens in a new tab) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/about/AboutListen.tsx:112` | (opens in a new tab) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/about/AboutPageView.tsx:92` | shell relative z-[2] grid items-end gap-10 lg:min-h-[calc(92svh-8rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/about/AboutPageView.tsx:108` | mt-5 max-w-[13ch] text-balance font-serif text-[clamp(3rem,8vw,5.75rem)] italic leading-[0.96] tracking-[-0.04em] text-cream | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/about/AboutPageView.tsx:135` | mt-7 max-w-lg text-[clamp(1.08rem,1.65vw,1.28rem)] leading-relaxed text-cream/90 | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/about/AboutPageView.tsx:170` | (opens in a new tab) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/about/AboutPageView.tsx:213` | mt-5 max-w-[18ch] text-[clamp(2.25rem,5vw,3.85rem)] font-semibold leading-[1.02] tracking-[-0.042em] text-ink | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/about/AboutPageView.tsx:220` | text-[clamp(1.12rem,1.6vw,1.32rem)] leading-relaxed text-ink/88 | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/about/AboutPageView.tsx:245` | (opens in a new tab) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/about/AboutPageView.tsx:255` | (opens in a new tab) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/Book3D.tsx:30` | relative transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cover:-translate-y-3 group-focus-visible/cover:-tr | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/Book3D.tsx:38` | relative w-[min(340px,64vw)] md:w-[min(340px,34vw)] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/Book3D.tsx:61` | repeating-linear-gradient(90deg, #f7f2ea 0 1px, #d9d0c2 1px 2px, #efe8dc 2px 3px) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/Book3D.tsx:65` | absolute inset-0 overflow-hidden rounded-r-[4px] bg-white shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/Book3D.tsx:70` | (min-width: 768px) 340px, 64vw | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/Book3D.tsx:77` | absolute inset-0 bg-[linear-gradient(105deg,transparent_30%,rgba(255,255,255,0.55)_45%,rgba(255,255,255,0.1)_52%,transparent_62%)] bg-[lengt | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/BookSection.tsx:101` | block text-[clamp(3.1rem,7.2vw,7.25rem)] font-bold uppercase leading-[0.86] tracking-[-0.045em] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/BookSection.tsx:113` | block ${line.flame ? "text-flame" : ""} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/BookSection.tsx:129` | mt-8 max-w-lg font-serif text-[clamp(1.45rem,2.4vw,2rem)] italic leading-[1.15] text-cream/88 | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/BookSection.tsx:143` | pressable group relative inline-flex min-h-14 items-center gap-3 overflow-hidden rounded-full bg-cream py-2 pl-7 pr-2 text-base font-medium  | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/BookSection.tsx:145` | absolute inset-0 origin-left scale-x-0 bg-cinnabar transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x- | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/BookSection.tsx:172` | (opens in a new tab) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/BookSection.tsx:191` | absolute bottom-2 left-1/2 inline-flex h-11 w-11 -translate-x-1/2 translate-y-2 items-center justify-center rounded-full bg-cream text-ink o | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterNav.tsx:16` | book-flip-nav mt-14 grid gap-3 border-t border-[color-mix(in_srgb,var(--reader-fg)_12%,transparent)] pt-8 sm:grid-cols-2 | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterNav.tsx:21` | /system-design/${prev.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterNav.tsx:24` | book-flip-card group relative overflow-hidden rounded-[1.1rem] border border-[color-mix(in_srgb,var(--reader-fg)_10%,transparent)] bg-[color | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterNav.tsx:54` | /system-design/${next.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterNav.tsx:57` | book-flip-card group relative overflow-hidden rounded-[1.1rem] border border-[color-mix(in_srgb,var(--reader-fg)_10%,transparent)] bg-[color | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterView.tsx:114` | /system-design/${next.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterView.tsx:118` | /system-design/${prev.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterView.tsx:189` | /system-design/${next.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterView.tsx:192` | /system-design/${prev.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterView.tsx:202` | a, button, input, textarea, pre, .book-listing, [data-no-flip] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterView.tsx:266` | chapter-${FREE_THROUGH_CHAPTER} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterView.tsx:267` | /system-design/${prev.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterView.tsx:268` | /system-design/${next.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterView.tsx:309` | items-end text-right | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterView.tsx:309` | items-start text-left | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterView.tsx:334` | left-0 [transform:scaleX(-1)] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterView.tsx:350` | mb-12 flex flex-wrap items-end justify-between gap-8 border-b border-[color-mix(in_srgb,var(--reader-fg)_8%,transparent)] pb-8 | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterView.tsx:358` | mt-4 font-serif text-[clamp(2.1rem,4vw,3rem)] leading-[1.05] tracking-[-0.03em] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookChapterView.tsx:364` | mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--cinnabar)_45%,transparent)] bg-[color-mix(i | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:22` | book-contents-wrap mx-auto w-full max-w-[calc(var(--reader-measure)+3rem)] pt-2 md:pt-3 | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:29` | w-24 shrink-0 overflow-hidden rounded-[2px_6px_6px_2px] shadow-[0_16px_30px_-18px_rgba(70,40,20,0.55)] md:w-32 | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:32` | Cover of ${book.title} by ${book.author} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:35` | (max-width: 768px) 96px, 128px | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:41` | font-serif text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.05] tracking-[-0.03em] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:60` | /system-design/${start.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:71` | inline-flex min-h-12 items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--reader-fg)_18%,transparent)] px-6 text-sm font-m | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:74` | The product page and the pool | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:76` | All chapter experiences | rewritten in content/ or in place (Phase 2) | vague |
| `src/components/book/reader/BookContents.tsx:85` | (opens in a new tab) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:89` | mt-12 border-t border-[color-mix(in_srgb,var(--reader-fg)_10%,transparent)] pt-8 | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:100` | grid grid-cols-[2.4rem_minmax(0,1fr)_auto] items-center gap-3 rounded-lg py-2 sm:grid-cols-[2.4rem_4.75rem_minmax(0,1fr)_auto] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:115` | /system-design/${chapter.slug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:119` | ${chapter.title}, full edition | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:146` | mt-10 border-t border-[color-mix(in_srgb,var(--reader-fg)_8%,transparent)] pt-6 text-sm text-[var(--reader-muted)] | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:156` | (opens in a new tab) | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:166` | Follow a feature rollout into connection-pool contention, and learn what actually bounds demand. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:167` | Separate arrival rate, work in progress and request duration before choosing a capacity limit. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:168` | Reason about retries, idempotency and ambiguous outcomes when a timed-out operation may have committed. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:169` | Carry deadlines and cancellation across service boundaries to contain cascading failure. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:170` | Trade freshness against latency and load, and reason about behavior when cached data misses. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:171` | Make deployment artifacts reproducible and understand the boundaries containers provide. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:172` | Choose replication, partitioning and sharding strategies around ownership and failure behavior. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:173` | Use metrics, logs and traces to explain the health of a request path. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:174` | Set admission limits so one failure cannot take the shared pool. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:175` | Treat rollouts as controlled experiments with observable evidence and a recovery path. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:176` | Find service boundaries by examining state, ownership and the cost of coordination. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:177` | Reason about asynchronous processing, delivery semantics, lag and backpressure. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:178` | Operate machine-learning systems with attention to data, model behavior and production feedback. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookContents.tsx:179` | Bring the tradeoffs together and build a design from explicit production constraints. | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookEdgeCues.tsx:26` | pointer-events-auto absolute right-1 top-1/2 flex h-14 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[color-mi | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |
| `src/components/book/reader/BookFeedback.tsx:41` | https://baodium.com/system-design/${chapterSlug} | rewritten in content/ or in place (Phase 2) | 10-writing.mdc |

_…truncated after 250 selected audit rows; full audit string table remains in `docs/audit.md` §5._

## Content layer paths

- `content/registry.ts` — Zod-validated registry
- `content/counts.ts` — derived counts
- `content/copy/*` — page/section copy
- `content/data/registry-data.ts` — products, incidents (structured), lessons, exercises, chapters, book, projects, news, authorFacts
- `content/validate.ts` — `npm run content:validate` (also in `prebuild`)
