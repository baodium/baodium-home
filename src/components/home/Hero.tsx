import Image from "next/image";
import NextLink from "next/link";
import { Container } from "@/components/ui/Container";
import { book } from "../../../content/registry";
import { homeCopy } from "../../../content/copy/home";

const primaryBtn =
  "inline-flex min-h-11 items-center justify-center rounded-[var(--radius-md)] bg-accent px-5 text-[length:var(--text-base)] font-medium leading-[var(--leading-base)] text-on-accent transition-colors hover:bg-accent-hover focus-visible:shadow-[var(--focus)]";
const secondaryBtn =
  "inline-flex min-h-11 items-center justify-center rounded-[var(--radius-md)] border border-border bg-surface px-5 text-[length:var(--text-base)] font-medium leading-[var(--leading-base)] text-text transition-colors hover:border-border-strong hover:bg-surface-2 focus-visible:shadow-[var(--focus)]";

export function Hero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="bg-bg text-text"
    >
      <Container className="grid items-center gap-[var(--space-12)] py-[var(--space-16)] lg:grid-cols-2 lg:gap-[var(--space-16)] lg:py-[var(--space-24)]">
        <div className="min-w-0">
          <h1
            id="home-hero-heading"
            className="text-[length:var(--text-4xl)] font-semibold leading-[var(--leading-4xl)] text-text sm:text-[length:var(--text-5xl)] sm:leading-[var(--leading-5xl)]"
          >
            {homeCopy.h1}
          </h1>
          <p className="mt-[var(--space-3)] text-[length:var(--text-lg)] leading-[var(--leading-lg)] text-text-2">
            {homeCopy.roleLine}
          </p>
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
            sizes="(max-width: 1024px) 22rem, 28rem"
          />
        </div>
      </Container>
    </section>
  );
}
