import Image from "next/image";
import NextLink from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { book, chapters } from "../../../content/registry";
import { homeCopy } from "../../../content/copy/home";

const free = chapters.filter((c) => c.edition === "free");
const full = chapters.filter((c) => c.edition === "full");

const primaryBtn =
  "inline-flex min-h-11 items-center justify-center rounded-[var(--radius-md)] bg-accent px-5 text-[length:var(--text-base)] font-medium leading-[var(--leading-base)] text-on-accent transition-colors hover:bg-accent-hover focus-visible:shadow-[var(--focus)]";
const secondaryBtn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-5 text-[length:var(--text-base)] font-medium leading-[var(--leading-base)] text-text transition-colors hover:border-border-strong hover:bg-surface-2 focus-visible:shadow-[var(--focus)]";

function ChapterRow({
  chapter,
}: {
  chapter: (typeof chapters)[number];
}) {
  const freeChapter = chapter.edition === "free";
  const title = (
    <span className="min-w-0 text-[length:var(--text-base)] leading-[var(--leading-base)] text-text">
      <span className="font-variant-numeric tabular-nums text-text-3">
        {chapter.number}.
      </span>{" "}
      {chapter.title}
    </span>
  );

  return (
    <li className="flex h-10 items-center justify-between gap-[var(--space-3)]">
      {freeChapter ? (
        <NextLink
          href={`/book/${chapter.slug}`}
          className="min-w-0 truncate rounded-[var(--radius-sm)] hover:underline focus-visible:shadow-[var(--focus)]"
        >
          {title}
        </NextLink>
      ) : (
        <span className="min-w-0 truncate">{title}</span>
      )}
      <Tag tone={freeChapter ? "accent" : "neutral"}>
        {freeChapter ? homeCopy.chapterFree : homeCopy.chapterFull}
      </Tag>
    </li>
  );
}

export function BookSection() {
  return (
    <section
      aria-labelledby="home-book-heading"
      className="py-[var(--space-16)] md:py-[var(--space-24)]"
    >
      <Container>
        <div className="grid gap-[var(--space-12)] lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] lg:gap-[var(--space-16)] lg:items-start">
          <figure className="mx-auto w-full max-w-[28rem] lg:mx-0">
            <Image
              src={homeCopy.bookHeroGifSrc}
              alt={homeCopy.bookHeroGifAlt}
              width={homeCopy.bookHeroGifWidth}
              height={homeCopy.bookHeroGifHeight}
              unoptimized
              className="h-auto w-full rounded-[var(--radius-lg)] border border-border"
              sizes="(max-width: 1024px) 100vw, 28rem"
            />
            <figcaption className="mt-[var(--space-3)] text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-text-2">
              {homeCopy.bookHeroGifCaption}
            </figcaption>
          </figure>
          <div>
            <h2
              id="home-book-heading"
              className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)] text-text"
            >
              {book.title}
            </h2>
            <p className="mt-[var(--space-2)] text-[length:var(--text-lg)] leading-[var(--leading-lg)] text-text-2">
              {book.subtitle}
            </p>
            <p className="mt-[var(--space-4)] max-w-[40rem] text-[length:var(--text-base)] leading-[var(--leading-base)] text-text-2">
              {homeCopy.bookSentence}
            </p>
            <div className="mt-[var(--space-8)] grid gap-[var(--space-6)] lg:grid-cols-2">
              <ol className="divide-y divide-border border-y border-border">
                {free.map((chapter) => (
                  <ChapterRow key={chapter.slug} chapter={chapter} />
                ))}
              </ol>
              <ol className="divide-y divide-border border-y border-border">
                {full.map((chapter) => (
                  <ChapterRow key={chapter.slug} chapter={chapter} />
                ))}
              </ol>
            </div>
            <div className="mt-[var(--space-8)] flex flex-wrap gap-[var(--space-3)]">
              <NextLink href="/book/chapter-1" className={primaryBtn}>
                {homeCopy.bookReadChapter1}
              </NextLink>
              <a
                href={book.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryBtn}
              >
                {homeCopy.bookBuyAmazon}
                <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
