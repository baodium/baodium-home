import type { ReactNode } from "react";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";

export function PlayChrome({
  children,
}: {
  children: ReactNode;
  crumb?: { label: string; href?: string };
}) {
  return (
    <>
      <Header />
      <main id="main" className="site-main bg-bg pb-16 text-text md:pb-24">
        {children}
      </main>
      <Footer />
    </>
  );
}
