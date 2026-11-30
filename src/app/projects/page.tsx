import type { Metadata } from "next";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { SideProjectsView } from "@/components/projects/SideProjectsView";
import { projectsCopy } from "../../../content/copy/projects";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: projectsCopy.h1,
  description: projectsCopy.metadataDescription,
  alternates: { canonical: `${site.url}/projects` },
  openGraph: {
    title: `${projectsCopy.h1} · Baodium`,
    description: projectsCopy.metadataDescription,
    url: `${site.url}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main id="main" className="site-main relative">
        <SideProjectsView />
      </main>
      <Footer />
    </>
  );
}
