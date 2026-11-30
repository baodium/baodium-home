export const homeCopy = {
  h1: "Adewale Obadimu",
  roleLine: "Site reliability engineer · Author of Practical System Design",
  paragraph:
    "I wrote Practical System Design, a book built on fourteen production incidents, and I build browser labs where you debug those incidents yourself.",
  /** Alias used by the hero; keep plain text for JSX. */
  paragraphPlain:
    "I wrote Practical System Design, a book built on fourteen production incidents, and I build browser labs where you debug those incidents yourself.",
  primaryCta: "Read Chapter 1 free",
  primaryHref: "/book/chapter-1",
  secondaryCta: "Try an incident",
  secondaryHref: "/labs/incidents/larder/checkout-errors",

  metadataTitle: "Adewale Obadimu · Site reliability engineer and author",
  metadataDescription:
    "Site reliability engineer and author of Practical System Design. Read the first seven chapters free and debug the book's incidents in browser labs.",

  bookSentence:
    "Fourteen production incidents, from a connection pool reaching its limit to a payment charged twice, and the design decisions that prevent them.",
  bookReadChapter1: "Read Chapter 1 free",
  bookBuyAmazon: "Buy on Amazon",
  /** @deprecated Prefer bookReadChapter1 / bookBuyAmazon (F3). */
  bookReadOnline: "Read Chapter 1 free",
  bookAmazon: "Buy on Amazon",
  chapterFree: "Free",
  chapterFull: "Full edition",

  bookHeroGifSrc: "/book/book-hero.gif",
  bookHeroGifAlt:
    "Adewale Obadimu introducing Practical System Design, beside a path from clients through a load balancer, API, cache, and database.",
  bookHeroGifCaption: "Practical System Design, introduced by Adewale Obadimu.",
  bookHeroGifWidth: 549,
  bookHeroGifHeight: 305,

  labsHeading: "Labs",
  labsParagraph:
    "Three working products, each with an open production incident. Find the cause in the telemetry, change the code, and deploy the fix.",
  projectsHeading: "Projects",
  aboutHeading: "About",
  openIncidentsSingular: "open incident",
  openIncidentsPlural: "open incidents",

  labsSeeAll: "See all incidents",
  labsSeeAllHref: "/labs",
  labsCaptureAlt:
    "Larder checkout-errors workspace in the failing state: shop error, amount_mismatch in Logs, and Checkout success below objective",
  labsCaptureSrc: "/images/home/larder-workspace.png",
  labsCaptureWidth: 2720,
  labsCaptureHeight: 1700,

  aboutMoreHref: "/about",
  aboutMoreLabel: "More about Adewale",
  aboutRoleLabel: "Role",
  aboutEducationLabel: "Education",
  aboutRecognitionLabel: "Recognition",
  aboutGivingLabel: "Giving",
  aboutPressLabel: "Press",
  aboutScholarshipLink: "Scholarship announcement",
  aboutRecognition:
    "Outstanding COSMOS Research Award, 2019",
  aboutPress:
    "COSMOS, UA Little Rock: a feature on Practical System Design, 25 Oct 2026",
} as const;
