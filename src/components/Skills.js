import { skills } from "@/content/site";
import Reveal from "./Reveal";

// Grouped skill tags. Edit groups and tags in src/content/site.js.
export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-14 bg-white px-5 py-16 text-center md:px-16 md:py-24">
      <Reveal>
        <h2 className="font-heading text-5xl font-bold italic md:text-7xl">{skills.heading}</h2>
      </Reveal>
      <Reveal delay={120} className="mx-auto mt-10 max-w-4xl space-y-10">
        {skills.groups.map((group) => (
          <div key={group.name}>
            <h3 className="font-heading text-xl font-bold md:text-2xl">{group.name}</h3>
            <ul className="mt-4 flex flex-wrap justify-center gap-3">
              {group.tags.map((tag) => (
                <li key={tag} className="rounded-full bg-lilac-light px-5 py-2 font-bold text-brown ring-1 ring-lavender">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
