export default function ScallopBorder({ fill = "#F6D6D6", flip = false, className = "" }) {
  return (
    <svg
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      className={`block w-full h-8 sm:h-10 md:h-12 ${flip ? "rotate-180" : ""} ${className}`}
      aria-hidden="true"
    >
      <path
        fill={fill}
        d="M0,24 C60,0 120,48 180,24 C240,0 300,48 360,24 C420,0 480,48 540,24 C600,0 660,48 720,24 C780,0 840,48 900,24 C960,0 1020,48 1080,24 C1140,0 1200,48 1260,24 C1320,0 1380,48 1440,24 L1440,48 L0,48 Z"
      />
    </svg>
  );
}
