"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

export type Slide = {
  src: string;
  alt: string;
  caption: string;
};

export default function HomeYogaSlider({ slides }: { slides: Slide[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const i = (index + slides.length) % slides.length;
      const child = track.children[i] as HTMLElement | undefined;
      if (!child) return;
      track.scrollTo({
        left: child.offsetLeft - (track.clientWidth - child.clientWidth) / 2,
        behavior: "smooth",
      });
      setActive(i);
    },
    [slides.length]
  );

  // Keep the dots in sync when the visitor swipes
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(track.children).forEach((c, i) => {
      const el = c as HTMLElement;
      const dist = Math.abs(el.offsetLeft + el.clientWidth / 2 - center);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setActive(best);
  };

  // Auto-play (respects reduced-motion and pauses on touch / hover)
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => goTo(active + 1), 4500);
    return () => window.clearInterval(id);
  }, [active, paused, goTo]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden"
        aria-label="Yoga session photos"
      >
        {slides.map((s, i) => (
          <figure
            key={s.src}
            className="relative aspect-[4/5] w-[82%] shrink-0 snap-center overflow-hidden rounded-3xl bg-[#0E3B43] shadow-xl ring-1 ring-black/5 sm:w-[46%] lg:w-[30%]"
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 82vw"
              className="object-cover"
              loading={i === 0 ? "eager" : "lazy"}
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4 pt-12 text-sm font-bold text-white">
              {s.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => goTo(active - 1)}
          aria-label="Previous photo"
          className="grid h-11 w-11 place-items-center rounded-full bg-[#0E3B43] text-xl font-bold text-white transition hover:bg-[#145766] focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-300"
        >
          ‹
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Choose photo">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show photo ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === active ? "w-8 bg-[#F59E0B]" : "w-2.5 bg-[#0E3B43]/25"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(active + 1)}
          aria-label="Next photo"
          className="grid h-11 w-11 place-items-center rounded-full bg-[#0E3B43] text-xl font-bold text-white transition hover:bg-[#145766] focus:outline-none focus-visible:ring-4 focus-visible:ring-teal-300"
        >
          ›
        </button>
      </div>
    </div>
  );
}
