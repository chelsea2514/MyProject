import { useState } from "react";

const navLinks = [
  { label: "Shop", href: "#shop" },
  { label: "Care Guide", href: "#care" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

function SproutIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
      <path
        fill="#8DAA83"
        d="M12 3C8 8 4 9 4 14c0 3 2.5 5 5 5h6c2.5 0 5-2 5-5 0-5-4-6-8-11z"
      />
      <path
        fill="#6F8F66"
        d="M12 19v2"
        stroke="#6F8F66"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3-3" strokeLinecap="round" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path d="M6 8h12l-1 12H7L6 8z" strokeLinejoin="round" />
      <path d="M9 8V6a3 3 0 016 0v2" strokeLinecap="round" />
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-blush/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          <a href="#" className="flex items-center gap-2 group">
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-blush/80 group-hover:scale-105 transition-transform">
              <SproutIcon />
            </span>
            <span className="font-display text-xl sm:text-2xl font-semibold text-ink tracking-tight">
              Sprout <span className="text-sage">&</span> Cozy
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="주요 메뉴">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-ink-muted hover:text-sage-dark transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              className="p-2.5 rounded-full text-ink-muted hover:bg-blush/60 hover:text-ink transition-colors"
              aria-label="검색"
            >
              <SearchIcon />
            </button>
            <button
              type="button"
              className="p-2.5 rounded-full text-ink-muted hover:bg-blush/60 hover:text-ink transition-colors relative"
              aria-label="장바구니"
            >
              <BagIcon />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-terracotta" />
            </button>
            <button
              type="button"
              className="md:hidden p-2.5 rounded-full text-ink-muted hover:bg-blush/60"
              aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" stroke="currentColor" strokeWidth="2" fill="none">
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="md:hidden pb-4 border-t border-blush/40 pt-3" aria-label="모바일 메뉴">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="block px-2 py-2.5 rounded-lg text-sm font-semibold text-ink-muted hover:bg-blush/50 hover:text-sage-dark"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
