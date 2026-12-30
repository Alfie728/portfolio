"use client";

import { useEffect, useRef, useState } from "react";
import s from "./experiments.module.css";

const REST = 330;
const SPEED = 300; // degrees per second
const RADIUS = 48;

function place(ball: HTMLElement, angle: number) {
  const depth = (Math.cos((angle * Math.PI) / 180) + 1) / 2;
  const scale = 0.75 + depth * 0.4;
  ball.style.transform = `rotateY(${angle}deg) translateZ(${RADIUS}px) rotateY(${-angle}deg) scale(${scale})`;
}

export function OrbitLoader() {
  const [playing, setPlaying] = useState(false);
  const ball = useRef<HTMLDivElement>(null);
  const angle = useRef(REST);

  useEffect(() => {
    const el = ball.current;
    if (!el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    if (still.matches || (!playing && angle.current === REST)) return;

    const from = angle.current;
    // Coast forward to the resting point, starting at the orbit's own speed
    // so there is no jolt when it stops.
    let distance = (((REST - from) % 360) + 360) % 360;
    if (distance < 140) distance += 360;
    const coast = (2 * distance) / SPEED;

    let frame = 0;
    let start: number | undefined;
    const tick = (now: number) => {
      start ??= now;
      const t = (now - start) / 1000;
      if (playing) {
        angle.current = (from + SPEED * t) % 360;
      } else if (t >= coast) {
        angle.current = REST;
      } else {
        angle.current = from + distance * (1 - (1 - t / coast) ** 2);
      }
      place(el, angle.current);
      if (playing || t < coast) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  return (
    <div className={s.stage}>
      <div className={s.orbitScene} data-playing={playing} aria-hidden="true">
        <svg viewBox="0 0 128 128" className={s.globe}>
          <circle cx="64" cy="64" r="36" className={s.fillStage} />
          <circle cx="64" cy="64" r="26" className={s.ring} />
          <circle cx="64" cy="64" r="16" className={s.core} />
        </svg>
        <div
          ref={ball}
          className={s.ball}
          style={{
            transform: `rotateY(${REST}deg) translateZ(${RADIUS}px) rotateY(${-REST}deg) scale(1.123)`,
          }}
        >
          <span className={s.ballEdge} />
          <span className={s.ballFill} />
          <span className={s.ballHole} />
        </div>
      </div>
      <div className={s.controls}>
        <button type="button" className={s.button} onClick={() => setPlaying(!playing)}>
          {playing ? "Stop" : "Start"}
          <span className="sr-only"> orbit loader</span>
        </button>
      </div>
    </div>
  );
}
