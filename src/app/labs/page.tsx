import { site } from "@/data/site";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LabsShell } from "@/components/labs/LabsShell";
import { ProductShowcase } from "@/components/labs/ProductShowcase";
import { PageHeader } from "@/components/ui/PageHeader";
import { labsCopy, labsFormatCards } from "../../../content/copy/labs";
import "@/components/labs/labs-hub.css";

export const metadata: Metadata = {
  title: "Labs",
  description: labsCopy.metadataDescription,
  alternates: { canonical: `${site.url}/labs` },
};

export default function LabsPage() {
  const more = labsFormatCards();
  return (
    <LabsShell>
      <section className="hub-hero">
        <PageHeader
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Labs" }]}
          eyebrow={labsCopy.kicker}
          title={labsCopy.h1}
          description={labsCopy.paragraph}
        />
      </section>

      <section className="hub-section" aria-labelledby="products-title">
        <h2 id="products-title" className="hub-section-title">
          {labsCopy.productsTitle}
        </h2>
        <ProductShowcase />
      </section>

      <section className="hub-section" aria-labelledby="more-title">
        <h2 id="more-title" className="hub-section-title">
          {labsCopy.moreTitle}
        </h2>
        <ul className="hub-more">
          {more.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <span>
                  {item.action} <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </LabsShell>
  );
}
