import { useState } from "react";
import ScallopBorder from "./ScallopBorder";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  }

  return (
    <section className="relative" aria-labelledby="newsletter-title">
      <ScallopBorder fill="#8DAA83" className="opacity-30" />

      <div className="bg-gradient-to-r from-sage/20 via-blush/50 to-sage/15 py-14 sm:py-18">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block text-2xl mb-3" aria-hidden="true">
            ✉️
          </span>
          <h2
            id="newsletter-title"
            className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-ink"
          >
            식물 잘 키우는 팁과
            <br className="sm:hidden" /> 혜택 받아보기
          </h2>
          <p className="mt-3 text-ink-muted text-sm sm:text-base">
            매주 케어 팁, 신상 소식, 구독자 전용 할인을 보내드려요.
          </p>

          {submitted ? (
            <p className="mt-8 px-6 py-4 rounded-2xl bg-cream border border-sage/30 text-sage-dark font-semibold">
              구독해 주셔서 감사해요! 🌿 곧 좋은 소식을 보내드릴게요.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                이메일 주소
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="이메일을 입력해 주세요"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-5 py-3.5 rounded-full border-2 border-blush bg-cream text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-sage transition-colors"
              />
              <button
                type="submit"
                className="btn-lift px-7 py-3.5 rounded-full bg-terracotta text-white font-bold text-sm sm:text-base hover:bg-terracotta/90 whitespace-nowrap"
              >
                구독하기
              </button>
            </form>
          )}
        </div>
      </div>

      <ScallopBorder fill="#FBF9F5" flip />
    </section>
  );
}
