import type { Metadata } from "next";
import { AboutSection } from "@/components/home/AboutSection";
import { BookSection } from "@/components/home/BookSection";
import { Hero } from "@/components/home/Hero";
import { LabsSection } from "@/components/home/LabsSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { homeCopy } from "../../content/copy/home";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: homeCopy.metadataTitle },
  description: homeCopy.metadataDescription,
  alternates: { canonical: site.url },
  openGraph: {
    title: homeCopy.metadataTitle,
    description: homeCopy.metadataDescription,
    url: site.url,
  },
  twitter: {
    title: homeCopy.metadataTitle,
    description: homeCopy.metadataDescription,
  },
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="site-main bg-bg text-text">
        <Hero />
        <BookSection />
        <LabsSection />
        <ProjectsSection />
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
