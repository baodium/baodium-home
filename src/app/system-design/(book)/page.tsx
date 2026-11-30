import Image from "next/image";
import { BookContents } from "@/components/book/reader/BookContents";
import { BookPageTransition } from "@/components/book/reader/BookPageTransition";
import { getManifest } from "@/lib/book/catalog";
import { homeCopy } from "../../../../content/copy/home";
import Link from "next/link";

function BookIntroFilm() {
  return (
    <figure className="mx-auto mb-6 w-full max-w-[calc(68ch+3rem)] px-5 sm:px-9 md:px-12">
      <Image
        src={homeCopy.bookHeroGifSrc}
        alt={homeCopy.bookHeroGifAlt}
        width={homeCopy.bookHeroGifWidth}
        height={homeCopy.bookHeroGifHeight}
        unoptimized
        priority
        className="block h-auto w-full rounded-[1.15rem] border border-[color-mix(in_srgb,var(--reader-fg)_8%,transparent)]"
      />
      <figcaption className="mt-3 text-sm leading-relaxed text-[var(--reader-muted)]">
        {homeCopy.bookHeroGifCaption}
      </figcaption>
    </figure>
  );
}

export default function SystemDesignIndexPage() {
  const manifest = getManifest();

  if (!manifest || manifest.chapters.length === 0) {
    return (
      <div className="mx-auto max-w-lg py-16 text-center">
        <h1 className="font-serif text-2xl">Reader is building</h1>
        <p className="mt-4 text-[var(--reader-muted)]">
          The manuscript source was not found during the last build. Add{" "}
          <code className="text-sm">Baodium_System_Design_Final_Language_Pass_Web.zip</code> to{" "}
          <code className="text-sm">manuscript/</code> and redeploy.
        </p>
        <Link href="/" className="mt-8 inline-block text-cinnabar underline">
          Back to Baodium
        </Link>
      </div>
    );
  }

  return (
    <BookPageTransition>
      <BookIntroFilm />
      <BookContents chapters={manifest.chapters} />
    </BookPageTransition>
  );
}
