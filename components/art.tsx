import type { ReactNode } from "react";

/** A planet, its orbit and a ball, sprayed as grain. It sits on the first rule. */
export function GrainArt() {
  return (
    <svg viewBox="0 0 624 190" className="block w-full text-ink" aria-hidden="true">
      <defs>
        {/* Spray: compare each pixel's opacity with noise, so fades break into specks. */}
        {["ink", "accent"].map((tone) => (
        <filter key={tone} id={`grain-${tone}`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="na" />
          <feComposite in="SourceAlpha" in2="na" operator="arithmetic" k1="0" k2="1" k3="1" k4="-0.72" result="t" />
          <feComponentTransfer in="t" result="m"><feFuncA type="linear" slope="5" intercept="-0.35" /></feComponentTransfer>
          <feFlood style={{ floodColor: `var(--${tone})` }} />
          <feComposite in2="m" operator="in" result="c" />
          <feComposite in="c" in2="SourceAlpha" operator="in" />
        </filter>
        ))}
        <radialGradient id="grain-body" cx="0.34" cy="0.2" r="0.95">
          <stop offset="0" stopColor="#000" stopOpacity="0.04" />
          <stop offset="0.45" stopColor="#000" stopOpacity="0.24" />
          <stop offset="1" stopColor="#000" stopOpacity="0.78" />
        </radialGradient>
        <radialGradient id="grain-ball" cx="0.32" cy="0.25" r="0.9">
          <stop offset="0" stopColor="#000" stopOpacity="0.2" />
          <stop offset="1" stopColor="#000" stopOpacity="0.95" />
        </radialGradient>
        <linearGradient id="grain-orbit" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="0.75" stopColor="#000" stopOpacity="0.6" />
          <stop offset="1" stopColor="#000" stopOpacity="0.2" />
        </linearGradient>
        <clipPath id="grain-above"><rect width="624" height="190" /></clipPath>
      </defs>
      <g clipPath="url(#grain-above)">
        <g filter="url(#grain-ink)">
          <rect width="624" height="190" fill="none" />
          <circle cx="190" cy="205" r="176" fill="url(#grain-body)" />
        </g>
        <g filter="url(#grain-ink)">
          <ellipse cx="190" cy="205" rx="330" ry="150" fill="none" stroke="url(#grain-orbit)" strokeWidth="3" />
        </g>
        <g filter="url(#grain-accent)">
          <circle cx="468" cy="124" r="27" fill="url(#grain-ball)" />
        </g>
      </g>
    </svg>
  );
}

/** Small drawings of what each project actually is. */
const marks: Record<string, ReactNode> = {
  booking: (
    <>
      <path d="M6 8H42V34H20L12 42V34H6Z" />
      <path d="M13 17H28M13 25H23" />
      <circle cx="35" cy="25" r="2.5" className="fill-accent stroke-none" />
    </>
  ),
  operations: (
    <>
      <circle cx="24" cy="24" r="7" />
      <path d="M24 17V10M24 31V38M17 24H10M31 24H38" strokeDasharray="2 2.5" />
      <path d="M20 4H28V10H20ZM20 38H28V44H20ZM4 20H10V28H4ZM38 20H44V28H38Z" />
      <circle cx="24" cy="24" r="2.5" className="fill-accent stroke-none" />
    </>
  ),
  "in-chat": (
    <>
      <path d="M6 6H42V42H6Z" />
      <path d="M12 13H26" />
      <path d="M12 20H36V36H12Z" strokeDasharray="2 2.5" />
      <path d="M17 30H25" />
      <circle cx="31" cy="30" r="2.5" className="fill-accent stroke-none" />
    </>
  ),
  budgie: (
    <>
      <path d="M10 6H38V42L33.3 38L28.7 42L24 38L19.3 42L14.7 38L10 42Z" />
      <path d="M16 14H26M16 21H26M16 28H26" />
      <circle cx="32" cy="21" r="2" className="fill-accent stroke-none" />
    </>
  ),
  accordion: (
    <>
      <path d="M6 8H42M6 16H42M6 40H42" />
      <path d="M6 32H42M12 21H30M12 26H24" />
      <circle cx="38" cy="12" r="1.75" className="fill-accent stroke-none" />
    </>
  ),
  insights: (
    <>
      <path d="M6 42H42" />
      <path d="M10 42V30M19 42V22M28 42V26M37 42V12" />
      <circle cx="37" cy="8" r="2.5" className="fill-accent stroke-none" />
    </>
  ),
  "landing-pages": (
    <>
      <rect x="6" y="6" width="36" height="36" />
      <circle cx="24" cy="24" r="12" />
      <path d="M24 6V42M6 24H42" strokeDasharray="2 2.5" />
      <circle cx="24" cy="24" r="2.5" className="fill-accent stroke-none" />
    </>
  ),
  "career-canvas": (
    <>
      <rect x="6" y="6" width="28" height="36" />
      <path d="M11 13H24M11 34H29" />
      <rect x="16" y="19" width="26" height="9" className="fill-paper" strokeDasharray="2 2.5" />
      <circle cx="37" cy="23.5" r="1.75" className="fill-accent stroke-none" />
    </>
  ),
};

export function WorkMark({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" fill="none" className="stroke-soft" strokeWidth="1" aria-hidden="true">
      {marks[id]}
    </svg>
  );
}

/** A dashed rule across the column with a cross where it meets each guide. */
export function Rule() {
  return (
    <div aria-hidden="true" className="relative -mx-5 h-px sm:-mx-8">
      <div className="h-px bg-[repeating-linear-gradient(90deg,var(--mark)_0_3px,transparent_3px_7px)]" />
      {["left-0 -translate-x-1/2", "right-0 translate-x-1/2"].map((side) => (
        <svg key={side} width="11" height="11" viewBox="0 0 11 11" className={`absolute -top-[5px] max-sm:hidden ${side} stroke-soft`}>
          <path d="M5.5 0V11M0 5.5H11" />
        </svg>
      ))}
    </div>
  );
}
