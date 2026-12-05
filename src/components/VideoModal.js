"use client";
import { useEffect, useState } from "react";

// Video thumbnail with a play button. Clicking opens the video in a pop-up.
// The video never autoplays: the viewer presses play themselves.
export default function VideoModal({ video }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Play music video"
        className="group relative block w-full max-w-[360px] overflow-hidden rounded-sm sm:w-[calc(50%-0.75rem)] md:max-w-[480px]"
      >
        <img src={video.thumbnail} alt={video.thumbnailAlt} loading="lazy" className="w-full" />
        <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/10">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-lilac-light text-2xl text-brown pl-1">
            ▶
          </span>
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Music video"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close video"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-lilac-light text-xl text-brown"
          >
            ✕
          </button>
          <div
            className={`mx-auto w-full ${video.portrait ? "max-w-[min(420px,calc(85vh*9/16))]" : "max-w-4xl"}`}
            onClick={(e) => e.stopPropagation()}
          >
            {video.embedUrl ? (
              <iframe
                src={video.embedUrl}
                title="Music video"
                className={`w-full ${video.portrait ? "aspect-[9/16]" : "aspect-video"}`}
                allow="encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video src={video.file} controls playsInline preload="metadata" className="max-h-[85vh] w-full" />
            )}
          </div>
        </div>
      )}
    </>
  );
}
