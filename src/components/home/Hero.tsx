import Image from "next/image";
import NextLink from "next/link";
import { book } from "../../../content/registry";
import { homeCopy } from "../../../content/copy/home";

const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] border border-transparent bg-accent px-4 min-h-10 text-[length:var(--text-base)] font-medium leading-[var(--leading-base)] text-on-accent transition-colors hover:bg-accent-hover focus-visible:shadow-[var(--focus)]";
const secondaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface px-4 min-h-10 text-[length:var(--text-base)] font-medium leading-[var(--leading-base)] text-text transition-colors hover:border-border-strong hover:bg-surface-2 focus-visible:shadow-[var(--focus)]";

export function Hero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="mx-auto grid max-w-[var(--content-max)] gap-[var(--space-12)] px-[var(--gutter-mobile)] py-[var(--space-16)] md:px-[var(--gutter)] lg:grid-cols-2 lg:items-center lg:gap-[var(--space-16)] lg:py-[var(--space-24)]"
    >
      <div>
        <h1
          id="home-hero-heading"
          className="text-[length:var(--text-5xl)] font-semibold leading-[var(--leading-5xl)] text-text"
        >
          {homeCopy.h1}
        </h1>
        <p className="mt-[var(--space-6)] max-w-[40rem] text-[length:var(--text-lg)] leading-[var(--leading-lg)] text-text-2">
          {homeCopy.paragraphPlain}
        </p>
        <div className="mt-[var(--space-8)] flex flex-wrap gap-[var(--space-3)]">
          <NextLink href={homeCopy.primaryHref} className={primaryBtn}>
            {homeCopy.primaryCta}
          </NextLink>
          <NextLink href={homeCopy.secondaryHref} className={secondaryBtn}>
            {homeCopy.secondaryCta}
          </NextLink>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-[22rem] lg:mx-0 lg:max-w-none lg:justify-self-end">
        <Image
          src={book.coverAsset}
          alt={`Cover of ${book.title} by ${book.author}`}
          width={994}
          height={1500}
          priority
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}
