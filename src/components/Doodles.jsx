const doodles = [
  {
    id: "star-1",
    className: "top-24 left-[8%] w-6 h-6 text-olive opacity-70",
    svg: (
      <path
        d="M12 2l2.4 7.4H22l-6 4.6 2.3 7-6.3-4.6L6 21l2.3-7-6-4.6h7.6z"
        fill="currentColor"
      />
    ),
  },
  {
    id: "leaf-1",
    className: "top-40 right-[12%] w-10 h-10 text-sage opacity-60 rotate-12",
    svg: (
      <path
        d="M20 2C8 8 2 20 2 32c12-2 22-10 28-22 0-3-1-6-2-8 4-2 8-2 12 0C38 8 30 2 20 2z"
        fill="currentColor"
      />
    ),
  },
  {
    id: "sparkle-1",
    className: "top-[55%] left-[5%] w-5 h-5 text-terracotta opacity-50",
    svg: (
      <>
        <circle cx="10" cy="10" r="2" fill="currentColor" />
        <path d="M10 0v4M10 16v4M0 10h4M16 10h4" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
  },
  {
    id: "squiggle-1",
    className: "bottom-32 right-[6%] w-14 h-8 text-olive-muted opacity-50 -rotate-6",
    svg: (
      <path
        d="M2 14 Q12 2 22 14 T42 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    ),
  },
  {
    id: "star-2",
    className: "bottom-48 left-[15%] w-4 h-4 text-terracotta opacity-40",
    svg: (
      <path
        d="M8 0l1.6 4.9H15l-4 3.1 1.5 4.9L8 9.8 3.5 12.9 5 7.9 1 4.9h5.4z"
        fill="currentColor"
      />
    ),
  },
  {
    id: "leaf-2",
    className: "top-[30%] right-[4%] w-7 h-7 text-sage opacity-40 -rotate-45",
    svg: (
      <path
        d="M14 1C6 5 1 12 1 20c8-1 15-6 19-14 0-2-1-4-2-5 3-1 6-1 9 0C26 6 21 1 14 1z"
        fill="currentColor"
      />
    ),
  },
];

export function Doodles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {doodles.map((d) => (
        <svg
          key={d.id}
          viewBox="0 0 24 24"
          className={`absolute animate-float ${d.className}`}
          style={{ animationDelay: `${doodles.indexOf(d) * 0.4}s` }}
        >
          {d.svg}
        </svg>
      ))}
    </div>
  );
}
