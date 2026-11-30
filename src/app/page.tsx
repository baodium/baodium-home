import { AboutSection } from "@/components/home/AboutSection";
import { BookSection } from "@/components/home/BookSection";
import { Hero } from "@/components/home/Hero";
import { LabsSection } from "@/components/home/LabsSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";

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
