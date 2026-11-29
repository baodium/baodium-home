import type { Metadata } from "next";
import { ExperienceHub } from "@/components/experience/ExperienceHub";

export const metadata: Metadata = {
  title: "Book labs",
  description:
    "Each chapter of Practical System Design that has a lab also has a production scenario: Guided, Practice, and Challenge modes.",
  alternates: { canonical: "/labs/book" },
};

export default function ExperienceHubPage() {
  return <ExperienceHub />;
}
