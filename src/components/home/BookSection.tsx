import Image from "next/image";
import { Link } from "@/components/ui/Link";
import { Tag } from "@/components/ui/Tag";
import { book, chapters } from "../../../content/registry";
import { homeCopy } from "../../../content/copy/home";

export function BookSection() {
  return (
    <section
      aria-labelledby="home-book-heading"
      className="mx-auto max-w-[var(--content-max)] px-[var(--gutter-mobile)] py-[var(--space-24)] md:px-[var(--gutter)]"
    >
      <div className="grid gap-[var(--space-12)] lg:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] lg:gap-[var(--space-16)]">
        <div className="mx-auto w-full max-w-[14rem] lg:mx-0">
          <Image
            src={book.coverAsset}
            alt={`Cover of ${book.title} by ${book.author}`}
            width={994}
            height={1500}
            className="h-auto w-full"
          />
        </div>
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
          <ul className="mt-[var(--space-8)] divide-y divide-border border-y border-border">
            {chapters.map((chapter) => (
              <li
                key={chapter.slug}
                className="flex flex-wrap items-baseline justify-between gap-x-[var(--space-4)] gap-y-[var(--space-2)] py-[var(--space-3)]"
              >
                <span className="text-[length:var(--text-base)] leading-[var(--leading-base)] text-text">
                  <span className="font-variant-numeric tabular-nums text-text-3">
                    {chapter.number}.
                  </span>{" "}
                  {chapter.title}
                </span>
                <Tag tone={chapter.edition === "free" ? "accent" : "neutral"}>
                  {chapter.edition === "free" ? homeCopy.chapterFree : homeCopy.chapterFull}
                </Tag>
              </li>
            ))}
          </ul>
          <div className="mt-[var(--space-6)] flex flex-wrap gap-[var(--space-6)]">
            <Link href={book.readPath} trailingIcon>
              {homeCopy.bookReadOnline}
            </Link>
            <Link href={book.amazonUrl} external trailingIcon>
              {homeCopy.bookAmazon}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
