import type { Metadata } from "next";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { PageHeader } from "@/components/ui/PageHeader";
import { newsStories, type NewsStory } from "@/data/news";
import { site } from "@/data/site";
import { at } from "@/lib/strict";

export const metadata: Metadata = {
  title: "Press and milestones",
  description: "Press and milestones from Baodium and Adewale Obadimu.",
  alternates: { canonical: `${site.url}/news` },
  openGraph: {
    title: "Press and milestones · Baodium",
    description: "Press and milestones from Baodium and Adewale Obadimu.",
    url: `${site.url}/news`,
  },
};

export default function NewsPage() {
  const lead = at(newsStories, 0, "newsStories");
  const scholarship = at(newsStories, 1, "newsStories");
  const rest = newsStories.slice(2);
  return (
    <>
      <Header />
      <main id="main" className="site-main min-h-[100dvh] bg-bg px-[var(--gutter-mobile)] pb-28 text-text md:px-[var(--gutter)]">
        <div className="mx-auto max-w-5xl pt-8">
          <PageHeader
            breadcrumbs={[{ label: "Home", href: "/" }, { label: "News" }]}
            eyebrow="News"
            title="Press and milestones"
          />

          <Featured story={lead} banner />
          <Featured story={scholarship} reverse />

          <ul className="mt-8 border-t border-border">
            {rest.map((story) => (
              <li key={story.id} className="border-b border-border py-12 md:py-16">
                <StoryCard story={story} />
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Featured({
  story,
  reverse = false,
  banner = false,
}: {
  story: NewsStory;
  reverse?: boolean;
  banner?: boolean;
}) {
  return (
    <article className="mt-20 border-t border-border py-14 md:py-20">
      <div className={banner ? "grid gap-8" : `grid items-center gap-8 md:grid-cols-2 md:gap-12 ${reverse ? "md:[&>a]:order-2" : ""}`}>
        <StoryFigure story={story} banner={banner} />
        <div className={banner ? "max-w-2xl" : ""}>
          <StoryMeta story={story} />
          <h2 className="mt-4 font-[family-name:var(--font-lab-serif)] text-[length:var(--text-2xl)] font-medium leading-[var(--leading-2xl)] tracking-[-0.02em] md:text-[length:var(--text-3xl)] md:leading-[var(--leading-3xl)]">
            <a href={story.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
              {story.title}
            </a>
          </h2>
          <p className="mt-4 max-w-xl text-[length:var(--text-lg)] leading-[var(--leading-lg)] text-text-2">{story.blurb}</p>
          <StoryLinks story={story} />
        </div>
      </div>
    </article>
  );
}

function StoryCard({ story }: { story: NewsStory }) {
  return (
    <article className="group grid items-start gap-8 md:grid-cols-[minmax(12rem,18rem)_minmax(0,1fr)] md:gap-14">
      <StoryFigure story={story} />
      <div>
        <StoryMeta story={story} />
        <h2 className="mt-4 max-w-3xl font-[family-name:var(--font-lab-serif)] text-[length:var(--text-2xl)] font-medium leading-[var(--leading-2xl)] tracking-[-0.02em]">
          <a href={story.href} target="_blank" rel="noopener noreferrer" className="transition-colors group-hover:text-accent">
            {story.title}
          </a>
        </h2>
        <p className="mt-4 max-w-2xl text-[length:var(--text-lg)] leading-[var(--leading-lg)] text-text-2">{story.blurb}</p>
        <StoryLinks story={story} />
      </div>
    </article>
  );
}

function StoryMeta({ story }: { story: NewsStory }) {
  return (
    <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[length:var(--text-base)] leading-[var(--leading-base)]">
      <span className="font-medium text-accent">{story.kind}</span>
      <time dateTime={story.date} className="text-text-2">
        {story.dateLabel}
      </time>
      <span className="text-text-2">{story.source}</span>
    </p>
  );
}

function StoryFigure({ story, banner = false }: { story: NewsStory; banner?: boolean }) {
  const frame = banner ? "" : "aspect-[4/3]";
  if (!story.image) {
    return (
      <div className={`flex ${frame} items-center bg-surface-2 p-8`}>
        <p className="font-[family-name:var(--font-lab-serif)] text-[length:var(--text-4xl)] font-medium leading-[var(--leading-4xl)] tracking-[-0.03em] text-accent">
          PhD
          <span className="mt-2 block text-[length:var(--text-lg)] font-normal leading-[var(--leading-lg)] text-text-2">UA Little Rock, 2020</span>
        </p>
      </div>
    );
  }
  return (
    <a
      href={story.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block bg-surface-2 ${banner || story.fit === "contain" ? "" : `overflow-hidden ${frame}`}`}
    >
      <img
        src={story.image}
        alt={story.imageAlt}
        className={`w-full ${
          banner || story.fit === "contain"
            ? "h-auto object-contain"
            : "h-full object-cover object-top"
        }`}
      />
    </a>
  );
}

function StoryLinks({ story }: { story: NewsStory }) {
  return (
    <div className="mt-5">
      <a
        href={story.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-[length:var(--text-base)] font-semibold leading-[var(--leading-base)] text-accent transition-transform duration-200 hover:translate-x-1.5 motion-reduce:transition-none motion-reduce:hover:translate-x-0"
      >
        {story.linkLabel}
        <span aria-hidden="true">→</span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      {story.also?.length ? (
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[length:var(--text-base)] leading-[var(--leading-base)] text-text-2">
          {story.also.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="underline decoration-border underline-offset-4 hover:text-text">
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-3 text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-text-3">{story.credit}</p>
    </div>
  );
}
