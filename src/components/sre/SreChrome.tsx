"use client";

import "./foundations.css";
import "./course.css";
import "./catalog.css";
import "./laboratory.css";
import "./operations.css";
import "./refinements.css";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "@/components/site/Header";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SRE_LESSONS } from "@/lib/sre/catalog";
import { OBSERVABILITY_COURSE } from "@/lib/sre/observability-course";

type Crumb = { label: string; href?: string };

function crumbsFor(pathname: string): Crumb[] {
  const labs: Crumb = { label: "Labs", href: "/labs" };
  const parts = pathname.split("/").filter(Boolean).slice(1);
  if (parts[0] === "observability") {
    const course: Crumb = { label: "Payments stack course", href: "/sre-labs/observability" };
    const lesson = OBSERVABILITY_COURSE.find((item) => item.slug === parts[1]);
    return lesson ? [labs, course, { label: lesson.title }] : [labs, { label: course.label }];
  }
  if (SRE_LESSONS.some((item) => item.id === parts[0]))
    return [labs, { label: "Lessons", href: "/labs/lessons" }];
  return [labs, { label: "Lessons" }];
}

export function SreChrome({ children }: { children: ReactNode }) {
  const crumbs = crumbsFor(usePathname());

  return (
    <div className="sre-root learn-root exp-root relative min-h-[100dvh]">
      <Header />
      <main
        id="main"
        className="site-main relative z-[1] mx-auto w-full max-w-[96rem] px-4 pb-20 pt-2 sm:px-6 lg:px-8"
      >
        <Breadcrumb items={crumbs} className="mb-4" />
        {children}
      </main>
    </div>
  );
}
