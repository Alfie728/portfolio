"use client";

import { type RefObject, useEffect, useRef, useState } from "react";
import s from "./experiments.module.css";

export type TocItem = { id: string; title: string; depth?: number };

const ROW = 32;
const PAD = 8;
const INDENT = 12;

/** One line down the outline, stepping in and out with each item's depth. */
function trace(items: TocItem[]) {
  let d = "";
  let length = 0;
  let px = 0;
  let py = 0;
  const centres = items.map((item, i) => {
    const x = 4 + (item.depth ?? 0) * INDENT;
    const top = i * ROW + PAD;
    const bottom = (i + 1) * ROW - PAD;
    if (i > 0) length += Math.hypot(x - px, top - py);
    d += `${i ? "L" : "M"}${x} ${top}L${x} ${bottom}`;
    const centre = length + (bottom - top) / 2;
    length += bottom - top;
    px = x;
    py = bottom;
    return centre;
  });
  return { d, length, centres };
}

function useActive(items: TocItem[], root?: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0);
  // A clicked item stays current until the reader scrolls for themselves, since
  // the last sections can be too short to reach the top of the page.
  const chosen = useRef(false);
  useEffect(() => {
    const box = root?.current;
    const target: HTMLElement | Window = box ?? window;
    const update = () => {
      if (chosen.current) return;
      const el = box ?? document.documentElement;
      const top = box ? box.getBoundingClientRect().top : 0;
      if (el.scrollTop > 0 && el.scrollTop + el.clientHeight >= el.scrollHeight - 2) {
        setActive(items.length - 1);
        return;
      }
      const mark = top + el.clientHeight * 0.15;
      let current = 0;
      items.forEach((item, i) => {
        const node = document.getElementById(item.id);
        if (node && node.getBoundingClientRect().top <= mark) current = i;
      });
      setActive(current);
    };
    const release = () => {
      chosen.current = false;
    };
    const inputs = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    update();
    for (const type of inputs) target.addEventListener(type, release, { passive: true });
    target.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      for (const type of inputs) target.removeEventListener(type, release);
      target.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items, root]);
  const choose = (index: number) => {
    chosen.current = true;
    setActive(index);
  };
  return [active, choose] as const;
}

export function Toc({
  items,
  label,
  root,
}: {
  items: TocItem[];
  label: string;
  root?: RefObject<HTMLElement | null>;
}) {
  const [active, choose] = useActive(items, root);
  const { d, length, centres } = trace(items);
  const at = centres[active];

  return (
    <nav aria-label={label} className={s.toc}>
      <svg width="32" height={items.length * ROW} className={s.tocPath} aria-hidden="true">
        <path d={d} className={s.tocTrack} />
        <path
          d={d}
          className={s.tocProgress}
          strokeDasharray={`${length} ${length}`}
          style={{ strokeDashoffset: length - at }}
        />
      </svg>
      <span
        aria-hidden="true"
        className={s.tocDot}
        style={{ offsetPath: `path("${d}")`, offsetDistance: `${at}px` }}
      />
      <ul>
        {items.map((item, i) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={i === active ? "location" : undefined}
              style={{ paddingLeft: 18 + (item.depth ?? 0) * INDENT }}
              onClick={(event) => {
                choose(i);
                const box = root?.current;
                const node = document.getElementById(item.id);
                if (!box || !node) return;
                // Inside a demo, move the demo and leave the page where it is.
                event.preventDefault();
                const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
                box.scrollTo({
                  top: box.scrollTop + node.getBoundingClientRect().top - box.getBoundingClientRect().top - 16,
                  behavior: reduce ? "auto" : "smooth",
                });
              }}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const sections = [
  { id: "toc-outline", title: "Outline", body: "Each heading gets a row of the same height. Its depth sets how far the row is pushed in." },
  { id: "toc-path", title: "Path", depth: 1, body: "The rows are joined into one SVG path, with a short diagonal wherever the depth changes." },
  { id: "toc-length", title: "Length", depth: 1, body: "I add up the length to the middle of every row. That number is all the animation needs." },
  { id: "toc-scroll", title: "Scroll", body: "When a new section reaches the top, the line and the dot move to that row’s length together." },
  { id: "toc-corners", title: "Corners", depth: 1, body: "The dot travels along the path itself, so it follows the corners and never cuts across them." },
];

export function TocDemo() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div className={`${s.stage} ${s.tocStage}`}>
      <Toc items={sections} label="Demo contents" root={box} />
      <div ref={box} className={s.tocDoc} tabIndex={0} role="region" aria-label="Demo document, scrollable">
        {sections.map((section) => (
          <section key={section.id} id={section.id}>
            <h4>{section.title}</h4>
            <p>{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
