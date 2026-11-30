import Link from "next/link";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Link as UiLink } from "@/components/ui/Link";

const siteLinks = [
  { label: "Home", href: "/" },
  { label: "Book", href: "/book" },
  { label: "Projects", href: "/projects" },
  { label: "News", href: "/news" },
  { label: "About", href: "/about" },
];

const practiceLinks = [
  { label: "Incidents", href: "/labs" },
  { label: "Lessons", href: "/labs/lessons" },
  { label: "Exercises", href: "/labs/exercises" },
  { label: "Book labs", href: "/labs/book" },
  { label: "Local lab", href: "/labs/local" },
];

const contactLinks = [
  { label: site.emailLabel, href: site.email },
  ...(site.linkedin ? [{ label: "LinkedIn", href: site.linkedin }] : []),
  ...(site.github ? [{ label: "GitHub", href: site.github }] : []),
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-bg text-text">
      <Container className="grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="mb-3 text-[length:var(--text-sm)] font-semibold leading-[var(--leading-sm)]">
            Site
          </p>
          <ul className="space-y-2 text-[length:var(--text-sm)] leading-[var(--leading-sm)]">
            {siteLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-[var(--radius-sm)] text-text-2 transition-colors hover:text-text focus-visible:shadow-[var(--focus)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-[length:var(--text-sm)] font-semibold leading-[var(--leading-sm)]">
            Practice
          </p>
          <ul className="space-y-2 text-[length:var(--text-sm)] leading-[var(--leading-sm)]">
            {practiceLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-[var(--radius-sm)] text-text-2 transition-colors hover:text-text focus-visible:shadow-[var(--focus)]"
                >
                  {link.label}
                </Link>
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
                <UiLink href={link.href} className="text-text-2 hover:text-text">
                  {link.label}
                </UiLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-border">
        <Container className="py-4">
          <p className="text-[length:var(--text-sm)] leading-[var(--leading-sm)] text-text-3">
            © {year} Baodium
          </p>
        </Container>
      </div>
    </footer>
  );
}
