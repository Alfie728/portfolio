"use client";

import { type CSSProperties, useId, useState } from "react";
import s from "./experiments.module.css";

// Speeds are in SVG units per second; `length` is the measured path length.
const lines = [
  { d: "M0 13.5H78.9C82 13.5 85 14.4 87.5 16.2L96.9 22.8C99.4 24.6 102.4 25.5 105.5 25.5H126", length: 129, dash: 25, glow: 100, delay: 0, strong: true },
  { d: "M0 21.5H78.9C82 21.5 85 22.4 87.5 24.2L96.9 30.8C99.4 32.6 102.5 33.5 105.5 33.5H237.9C239.9 33.5 242 33.1 243.9 32.2L265.6 22.8C267.5 21.9 269.6 21.5 271.6 21.5H400", length: 406, dash: 15, glow: 60, delay: 2.5, back: true },
  { d: "M0 65.5H48.3C50.5 65.5 52.7 65 54.7 64.1L70.2 56.9C72.2 56 74.3 55.5 76.5 55.5H281.5C284.1 55.5 286.7 56.2 289 57.5L316.5 73.5C318.8 74.8 321.4 75.5 324 75.5H400", length: 406, dash: 18, glow: 70, delay: 1, back: true },
  { d: "M0 72.5H48.3C50.5 72.5 52.7 72 54.7 71.1L70.2 63.9C72.2 63 74.3 62.5 76.5 62.5H281.9C284.6 62.5 287.2 63.2 289.5 64.6L316.5 80.4C318.8 81.8 321.4 82.5 324.1 82.5H400", length: 406, dash: 22, glow: 90, delay: 0.5, strong: true },
  { d: "M0 79.5H48.3C50.5 79.5 52.7 79 54.7 78.1L70.2 70.9C72.2 70 74.3 69.5 76.5 69.5H224", length: 226, dash: 12, glow: 50, delay: 3.5, back: true },
];

export function DashedLines() {
  const id = useId();
  const [paused, setPaused] = useState(false);
  const [reversed, setReversed] = useState(false);

  return (
    <div className={s.stage}>
      <svg
        viewBox="0 0 400 94"
        className={s.lines}
        data-paused={paused}
        aria-hidden="true"
      >
        {lines.map((line, i) => {
          const style = {
            "--dash-time": `${6 / line.dash}s`,
            "--glow-time": `${(line.length + 20) / line.glow + 3}s`,
            "--delay": `${line.delay}s`,
            "--length": line.length,
            "--direction": Boolean(line.back) !== reversed ? "reverse" : "normal",
          } as CSSProperties;
          return (
            <g key={line.d} style={style}>
              <mask id={`${id}-${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="94">
                <path
                  d={line.d}
                  className={s.glowWindow}
                  strokeDasharray={`20 ${line.length * 3}`}
                />
              </mask>
              <path d={line.d} className={line.strong ? s.dashStrong : s.dash} />
              <path d={line.d} className={s.dashGlow} mask={`url(#${id}-${i})`} />
            </g>
          );
        })}
        <rect x="127" y="9" width="76" height="76" rx="5" className={s.card} />
        <circle cx="165" cy="47" r="15" className={s.cardShape} />
        <rect x="247" y="43" width="30" height="30" rx="4" className={s.card} />
        <rect x="257" y="53" width="10" height="10" rx="1.5" className={s.cardShape} />
      </svg>
      <div className={s.controls}>
        <button type="button" className={`${s.button} ${s.motionOnly}`} onClick={() => setPaused(!paused)}>
          {paused ? "Play" : "Pause"}
          <span className="sr-only"> dashed lines</span>
        </button>
        <button type="button" className={`${s.button} ${s.motionOnly}`} onClick={() => setReversed(!reversed)}>
          Reverse<span className="sr-only"> dashed lines</span>
        </button>
        <span className={s.stillNote}>Paused, because your device asks for less motion.</span>
      </div>
    </div>
  );
}
