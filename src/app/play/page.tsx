import type { Metadata } from "next";
import { PlayChrome } from "@/components/play/PlayChrome";
import { PlayHub } from "@/components/play/PlayHub";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Book labs",
  description:
    "Short book-chapter scenarios from Practical System Design: SLO Watch, Traffic Surge, Cascade, Cache Roulette, and Tail Latency.",
  alternates: { canonical: `${site.url}/play` },
  openGraph: {
    title: "Book labs · Baodium",
    description:
      "Five book-chapter reliability scenarios from Practical System Design, each running on a simulated service you can change while it runs.",
    url: `${site.url}/play`,
  },
};

export default function PlayPage() {
  return (
    <PlayChrome>
      <PlayHub />
    </PlayChrome>
  );
}
