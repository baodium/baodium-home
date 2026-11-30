import type { Metadata } from "next";
import { AboutPageView } from "@/components/about/AboutPageView";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { aboutCopy } from "../../../content/copy/about";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: aboutCopy.kicker,
  description: aboutCopy.metadataDescription,
  alternates: { canonical: `${site.url}/about` },
  openGraph: {
    title: `${aboutCopy.kicker} · ${aboutCopy.h1}`,
    description: aboutCopy.metadataDescription,
    url: `${site.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main" className="site-main relative">
        <AboutPageView />
      </main>
      <Footer />
    </>
  );
}
