"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import type { BookChapter } from "@/lib/book/types";
import { ChapterContent } from "@/components/book/reader/ChapterContent";
import { BookChapterNav } from "@/components/book/reader/BookChapterNav";
import { BookFeedback } from "@/components/book/reader/BookFeedback";
import { BookPassageNotes } from "@/components/book/reader/BookPassageNotes";
import { BookEdgeCues } from "@/components/book/reader/BookEdgeCues";
import { BookFlipHint } from "@/components/book/reader/BookFlipHint";
import { useReader } from "@/components/book/reader/ReaderProvider";
import { loadReaderPrefs, saveReaderPrefs } from "@/lib/book/reader-styles";
import { chapterKicker, chapterNumberLabel } from "@/lib/book/chapter-label";
import { FREE_THROUGH_CHAPTER, isFullEditionSlug } from "@/lib/book/edition";
import { FullEditionPanel } from "@/components/book/reader/FullEditionPanel";
import { flipNavigate } from "@/lib/book/flip-navigate";
import { ChapterPlate } from "@/components/learning/ChapterPlate";
import { getChapter, labActionLabel } from "@/lib/learning/registry";
import { withReturnToReading } from "@/lib/learning/interactive-concepts";
import { usePrefersReducedMotion } from "@/lib/motion-prefs";

const SWIPE_OFFSET = 96;
const SWIPE_VELOCITY = 560;
/** Peek only — page stays upright and readable; ViewTransition owns the flip. */
const MAX_PEEK_RATIO = 0.18;
const AXIS_LOCK_PX = 12;

