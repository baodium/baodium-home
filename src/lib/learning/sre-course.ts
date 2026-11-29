import type { LessonConcept, LessonLink } from "@/components/learning/LessonCraft";
import type { SreLabKey } from "@/lib/sre/catalog";

export type SreLessonCraft = {
  id: SreLabKey;
  index: number;
  minutes: number;
  title: string;
  outcomes: string[];
  paragraphs: string[];
  concepts: LessonConcept[];
  goal: string;
  steps: string[];
  takeaways: string[];
  reflection: string[];
  next?: LessonLink;
};

const COURSE = "Lessons";
const TOTAL = 8;

export const SRE_COURSE: SreLessonCraft[] = [
  {
    id: "instrument",
    index: 1,
    minutes: 10,
    title: "Find the slow call in a playback trace",
    outcomes: [
      "Tell a metric, a span, and a log apart on one play start.",
      "Turn on the missing record, then name the hop holding the extra time.",
      "Say what you still could not see if you had only one of those three records.",
    ],
    paragraphs: [
      "A slow play start means the player waited. The wait sits on a hop between playback and the manifest service. Until a metric, span, or log names that hop, you are guessing where the time went.",
      "This lesson uses one play start and three kinds of record. Each record answers a different question. In Guided, you turn the four signals on in order. In Practice, you turn them yourself. In Challenge, playback is already slow and the prompt does not name the hop.",
    ],
    concepts: [
      {
        name: "Metric",
        body: "Playback slowed. This record does not name the hop.",
      },
      {
        name: "Span",
        body: "One hop, with a start and an end, on the same trace.",
      },
      {
        name: "Structured log",
        body: "Fields you join to the span that was open.",
      },
    ],
    goal: "Four signals go on. Then the call that held the time has a name.",
    steps: [
      "Run a play start before the four signals are on, and notice what you cannot name.",
      "Turn on HTTP metrics, the outbound span, trace context, and a structured log.",
      "Open one trace and point at the hop whose duration accounts for the wait.",
      "In challenge mode, do the same from a slow page. The prompt does not name the hop.",
    ],
    takeaways: [
      "The metric shows that playback slowed. The span shows which hop held the time. The log shows what the code recorded while that span was open.",
      "Trace context joins the span and the log to the same request, so two nearby timestamps do not get mistaken for one story.",
      "If the hop is still unnamed after you add a signal, put the signal on the right call or join it to the request id.",
    ],
    reflection: [
      "Which record would you open first the next time a page is slow, and what would make you open a second one?",
      "What would still be invisible if you had the metric and not the span?",
      "Where would you put the log if the slow hop belonged to another team?",
    ],
    next: {
      href: "/sre-labs/slo",
      label: "Lesson 2, the error budget",
      bridge:
        "You can now name where the time went. The next lesson moves to messaging: of the sends that finished, how many were actually good, and has this window already spent the failures you said you would allow?",
    },
  },
  {
    id: "slo",
    index: 2,
    minutes: 12,
    title: "Set a 99.5% SLO for message sends",
    outcomes: [
      "Write the messaging promise as a fraction of sends that both succeed and return in time.",
      "Count a slow success as a miss when the target includes a latency line.",
      "Say whether a window meets 99.5 percent.",
    ],
    paragraphs: [
      "An SLO is the promise you are willing to be held to. For message sends the promise is 99.5 percent succeeding in under 300 milliseconds. The error budget is the half a percent you are allowed to miss. Spending the budget means those misses already happened in the window you are reading.",
      "A 200 that arrives after the time limit still spends the budget, because the recipient already waited. Seventeen failures in a thousand sends is 98.3 percent, and 98.3 does not meet 99.5. In Guided, you spend the budget on purpose. In Challenge, you judge the window. The prompt does not say whether it meets the line.",
    ],
    concepts: [
      {
        name: "SLI",
        body: "A good send succeeds in under 300 milliseconds. A slow success is a miss.",
      },
      {
        name: "SLO",
        body: "The line is 99.5 percent of the events in the window.",
      },
      {
        name: "Error budget",
        body: "You may miss 5 events in 1,000. Past that, the window has spent the budget.",
      },
    ],
    goal: "Mark this window as meeting 99.5 percent, or as missing it.",
    steps: [
      "Read the target on the chart before you change anything.",
      "Raise failures or latency until good events fall below 99.5 percent.",
      "Check a window of 17 misses in 1,000. That is 98.3 percent, and it does not meet the line.",
      "In challenge mode, mark the window as meeting the target or missing it. The prompt does not tell you which.",
    ],
    takeaways: [
      "The SLO here is 99.5 percent of sends succeeding in under 300 milliseconds.",
      "A slow success spends the budget. The status code alone is not the SLI.",
      "Seventeen misses in a thousand is 98.3 percent. That window does not meet 99.5 percent.",
    ],
    reflection: [
      "Which events in the window did you almost count as good, and why were they misses?",
      "What would you tell someone who says the service is fine because most requests returned 200?",
      "If the next window is quiet, has the budget you already spent come back?",
    ],
    next: {
      href: "/sre-labs/api",
      label: "Lesson 3, the API budget",
      bridge:
        "This window already spent part of the budget. The next lesson keeps the same SLO math on an API platform: integrator calls through a gateway to a docs upstream, and a late 200 still spends the line.",
    },
  },
  {
    id: "api",
    index: 3,
    minutes: 12,
    title: "Count slow 200s against an API SLO",
    outcomes: [
      "Write the API promise as a fraction of calls that both succeed and return in time.",
      "Count a slow success as a miss when the contract includes a latency line.",
      "Say whether a window of gateway calls meets 99.5 percent.",
    ],
    paragraphs: [
      "An API contract is a promise integrators can hold you to. Here the promise is 99.5 percent of gateway calls succeeding in under 300 milliseconds. The error budget is the half a percent you may miss. Spending the budget means those misses already happened in the window you are reading.",
      "This lesson has two knobs that messaging does not. Docs lag makes successful calls late without a 500. Contract mismatches return HTTP 400 and spend the success half of the SLI. In Guided, you spend the budget with each knob. In Challenge, you judge the window. The prompt does not say whether it meets the line.",
    ],
    concepts: [
      {
        name: "SLI",
        body: "A good API call succeeds in under 300 milliseconds. A slow success is a miss.",
      },
      {
        name: "SLO",
        body: "The line is 99.5 percent of the events in the window.",
      },
      {
        name: "Error budget",
        body: "You may miss 5 events in 1,000. Past that, the window has spent the budget.",
      },
    ],
    goal: "Mark this window as meeting 99.5 percent, or as missing it.",
    steps: [
      "Read the target on the chart before you change anything.",
      "Raise docs lag until late 200s spend the latency half of the SLI.",
      "Reset the lag, then introduce contract mismatches so HTTP 400s spend the success half.",
      "In challenge mode, open a trace. The window is either late docs responses (HTTP 200 over 300 ms) or contract mismatches (HTTP 400). Mark whether it meets 99.5 percent.",
    ],
    takeaways: [
      "The SLO here is 99.5 percent of API calls succeeding in under 300 milliseconds.",
      "Docs lag spends the budget with late 200s. Contract mismatches spend it with 400s.",
      "Seventeen misses in a thousand is 98.3 percent. That window does not meet 99.5 percent.",
    ],
    reflection: [
      "Which events in the window did you almost count as good, and why were they misses?",
      "What would you tell an integrator who says the API is fine because most responses returned 200?",
      "If the next window is quiet, has the budget you already spent come back?",
    ],
    next: {
      href: "/sre-labs/alert",
      label: "Lesson 4, when to page",
      bridge:
        "You can now read an API budget the same way you read a messaging budget. The next lesson is search: a busy host and a short spike sit beside queries that keep failing, and you choose which of those should wake someone.",
    },
  },
  {
    id: "alert",
    index: 4,
    minutes: 15,
    title: "Decide which search failures page on-call",
    outcomes: [
      "Separate a busy host from search queries failing for people.",
      "Explain why a burn-rate page waits for both the short window and the long window.",
      "Choose which situation should wake someone, and say why the others should not.",
    ],
    paragraphs: [
      "You interrupt a person only when the customer symptom is still true in more than one window. The host can be busy while searchers are fine, and one slow query can light a chart without starting an incident.",
      "The burn-rate rule pages only when the 12-second window and the 60-second window are both spending the 99.5 percent budget at 14.4 times the allowed rate or faster, with enough requests in each window. A spike lights the short window and then fades. Both windows have to agree. In Challenge, you have the telemetry. The prompt does not say whether to page.",
    ],
    concepts: [
      {
        name: "Symptom",
        body: "Query failures are what the searcher hit. CPU is the host.",
      },
      {
        name: "Burn rate",
        body: "How fast the budget is spent. A page waits until both windows agree.",
      },
      {
        name: "Page",
        body: "Wake someone only while customers are still failing.",
      },
    ],
    goal: "A page is for customers who are still failing, and only when both windows agree.",
    steps: [
      "Read the four scenes before you pick a rule. Note which ones are about a host, a short spike, missing data, or customers who keep failing.",
      "Select a rule and run it against the scenes.",
      "Page only when the rule you chose is still true after you look at both windows. Hold when it is not.",
      "In challenge mode, decide from the telemetry whether a customer is failing badly enough to wake someone. The prompt does not tell you.",
    ],
    takeaways: [
      "A page should describe customers who are still failing. A busy host alone is not enough.",
      "The burn-rate page in this lab needs both the 12-second window and the 60-second window.",
      "A short spike that fades, and a scrape that stopped, still need follow-up. Neither should wake someone on this page.",
    ],
    reflection: [
      "Which scene was easiest to mistake for an incident, and what record separated them?",
      "What would go wrong if the short window could page by itself?",
      "Who is woken by this page, and what do you expect them to do in the first five minutes?",
    ],
    next: {
      href: "/sre-labs/analytics",
      label: "Lesson 5, ingest paging",
      bridge:
        "You know when to wake someone for search. The next lesson keeps the same burn-rate rule on analytics ingest: warehouse util can look busy while batches reject or arrive late, and you choose which signal deserves a page.",
    },
  },
  {
    id: "analytics",
    index: 5,
    minutes: 15,
    title: "Alert on ingest failures and missing telemetry",
    outcomes: [
      "Separate a busy warehouse host from ingest batches failing for pipelines.",
      "Explain why a burn-rate page waits for both the short window and the long window.",
      "Choose which situation should wake someone, and say why the others should not.",
    ],
    paragraphs: [
      "You interrupt a person only when the customer symptom is still true in more than one window. Warehouse util can look busy while ingest still succeeds. Warehouse rejects and late batches are different failure modes from a busy writer pool.",
      "The burn-rate rule pages only when the 12-second window and the 60-second window are both spending the 99.5 percent budget at 14.4 times the allowed rate or faster. A short reject spike lights the short window and then fades. Late batches spend the latency half of the SLI without a hard reject. In Challenge, you have the telemetry. The prompt does not say whether to page.",
    ],
    concepts: [
      {
        name: "Symptom",
        body: "Ingest failures and late batches are what the pipeline hit. Warehouse util is the writer pool.",
      },
      {
        name: "Burn rate",
        body: "How fast the budget is spent. A page waits until both windows agree.",
      },
      {
        name: "Page",
        body: "Wake someone only while pipelines are still failing.",
      },
    ],
    goal: "A page is for pipelines that are still failing, and only when both windows agree.",
    steps: [
      "Read the four scenes before you pick a rule. Note which ones are about a host, a short spike, missing data, or batches that keep failing.",
      "Select a rule and run it against the scenes.",
      "Page only when the rule you chose is still true after you look at both windows. Hold when it is not.",
      "In challenge mode, decide from the telemetry whether ingest is failing badly enough to wake someone. The prompt does not tell you.",
    ],
    takeaways: [
      "A page should describe pipelines that are still failing. A busy warehouse alone is not enough.",
      "Warehouse rejects and late batches are different miss classes from a busy writer pool.",
      "The burn-rate page still needs both the 12-second window and the 60-second window.",
    ],
    reflection: [
      "Which scene was easiest to mistake for an incident, and what record separated them?",
      "How would you tell a late-batch miss from a warehouse reject in the telemetry?",
      "Who is woken by this page, and what do you expect them to do in the first five minutes?",
    ],
    next: {
      href: "/sre-labs/cascade",
      label: "Lesson 6, a slow provider",
      bridge:
        "You know when to wake someone for ingest. Next is payments. A slow card provider holds its slots, retries request another slot, and charges fail for buyers whose own request was fine.",
    },
  },
  {
    id: "cascade",
    index: 6,
    minutes: 20,
    title: "Stop retries from exhausting a payment provider's concurrency limit",
    outcomes: [
      "Follow one charge across the gateway, checkout, payment, and the card provider.",
      "Explain how a full set of slots plus a retry turns a slow provider into failed charges.",
      "Change one limit, rerun the same seed, and say what the new evidence shows.",
    ],
    paragraphs: [
      "The cascade starts with one slow dependency. The card provider is slow, so each call holds a slot for longer. The charge path retries, and the retry requests another slot. The queue grows. New charges wait or time out, including ones whose own work was fine. The symptom moves outward from the slow call.",
      "One clock, one seed. In Guided, you watch the failure spread. In Practice, you change slots, retries, and the deadline. In Challenge, you bring the charge path back. The prompt does not name the control. The topology lists every service and does not name the cause.",
    ],
    concepts: [
      {
        name: "Slot",
        body: "Permission for one provider call. A slow call keeps the slot.",
      },
      {
        name: "Retry",
        body: "A second attempt. It takes another slot if the first call is still running.",
      },
      {
        name: "Deadline",
        body: "When the caller stops waiting. The provider can still hold the slot.",
      },
    ],
    goal: "One limit changes. The same seed runs again.",
    steps: [
      "Let the run go until charge success falls and provider slots are full.",
      "Read one trace from the gateway through to the provider before you change a control.",
      "Change one thing: retries, the number of slots, or the deadline. Reset to the same seed and run again.",
      "In challenge mode, recover the charge path from the evidence. The prompt does not name the control.",
    ],
    takeaways: [
      "The failure spreads because retries and a full set of slots turn one slow dependency into a queue.",
      "Shedding requests can hide the damage if you only count the calls that were allowed to finish. This lab counts timeouts and rejected charges in the success rate.",
      "The same seed is the comparison. A change that only looks better on a different run has not been shown.",
    ],
    reflection: [
      "Which control did you move, and which number told you it was the right one?",
      "What did the retry buy you, and what did it cost the next charge?",
      "If the provider stayed slow, which limit would you leave in place overnight?",
    ],
    next: {
      href: "/sre-labs/capacity",
      label: "Lesson 7, the edge queue and the replicas",
      bridge:
        "The last lesson held a card provider that could not take more calls. This one is an edge POP under an origin surge. Cache misses arrive faster than edge workers finish them. Compare more workers with a utilization rule, and bring latency back without turning viewers away.",
    },
  },
  {
    id: "capacity",
    index: 7,
    minutes: 15,
    title: "Size edge workers for a cache-miss surge",
    outcomes: [
      "Read queue depth and latency as two views of the same shortage of edge workers.",
      "Compare a fixed replica count with a utilization rule on the same origin surge.",
      "Bring latency back without reducing the traffic you were offered.",
    ],
    paragraphs: [
      "Cache misses reach origin faster than edge workers finish them, so the extra fetches wait at the POP. Latency climbs because a request sits in the edge queue; the object itself did not get harder to serve. Adding replicas adds edge workers. A utilization rule adds them when the workers you have are busy, and only if you enable the rule.",
      "Utilization is the share of edge capacity that is busy. It does not go above 100 percent. Work that does not fit waits in the queue, and the viewer feels that wait. In Guided, you compare the two controls. In Challenge, you hold latency through the surge. The prompt does not name the control.",
    ],
    concepts: [
      {
        name: "Queue",
        body: "Origin fetches that have arrived and have not started. Latency follows that wait.",
      },
      {
        name: "Replica",
        body: "Another edge worker. More replicas finish more origin fetches at once.",
      },
      {
        name: "Utilization",
        body: "How full the edge workers are. It does not go above 100 percent.",
      },
    ],
    goal: "Bring latency back while the offered traffic stays at the surge level.",
    steps: [
      "Let the origin surge run on the starting replica count and watch the queue and the latency move together.",
      "Add edge replicas by hand and note how far the queue falls.",
      "Reset and try the utilization rule on the same surge.",
      "In challenge mode, hold latency without reducing demand. The prompt does not name the control.",
    ],
    takeaways: [
      "Latency during the surge is mostly time spent waiting for an edge worker before the origin fetch starts.",
      "Utilization stops at 100 percent. The overflow is the queue, not a utilization number above the workers you have.",
      "Recovery in this lesson means the offered traffic still arrives and the latency comes back.",
    ],
    reflection: [
      "Did the hand-set replica count and the utilization rule recover the same way, or did one of them lag?",
      "What would you watch in the first minute of a surge to tell edge queueing from a slower origin?",
      "What other limit would you hit if you kept adding edge replicas?",
    ],
    next: {
      href: "/sre-labs/deployment",
      label: "Lesson 8, a bad release",
      bridge:
        "The edge recovered when you matched workers to origin demand. Sign-in is next: a share of sessions lands on a bad release, and you choose when that share has to stop.",
    },
  },
  {
    id: "deployment",
    index: 8,
    minutes: 12,
    title: "Roll back a canary release that breaks sign-in",
    outcomes: [
      "Read customer failures as a function of how much traffic the bad release is allowed to see.",
      "Stop or shrink that share when the impact is no longer acceptable.",
      "Say what evidence you would require before raising the share again.",
    ],
    paragraphs: [
      "You send a release to a fraction of traffic and learn from the customers who hit it. If that fraction fails, the blast radius is the fraction for as long as you keep the share small and take it back when the numbers say so.",
      "A known-bad release sits beside the stable one. You choose the share. Rollback sets the share to zero. A repaired release can also pass, so rollback is one of two endings. In Challenge, you stop the damage. The prompt does not name the share.",
    ],
    concepts: [
      {
        name: "Exposure",
        body: "The share of traffic on the new release.",
      },
      {
        name: "Canary",
        body: "A small share you can watch and take back.",
      },
      {
        name: "Stop",
        body: "The release that is failing customers loses its traffic.",
      },
    ],
    goal: "Move traffic off the bad release, or replace it with a fixed one.",
    steps: [
      "Start with a small share and read the failure rate of the customers on the new release.",
      "Raise the share and watch the same fault affect more sign-ins.",
      "Roll back, or repair the release, and show the customer failures fall.",
      "In challenge mode, contain the impact. The prompt does not tell you the share.",
    ],
    takeaways: [
      "The size of the incident is the share of traffic you leave on the bad release.",
      "A canary only limits damage if someone is watching it and can take the traffic back.",
      "Rollback stops the share. A fixed release also works when the customer numbers show the failures are gone.",
    ],
    reflection: [
      "At what failure rate did you judge the share was too large?",
      "What would you want the next ten minutes of the stable release to show before you tried again?",
      "Who is allowed to set that share to zero, and how long does it take them?",
    ],
    next: {
      href: "/sre-labs/coding",
      label: "Coding practice",
      bridge:
        "The coding exercises are the same decisions as functions: fleet health, signals, retries, and delivery, in Go, TypeScript, or Python. A stage moves only when the full suite passes.",
    },
  },
];

export function lessonBeats(lesson: SreLessonCraft) {
  return [
    ...lesson.concepts.map((concept) => ({
      title: concept.name,
      body: concept.body,
    })),
    { title: lesson.goal, body: "" },
  ];
}

export function lessonAfter(lesson: SreLessonCraft) {
  return [
    ...lesson.takeaways.map((body) => ({ title: body, body: "" })),
    ...lesson.reflection.map((body) => ({ title: body, body: "" })),
  ];
}

export function sreLesson(id: SreLabKey): SreLessonCraft {
  const lesson = SRE_COURSE.find((item) => item.id === id);
  if (!lesson) throw new Error(`Unknown SRE lesson ${id}`);
  return lesson;
}

export const SRE_COURSE_TOTAL = TOTAL;
export const SRE_COURSE_NAME = COURSE;
