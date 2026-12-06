"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { work } from "@/content/site";
import ProjectCard from "./ProjectCard";

// Small preview card (cover photo + title). Clicking it opens the full case study.
export default function ProjectPreview({ project }) {
  const [open, setOpen] = useState(false);
  // Cover = first image, or the first video thumbnail if the project has no images.
  const cover = project.cover ?? project.images[0] ?? { src: project.videos[0].thumbnail, alt: project.videos[0].thumbnailAlt };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      // If the video pop-up is open on top, let it close first.
      if (e.key === "Escape" && document.querySelectorAll("[role=dialog]").length === 1) setOpen(false);
    };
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
        className="group flex h-full w-full flex-col overflow-hidden rounded-xl bg-brown text-left md:rounded-[1.5rem] text-lilac-light transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brown/40 focus-visible:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lavender"
      >
        <div className={`aspect-square w-full overflow-hidden ${cover.fit === "contain" ? "flex items-center bg-white" : "bg-black/30"}`}>
          <img
            src={cover.src}
            alt={cover.alt}
            loading="lazy"
            className={`w-full transition-transform duration-500 group-hover:scale-105 ${cover.fit === "contain" ? "" : "h-full object-cover"}`}
          />
        </div>
        <div className="flex flex-1 flex-col p-2 md:p-5">
          <h3 className="font-heading text-[11px] font-bold leading-tight text-white sm:text-sm md:text-xl">{project.title}</h3>
          <p className="mt-1 hidden italic sm:block md:mt-2">{project.subtitle}</p>
          <span className="mt-auto pt-2 text-[10px] font-bold text-lavender sm:text-sm md:pt-5 md:text-base">{work.labels.open}</span>
        </div>
      </button>

      {/* Rendered into <body> so the fade-in wrapper above can't shift the pop-up */}
      {open &&
        createPortal(
        <div
          className="fixed inset-0 z-[110] overflow-y-auto bg-black/70 p-3 md:p-8"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <div className="relative mx-auto max-w-[1000px]" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-3 z-10 flex h-0 justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={work.labels.close}
                className="mr-4 mt-4 flex h-11 w-11 items-center justify-center rounded-full bg-lilac-light text-xl text-brown shadow-lg md:mr-6 md:mt-6"
              >
                ✕
              </button>
            </div>
            <ProjectCard project={project} />
          </div>
        </div>,
          document.body
        )}
    </>
  );
}
