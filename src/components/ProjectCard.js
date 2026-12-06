import { work } from "@/content/site";
import Slideshow from "./Slideshow";
import VideoModal from "./VideoModal";

// One dark project card. All text comes from src/content/site.js.
export default function ProjectCard({ project }) {
  const { labels } = work;
  return (
    <article className="mx-auto max-w-[1000px] rounded-[2rem] bg-brown px-6 py-10 text-lilac-light md:rounded-[3rem] md:px-16 md:py-16">
      <h3 className="font-heading text-2xl font-bold leading-tight text-white pr-10 md:pr-12 md:text-3xl">{project.title}</h3>
      <p className="mt-2 italic">{project.subtitle}</p>

      <h4 className="mt-8 text-base font-normal tracking-wide">{labels.goal}</h4>
      <p className="mt-3 leading-relaxed">{project.goal}</p>

      <h4 className="mt-8 text-base font-normal tracking-wide">{labels.approach}</h4>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
        {project.approach.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="mt-10">
        {project.layout === "slideshow" ? (
          <Slideshow images={project.images} />
        ) : project.layout === "grid" ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {project.images.map((img) => (
              <img key={img.src} src={img.src} alt={img.alt} loading="lazy" className="w-full" />
            ))}
          </div>
        ) : null}
        {project.presentation && (
          <div>
            <iframe
              src={`${project.presentation.pdf}#toolbar=0&navpanes=0&view=FitH`}
              title={`${project.title} presentation`}
              className="aspect-video w-full rounded-sm bg-white"
            />
            <div className="mt-6 text-center">
              <a
                href={project.presentation.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-lavender px-8 py-3 font-bold text-brown transition-colors hover:bg-lilac-light"
              >
                {labels.openPdf}
              </a>
            </div>
          </div>
        )}
        {project.videos && (
          <div className={`flex flex-wrap items-start justify-center gap-6 ${project.layout === "videos" ? "" : "mt-8"}`}>
            {project.videos.map((v) => (
              <VideoModal key={v.file} video={v} />
            ))}
          </div>
        )}
        {project.button && (
          <div className="mt-8 text-center">
            <a
              href={project.button.url}
              {...(project.button.sameTab ? {} : { target: "_blank", rel: "noopener noreferrer" })}
              className="inline-block rounded-full bg-lavender px-8 py-3 font-bold text-brown transition-colors hover:bg-lilac-light"
            >
              {project.button.label}
            </a>
          </div>
        )}
      </div>

      {project.results.length > 0 && (
        <div className="mt-10 text-center">
          <h4 className="text-base font-normal tracking-wide">{labels.results}</h4>
          <ul className="mt-3 space-y-2 font-bold">
            {project.results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}
      {project.footnote && <p className="mt-10 text-center text-sm italic opacity-80">{project.footnote}</p>}
    </article>
  );
}
