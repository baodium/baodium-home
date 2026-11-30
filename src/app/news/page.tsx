import type { Metadata } from "next";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Link } from "@/components/ui/Link";
import { PageHeader } from "@/components/ui/PageHeader";
import { newsCopy } from "../../../content/copy/news";
import { news } from "../../../content/registry";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: newsCopy.h1,
  description: newsCopy.metadataDescription,
  alternates: { canonical: `${site.url}/news` },
  openGraph: {
    title: `${newsCopy.h1} · Baodium`,
    description: newsCopy.metadataDescription,
    url: `${site.url}/news`,
  },
};

function groupByYear(items: typeof news) {
  const map = new Map<number, typeof news>();
  for (const item of items) {
    const list = map.get(item.year) ?? [];
    list.push(item);
    map.set(item.year, list);
  }
  return [...map.entries()].sort((a, b) => b[0] - a[0]);
}

export default function NewsPage() {
  const byYear = groupByYear(news);

  return (
    <>
      <Header />
      <main
        id="main"
        className="site-main min-h-[100dvh] bg-bg px-[var(--gutter-mobile)] pb-[var(--space-24)] text-text md:px-[var(--gutter)]"
      >
        <div className="mx-auto max-w-[var(--content-max)] pt-[var(--space-8)]">
          <PageHeader
            breadcrumbs={[{ label: "Home", href: "/" }, { label: newsCopy.h1 }]}
            title={newsCopy.h1}
          />

          <div className="mt-[var(--space-16)] space-y-[var(--space-16)]">
            {byYear.map(([year, items]) => (
              <section key={year} aria-labelledby={`news-year-${year}`}>
                <h2
                  id={`news-year-${year}`}
                  className="font-mono text-[length:var(--text-sm)] font-medium leading-[var(--leading-sm)] tabular-nums text-text-3"
                >
                  {year}
                </h2>
                <ul className="mt-[var(--space-6)] divide-y divide-border border-y border-border">
                  {items.map((story) => (
                    <li key={story.id} className="py-[var(--space-8)]">
                      <p className="flex flex-wrap items-baseline gap-x-[var(--space-3)] gap-y-[var(--space-1)] text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-text-2">
                        <time dateTime={story.date}>{story.dateLabel}</time>
                        <span>{story.source}</span>
                      </p>
                      <h3 className="mt-[var(--space-3)] text-[length:var(--text-xl)] font-semibold leading-[var(--leading-xl)] text-text">
                        <Link href={story.href} external className="no-underline hover:underline">
                          {story.title}
                        </Link>
                      </h3>
                      <p className="mt-[var(--space-3)] max-w-[40rem] text-[length:var(--text-base)] leading-[var(--leading-base)] text-text-2">
                        {story.blurb}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
