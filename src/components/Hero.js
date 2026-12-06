import { hero } from "@/content/site";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[calc(100svh-3.5rem)] items-center bg-gradient-to-b from-lilac-light/70 to-white md:min-h-[calc(100svh-3rem)]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-12 text-center md:px-8 md:py-16">
        <h1 className="font-heading font-bold italic leading-[0.95] text-[clamp(2.75rem,10vw,4rem)] md:text-[clamp(3.5rem,8vw,7rem)]">
          {/* Break the name onto two lines like the design */}
          {hero.name.split(" ").map((word) => (
            <span key={word} className="block">{word}</span>
          ))}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed md:mt-8 md:max-w-lg md:text-lg">
          <span className="block text-xl font-bold leading-snug md:inline md:text-lg md:font-normal">
            {hero.blurbLead}
          </span>{" "}
          <span className="mt-3 block md:mt-0 md:inline">{hero.blurbRest}</span>
        </p>
      </div>
    </section>
  );
}
