"use client";
import { useRef, useState } from "react";

// Image slideshow: left/right arrows (loops) and swipe on touch screens.
export default function Slideshow({ images }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef(null);
  const count = images.length;

  const go = (step) => setIndex((i) => (i + step + count) % count);

  function onTouchEnd(e) {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); // swipe left = next
    touchStartX.current = null;
  }

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[480px] overflow-hidden rounded-sm bg-black/30"
      onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
      role="group"
      aria-roledescription="carousel"
      aria-label="Project images"
    >
      <div
        className="flex h-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((img) => (
          <img
            key={img.src}
            src={img.src}
            alt={img.alt}
            draggable={false}
            className="h-full w-full shrink-0 object-cover select-none"
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous image"
        className="absolute bottom-2 left-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl bg-black/25 text-white hover:bg-black/45"
      >
        ←
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next image"
        className="absolute bottom-2 right-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl bg-black/25 text-white hover:bg-black/45"
      >
        →
      </button>
    </div>
  );
}
