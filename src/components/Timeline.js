"use client";
import { useEffect, useRef, useState } from "react";
import { timeline } from "@/content/site";

// Scroll-driven timeline: each year is "sticky" (pinned near the top while you scroll).
// The year currently in view is bright; the others dim, so it changes as you scroll.
// To make each year stay longer, increase the min-h value below.
export default function Timeline() {
  const [activeYear, setActiveYear] = useState(timeline[0].year);
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveYear(e.target.dataset.year);
        });
      },
      { rootMargin: "-30% 0px -50% 0px" }
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="timeline" className="timeline-dots bg-lilac-light">
      <div className="mx-auto max-w-[1100px] px-5 md:px-10">
        {timeline.map((row, i) => {
          const isLast = i === timeline.length - 1;
          return (
            <div
              key={row.year}
              data-year={row.year}
              ref={(el) => (refs.current[i] = el)}
              className={isLast ? "min-h-[80vh]" : "min-h-[110vh]"}
            >
              <div
                className={`sticky top-20 pt-10 transition-all duration-500 md:top-24 md:pt-12 ${
                  activeYear === row.year ? "opacity-100" : "opacity-25 scale-[0.97]"
                }`}
              >
                <h2 className="font-heading text-6xl font-bold leading-none md:text-8xl">{row.year}</h2>
                <div className="mt-6 rounded-3xl bg-white/90 p-6 shadow-lg shadow-brown/10 md:mt-8 md:p-8">
                  <ul className="list-disc space-y-2 pl-5 text-base leading-snug md:text-lg">
                    {row.entries.map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
