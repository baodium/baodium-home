import { Link } from "@/components/ui/Link";
import { PageHeader } from "@/components/ui/PageHeader";
import { aboutCopy } from "../../../content/copy/about";
import { authorFacts, news } from "../../../content/registry";

export function AboutPageView() {
  const oau = news.find((item) => item.id === "oau-scholarship");
  const cosmosPress = news.find((item) => item.id === "cosmos-book");

  return (
    <div className="bg-bg px-[var(--gutter-mobile)] pb-[var(--space-24)] text-text md:px-[var(--gutter)]">
      <div className="mx-auto max-w-[var(--content-max)] pt-[var(--space-8)]">
        <PageHeader
          breadcrumbs={[{ label: "Home", href: "/" }, { label: aboutCopy.kicker }]}
          title={aboutCopy.h1}
        />

        <ul className="mt-[var(--space-12)] max-w-[40rem] space-y-[var(--space-6)] text-[length:var(--text-lg)] leading-[var(--leading-lg)] text-text-2">
          <li>
            <span className="font-medium text-text">{authorFacts.role}</span>
          </li>
          <li>
            <Link href={authorFacts.dissertationUrl} external trailingIcon>
              {authorFacts.phd}
            </Link>
          </li>
          <li>{authorFacts.cosmosAward}</li>
          <li>
            {authorFacts.oauScholarship}
            {oau ? (
              <>
                .{" "}
                <Link href={oau.href} external trailingIcon>
                  {oau.source}
                </Link>
              </>
            ) : null}
          </li>
        </ul>

        {cosmosPress ? (
          <section
            aria-labelledby="about-press-heading"
            className="mt-[var(--space-16)] max-w-[40rem] border-t border-border pt-[var(--space-12)]"
          >
            <h2
              id="about-press-heading"
              className="text-[length:var(--text-lg)] font-semibold leading-[var(--leading-lg)] text-text"
            >
              {cosmosPress.title}
            </h2>
            <p className="mt-[var(--space-3)] text-[length:var(--text-base)] leading-[var(--leading-base)] text-text-2">
              {cosmosPress.blurb}
            </p>
            <p className="mt-[var(--space-4)] text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-text-3">
              <Link href={cosmosPress.href} external trailingIcon>
                {cosmosPress.source}
              </Link>
              {", "}
              {cosmosPress.dateLabel}
            </p>
          </section>
        ) : null}

        <section
          aria-labelledby="about-contact-heading"
          className="mt-[var(--space-16)] max-w-[40rem] border-t border-border pt-[var(--space-12)]"
        >
          <h2
            id="about-contact-heading"
            className="text-[length:var(--text-lg)] font-semibold leading-[var(--leading-lg)] text-text"
          >
            {aboutCopy.contactHeading}
          </h2>
          <p className="mt-[var(--space-4)]">
            <Link href={authorFacts.email} external>
              {authorFacts.email.replace(/^mailto:/, "")}
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
