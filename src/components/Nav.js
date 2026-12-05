"use client";
import { useState, useEffect } from "react";
import { nav } from "@/content/site";

// Sticky top bar. Links scroll smoothly (see "scroll-behavior" in globals.css).
// On phones the links collapse into a hamburger menu.
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  // Highlight the link for whichever section is in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          // The skills section has no nav link of its own, so it counts as "work".
          if (e.isIntersecting) setActive(e.target.id === "skills" ? "#work" : "#" + e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    [...nav.map((l) => l.href), "#skills"].forEach((selector) => {
      const el = document.querySelector(selector);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-brown text-lilac-light">
      <nav className="mx-auto flex h-14 max-w-[1440px] items-center justify-end px-5 md:h-12 md:px-8">
        {/* Desktop links */}
        <ul className="hidden gap-2 md:flex">
          {nav.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={`rounded-full px-4 py-1 text-xl font-bold transition-colors ${
                  active === link.href ? "bg-lavender text-brown" : "hover:text-lavender"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger button (phones) */}
        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className={`h-0.5 w-6 bg-lilac-light transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-lilac-light transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-lilac-light transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Phone dropdown */}
      {open && (
        <ul className="border-t border-lavender/40 px-5 pb-4 md:hidden">
          {nav.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)} className="block py-3 text-xl font-bold">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
