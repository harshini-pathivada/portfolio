import { work } from "@/content/site";
import ProjectPreview from "./ProjectPreview";
import Reveal from "./Reveal";

export default function Work() {
  return (
    <section id="work" className="scroll-mt-14 bg-white px-5 py-16 md:px-16 md:py-24">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <h2 className="font-heading text-5xl font-bold italic leading-tight md:text-7xl">{work.heading}</h2>
        </Reveal>
        <div className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-4 md:mt-16 md:gap-6 lg:gap-8">
          {work.projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 120} className="w-[calc((100%-1rem)/3)] sm:w-[calc((100%-2rem)/3)] md:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-4rem)/3)]">
              <ProjectPreview project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
