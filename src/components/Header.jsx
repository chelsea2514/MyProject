import { useState } from "react";

const navLinks = [
  { label: "Shop", href: "#shop" },
  { label: "Care Guide", href: "#care" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-5 w-5">
      <path d="M6 8h12l-1 12H7L6 8z" strokeLinejoin="round" />
      <path d="M9 8V6a3 3 0 016 0v2" strokeLinecap="round" />
    </svg>
  );
}

function SproutLogo() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8 text-sage" aria-hidden="true">
      <ellipse cx="16" cy="28" rx="6" ry="2" fill="currentColor" opacity="0.3" />
      <path
        d="M16 26V14M16 14C16 14 10 12 8 6C14 8 16 14 16 14M16 14C16 14 22 12 24 6C18 8 16 14 16 14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="16" cy="10" r="2" fill="#F6D6D6" />
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sage/10 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#" className="group flex items-center gap-2.5">
          <SproutLogo />
          <span className="font-display text-xl font-semibold tracking-tight text-[#3d4a38] transition-colors group-hover:text-sage md:text-2xl">
            Sprout <span className="text-terracotta">&</span> Cozy
          </span>
        </a>

        <nav
          className={`absolute left-0 right-0 top-full border-b border-sage/10 bg-cream px-5 py-4 shadow-lg transition-all md:static md:block md:border-0 md:bg-transparent md:p-0 md:shadow-none ${
            menuOpen ? "block" : "hidden"
          }`}
          aria-label="Main navigation"
        >
          <ul className="flex flex-col gap-1 md:flex-row md:items-center md:gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block rounded-full px-3 py-2 text-sm font-medium text-[#5a6654] transition-colors hover:bg-blush/50 hover:text-sage-dark"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-full p-2.5 text-[#5a6654] transition-all hover:bg-blush/60 hover:text-sage-dark hover:shadow-sm"
            aria-label="Search"
          >
            <SearchIcon />
          </button>
          <button
            type="button"
            className="relative rounded-full p-2.5 text-[#5a6654] transition-all hover:bg-blush/60 hover:text-sage-dark hover:shadow-sm"
            aria-label="Shopping bag"
          >
            <BagIcon />
            <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-terracotta text-[10px] font-semibold text-white">
              2
            </span>
          </button>
          <button
            type="button"
            className="ml-1 rounded-full p-2.5 text-[#5a6654] md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" stroke="currentColor" strokeWidth="2" fill="none">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
