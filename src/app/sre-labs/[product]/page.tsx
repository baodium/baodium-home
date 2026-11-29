import { notFound, redirect } from "next/navigation";
import { PRODUCT_ORDER, productById } from "@/lib/products/registry";
import { at } from "@/lib/strict";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_ORDER.map((product) => ({ product }));
}

export default async function ProductPage({ params }: { params: Promise<{ product: string }> }) {
  const def = productById((await params).product);
  if (!def) notFound();
  const first = at(def.incidents, 0, `${def.id}.incidents`);
  redirect(`/labs/incidents/${def.id}/${first.id}`);
}
