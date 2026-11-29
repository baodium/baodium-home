import type { Metadata } from "next";
import { SreChrome } from "@/components/sre/SreChrome";
import { SreExperience } from "@/components/sre/SreExperience";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Decide which search failures page on-call",
  description: "Compare a CPU threshold with a multiwindow burn-rate alert on search queries.",
  alternates: { canonical: `${site.url}/labs/lessons/alert` },
};

export default function AlertPage() {
  return (
    <SreChrome>
      <SreExperience lab="alert" />
    </SreChrome>
  );
}
