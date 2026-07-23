import ScallopBorder from "./ScallopBorder";

const products = [
  {
    id: 1,
    name: "코지 미니 화분 세트",
    price: "24,900",
    tag: "베스트",
    image:
      "https://images.unsplash.com/photo-1459411552885-a9e2c4d78992?auto=format&fit=crop&w=600&q=80",
    alt: "작은 테라코타 화분에 담긴 초록 식물",
  },
  {
    id: 2,
    name: "스프라우트 케어 키트",
    price: "32,000",
    tag: "케어",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=80",
    alt: "가드닝 도구와 식물 영양제",
  },
  {
    id: 3,
    name: "반려식물 스타터 팩",
    price: "38,500",
    tag: "추천",
    image:
      "https://images.unsplash.com/photo-1593482892228-4ffc0b024db2?auto=format&fit=crop&w=600&q=80",
    alt: "다양한 실내 식물이 함께 있는 구성",
  },
  {
    id: 4,
    name: "선인장 & 다육 믹스",
    price: "19,800",
    tag: "인기",
    image:
      "https://images.unsplash.com/photo-1509937528035-ad25c080e2fe?auto=format&fit=crop&w=600&q=80",
    alt: "귀여운 다육식물 모음",
  },
];

function CartIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
      <path d="M4 3h1l1.5 9h9l1.5-6H6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="8" cy="15" r="1" />
      <circle cx="14" cy="15" r="1" />
    </svg>
  );
}

export default function Products() {
  return (
    <section id="shop" className="py-16 sm:py-20 relative" aria-labelledby="products-title">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-terracotta font-semibold text-sm tracking-wide uppercase mb-2">
            Best Sellers
          </p>
          <h2
            id="products-title"
            className="font-display text-3xl sm:text-4xl font-semibold text-ink"
          >
            오늘의 베스트 픽
          </h2>
          <p className="mt-3 text-ink-muted max-w-lg mx-auto">
            미니 화분부터 케어 키트, 반려식물 라인업까지 — 처음 시작하기 좋은
            아이템을 모았어요.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {products.map((product) => (
            <article
              key={product.id}
              className="card-lift group bg-white rounded-3xl border border-blush/50 overflow-hidden"
            >
              <div className="relative p-3 pb-0">
                <span className="absolute top-5 left-5 z-10 px-2.5 py-1 rounded-full bg-butter text-xs font-bold text-ink/70">
                  {product.tag}
                </span>
                <div className="arch-frame">
                  <img
                    src={product.image}
                    alt={product.alt}
                    className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-500"
                    width={600}
                    height={750}
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="p-4 pt-5">
                <h3 className="font-semibold text-ink text-sm sm:text-base leading-snug">
                  {product.name}
                </h3>
                <p className="mt-1.5 text-sage-dark font-bold text-lg">
                  ₩{product.price}
                </p>
                <button
                  type="button"
                  className="btn-lift mt-4 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-blush/70 text-ink text-sm font-bold hover:bg-terracotta hover:text-white"
                >
                  <CartIcon />
                  장바구니 담기
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-16">
        <ScallopBorder fill="#8DAA83" className="opacity-20" />
      </div>
    </section>
  );
}
