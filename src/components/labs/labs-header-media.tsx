import Image from "next/image";
import { labsCopy } from "../../../content/copy/labs";

/** PageHeader media: Larder failing capture with L3 open-incident label. */
export function LabsHeaderMedia() {
  return (
    <figure className="relative max-w-[min(100%,28rem)] overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface shadow-[var(--shadow-1)]">
      <Image
        src={labsCopy.headerMediaSrc}
        alt={labsCopy.headerMediaAlt}
        width={labsCopy.headerMediaWidth}
        height={labsCopy.headerMediaHeight}
        className="h-auto w-full"
        sizes="(max-width: 1024px) 100vw, 28rem"
        priority
      />
      <figcaption className="absolute bottom-[var(--space-3)] left-[var(--space-3)] right-[var(--space-3)] rounded-[var(--radius-sm)] border border-border bg-surface px-[var(--space-2)] py-[var(--space-1)] text-[length:var(--text-xs)] font-medium leading-[var(--leading-xs)] text-text shadow-[var(--shadow-1)]">
        {labsCopy.larderOpenIncidentLabel}
      </figcaption>
    </figure>
  );
}
