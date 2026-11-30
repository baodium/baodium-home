export const homeCopy = {
  h1: "Adewale Obadimu",
  paragraph:
    "I'm a site reliability engineer. I wrote *Practical System Design*, a book built on fourteen production incidents, and I build browser labs where you debug those incidents yourself.",
  /** Rendered without markdown emphasis in the hero; keep plain text for JSX. */
  paragraphPlain:
    "I'm a site reliability engineer. I wrote Practical System Design, a book built on fourteen production incidents, and I build browser labs where you debug those incidents yourself.",
  primaryCta: "Read Chapter 1 free",
  primaryHref: "/book",
  secondaryCta: "Try an incident",
  secondaryHref: "/sre-labs/larder/checkout-errors",

  /** Brief §4.1.2 link labels — not invented. */
  bookReadOnline: "Read online",
  bookAmazon: "Amazon",
  chapterFree: "Free",
  chapterFull: "Full edition",

  /** Brief §4.1 section titles. */
  labsHeading: "Labs",
  projectsHeading: "Projects",
  aboutHeading: "About",
  openIncidentsSingular: "open incident",
  openIncidentsPlural: "open incidents",

  /** Brief §4.1.3. */
  labsSeeAll: "See all incidents",
  labsSeeAllHref: "/labs",
  labsCaptureAlt:
    "Larder checkout-errors workspace in the failing state: shop error, amount_mismatch in Logs, and a failing test",
  labsCaptureSrc: "/home/larder-workspace-failing@2x.png",
  labsCaptureWidth: 2720,
  labsCaptureHeight: 1700,

  /** Brief §4.1.5 — link to /about. */
  aboutMoreHref: "/about",
  aboutMoreLabel: "About",
} as const;
