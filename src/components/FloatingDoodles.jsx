function Star({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2l2.2 5.4L20 8.5l-4.3 3.7 1.3 5.5L12 15.2 7 17.7l1.3-5.5L4 8.5l5.8-1.1L12 2z"
      />
    </svg>
  );
}

function Leaf({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M28 4C18 4 10 10 6 20c-1 2.5-1.5 5-1.5 7.5 0 .8.6 1.5 1.5 1.5 2.5 0 5-.5 7.5-1.5 10-4 16-12 16-22 0-.8-.7-1.5-1.5-1.5z"
      />
    </svg>
  );
}

function Sparkle({ className }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M10 0l1.5 6.5L18 8l-6.5 1.5L10 16l-1.5-6.5L2 8l6.5-1.5L10 0z"
      />
    </svg>
  );
}

function WavyLine({ className }) {
  return (
    <svg viewBox="0 0 60 16" className={className} aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        d="M2 8 Q10 2 18 8 T34 8 T50 8 T58 8"
      />
    </svg>
  );
}

export default function FloatingDoodles() {
  return (
    <>
      <Star className="absolute top-28 left-[6%] w-5 h-5 text-butter animate-twinkle hidden sm:block" />
      <Sparkle className="absolute top-40 right-[10%] w-4 h-4 text-terracotta animate-twinkle hidden md:block" />
      <Leaf className="absolute top-[55%] left-[4%] w-8 h-8 text-sage/50 animate-float hidden lg:block" />
      <WavyLine className="absolute top-[35%] right-[5%] w-14 text-olive/60 animate-float-delayed hidden lg:block" />
      <Star className="absolute bottom-[30%] right-[8%] w-6 h-6 text-sage/40 animate-float hidden sm:block" />
      <Sparkle className="absolute bottom-[45%] left-[12%] w-3 h-3 text-terracotta/70 animate-twinkle hidden md:block" />
      <Leaf className="absolute bottom-[20%] right-[18%] w-6 h-6 text-olive/50 rotate-45 animate-float-delayed hidden md:block" />
    </>
  );
}
