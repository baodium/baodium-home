import type { Metadata } from "next";
import { site } from "@/data/site";
import { LabsShell } from "@/components/labs/LabsShell";
import { CodingRoadmap } from "@/components/labs/CodingRoadmap";
import { PageHeader } from "@/components/ui/PageHeader";
import { codingSummaries, CODING_CATEGORIES } from "@/lib/labs/coding";

export const metadata: Metadata = {
  title: "Exercises",
  description:
    "SRE tooling functions in Go, TypeScript, or Python. The same checks run in the browser, and a stage moves only when the full suite passes.",
  alternates: { canonical: `${site.url}/labs/exercises` },
};

export default function CodingPage() {
  return (
    <LabsShell>
      <header className="coding-roadmap-hero">
        <PageHeader
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Labs", href: "/labs" },
            { label: "Exercises" },
          ]}
          title="Exercises"
          description="Write reliability functions in Go, TypeScript, or Python. Each exercise is one function from the tooling around a production service. The same tests run in your browser in each language, and an exercise counts once its full suite passes."
        />
      </header>
      <CodingRoadmap
        problems={codingSummaries()}
        categories={CODING_CATEGORIES}
      />
    </LabsShell>
  );
}
