const products = [
  {
    id: 1,
    name: "Terracotta Mini Pot Set",
    category: "Miniature Pots",
    price: 28,
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324dccc?auto=format&fit=crop&w=500&q=80",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Pink Princess Philodendron",
    category: "Rare Houseplants",
    price: 54,
    image:
      "https://images.unsplash.com/photo-1593482892291-94acb3f6c2b0?auto=format&fit=crop&w=500&q=80",
    badge: "Rare",
  },
  {
    id: 3,
    name: "Beginner's Green Thumb Kit",
    category: "Gardening Kits",
    price: 42,
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=500&q=80",
    badge: null,
  },
  {
    id: 4,
    name: "Sage Glaze Planter",
    category: "Miniature Pots",
    price: 32,
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=500&q=80",
    badge: "New",
  },
  {
    id: 5,
    name: "Monstera Deliciosa",
    category: "Rare Houseplants",
    price: 38,
    image:
      "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=500&q=80",
    badge: null,
  },
  {
    id: 6,
    name: "Windowsill Herb Garden Kit",
    category: "Gardening Kits",
    price: 36,
    image:
      "https://images.unsplash.com/photo-1592419044706-39796d40bc98?auto=format&fit=crop&w=500&q=80",
    badge: "Popular",
  },
];

const categories = ["All", "Miniature Pots", "Rare Houseplants", "Gardening Kits"];

function ArchCard({ product }) {
  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden rounded-t-[5rem] bg-blush/40 p-3 transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:shadow-sage/10">
        {product.badge && (
          <span className="absolute left-6 top-6 z-10 rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-white">
            {product.badge}
          </span>
        )}
        <div className="overflow-hidden rounded-t-[4.5rem]">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
            width={400}
            height={500}
            loading="lazy"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col px-1">
        <p className="text-xs font-medium uppercase tracking-wider text-olive-muted">
          {product.category}
        </p>
        <h3 className="mt-1 font-display text-lg font-semibold text-[#3d4a38]">
          {product.name}
        </h3>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-semibold text-sage-dark">${product.price}</span>
          <button
            type="button"
            className="rounded-full bg-sage px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sage-dark hover:shadow-md"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProducts() {
  return (
    <section id="shop" className="relative py-16 md:py-24" aria-labelledby="shop-heading">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-12 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-terracotta">
            Best Sellers
          </p>
          <h2
            id="shop-heading"
            className="mt-2 font-display text-3xl font-bold text-[#3d4a38] md:text-4xl"
          >
            Shop Our Favorites
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-[#6b7766]">
            Handpicked plants and pottery to bring warmth, texture, and a little
            whimsy to your space.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat, i) => (
            <button
              key={cat}
              type="button"
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                i === 0
                  ? "bg-sage text-white shadow-md"
                  : "bg-white text-[#5a6654] hover:bg-blush/60 hover:shadow-sm"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ArchCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full border-2 border-sage/30 px-8 py-3 text-sm font-semibold text-sage-dark transition-all hover:-translate-y-0.5 hover:border-sage hover:bg-sage/5 hover:shadow-md"
          >
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
}
