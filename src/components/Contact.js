import { contact, hero } from "@/content/site";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-14 bg-lilac-light px-5 py-16 md:px-16 md:py-24">
      <Reveal>
      <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-6 md:gap-12">
      <div className="min-w-0">
      <h2 className="font-heading text-5xl font-bold italic md:text-7xl">{contact.heading}</h2>
      <p className="mt-8 text-lg font-bold md:text-2xl">
        <a href={`mailto:${contact.email}`} className="break-words text-[#8c6fb3] underline-offset-4 hover:underline">
          {contact.email}
        </a>
      </p>
      <a
        href={contact.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="mt-8 inline-flex h-14 w-14 items-center justify-center rounded-full text-brown transition-transform hover:-translate-y-1 hover:text-[#8c6fb3]"
      >
        {/* LinkedIn "in" icon */}
        <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" />
          <path d="M7.5 10.5v6M7.5 7.5v.01M11.5 16.5v-6M11.5 13c0-1.5 1-2.5 2.3-2.5s2.2 1 2.2 2.5v3.5" />
        </svg>
      </a>
      </div>
      {/* Photo strip sits on the right, like a film negative */}
      <img
        src={hero.image}
        alt={hero.imageAlt}
        className="w-[34%] max-w-[170px] shrink-0 md:w-[280px] md:max-w-none lg:w-[320px]"
      />
      </div>
      </Reveal>
    </section>
  );
}
