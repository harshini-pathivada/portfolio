import { hero } from "@/content/site";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[calc(100svh-3.5rem)] items-center bg-gradient-to-b from-lilac-light/70 to-white md:min-h-[calc(100svh-3rem)]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 py-12 md:px-8 md:py-16 flex items-start gap-6 md:items-center md:justify-center md:gap-16">
        {/* Photos: on phones they sit to the right of the name (order-2) */}
        <img
          src={hero.image}
          alt={hero.imageAlt}
          className="order-2 w-[34%] max-w-[170px] shrink-0 md:order-1 md:w-[240px] md:max-w-none lg:w-[280px]"
        />

        <div className="order-1 flex-1 md:order-2 md:flex-none md:text-center">
          <h1 className="font-heading font-bold leading-[0.95] text-[clamp(2.25rem,9vw,3.5rem)] md:italic md:text-[clamp(3.5rem,7vw,6.25rem)]">
            {/* Break the name onto two lines like the design */}
            {hero.name.split(" ").map((word) => (
              <span key={word} className="block">{word}</span>
            ))}
          </h1>
          <p className="mx-auto mt-5 max-w-xl md:max-w-md text-base leading-relaxed md:mt-6">
            <span className="block text-xl font-bold leading-snug md:inline md:text-base md:font-normal">
              {hero.blurbLead}
            </span>{" "}
            <span className="mt-3 block md:mt-0 md:inline">{hero.blurbRest}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
