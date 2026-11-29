import type { Metadata } from "next";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { SideProjectsView } from "@/components/projects/SideProjectsView";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Interview Coach and UpTo. Practice interviews with follow-up questions, and write one status for every profile.",
  alternates: { canonical: `${site.url}/projects` },
  openGraph: {
    title: "Projects · Baodium",
    description:
      "Interview Coach and UpTo. Practice interviews with follow-up questions, and write one status for every profile.",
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
