import { useState } from "react";
import { ScallopDivider } from "./ScallopDivider";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return (
    <section className="relative" aria-labelledby="newsletter-heading">
      <ScallopDivider fill="#8DAA83" className="-mb-px" />

      <div className="relative overflow-hidden bg-sage px-5 py-16 md:px-8 md:py-20">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <svg className="absolute left-[10%] top-8 h-6 w-6 text-olive/40" viewBox="0 0 24 24">
            <path
              d="M12 2l2.4 7.4H22l-6 4.6 2.3 7-6.3-4.6L6 21l2.3-7-6-4.6h7.6z"
              fill="currentColor"
            />
          </svg>
          <svg className="absolute right-[15%] top-12 h-8 w-8 text-blush/30 rotate-12" viewBox="0 0 24 24">
            <path
              d="M20 2C8 8 2 20 2 32c12-2 22-10 28-22 0-3-1-6-2-8 4-2 8-2 12 0C38 8 30 2 20 2z"
              fill="currentColor"
            />
          </svg>
          <svg className="absolute bottom-10 left-[20%] h-5 w-5 text-terracotta/30" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="3" fill="currentColor" />
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-xl text-center">
          <h2
            id="newsletter-heading"
            className="font-display text-2xl font-bold text-white md:text-3xl"
          >
            Get Exclusive Plant Care Tips & Offers
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-base">
            Join our cozy community for seasonal care guides, early access to rare
            plants, and 10% off your first order.
          </p>

          {submitted ? (
            <p className="mt-8 rounded-2xl bg-white/20 px-6 py-4 text-sm font-medium text-white backdrop-blur-sm">
              🌱 You&apos;re in! Check your inbox for a welcome sprout.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@cozyhome.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-full border-0 bg-white px-6 py-3.5 text-sm text-[#3d4a38] shadow-lg placeholder:text-[#a0a89c] focus:outline-none focus:ring-2 focus:ring-blush sm:max-w-xs"
              />
              <button
                type="submit"
                className="rounded-full bg-terracotta px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#d07a58] hover:shadow-xl"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      <ScallopDivider flip fill="#FBF9F5" className="-mt-px" />
    </section>
  );
}
