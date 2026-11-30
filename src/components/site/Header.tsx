"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";

const links = [
  { id: "book", label: "Book", href: "/book" },
  { id: "labs", label: "Labs", href: "/labs" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "news", label: "News", href: "/news" },
  { id: "about", label: "About", href: "/about" },
] as const;

function activeId(pathname: string): string | null {
  if (pathname === "/about" || pathname.startsWith("/about/")) return "about";
  if (pathname === "/news" || pathname.startsWith("/news/")) return "news";
  if (pathname === "/projects" || pathname.startsWith("/projects/")) return "projects";
  if (
    pathname === "/labs" ||
    pathname.startsWith("/labs/") ||
    pathname === "/sre-labs" ||
    pathname.startsWith("/sre-labs/") ||
    pathname === "/play" ||
    pathname.startsWith("/play/")
  ) {
    return "labs";
  }
  if (
    pathname === "/system-design" ||
    pathname.startsWith("/system-design/") ||
    pathname === "/book" ||
    pathname.startsWith("/book/")
  ) {
    return "book";
  }
  return null;
}

function Wordmark() {
  return (
    <Link
      href="/"
      aria-label="Baodium home"
      className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-sm)] focus-visible:shadow-[var(--focus)]"
    >
      <svg
        width="108"
        height="16"
        viewBox="0 0 108 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <text
          x="0"
          y="13"
          fill="currentColor"
          style={{
            fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
            fontSize: "13px",
            fontWeight: 600,
            letterSpacing: "0.18em",
          }}
        >
          BAODIUM
        </text>
      </svg>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const active = activeId(pathname);
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[var(--header-height)] border-b border-border bg-surface text-text">
      <Container className="flex h-full items-center justify-between gap-4">
        <Wordmark />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative inline-flex h-11 min-w-11 items-center px-3 text-[length:var(--text-sm)] leading-[var(--leading-sm)] focus-visible:shadow-[var(--focus)] ${
                      isActive
                        ? "font-medium text-text after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-accent"
                        : "text-text-2 hover:text-text"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          ref={toggleRef}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] text-text md:hidden focus-visible:shadow-[var(--focus)] hover:bg-surface-2"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close menu" : "Menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X size={20} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </Container>

      {open ? (
        <nav
          id={menuId}
          ref={menuRef}
          aria-label="Mobile"
          className="border-b border-border bg-surface md:hidden"
        >
          <Container className="py-2">
            <ul>
              {links.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => {
                        setOpen(false);
                        toggleRef.current?.focus();
                      }}
                      className={`flex min-h-11 items-center border-b border-border px-1 text-[length:var(--text-base)] leading-[var(--leading-base)] last:border-b-0 focus-visible:shadow-[var(--focus)] ${
                        isActive ? "font-medium text-text" : "text-text-2"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
