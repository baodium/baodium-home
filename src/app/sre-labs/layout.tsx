import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
};

export default function SreLayout({ children }: { children: ReactNode }) {
  return children;
}
