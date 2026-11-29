import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { projects } from "@/data/projects";
import { at } from "@/lib/strict";
import { projectsCopy } from "../../../content/copy/projects";

const featured =
  projects.find((project) => project.featured) ?? at(projects, 0, "projects");
const rest = projects.filter((project) => project.slug !== featured.slug);

export function SideProjectsView() {
  const labsRow = projectsCopy.labsRow;
  return (
    <div className="min-h-[100dvh] bg-bg px-[var(--gutter-mobile)] pb-28 text-text md:px-[var(--gutter)]">
      <div className="mx-auto max-w-5xl pt-8">
        <PageHeader
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
          eyebrow={projectsCopy.kicker}
          title={projectsCopy.h1}
        />
        <ul className="mt-20 border-t border-[#e6ddd2]">
          <li>
            <a
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-8 border-b border-[#e6ddd2] py-12 transition-colors duration-200 hover:bg-[#fffdf9] md:grid-cols-[minmax(0,1.4fr)_auto] md:items-end md:py-16"
            >
              <span>
                <span className="text-base font-medium text-[#8d3d2c]">{featured.status}</span>
                <span className="mt-5 block font-[family-name:var(--font-geist)] text-[clamp(2.2rem,3.5vw,3.1rem)] font-medium leading-[1.2] tracking-[-0.02em]">
                  {featured.name}
                </span>
                <span className="mt-4 block max-w-xl text-lg leading-relaxed text-[#3d322c]">
                  {featured.description}
                </span>
              </span>
              <span className="inline-flex items-center gap-2 text-base font-semibold text-[#8d3d2c] transition-transform duration-200 group-hover:translate-x-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                Open {featured.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </li>
          {rest.map((project) => (
            <li key={project.slug}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-6 border-b border-[#e6ddd2] py-12 transition-colors duration-200 hover:bg-[#fffdf9] md:grid-cols-[minmax(0,1.4fr)_auto] md:items-end"
              >
                <span>
                  <span className="text-base font-medium text-[#8d3d2c]">{project.status}</span>
                  <span className="mt-4 block font-[family-name:var(--font-geist)] text-[clamp(1.85rem,2.4vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.02em]">
                    {project.name}
                  </span>
                  <span className="mt-4 block max-w-xl text-lg leading-relaxed text-[#5c514a]">
                    {project.description}
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 text-base font-semibold text-[#8d3d2c] transition-transform duration-200 group-hover:translate-x-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                  Open {project.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
          <li>
            <Link
              href={labsRow.href}
              className="group grid gap-6 border-b border-[#e6ddd2] py-12 transition-colors duration-200 hover:bg-[#fffdf9] md:grid-cols-[minmax(0,1.4fr)_auto] md:items-end"
            >
              <span>
                <span className="text-base font-medium text-[#8d3d2c]">{labsRow.status}</span>
                <span className="mt-4 block font-[family-name:var(--font-geist)] text-[clamp(1.85rem,2.4vw,2.35rem)] font-medium leading-[1.2] tracking-[-0.02em]">
                  {labsRow.title}
                </span>
                <span className="mt-4 block max-w-xl text-lg leading-relaxed text-[#5c514a]">
                  {labsRow.body}
                </span>
              </span>
              <span className="inline-flex items-center gap-2 text-base font-semibold text-[#8d3d2c] transition-transform duration-200 group-hover:translate-x-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
                {labsRow.action}
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
