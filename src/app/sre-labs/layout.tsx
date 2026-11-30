import type { Metadata } from "next";
import type { ReactNode } from "react";
export const metadata: Metadata = {
  metadataBase: new URL("https://baodium.com"),
};
export default function SreLayout({ children }: { children: ReactNode }) {
  return children;
}
