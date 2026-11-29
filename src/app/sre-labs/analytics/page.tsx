import type { Metadata } from "next";
import { SreChrome } from "@/components/sre/SreChrome";
import { SreExperience } from "@/components/sre/SreExperience";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Alert on ingest failures and missing telemetry",
  description:
    "Compare a busy warehouse host with sustained ingest failures, and decide which signal deserves a page.",
  alternates: { canonical: `${site.url}/labs/lessons/analytics` },
};

export default function AnalyticsPage() {
  return (
    <SreChrome>
      <SreExperience lab="analytics" />
    </SreChrome>
  );
}