export function BookChapterView({
  chapter,
  prev,
  next,
}: {
  chapter: BookChapter;
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
}) {
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const committingRef = useRef(false);
  const pointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTRef = useRef(0);
  const axisRef = useRef<"undecided" | "x" | "y">("undecided");
  const activeRef = useRef(false);

  const { setChromeVisible, settingsOpen, sidebarOpen, exploreOpen } = useReader();
  const reduceMotion = usePrefersReducedMotion();
  const [flipHintOpen, setFlipHintOpen] = useState(false);
  /** +1 next, −1 prev, 0 idle */
  const [dragDir, setDragDir] = useState<0 | 1 | -1>(0);
  const [stageWidth, setStageWidth] = useState(720);

  const dragX = useMotionValue(0);
  const progress = useTransform(dragX, (x) => {
    if (stageWidth <= 0) return 0;
    return Math.max(-1, Math.min(1, x / (stageWidth * 0.5)));
  });
  const peekX = useTransform(progress, (t) => t * stageWidth * MAX_PEEK_RATIO);
  const pageShade = useTransform(progress, (t) => Math.min(0.28, Math.abs(t) * 0.28));
  const underlayLift = useTransform(progress, (t) => 0.985 + Math.abs(t) * 0.015);

  const commitFlip = useCallback(
    (href: string, direction: 1 | -1) => {
      if (committingRef.current) return;
      committingRef.current = true;
      setDragDir(direction);
      /* Settle peek so ViewTransition captures a full upright page. */
      dragX.set(0);
      flipNavigate(router, href, direction);
    },
    [dragX, router],
  );

  const settleDrag = useCallback(() => {
    setDragDir(0);
    if (reduceMotion) {
      dragX.set(0);
      return;
    }
    void animate(dragX, 0, { type: "spring", stiffness: 440, damping: 38, mass: 0.68 });
  }, [dragX, reduceMotion]);

  const endPointer = useCallback(
    (clientX: number) => {
      if (!activeRef.current) return;
      activeRef.current = false;
      pointerIdRef.current = null;

      if (axisRef.current !== "x") {
        dragX.set(0);
        setDragDir(0);
        axisRef.current = "undecided";
        return;
      }

      const dx = dragX.get();
      const dt = Math.max(0.016, (performance.now() - lastTRef.current) / 1000);
      const vx = (clientX - lastXRef.current) / dt;
      axisRef.current = "undecided";

      if ((dx < -SWIPE_OFFSET || vx < -SWIPE_VELOCITY) && next) {
        commitFlip(`/system-design/${next.slug}`, 1);
        return;
      }
      if ((dx > SWIPE_OFFSET || vx > SWIPE_VELOCITY) && prev) {
        commitFlip(`/system-design/${prev.slug}`, -1);
        return;
      }
      settleDrag();
    },
    [commitFlip, dragX, next, prev, settleDrag],
  );

  useEffect(() => {
    const scroller =
      (document.getElementById("book-reader-scroll") as HTMLElement | null) ??
      scrollRef.current;
    const prefs = loadReaderPrefs();
    const top = prefs.scrollTops?.[chapter.slug];
    if (scroller) {
      scroller.scrollTop = typeof top === "number" ? top : 0;
    }
    saveReaderPrefs({ ...prefs, lastSlug: chapter.slug });
    setChromeVisible(true);
    committingRef.current = false;
    activeRef.current = false;
    pointerIdRef.current = null;
    axisRef.current = "undecided";
    dragX.set(0);
    queueMicrotask(() => setDragDir(0));
  }, [chapter.slug, dragX, setChromeVisible]);

  useEffect(() => {
    if (settingsOpen || sidebarOpen || exploreOpen) setChromeVisible(true);
  }, [settingsOpen, sidebarOpen, exploreOpen, setChromeVisible]);

  useEffect(() => {
    const measure = () => {
      const el = stageRef.current;
      if (el) setStageWidth(el.offsetWidth);
      else setStageWidth(window.innerWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [chapter.slug]);

  useEffect(() => {
    const el =
      (document.getElementById("book-reader-scroll") as HTMLElement | null) ??
      scrollRef.current;
    if (!el) return;
    let last = el.scrollTop;
    const onScroll = () => {
      const prefs = loadReaderPrefs();
      saveReaderPrefs({
        ...prefs,
        scrollTops: { ...prefs.scrollTops, [chapter.slug]: el.scrollTop },
      });
      const y = el.scrollTop;
      const delta = y - last;
      if (Math.abs(delta) < 8) return;
      if (y < 48 || delta < 0 || settingsOpen || sidebarOpen || exploreOpen) {
        setChromeVisible(true);
      }
      last = y;
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [chapter.slug, setChromeVisible, settingsOpen, sidebarOpen, exploreOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (event.key === "ArrowRight" && next) {
        commitFlip(`/system-design/${next.slug}`, 1);
      }
      if (event.key === "ArrowLeft" && prev) {
        commitFlip(`/system-design/${prev.slug}`, -1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commitFlip, next, prev]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduceMotion || committingRef.current) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest("a, button, input, textarea, pre, .book-listing, [data-no-flip]")) {
      return;
    }
    if (event.pointerType === "mouse" && event.button !== 0) return;

    activeRef.current = true;
    pointerIdRef.current = event.pointerId;
    startXRef.current = event.clientX;
    startYRef.current = event.clientY;
    lastXRef.current = event.clientX;
    lastTRef.current = performance.now();
    axisRef.current = "undecided";
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!activeRef.current || pointerIdRef.current !== event.pointerId) return;

    const dx = event.clientX - startXRef.current;
    const dy = event.clientY - startYRef.current;

    if (axisRef.current === "undecided") {
      if (Math.abs(dx) < AXIS_LOCK_PX && Math.abs(dy) < AXIS_LOCK_PX) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        axisRef.current = "y";
        dragX.set(0);
        setDragDir(0);
        return;
      }
      axisRef.current = "x";
    }

    if (axisRef.current !== "x") return;

    event.preventDefault();
    const maxTravel = Math.max(140, Math.round(stageWidth * 0.4));
    const clamped = Math.max(-maxTravel, Math.min(maxTravel, dx));
    dragX.set(clamped);
    if (Math.abs(clamped) >= 8) {
      setDragDir(clamped < 0 ? 1 : -1);
    }
    lastXRef.current = event.clientX;
    lastTRef.current = performance.now();
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== event.pointerId) return;
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      /* already released */
    }
    endPointer(event.clientX);
  };

  const onPointerCancel = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (pointerIdRef.current !== event.pointerId) return;
    activeRef.current = false;
    pointerIdRef.current = null;
    axisRef.current = "undecided";
    settleDrag();
  };

  const locked = isFullEditionSlug(chapter.slug);
  const showEdition = locked || chapter.slug === `chapter-${FREE_THROUGH_CHAPTER}`;
  const prevHref = prev ? `/system-design/${prev.slug}` : null;
  const nextHref = next && !locked ? `/system-design/${next.slug}` : null;
  const goingNext = dragDir !== -1;
  const preview = goingNext ? next : prev;
  const chapterMeta = getChapter(chapter.slug);
  const labAction = chapterMeta ? labActionLabel(chapterMeta) : null;
  const labHref =
    chapterMeta?.labHref && labAction
      ? withReturnToReading(
          chapterMeta.labHref,
          chapter.slug,
          chapter.sections[0]?.id ?? "summary",
        )
      : null;

  return (
    <div
      ref={scrollRef}
      className="book-chapter-scroll group/stage relative w-full pb-16 pt-2 md:pt-3"
    >
      <BookEdgeCues prevHref={prevHref} nextHref={nextHref} />
      <div
        ref={stageRef}
        className="book-page-stage relative touch-pan-y"
        data-book-flip-stage=""
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
      >
        {/* Paper underlay fills the stage — desk grey never shows through a swipe. */}
        <motion.div
          aria-hidden="true"
          className="book-page-underlay pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[1.15rem] lg:rounded-l-none"
          style={{ scale: reduceMotion ? 1 : underlayLift }}
        >
          <div className="book-page absolute inset-0 rounded-[1.15rem] lg:rounded-l-none">
            <div className="book-page-gutter" />
            <div className="book-page-grain" />
            {preview && dragDir !== 0 ? (
              <div
                className={`relative z-[1] flex h-full min-h-[14rem] flex-col justify-center px-8 py-10 sm:px-12 ${
                  goingNext ? "items-end text-right" : "items-start text-left"
                }`}
              >
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-cinnabar">
                  <span className="mr-2 inline-block min-w-[1.6rem]">
                    {chapterNumberLabel(preview.slug)}
                  </span>
                  {chapterKicker(preview.slug, preview.title)}
                </p>
                <p className="mt-3 max-w-[18rem] font-serif text-xl leading-snug tracking-[-0.02em] text-[var(--reader-fg)] sm:text-2xl">
                  {preview.title}
                </p>
              </div>
            ) : null}
          </div>
        </motion.div>

        <motion.div
          className="book-page-leaf relative z-[1] will-change-transform"
          style={{ x: reduceMotion ? 0 : peekX }}
        >
          {!reduceMotion ? (
            <motion.div
              aria-hidden="true"
              className={`book-page-hinge-shade pointer-events-none absolute inset-y-0 z-[2] w-10 ${
                goingNext ? "right-0" : "left-0 [transform:scaleX(-1)]"
              }`}
              style={{ opacity: pageShade }}
            />
          ) : null}
          <article className="book-page relative overflow-hidden rounded-[1.15rem] lg:rounded-l-none">
            <div aria-hidden="true" className="book-page-gutter" />
            <div aria-hidden="true" className="book-page-grain" />
            <div className="relative z-[1] px-6 py-10 sm:px-10 sm:py-14 md:px-14 md:py-16">
              {locked ? (
                <>
                  <FullEditionPanel />
                  <BookChapterNav prev={prev} next={null} />
                </>
              ) : (
              <>
              <header className="mb-12 flex flex-wrap items-end justify-between gap-8 border-b border-[color-mix(in_srgb,var(--reader-fg)_8%,transparent)] pb-8">
                <div className="min-w-0 max-w-xl flex-1">
                  <p className="font-mono text-sm uppercase tracking-[0.16em] text-cinnabar">
                    <span className="mr-2 inline-block min-w-[1.6rem]">
                      {chapterNumberLabel(chapter.slug)}
                    </span>
                    {chapterKicker(chapter.slug, chapter.title)}
                  </p>
                  <h1 className="mt-4 font-serif text-[clamp(2.1rem,4vw,3rem)] leading-[1.05] tracking-[-0.03em]">
                    {chapter.title}
                  </h1>
                </div>
                <ChapterPlate
                  chapter={chapter.slug}
                  sizes="180px"
                  className="h-28 w-40 shrink-0 sm:h-32 sm:w-48"
                />
              </header>
              <div className="mx-auto w-full max-w-[68ch]">
                <ChapterContent html={chapter.html} chapterSlug={chapter.slug} />
                <BookPassageNotes slug={chapter.slug} />
                {labHref ? (
                  <aside
                    className="mt-12 rounded-[var(--radius-lg)] border border-[color-mix(in_srgb,var(--reader-fg)_12%,transparent)] bg-[color-mix(in_srgb,var(--reader-fg)_3.5%,var(--reader-page))] px-5 py-5"
                    data-no-flip=""
                  >
                    <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-cinnabar">
                      Lab
                    </p>
                    <h2 className="mt-2 font-serif text-xl leading-snug tracking-[-0.02em]">
                      Try this incident
                    </h2>
                    {labAction ? (
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--reader-muted)]">
                        {labAction}
                      </p>
                    ) : null}
                    <Link
                      href={labHref}
                      className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--cinnabar)_45%,transparent)] bg-[color-mix(in_srgb,var(--cinnabar)_10%,transparent)] px-5 text-sm font-medium text-cinnabar transition-colors hover:bg-[color-mix(in_srgb,var(--cinnabar)_18%,transparent)]"
                    >
                      Open the lab
                      <span aria-hidden="true"> to </span>
                    </Link>
                  </aside>
                ) : null}
                <BookFeedback
                  chapterTitle={chapter.title}
                  chapterSlug={chapter.slug}
                  suppressToast={flipHintOpen}
                />
                {showEdition ? <FullEditionPanel atEnd /> : null}
                <BookChapterNav prev={prev} next={next} />
              </div>
              </>
              )}
            </div>
          </article>
        </motion.div>
      </div>
      <BookFlipHint onOpenChange={setFlipHintOpen} />
    </div>
  );
}
