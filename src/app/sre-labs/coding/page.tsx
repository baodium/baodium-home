import type { Metadata } from "next";
import { exerciseCount } from "../../../../content/counts";
import { site } from "@/data/site";
import { LabsShell } from "@/components/labs/LabsShell";
import { CodingRoadmap } from "@/components/labs/CodingRoadmap";
import { PageHeader } from "@/components/ui/PageHeader";
import { codingFunctions, CODING_CATEGORIES } from "@/lib/labs/coding";

export const metadata: Metadata = {
  title: "Exercises",
  description: `${exerciseCount} SRE tooling functions in Go, TypeScript, or Python. Each function has Write, Complete, and Debug modes where available. The same checks run in the browser.`,
  alternates: { canonical: `${site.url}/labs/exercises` },
};

export default function CodingPage() {
  const functions = codingFunctions();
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
          description={`Write reliability functions in Go, TypeScript, or Python. The list shows ${exerciseCount} distinct functions. Each function page has Write / Complete / Debug and a language switch. Progress counts once per function.`}
        />
      </header>
      <CodingRoadmap functions={functions} categories={CODING_CATEGORIES} />
    </LabsShell>
  );
}
