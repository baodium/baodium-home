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

  portraitSrc: "/images/adewale-obadimu-portrait.jpg",
  portraitAlt: "Adewale Obadimu",
  portraitWidth: 1238,
  portraitHeight: 1536,

  credentialPhd: "PhD, UA Little Rock",
  credentialPhdHref: "https://research.ualr.edu/etd/955/",
  credentialCosmos: "COSMOS research award",
  credentialCosmosHref:
    "https://cosmos.ualr.edu/cosmographer-corner-from-cosmos-to-production-systems-dr-adewale-obadimus-journey/",
  credentialScholarship: "Funds an annual scholarship at OAU",
  credentialScholarshipHref:
    "https://www.linkedin.com/feed/update/urn:li:activity:7500649518338756609",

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
