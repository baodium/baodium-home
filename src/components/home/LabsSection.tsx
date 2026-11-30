import Image from "next/image";
import { Link } from "@/components/ui/Link";
import { incidentCountByProduct } from "../../../content/counts";
import { homeCopy } from "../../../content/copy/home";
import { homeLabsCallouts } from "../../../content/copy/home-labs-callouts";
import { products } from "../../../content/registry";

export function LabsSection() {
  return (
    <section
      aria-labelledby="home-labs-heading"
      className="mx-auto max-w-[var(--content-max)] px-[var(--gutter-mobile)] py-[var(--space-24)] md:px-[var(--gutter)]"
    >
      <h2
        id="home-labs-heading"
        className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)] text-text"
      >
        {homeCopy.labsHeading}
      </h2>

      <figure className="relative mt-[var(--space-8)] overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface">
        <Image
          src={homeCopy.labsCaptureSrc}
          alt={homeCopy.labsCaptureAlt}
          width={homeCopy.labsCaptureWidth}
          height={homeCopy.labsCaptureHeight}
          className="h-auto w-full"
          sizes="(max-width: 1200px) 100vw, 1200px"
        />
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {homeLabsCallouts.map((callout) => (
            <g key={callout.id}>
              <line
                x1={callout.labelAt.x}
                y1={callout.labelAt.y}
                x2={callout.tip.x}
                y2={callout.tip.y}
                stroke="var(--text)"
                strokeWidth={0.35}
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx={callout.tip.x}
                cy={callout.tip.y}
                r={0.7}
                fill="var(--accent)"
              />
            </g>
          ))}
        </svg>
        <figcaption className="sr-only">
          {homeLabsCallouts.map((c, i) => `${i + 1}. ${c.label}`).join(". ")}
        </figcaption>
        <ol className="absolute inset-0 list-none">
          {homeLabsCallouts.map((callout, index) => (
            <li
              key={callout.id}
              className="absolute max-w-[14rem] rounded-[var(--radius-sm)] border border-border bg-surface px-[var(--space-2)] py-[var(--space-1)] text-[length:var(--text-xs)] font-medium leading-[var(--leading-xs)] text-text shadow-[var(--shadow-1)]"
              style={{
                left: `${callout.labelAt.x}%`,
                top: `${callout.labelAt.y}%`,
                transform: "translate(0.75rem, -50%)",
              }}
            >
              <span className="mr-[var(--space-1)] font-mono tabular-nums text-accent">
                {index + 1}
              </span>
              {callout.label}
            </li>
          ))}
        </ol>
      </figure>

      <ul className="mt-[var(--space-8)] grid gap-[var(--space-6)] sm:grid-cols-3">
        {products.map((product) => {
          const open = incidentCountByProduct[product.id] ?? 0;
          return (
            <li key={product.id}>
              <p className="text-[length:var(--text-lg)] font-semibold leading-[var(--leading-lg)] text-text">
                {product.name}
              </p>
              <p className="mt-[var(--space-1)] font-mono text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-text-2 tabular-nums">
                {open}{" "}
                {open === 1
                  ? homeCopy.openIncidentsSingular
                  : homeCopy.openIncidentsPlural}
              </p>
            </li>
          );
        })}
      </ul>

      <p className="mt-[var(--space-6)]">
        <Link href={homeCopy.labsSeeAllHref} trailingIcon>
          {homeCopy.labsSeeAll}
        </Link>
      </p>
    </section>
  );
}
