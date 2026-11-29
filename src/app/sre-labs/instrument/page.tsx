import type { Metadata } from "next";
import { SreChrome } from "@/components/sre/SreChrome";
import { SreExperience } from "@/components/sre/SreExperience";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Find the slow call in a playback trace",
  description: "Add HTTP metrics, an outbound span, trace context, and structured logs on a play start.",
  alternates: { canonical: `${site.url}/labs/lessons/instrument` },
};

export default function InstrumentPage() {
  return (
    <SreChrome>
      <SreExperience lab="instrument" />
    </SreChrome>
  );
}
