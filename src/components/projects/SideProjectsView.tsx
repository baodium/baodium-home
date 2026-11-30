import Image from "next/image";
import NextLink from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Tag } from "@/components/ui/Tag";
import { Link } from "@/components/ui/Link";
import { projectRows, projectsCopy } from "../../../content/copy/projects";

/** Existing full-page captures; used as placeholders until fresh live captures land. */
const screenshots: Record<
  string,
  { src: string; width: number; height: number; alt: string }
> = {
  "interview-coach": {
    src: "/projects/interview-coach-page.jpg",
    width: 1200,
    height: 750,
    alt: "Interview Coach",
  },
  upto: {
    src: "/projects/upto-page.jpg",
    width: 1200,
    height: 750,
    alt: "UpTo",
  },
};

export function SideProjectsView() {
  const rows = projectRows();
  const labsRow = projectsCopy.labsRow;

  return (
    <div className="min-h-[100dvh] bg-bg px-[var(--gutter-mobile)] pb-[var(--space-24)] text-text md:px-[var(--gutter)]">
      <div className="mx-auto max-w-[var(--content-max)] pt-[var(--space-8)]">
        <PageHeader
          breadcrumbs={[{ label: "Home", href: "/" }, { label: projectsCopy.h1 }]}
          title={projectsCopy.h1}
        />
        <ul className="mt-[var(--space-16)] divide-y divide-border border-y border-border">
          {rows.map((project) => {
            const shot = screenshots[project.slug];
            return (
              <li
                key={project.slug}
                className="grid gap-[var(--space-6)] py-[var(--space-12)] md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:items-center md:gap-[var(--space-12)]"
              >
                {shot ? (
                  <div className="overflow-hidden rounded-[var(--radius-md)] border border-border bg-surface-2">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      className="h-auto w-full object-cover object-top"
                      style={{ maxHeight: "14rem" }}
                    />
                  </div>
                ) : (
                  <div
                    className="flex aspect-[16/10] items-center justify-center rounded-[var(--radius-md)] border border-dashed border-border-strong bg-surface-2 text-[length:var(--text-sm)] text-text-3"
                    role="img"
                    aria-label={`${project.name} screenshot placeholder`}
                  >
                    {project.name}
                  </div>
                )}
                <div>
                  <div className="flex flex-wrap items-center gap-[var(--space-3)]">
                    <h2 className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)] text-text">
                      {project.name}
                    </h2>
                    <Tag tone="accent">{project.status}</Tag>
                  </div>
                  <p className="mt-[var(--space-3)] max-w-[40rem] text-[length:var(--text-base)] leading-[var(--leading-base)] text-text-2">
                    {project.description}
                  </p>
                  <p className="mt-[var(--space-4)]">
                    <Link href={project.url} external trailingIcon>
                      {project.name}
                    </Link>
                  </p>
                </div>
              </li>
            );
          })}
          <li className="grid gap-[var(--space-6)] py-[var(--space-12)] md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:items-center md:gap-[var(--space-12)]">
            <div
              className="flex aspect-[16/10] items-center justify-center rounded-[var(--radius-md)] border border-border bg-surface-2 text-[length:var(--text-sm)] text-text-3"
              role="img"
              aria-label="Labs"
            >
              {labsRow.title}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-[var(--space-3)]">
                <h2 className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)] text-text">
                  {labsRow.title}
                </h2>
                <Tag tone="neutral">{labsRow.status}</Tag>
              </div>
              <p className="mt-[var(--space-3)] max-w-[40rem] text-[length:var(--text-base)] leading-[var(--leading-base)] text-text-2">
                {labsRow.body}
              </p>
              <p className="mt-[var(--space-4)]">
                <NextLink
                  href={labsRow.href}
                  className="inline-flex items-center gap-1 text-accent underline-offset-4 hover:underline focus-visible:shadow-[var(--focus)] rounded-[var(--radius-sm)]"
                >
                  {labsRow.action}
                </NextLink>
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
