import { ScallopDivider } from "./ScallopDivider";
import { Doodles } from "./Doodles";

export default function Hero() {
  return (
    <section className="relative" aria-labelledby="hero-heading">
      <ScallopDivider fill="#8DAA83" className="relative z-10 -mb-px" />

      <div className="relative overflow-hidden bg-sage">
        <Doodles />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:gap-12 md:px-8 md:py-20">
          <div className="relative z-10 text-center md:text-left">
            <p className="mb-3 inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
              🌿 Indoor gardening made cozy
            </p>
            <h1
              id="hero-heading"
              className="font-display text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl"
            >
              Grow Your Own{" "}
              <span className="relative inline-block">
                Cozy Oasis
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 8 Q50 0 100 8 T200 8"
                    fill="none"
                    stroke="#F6D6D6"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/85 md:text-lg">
              Curated houseplants, handmade ceramic pots, and starter kits to turn
              every corner of your home into a lush, calming retreat.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <a
                href="#shop"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-sage-dark shadow-lg shadow-black/10 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-black/15"
              >
                Explore Catalog
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a
                href="#care"
                className="inline-flex items-center rounded-full border-2 border-white/40 px-6 py-3 text-sm font-medium text-white transition-all hover:border-white hover:bg-white/10"
              >
                Plant Care Guide
              </a>
            </div>
          </div>

          <div className="relative z-10 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="overflow-hidden rounded-t-[10rem] border-4 border-white/30 bg-blush/30 shadow-2xl shadow-black/15">
                <img
                  src="https://images.unsplash.com/photo-1463320726281-696a485928c0?auto=format&fit=crop&w=600&q=80"
                  alt="Cozy indoor plant corner with ceramic pots and trailing greenery"
                  className="aspect-[3/4] w-full object-cover"
                  width={600}
                  height={800}
                />
              </div>
              <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white px-4 py-3 shadow-lg">
                <p className="font-display text-sm font-semibold text-sage-dark">120+ Happy Plants</p>
                <p className="text-xs text-[#8a9684]">Shipped with love</p>
              </div>
              <div className="absolute -right-3 top-8 rounded-full bg-terracotta px-3 py-1.5 text-xs font-semibold text-white shadow-md">
                New arrivals ✨
              </div>
            </div>
          </div>
        </div>
      </div>

      <ScallopDivider flip fill="#FBF9F5" className="relative z-10 -mt-px" />
    </section>
  );
}
