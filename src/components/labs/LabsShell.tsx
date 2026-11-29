import type { ReactNode } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import "./labs.css";

export function LabsShell({
  children,
  wide = false,
}: {
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={`labs-root${wide ? " labs-ide-shell" : ""}`}>
      <Header />
      <main id="main" className={`${wide ? "labs-main labs-wide" : "labs-main"} site-main`}>
        {children}
      </main>
      {wide ? null : <Footer />}
    </div>
  );
}
