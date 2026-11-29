import Link from "next/link";
import { projects } from "@/data/projects";
import { at } from "@/lib/strict";
import { projectsCopy } from "../../../content/copy/projects";

const featured =
  projects.find((project) => project.featured) ?? at(projects, 0, "projects");
const rest = projects.filter((project) => project.slug !== featured.slug);

export function SideProjectsView() {
  const labsRow = projectsCopy.labsRow;
  return (
    <div className="min-h-[100dvh] bg-[#f6f8f7] px-6 pb-28 pt-28 text-[#18201c] md:px-10 md:pt-32">
      <div className="mx-auto max-w-5xl">
        <p className="text-base font-medium text-[#8d3d2c]">{projectsCopy.kicker}</p>
        <h1 className="mt-5 max-w-[16em] font-[family-name:var(--font-geist)] text-[clamp(2.6rem,5vw,4.15rem)] font-medium leading-[1.15] tracking-[-0.02em]">
          {projectsCopy.h1}
        </h1>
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
