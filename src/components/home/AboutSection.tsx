import { Container } from "@/components/ui/Container";
import { Link } from "@/components/ui/Link";
import { authorFacts, news } from "../../../content/registry";
import { homeCopy } from "../../../content/copy/home";

export function AboutSection() {
  const oau = news.find((item) => item.id === "oau-scholarship");
  const cosmosPress = news.find((item) => item.id === "cosmos-book");

  return (
    <section
      aria-labelledby="home-about-heading"
      className="py-[var(--space-16)] md:py-[var(--space-24)]"
    >
      <Container>
        <h2
          id="home-about-heading"
          className="text-[length:var(--text-2xl)] font-semibold leading-[var(--leading-2xl)] text-text"
        >
          {homeCopy.aboutHeading}
        </h2>
        <dl className="mt-[var(--space-8)] max-w-[40rem] space-y-[var(--space-4)] text-[length:var(--text-base)] leading-[var(--leading-base)]">
          <div>
            <dt className="font-medium text-text">{homeCopy.aboutRoleLabel}</dt>
            <dd className="mt-[var(--space-1)] text-text-2">{authorFacts.role}</dd>
          </div>
          <div>
            <dt className="font-medium text-text">{homeCopy.aboutEducationLabel}</dt>
            <dd className="mt-[var(--space-1)] text-text-2">
              <Link href={authorFacts.dissertationUrl}>{authorFacts.phd}</Link>
            </dd>
          </div>
          <div>
            <dt className="font-medium text-text">{homeCopy.aboutRecognitionLabel}</dt>
            <dd className="mt-[var(--space-1)] text-text-2">{homeCopy.aboutRecognition}</dd>
          </div>
          <div>
            <dt className="font-medium text-text">{homeCopy.aboutGivingLabel}</dt>
            <dd className="mt-[var(--space-1)] text-text-2">
              {authorFacts.oauScholarship}
              {oau ? (
                <>
                  {" "}
                  (
                  <Link href={oau.href}>{homeCopy.aboutScholarshipLink}</Link>)
                </>
              ) : null}
            </dd>
          </div>
          {cosmosPress ? (
            <div>
              <dt className="font-medium text-text">{homeCopy.aboutPressLabel}</dt>
              <dd className="mt-[var(--space-1)] text-text-2">
                <Link href={cosmosPress.href}>{homeCopy.aboutPress}</Link>
              </dd>
            </div>
          ) : null}
        </dl>
        <p className="mt-[var(--space-6)]">
          <Link href={homeCopy.aboutMoreHref}>{homeCopy.aboutMoreLabel}</Link>
        </p>
      </Container>
    </section>
  );
}
