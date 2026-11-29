import type { Metadata } from "next";
import { SreChrome } from "@/components/sre/SreChrome";
import { OperationsLab } from "@/components/sre/OperationsLab";
export const metadata: Metadata = {
  title: "Roll back a canary release that breaks sign-in",
  description:
    "Control release exposure, observe customer failures and recover a seeded canary deployment experiment.",
  alternates: { canonical: "/labs/lessons/deployment" },
};
export default function DeploymentPage() {
  return (
    <SreChrome>
      <OperationsLab kind="deployment" />
    </SreChrome>
  );
}
