import type { Metadata } from "next";
import { AboutPageView } from "@/components/about/AboutPageView";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: `${site.credit}. Site reliability engineer. Baodium is his home for products and technical publishing.`,
  alternates: { canonical: `${site.url}/about` },
  openGraph: {
    title: `About · ${site.credit}`,
    description:
      "Adewale Obadimu is a site reliability engineer. Baodium is his home for products and technical publishing.",
    url: `${site.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main" className="site-main relative">
        <div className="px-[var(--gutter-mobile)] pt-4 md:px-[var(--gutter)]">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "About" }]} />
        </div>
        <AboutPageView />
      </main>
      <Footer />
    </>
  );
}
