"use client";

import Image from "next/image";
import NextLink from "next/link";
import { incidentCountByProduct } from "../../../content/counts";
import { labsCopy, incidentWorkspaceHref } from "../../../content/copy/labs";
import { products } from "../../../content/registry";

export function ProductStrip() {
  return (
    <section
      className="mt-[var(--space-24)]"
      aria-labelledby="labs-products-title"
    >
      <h2
        id="labs-products-title"
        className="text-[length:var(--text-sm)] font-semibold leading-[var(--leading-sm)] text-text-2"
      >
        {labsCopy.productsTitle}
      </h2>
      <ul className="mt-[var(--space-6)] grid gap-[var(--space-6)] md:grid-cols-3">
        {products.map((product) => {
          const capture = labsCopy.productCaptures[product.id];
          const count = incidentCountByProduct[product.id] ?? 0;
          const firstIncident = product.incidentIds[0];
          if (!firstIncident) return null;
          const href = incidentWorkspaceHref(product.id, firstIncident);
          const isLarder = product.id === "larder";
          return (
            <li key={product.id}>
              <NextLink
                href={href}
                className="group block rounded-[var(--radius-lg)] border border-border bg-surface focus-visible:shadow-[var(--focus)] hover:shadow-[var(--shadow-2)]"
              >
                <div className="relative overflow-hidden rounded-t-[var(--radius-lg)] border-b border-border">
                  <Image
                    src={capture.src}
                    alt={capture.alt}
                    width={capture.width}
                    height={capture.height}
                    className="h-auto w-full object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {isLarder ? (
                    <span className="absolute bottom-[var(--space-2)] left-[var(--space-2)] right-[var(--space-2)] rounded-[var(--radius-sm)] border border-border bg-surface px-[var(--space-2)] py-[var(--space-1)] text-[length:var(--text-xs)] font-medium leading-[var(--leading-xs)] text-text shadow-[var(--shadow-1)]">
                      {labsCopy.larderOpenIncidentLabel}
                    </span>
                  ) : null}
                </div>
                <div className="p-[var(--space-4)]">
                  <h3 className="text-[length:var(--text-lg)] font-semibold leading-[var(--leading-lg)] text-text">
                    {product.name}
                  </h3>
                  <p className="mt-[var(--space-1)] text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-text-2">
                    {product.description}
                  </p>
                  <p className="mt-[var(--space-3)] font-mono text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-text-2 tabular-nums">
                    {count}{" "}
                    {count === 1
                      ? labsCopy.incidentSingular
                      : labsCopy.incidentPlural}
                  </p>
                </div>
              </NextLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
