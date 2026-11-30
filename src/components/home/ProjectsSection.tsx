import Image from "next/image";
import { Link } from "@/components/ui/Link";
import { Tag } from "@/components/ui/Tag";
import { homeCopy } from "../../../content/copy/home";
import { projects } from "../../../content/registry";

/** Screenshot paths for home strip — seeded from public/projects captures. */
const projectImages: Record<string, { src: string; width: number; height: number; alt: string }> = {
  "interview-coach": {
    src: "/projects/interview-coach-page.jpg",
    width: 1200,
    height: 750,
    alt: "Interview Coach product screenshot",
  },
  upto: {
    src: "/projects/upto-page.jpg",
    width: 1200,
    height: 750,
    alt: "UpTo product screenshot",
  },
};

export function ProjectsSection() {
  const rows = projects.filter(
    (project) => project.slug === "interview-coach" || project.slug === "upto",
  );

  return (
    <section
      aria-labelledby="home-projects-heading"
      className="mx-auto max-w-[var(--content-max)] px-[var(--gutter-mobile)] py-[var(--space-24)] md:px-[var(--gutter)]"
    >
      <h2
        id="home-projects-heading"
        className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)] text-text"
      >
        {homeCopy.projectsHeading}
      </h2>
      <ul className="mt-[var(--space-8)] divide-y divide-border border-y border-border">
        {rows.map((project) => {
          const image = projectImages[project.slug];
          return (
            <li
              key={project.slug}
              className="grid gap-[var(--space-6)] py-[var(--space-8)] md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] md:items-center md:gap-[var(--space-12)]"
            >
              {image ? (
                <div className="overflow-hidden rounded-[var(--radius-md)] border border-border bg-surface-2">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="h-auto w-full object-cover object-top"
                    style={{ maxHeight: "12rem" }}
                  />
                </div>
              ) : null}
              <div>
                <div className="flex flex-wrap items-center gap-[var(--space-3)]">
                  <h3 className="text-[length:var(--text-xl)] font-semibold leading-[var(--leading-xl)] text-text">
                    {project.name}
                  </h3>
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
      </ul>
    </section>
  );
}
