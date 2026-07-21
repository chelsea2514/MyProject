function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.77 1.52V6.76a4.85 4.85 0 01-1-.07z" />
    </svg>
  );
}

const footerLinks = {
  Shop: ["All Plants", "Pots & Planters", "Gift Sets", "Sale"],
  Help: ["Shipping", "Returns", "Care Guide", "FAQ"],
  Company: ["About Us", "Sustainability", "Contact", "Careers"],
};

export default function Footer() {
  return (
    <footer className="border-t border-sage/10 bg-cream pb-8 pt-12">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#" className="font-display text-xl font-semibold text-[#3d4a38]">
              Sprout <span className="text-terracotta">&</span> Cozy
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#6b7766]">
              Bringing the joy of indoor gardening to every home — one cozy corner
              at a time.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-blush/60 text-[#5a6654] transition-all hover:-translate-y-0.5 hover:bg-sage hover:text-white hover:shadow-md"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-blush/60 text-[#5a6654] transition-all hover:-translate-y-0.5 hover:bg-sage hover:text-white hover:shadow-md"
                aria-label="TikTok"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-display text-sm font-semibold text-[#3d4a38]">{title}</h3>
              <ul className="mt-3 space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-[#6b7766] transition-colors hover:text-sage-dark"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-sage/10 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-[#8a9684]">
            © {new Date().getFullYear()} Sprout & Cozy. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-[#8a9684]">
            <a href="#" className="hover:text-sage-dark">Privacy Policy</a>
            <a href="#" className="hover:text-sage-dark">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
