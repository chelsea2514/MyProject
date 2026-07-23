import ScallopBorder from "./ScallopBorder";
import FloatingDoodles from "./FloatingDoodles";

export default function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <ScallopBorder fill="#F6D6D6" />

      <div className="relative bg-gradient-to-b from-blush/70 via-blush/40 to-cream py-14 sm:py-20 md:py-24">
        <FloatingDoodles />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="text-center lg:text-left order-2 lg:order-1">
              <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cream/80 text-sage-dark text-sm font-semibold mb-5">
                <span aria-hidden="true">🌱</span>
                실내 가드닝의 시작
              </p>
              <h1
                id="hero-title"
                className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-ink leading-tight"
              >
                나만의 작은
                <br />
                <span className="text-sage">정원</span> 만들기
              </h1>
              <p className="mt-5 text-base sm:text-lg text-ink-muted max-w-md mx-auto lg:mx-0 leading-relaxed">
                따뜻한 공간에 어울리는 식물과 케어 키트로, 매일 조금씩 자라나는
                행복을 경험해 보세요.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <a
                  href="#shop"
                  className="btn-lift inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-sage text-white font-bold text-sm sm:text-base hover:bg-sage-dark shadow-md shadow-sage/25"
                >
                  상품 보러가기
                </a>
                <a
                  href="#care"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-cream border-2 border-blush text-ink-muted font-bold text-sm sm:text-base hover:border-sage/40 hover:text-sage-dark transition-colors"
                >
                  케어 가이드
                </a>
              </div>
            </div>

            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative w-full max-w-sm sm:max-w-md">
                <div className="absolute -top-3 -right-3 w-full h-full rounded-[999px_999px_1.25rem_1.25rem] bg-butter/60 -z-10 rotate-2" />
                <div className="arch-frame shadow-xl shadow-sage/10 border-4 border-cream">
                  <img
                    src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80"
                    alt="선반 위 화분 식물이 있는 아늑한 실내 공간"
                    className="w-full aspect-[4/5] object-cover"
                    width={800}
                    height={1000}
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-cream rounded-2xl px-4 py-3 shadow-lg border border-blush/60">
                  <p className="font-display text-terracotta text-lg font-semibold">New</p>
                  <p className="text-xs text-ink-muted font-medium">봄맞이 미니 화분</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ScallopBorder fill="#FBF9F5" flip />
    </section>
  );
}
