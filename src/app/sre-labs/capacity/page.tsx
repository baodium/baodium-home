import type { Metadata } from "next";
import { SreChrome } from "@/components/sre/SreChrome";
import { OperationsLab } from "@/components/sre/OperationsLab";
export const metadata: Metadata = {
  title: "Size edge workers for a cache-miss surge",
  description:
    "Operate an edge POP through an origin surge using worker replicas and a utilization-based autoscaler.",
  alternates: { canonical: "/labs/lessons/capacity" },
};
export default function CapacityPage() {
  return (
    <SreChrome>
      <OperationsLab kind="capacity" />
    </SreChrome>
  );
}
