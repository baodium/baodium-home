import Image from "next/image";
import NextLink from "next/link";
import { Container } from "@/components/ui/Container";
import { homeCopy } from "../../../content/copy/home";

const primaryBtn =
  "inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--hero-text)] px-6 text-[length:var(--text-base)] font-medium leading-[var(--leading-base)] text-[var(--hero-bg)] transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hero-text)] sm:w-auto";
const secondaryBtn =
  "inline-flex min-h-11 w-full items-center justify-center rounded-full border border-[var(--hero-line)] px-6 text-[length:var(--text-base)] font-medium leading-[var(--leading-base)] text-[var(--hero-text)] transition-colors hover:border-[var(--hero-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hero-text)] sm:w-auto";

const credentials = [
  {
    label: homeCopy.credentialPhd,
    href: homeCopy.credentialPhdHref,
  },
  {
    label: homeCopy.credentialCosmos,
    href: homeCopy.credentialCosmosHref,
  },
  {
    label: homeCopy.credentialScholarship,
    href: homeCopy.credentialScholarshipHref,
  },
] as const;

export function Hero() {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative bg-[var(--hero-bg)] text-[var(--hero-text)]"
    >
      <Container className="grid min-h-[min(720px,calc(100svh-var(--header-height)))] items-center gap-[var(--space-12)] py-[var(--space-12)] lg:grid-cols-2 lg:gap-[var(--space-16)] lg:py-0">
        <div className="min-w-0 py-[var(--space-8)] lg:py-[var(--space-16)]">
          <h1
            id="home-hero-heading"
            className="text-[length:var(--text-4xl)] font-semibold leading-[var(--leading-4xl)] text-[var(--hero-text)] sm:text-[length:var(--text-5xl)] sm:leading-[var(--leading-5xl)]"
          >
            {homeCopy.h1}
          </h1>
          <p className="mt-[var(--space-3)] text-[length:var(--text-lg)] leading-[var(--leading-lg)] text-[var(--hero-accent)]">
            {homeCopy.roleLine}
          </p>
          <p className="mt-[var(--space-6)] max-w-[34em] text-[length:var(--text-lg)] leading-[var(--leading-lg)] text-[var(--hero-muted)]">
            {homeCopy.paragraphPlain}
          </p>
          <div className="mt-[var(--space-8)] flex flex-col gap-[var(--space-3)] sm:flex-row sm:flex-wrap">
            <NextLink href={homeCopy.primaryHref} className={primaryBtn}>
              {homeCopy.primaryCta}
            </NextLink>
            <NextLink href={homeCopy.secondaryHref} className={secondaryBtn}>
              {homeCopy.secondaryCta}
            </NextLink>
          </div>
          <ul className="mt-10 flex flex-col gap-[var(--space-3)] text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-[var(--hero-subtle)] sm:flex-row sm:flex-wrap sm:items-center sm:gap-0">
            {credentials.map((item, index) => (
              <li key={item.href} className="flex items-center">
                {index > 0 ? (
                  <span
                    aria-hidden="true"
                    className="mx-[var(--space-3)] hidden h-4 w-px bg-[var(--hero-line)] sm:inline-block"
                  />
                ) : null}
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[var(--radius-sm)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hero-text)]"
                >
                  {item.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto flex w-full max-w-[26rem] items-end justify-center self-end lg:mx-0 lg:max-w-none lg:h-full">
          <div className="relative w-full max-h-[420px] overflow-hidden lg:max-h-full lg:h-full">
            <Image
              src={homeCopy.portraitSrc}
              alt={homeCopy.portraitAlt}
              width={homeCopy.portraitWidth}
              height={homeCopy.portraitHeight}
              priority
              className="mx-auto h-auto max-h-[420px] w-auto object-contain object-bottom lg:absolute lg:inset-x-0 lg:bottom-0 lg:mx-auto lg:h-full lg:max-h-none lg:w-full lg:object-cover lg:object-bottom"
              sizes="(max-width: 1024px) 420px, 50vw"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[15%] bg-gradient-to-t from-[var(--hero-bg)] to-transparent"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
