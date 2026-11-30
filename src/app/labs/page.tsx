import { Suspense } from "react";
import type { Metadata } from "next";
import { site } from "@/data/site";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { LabsHeaderMedia } from "@/components/labs/labs-header-media";
import { IncidentsCatalog } from "@/components/labs/incidents-catalog";
import { ProductStrip } from "@/components/labs/product-strip";
import { OtherFormats } from "@/components/labs/other-formats";
import { PageHeader } from "@/components/ui/PageHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { labsCopy } from "../../../content/copy/labs";
import { incidents } from "../../../content/registry";

export const metadata: Metadata = {
  title: "Labs",
  description: labsCopy.metadataDescription,
  alternates: { canonical: `${site.url}/labs` },
};

export default function LabsPage() {
  return (
    <>
      <Header />
      <main
        id="main"
        className="site-main bg-bg text-text px-[var(--gutter-mobile)] pb-[var(--space-24)] md:px-[var(--gutter)]"
      >
        <div className="mx-auto max-w-[var(--content-max)] pt-[var(--space-8)]">
          <PageHeader
            breadcrumbs={[{ label: "Home", href: "/" }, { label: "Labs" }]}
            eyebrow={labsCopy.kicker}
            title={labsCopy.h1}
            description={labsCopy.paragraph}
            media={<LabsHeaderMedia />}
          />

          <Suspense
            fallback={
              <div
                className="mt-[var(--space-12)] flex flex-col gap-[var(--space-3)]"
                aria-hidden="true"
              >
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-64 w-full" />
              </div>
            }
          >
            <IncidentsCatalog incidents={incidents} />
          </Suspense>

          <ProductStrip />
          <OtherFormats />
        </div>
      </main>
      <Footer />
    </>
  );
}
