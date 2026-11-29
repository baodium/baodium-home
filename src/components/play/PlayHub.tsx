"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { DrillPreview } from "@/components/play/DrillPreview";
import { PageHeader } from "@/components/ui/PageHeader";
import { playGames, type PlayGame } from "@/data/play-games";
import { figureForHref } from "@/lib/learning/chapter-figures";
import { usePrefersReducedMotion } from "@/lib/motion-prefs";

const ease = [0.22, 1, 0.36, 1] as const;

export function PlayHub() {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: reduce ? 400 : 95,
    damping: reduce ? 40 : 28,
    mass: 0.4,
  });
  const rail = useTransform(smooth, [0.15, 0.45], reduce ? [1, 1] : [0.1, 1]);
  const [featured, ...rest] = playGames;

  return (
    <div ref={ref} className="shell">
      <div className="stage-sheet relative overflow-hidden border border-border bg-surface text-text">
        <div className="relative z-[2] px-5 py-11 md:px-10 md:py-16">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease }}
          >
            <PageHeader
              breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Labs", href: "/labs" },
                { label: "Book labs" },
              ]}
              eyebrow="Book labs"
              title="Short book-chapter scenarios."
              description="Five failures from Practical System Design, each running on a small simulated service you can change while it runs."
            />
          </motion.div>

          <motion.div
            aria-hidden="true"
            style={{ scaleX: rail }}
            className="mt-10 h-px origin-left bg-[color-mix(in_srgb,#1b6b62_55%,transparent)] md:mt-12"
          />

          <div className="mt-10 space-y-5 md:mt-12 md:space-y-6">
            {featured ? <HubFeatured game={featured} reduce={reduce} /> : null}
            <ul className="grid gap-4 lg:grid-cols-12 lg:gap-5">
              {rest.map((game, index) => (
                <li
                  key={game.slug}
                  className={
                    index % 2 === 0 ? "lg:col-span-7" : "lg:col-span-5"
                  }
                >
                  <HubBand game={game} index={index + 1} reduce={reduce} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function HubFeatured({
  game,
  reduce,
}: {
  game: PlayGame;
  reduce: boolean;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: reduce ? 0 : 0.1, ease }}
    >
      <Link
        href={`/play/${game.slug}`}
        className="lift-card group relative grid overflow-hidden border border-ink/12 bg-[#f7faf8] no-underline hover:border-[color-mix(in_srgb,#1b6b62_45%,transparent)] md:grid-cols-12 [&_*]:no-underline"
      >
        <div className="relative z-[1] border-b border-ink/8 bg-[#eef3f1] p-5 md:col-span-5 md:border-b-0 md:border-r md:p-7">
          <ChapterFigure href={game.chapterHref} className="play-chapter-plate mb-3 h-24" />
          <div className="h-[11.5rem] md:h-[14.5rem]">
            <DrillPreview game={game} size="lg" />
          </div>
        </div>
        <div className="relative z-[1] flex flex-col justify-center p-6 md:col-span-7 md:p-9">
          <HubMeta game={game} />
          <h2 className="mt-3 font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.05] tracking-[-0.03em] text-ink">
            {game.title}
          </h2>
          <p className="mt-3 max-w-xl font-serif text-[1.15rem] leading-snug tracking-[-0.01em] text-ink">
            {game.challenge}
          </p>
          <p className="mt-3 max-w-xl text-[1.02rem] leading-relaxed text-muted">
            {game.feel}
          </p>
          <p className="mt-4 max-w-xl border-t border-ink/8 pt-4 text-[0.92rem] leading-relaxed text-ink/75">
            {game.takeaway}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

function HubBand({
  game,
  index,
  reduce,
}: {
  game: PlayGame;
  index: number;
  reduce: boolean;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        delay: reduce ? 0 : 0.14 + index * 0.05,
        ease,
      }}
      className="h-full"
    >
      <Link
        href={`/play/${game.slug}`}
        className="lift-card group relative flex h-full flex-col overflow-hidden border border-ink/10 bg-[#f7faf8] no-underline hover:border-[color-mix(in_srgb,#1b6b62_40%,transparent)] sm:flex-row [&_*]:no-underline"
      >
        <div className="relative z-[1] flex min-h-[10rem] flex-[0.95] flex-col justify-center border-b border-ink/8 bg-[#eef3f1] p-4 sm:min-h-0 sm:border-b-0 sm:border-r sm:p-5">
          <ChapterFigure href={game.chapterHref} className="play-chapter-plate mb-2.5 h-16" />
          <div className="h-[7.5rem] w-full sm:h-[9rem]">
            <DrillPreview game={game} size="sm" />
          </div>
        </div>
        <div className="relative z-[1] flex flex-[1.2] flex-col justify-center gap-2.5 p-5 sm:p-6 md:p-7">
          <HubMeta game={game} />
          <h2 className="font-serif text-[1.4rem] leading-tight tracking-[-0.02em] text-ink md:text-[1.55rem]">
            {game.title}
          </h2>
          <p className="text-[0.98rem] leading-snug text-ink">{game.challenge}</p>
          <p className="text-[0.92rem] leading-relaxed text-muted">{game.feel}</p>
        </div>
      </Link>
    </motion.div>
  );
}

function HubMeta({ game }: { game: PlayGame }) {
  return (
    <p className="flex flex-col gap-1 text-[0.68rem] uppercase tracking-[0.16em] text-muted">
      <span className="text-[color:var(--drill-kicker,#1b6b62)]">{game.system}</span>
      <span>{game.chapterLabel.replace(/^Ch\.(\d+) · /, "Chapter $1: ")}</span>
    </p>
  );
}

function ChapterFigure({ href, className }: { href: string; className: string }) {
  const figure = figureForHref(href);
  if (!figure) return null;
  return (
    <div className={`chapter-plate relative w-full ${className}`}>
      <Image src={figure.src} alt={figure.alt} fill sizes="360px" className="object-contain p-1.5" />
    </div>
  );
}
