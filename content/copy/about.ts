import { authorFacts } from "../registry";

export const aboutCopy = {
  kicker: "About",
  h1: authorFacts.name,
  role: authorFacts.role,
  phd: authorFacts.phd,
  dissertationUrl: authorFacts.dissertationUrl,
  cosmosAward: authorFacts.cosmosAward,
  oauScholarship: authorFacts.oauScholarship,
  contactHeading: "Contact",
  metadataDescription: `${authorFacts.name}, ${authorFacts.role}. ${authorFacts.phd}. Baodium is his home for products and technical publishing.`,
} as const;
