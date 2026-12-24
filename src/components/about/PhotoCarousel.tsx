"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useT } from "@/i18n/client";

interface CarouselPhoto {
  src: string;
  width: number;
  height: number;
  /** Message id: shown under the photo and used as its alt text. */
  caption: string;
}

interface PhotoCarouselProps {
  label: string;
  photos: readonly CarouselPhoto[];
}

const buttonClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-primary/25 text-primary transition-colors hover:bg-primary hover:text-white disabled:pointer-events-none disabled:opacity-35";

/** Swipeable row of captioned photos, with previous and next buttons. */
export default function PhotoCarousel({ label, photos }: PhotoCarouselProps) {
  const t = useT();
  const listRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  function updateButtons() {
    const list = listRef.current;
    if (!list) return;
    setAtStart(list.scrollLeft <= 1);
    setAtEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 1);
  }

  function move(direction: -1 | 1) {
    const list = listRef.current;
    const slide = list?.firstElementChild;
    if (!list || !slide) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    list.scrollBy({
      left: direction * (slide.getBoundingClientRect().width + gap),
    });
  }

  return (
    <div>
      <ul
        ref={listRef}
        onScroll={updateButtons}
        tabIndex={0}
        aria-label={label}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 motion-safe:scroll-smooth"
      >
        {photos.map((photo) => (
          <li
            key={photo.src}
            className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-2.5rem)/3)]"
          >
            <figure>
              <Image
                src={photo.src}
                alt={t(photo.caption)}
                width={photo.width}
                height={photo.height}
                className="aspect-[3/4] w-full rounded-[22px] object-cover"
              />
              <figcaption className="mt-3 text-[0.92rem] text-[#5e6e60]">
                {t(photo.caption)}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex justify-end gap-3">
        <button
          type="button"
          aria-label={t("Previous photo")}
          disabled={atStart}
          onClick={() => move(-1)}
          className={buttonClass}
        >
          <FaChevronLeft aria-hidden />
        </button>
        <button
          type="button"
          aria-label={t("Next photo")}
          disabled={atEnd}
          onClick={() => move(1)}
          className={buttonClass}
        >
          <FaChevronRight aria-hidden />
        </button>
      </div>
    </div>
  );
}
