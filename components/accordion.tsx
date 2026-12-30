import type { ReactNode } from "react";
import s from "./accordion.module.css";

export function Accordion({ children }: { children: ReactNode }) {
  return <div className={s.root}>{children}</div>;
}

export function AccordionItem({
  title,
  open,
  children,
}: {
  title: string;
  open?: boolean;
  children: ReactNode;
}) {
  return (
    <details className={s.item} open={open}>
      <summary>
        {title}
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" strokeWidth="1.25" className={s.chevron} aria-hidden="true">
          <path d="M3.5 6L8 10.5L12.5 6" />
        </svg>
      </summary>
      <div className={s.body}>{children}</div>
    </details>
  );
}
