"use client";

import { WorkspaceShell } from "@/components/labs/WorkspaceShell";
import type { ProductId } from "@/lib/products/types";

/** Product incidents mount through the Phase 6 workspace shell. */
export function ProductLab({ product, incident }: { product: ProductId; incident: string }) {
  return <WorkspaceShell product={product} incident={incident} />;
}
