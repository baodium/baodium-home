import Link from "next/link";
import { site } from "@/data/site";

const siteLinks = [
  { label: "Home", href: "/" },
  { label: "Book", href: "/system-design" },
  { label: "Projects", href: "/projects" },
  { label: "News", href: "/news" },
  { label: "About", href: "/about" },
];

const labLinks = [
  { label: "Labs", href: "/labs" },
  { label: "Lessons", href: "/sre-labs" },
  { label: "Exercises", href: "/sre-labs/coding" },
  { label: "Book labs", href: "/system-design/experience" },
];

const contactLinks = [
  { label: site.emailLabel, href: site.email, external: true },
  ...(site.linkedin
    ? [{ label: "LinkedIn", href: site.linkedin, external: true }]
    : []),
  ...(site.github
    ? [{ label: "GitHub", href: site.github, external: true }]
    : []),
];

function FooterLink({
  href,
  label,
  external,
}: {
  href: string;
  label: string;
  external?: boolean;
}) {
  const className =
    "text-text-2 transition-colors hover:text-text focus-visible:shadow-[var(--focus)] rounded-[var(--radius-sm)]";
  if (external) {
    return (
      <a href={href} className={className}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {label}
    </Link>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg text-text">
      <div className="mx-auto grid w-full max-w-[var(--content-max)] gap-8 px-[var(--gutter-mobile)] py-10 md:grid-cols-3 md:px-[var(--gutter)]">
        <div>
          <p className="mb-3 text-[length:var(--text-sm)] font-semibold leading-[var(--leading-sm)]">
            Site
          </p>
          <ul className="space-y-2 text-[length:var(--text-sm)] leading-[var(--leading-sm)]">
            {siteLinks.map((link) => (
              <li key={link.href}>
                <FooterLink {...link} />
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-[length:var(--text-sm)] font-semibold leading-[var(--leading-sm)]">
            Labs
          </p>
          <ul className="space-y-2 text-[length:var(--text-sm)] leading-[var(--leading-sm)]">
            {labLinks.map((link) => (
              <li key={link.href}>
                <FooterLink {...link} />
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-[length:var(--text-sm)] font-semibold leading-[var(--leading-sm)]">
            Contact
          </p>
          <ul className="space-y-2 text-[length:var(--text-sm)] leading-[var(--leading-sm)]">
            {contactLinks.map((link) => (
              <li key={link.href}>
                <FooterLink {...link} external />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-[var(--content-max)] px-[var(--gutter-mobile)] py-4 text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-text-3 md:px-[var(--gutter)]">
          © {year} Baodium
        </p>
      </div>
    </footer>
  );
}
