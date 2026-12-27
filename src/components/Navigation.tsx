"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/motion-prefs";

/** Shared destinations in the homepage navigation. */
const links = [
  { id: "home", label: "Home", href: "/" },
  { id: "book", label: "Book", href: "/system-design" },
  { id: "labs", label: "Labs", href: "/labs" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "news", label: "News", href: "/news" },
];

const ease = [0.22, 1, 0.36, 1] as const;

function routeId(pathname: string) {
  if (pathname === "/") return "home";
  // Chapter labs live under /system-design/experience but are Labs work.
  if (
    pathname === "/system-design/experience" ||
    pathname.startsWith("/system-design/experience/")
  ) {
    return "labs";
  }
  if (pathname === "/system-design" || pathname.startsWith("/system-design/")) return "book";
  if (
    pathname === "/labs" ||
    pathname.startsWith("/labs/") ||
    pathname === "/sre-labs" ||
    pathname.startsWith("/sre-labs/")
  ) {
    return "labs";
  }
  if (pathname === "/projects" || pathname.startsWith("/projects/")) return "projects";
  if (pathname === "/news" || pathname.startsWith("/news/")) return "news";
  return null;
}

/** Dark floating pill. Same bar on every page. */
export function SitePill() {
  const pathname = usePathname() ?? "/";
  const onHome = pathname === "/";
  const reduce = usePrefersReducedMotion();
  const [sectionActive, setSectionActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const [tucked, setTucked] = useState(false);
  const active = onHome ? (sectionActive ?? "home") : routeId(pathname);
  const barHidden = onHome && !reduce && tucked && !open;

  useEffect(() => {
    if (!onHome || reduce) return;
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last;
      if (Math.abs(delta) < 6) return;
      setTucked(delta > 0 && y > window.innerHeight * 0.6);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome, reduce]);

  useEffect(() => {
    if (!onHome) return;
    const sectionIds = ["book", "play", "projects"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setSectionActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.5) setSectionActive(null);
    };

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [onHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key === "Tab") {
        const items = menuRef.current?.querySelectorAll<HTMLAnchorElement>("a");
        const last = items?.[items.length - 1];
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          toggleRef.current?.focus();
        } else if (event.shiftKey && document.activeElement === toggleRef.current) {
          event.preventDefault();
          last?.focus();
        }
      }
    };
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", closeOnDesktop);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [open]);

  return (
    <motion.header
      id="top"
      onFocusCapture={() => setTucked(false)}
      initial={false}
      animate={barHidden ? { y: -96, opacity: 0 } : { y: 0, opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.25, ease }}
      className="site-pill fixed inset-x-0 top-3 z-50 px-3 md:top-5"
    >
      <div className="mx-auto flex max-w-[72rem] items-center justify-between gap-2 rounded-full border border-white/[0.09] bg-[#2a211c]/[0.92] p-1.5 pl-4 shadow-[0_12px_40px_-14px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-xl">
        <Link
          href="/"
          className="group inline-flex min-h-10 items-center gap-2.5 font-mono text-[0.72rem] tracking-[0.28em] text-cream"
          aria-label="Baodium, back to home"
        >
          <span aria-hidden="true" className="relative h-2.5 w-2.5">
            <span className="absolute inset-0 rounded-[3px] bg-cinnabar transition-transform duration-500 group-hover:rotate-45" />
          </span>
          BAODIUM
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center text-base text-cream/88">
            {links.map((link) => (
              <li key={link.id} className="relative">
                {active === link.id ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.09]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <Link
                  href={link.href}
                  aria-current={active === link.id ? "page" : undefined}
                  className={`relative inline-flex min-h-11 items-center rounded-full px-3.5 transition-colors hover:text-cream aria-[current]:text-cream ${
                    active === link.id ? "" : "hover:bg-white/[0.06]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            ref={toggleRef}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.08] lg:hidden"
          >
            <span
              aria-hidden="true"
              className={`absolute h-px w-4 bg-cream transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`}
            />
            <span
              aria-hidden="true"
              className={`absolute h-px w-4 bg-cream transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-menu"
            ref={menuRef}
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.35, ease }}
            className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-[72rem] overflow-y-auto overscroll-contain rounded-[1.75rem] border border-white/10 bg-[#2a211c]/[0.96] p-3 backdrop-blur-xl lg:hidden"
          >
            <ul>
              {links.map((link, index) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + index * 0.05, duration: 0.4, ease }}
                >
                  <Link
                    href={link.href}
                    aria-current={active === link.id ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-14 items-center justify-between rounded-2xl px-4 text-2xl tracking-[-0.02em] text-cream active:bg-white/5 ${
                      active === link.id ? "bg-white/[0.08]" : ""
                    }`}
                  >
                    {link.label}
                    <span aria-hidden="true" className="font-mono text-xs text-cream/80">0{index + 1}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}

/** Site navigation. The dark pill is the only header. */
export function Navigation() {
  return <SitePill />;
}
