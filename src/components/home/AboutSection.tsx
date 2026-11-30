import { Link } from "@/components/ui/Link";
import { authorFacts, news } from "../../../content/registry";
import { homeCopy } from "../../../content/copy/home";

export function AboutSection() {
  const oau = news.find((item) => item.id === "oau-scholarship");
  const cosmosPress = news.find((item) => item.id === "cosmos-book");

  return (
    <section
      aria-labelledby="home-about-heading"
      className="mx-auto max-w-[var(--content-max)] px-[var(--gutter-mobile)] py-[var(--space-24)] md:px-[var(--gutter)]"
    >
      <h2
        id="home-about-heading"
        className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)] text-text"
      >
        {homeCopy.aboutHeading}
      </h2>
      <ul className="mt-[var(--space-8)] max-w-[40rem] space-y-[var(--space-4)] text-[length:var(--text-base)] leading-[var(--leading-base)] text-text-2">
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
        <p className="mt-[var(--space-8)] text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-text-3">
          <Link href={cosmosPress.href} external>
            {cosmosPress.source}
          </Link>
          {", "}
          {cosmosPress.dateLabel}
        </p>
      ) : null}
      <p className="mt-[var(--space-6)]">
        <Link href={homeCopy.aboutMoreHref} trailingIcon>
          {homeCopy.aboutMoreLabel}
        </Link>
      </p>
    </section>
  );
}
