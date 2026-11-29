import { labsProjectsBlurb } from "./labs";
import { projects } from "../registry";

export const projectsCopy = {
  kicker: "Projects",
  h1: "Projects",
  metadataDescription:
    "Interview Coach and UpTo. Practice interviews with follow-up questions, and write one status for every profile.",
  labsRow: {
    status: "In the browser",
    title: "Labs",
    body: labsProjectsBlurb(),
    href: "/labs",
    action: "Open Labs",
  },
} as const;

export function projectRows() {
  return projects.map((project) => ({
    name: project.name,
    slug: project.slug,
    description: project.description,
    url: project.url,
    status: project.status,
  }));
}
