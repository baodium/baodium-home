import Image from "next/image";
import { readFileSync } from "node:fs";
import path from "node:path";
import { Container } from "@/components/ui/Container";
import { Link } from "@/components/ui/Link";
import { incidentCountByProduct } from "../../../content/counts";
import { homeCopy } from "../../../content/copy/home";
import { homeLabsCallouts } from "../../../content/copy/home-labs-callouts";
import { products } from "../../../content/registry";

type TargetBox = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  corner?: "top-left" | "top-right";
};

type WorkspaceMeta = {
  width: number;
  height: number;
  targets: TargetBox[];
};

function loadWorkspaceMeta(): WorkspaceMeta {
  const file = path.join(
    process.cwd(),
    "public",
    "images",
    "home",
    "larder-workspace.json",
  );
  return JSON.parse(readFileSync(file, "utf8")) as WorkspaceMeta;
}

export function LabsSection() {
  const meta = loadWorkspaceMeta();
  const byId = new Map(meta.targets.map((t) => [t.id, t]));

  return (
    <section
      aria-labelledby="home-labs-heading"
      className="py-[var(--space-16)] md:py-[var(--space-24)]"
    >
      <Container>
        <h2
          id="home-labs-heading"
          className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)] text-text"
        >
          {homeCopy.labsHeading}
        </h2>
        <p className="mt-[var(--space-3)] max-w-[40rem] text-[length:var(--text-lg)] leading-[var(--leading-lg)] text-text-2">
          {homeCopy.labsParagraph}
        </p>

        <figure className="relative mt-[var(--space-8)] overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface">
          <Image
            src={homeCopy.labsCaptureSrc}
            alt={homeCopy.labsCaptureAlt}
            width={meta.width}
            height={meta.height}
            className="h-auto w-full"
            sizes="(max-width: 1200px) 100vw, 1200px"
            data-home-labs-capture=""
          />
          {homeLabsCallouts.map((callout, index) => {
            const box = byId.get(callout.id);
            if (!box) return null;
            const marker = 28;
            const inset = 8;
            const useRight = box.corner === "top-right";
            const leftPct =
              ((useRight ? box.x + box.width - inset - marker : box.x + inset) /
                meta.width) *
              100;
            const topPct = ((box.y + inset) / meta.height) * 100;
            return (
              <span
                key={callout.id}
                data-home-labs-marker={callout.id}
                className="absolute flex h-7 w-7 items-center justify-center rounded-full border-2 border-surface bg-accent font-mono text-[length:var(--text-sm)] font-semibold leading-none text-on-accent shadow-[var(--shadow-1)]"
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                aria-hidden="true"
              >
                {index + 1}
              </span>
            );
          })}
        </figure>

        <ol className="mt-[var(--space-6)] list-decimal space-y-[var(--space-2)] pl-[var(--space-6)] text-[length:var(--text-base)] leading-[var(--leading-base)] text-text-2">
          {homeLabsCallouts.map((callout) => (
            <li key={callout.id}>{callout.label}</li>
          ))}
        </ol>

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
          <Link href={homeCopy.labsSeeAllHref}>{homeCopy.labsSeeAll}</Link>
        </p>
      </Container>
    </section>
  );
}
