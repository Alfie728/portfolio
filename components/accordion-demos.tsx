"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";
import s from "./accordion-demos.module.css";

function Chevron() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" strokeWidth="1.25" className={s.chevron} aria-hidden="true">
      <path d="M3.5 6L8 10.5L12.5 6" />
    </svg>
  );
}

function Demo({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className={s.demo}>
      <figcaption>{caption}</figcaption>
      {children}
    </figure>
  );
}

/** Closed details stay mounted but hidden, so nothing inside can take focus. */
function Details({ id, open, children }: { id: string; open: boolean; children: ReactNode }) {
  return (
    <div id={id} className={s.details} data-open={open}>
      <div className={s.clip}>
        <div className={s.body}>{children}</div>
      </div>
    </div>
  );
}

function Item({
  title,
  open,
  onToggle,
  actions,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <div className={s.item}>
      <h3>
        <button type="button" className={s.toggle} aria-expanded={open} aria-controls={id} onClick={onToggle}>
          {title}
          <Chevron />
        </button>
      </h3>
      {actions && <div className={s.actions}>{actions}</div>}
      <Details id={id} open={open}>
        {children}
      </Details>
    </div>
  );
}

const shelf = ["A field guide to moss", "Letters from a lighthouse"];

function Books({ added }: { added: number }) {
  return (
    <p>
      {shelf.join(", ")}
      {added > 0 && `, and ${added} new`}
    </p>
  );
}

function NestedAction() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState(0);
  const [status, setStatus] = useState("");
  const toggle = () => setOpen((value) => !value);

  return (
    <div>
      <p className={s.label}>Inside the header</p>
      <div className={s.item}>
        {/* Wrong on purpose: a control inside a control, so its click reaches the header too. */}
        <div
          role="button"
          tabIndex={0}
          className={s.toggle}
          style={{ gridColumn: "1 / -1" }}
          aria-expanded={open}
          aria-controls={id}
          onClick={(event) => {
            toggle();
            if (!(event.target as Element).closest("button")) setStatus("");
          }}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget || (event.key !== "Enter" && event.key !== " ")) return;
            event.preventDefault();
            toggle();
            setStatus("");
          }}
        >
          <span style={{ flex: 1 }}>Books</span>
          <button
            type="button"
            className={s.button}
            onClick={() => {
              setAdded(added + 1);
              setStatus(`Added a book, and ${open ? "closed" : "opened"} the panel.`);
            }}
          >
            Add
          </button>
          <Chevron />
        </div>
        <Details id={id} open={open}>
          <Books added={added} />
        </Details>
      </div>
      <p className={s.status} role="status">{status}</p>
    </div>
  );
}

function SiblingAction() {
  const [open, setOpen] = useState(false);
  const [added, setAdded] = useState(0);
  const [status, setStatus] = useState("");

  return (
    <div>
      <p className={s.label}>Beside the header</p>
      <Item
        title="Books"
        open={open}
        onToggle={() => {
          setOpen(!open);
          setStatus("");
        }}
        actions={
          <button
            type="button"
            className={s.button}
            onClick={() => {
              setAdded(added + 1);
              setStatus(`Added a book. The panel stayed ${open ? "open" : "closed"}.`);
            }}
          >
            Add
          </button>
        }
      >
        <Books added={added} />
      </Item>
      <p className={s.status} role="status">{status}</p>
    </div>
  );
}

export function HeaderActionDemo() {
  return (
    <Demo caption="Press Add in each one.">
      <div className={s.pair}>
        <NestedAction />
        <SiblingAction />
      </div>
    </Demo>
  );
}

const growers = [
  { name: "Juniper Row", plants: "Rosemary, thyme and two kinds of sage" },
  { name: "Saltbush Lane", plants: "Saltbush, pigface and warrigal greens" },
  { name: "Old Tram Yard", plants: "Figs, mulberries and one stubborn quince" },
];

function GrowerRow({ name, plants }: { name: string; plants: string }) {
  const id = useId();
  const [selected, setSelected] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <div className={s.item}>
      <button type="button" className={s.select} aria-pressed={selected} onClick={() => setSelected(!selected)}>
        <span className={s.tick} aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" strokeWidth="1.75">
            <path d="M2.5 6.5L5 9L9.5 3.5" />
          </svg>
        </span>
        {name}
      </button>
      <h3>
        <button
          type="button"
          className={s.iconToggle}
          aria-label={`Plants at ${name}`}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          <Chevron />
        </button>
      </h3>
      <Details id={id} open={open}>
        {plants}
      </Details>
    </div>
  );
}

export function SelectAndExpandDemo() {
  const [outlined, setOutlined] = useState(false);
  return (
    <Demo caption="Press a name to select it, or its arrow to see the plants.">
      <div className={outlined ? s.outlined : undefined}>
        {growers.map((grower) => (
          <GrowerRow key={grower.name} {...grower} />
        ))}
      </div>
      <label className={s.check}>
        <input type="checkbox" checked={outlined} onChange={(event) => setOutlined(event.target.checked)} />
        Outline the two buttons in each row
      </label>
    </Demo>
  );
}

function LimitField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className={s.field}>
      Letters a day
      <input type="number" min={0} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function LimitFieldWithOwnState() {
  const [value, setValue] = useState("10");
  return <LimitField value={value} onChange={setValue} />;
}

export function DraftDemo() {
  const [insideOpen, setInsideOpen] = useState(true);
  const [aboveOpen, setAboveOpen] = useState(true);
  const [draft, setDraft] = useState("10");

  return (
    <Demo caption="Change both numbers, then close and reopen each panel.">
      <div className={s.pair}>
        <div>
          <p className={s.label}>Draft kept inside the panel</p>
          <Item title="Post office" open={insideOpen} onToggle={() => setInsideOpen(!insideOpen)}>
            {insideOpen && <LimitFieldWithOwnState />}
          </Item>
        </div>
        <div>
          <p className={s.label}>Draft kept above it</p>
          <Item title="Post office" open={aboveOpen} onToggle={() => setAboveOpen(!aboveOpen)}>
            {aboveOpen && <LimitField value={draft} onChange={setDraft} />}
          </Item>
        </div>
      </div>
    </Demo>
  );
}

const reports = [
  { title: "Tuesday’s storm", body: "Two gutters down and a very wet cat." },
  { title: "The missing ladder", body: "Found behind the shed, where it lives." },
];

export function LoadOnOpenDemo() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "loaded">("idle");
  const [openReports, setOpenReports] = useState<string[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const toggle = () => {
    setOpen(!open);
    if (state !== "idle") return;
    setState("loading");
    timer.current = setTimeout(() => setState("loaded"), 900);
  };

  return (
    <Demo caption="Nothing is requested until you open the outer section.">
      <Item title="Past reports" open={open} onToggle={toggle}>
        {state === "loaded" ? (
          reports.map((report) => (
            <Item
              key={report.title}
              title={report.title}
              open={openReports.includes(report.title)}
              onToggle={() =>
                setOpenReports((titles) =>
                  titles.includes(report.title)
                    ? titles.filter((title) => title !== report.title)
                    : [...titles, report.title],
                )
              }
            >
              {report.body}
            </Item>
          ))
        ) : (
          <p>Loading…</p>
        )}
      </Item>
      <p className={s.status} role="status">
        {state === "idle" && "Requests made: 0"}
        {state === "loading" && "Requests made: 1, loading"}
        {state === "loaded" && "Requests made: 1, loaded"}
      </p>
    </Demo>
  );
}

export function OverflowDemo() {
  const page = useRef<HTMLDivElement>(null);
  const [hasTitle, setHasTitle] = useState(true);
  const [size, setSize] = useState<{ visible: number; content: number }>();

  useEffect(() => {
    const el = page.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setSize({ visible: el.clientWidth, content: el.scrollWidth }));
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasTitle]);

  return (
    <Demo caption="The box stands in for a page. Only the table inside it should scroll sideways.">
      <div ref={page} className={s.page} role="region" aria-label="Example page" tabIndex={0}>
        <p>Ferry timetable</p>
        <div className={s.scroller} role="region" aria-label="Timetable" tabIndex={0}>
          <div className={s.wide}>
            {["Wharf", "Dawn", "Morning", "Noon", "Dusk"].map((cell) => (
              <span key={cell}>{cell}</span>
            ))}
            <span>
              Last boat
              {hasTitle && <span className={s.hiddenTitle}>Timetable row</span>}
            </span>
          </div>
        </div>
      </div>
      <label className={s.check}>
        <input type="checkbox" checked={hasTitle} onChange={(event) => setHasTitle(event.target.checked)} />
        Include the hidden title
      </label>
      <p className={s.status} role="status">
        {size && `Page width: ${size.visible}px. Content width: ${size.content}px.`}
      </p>
    </Demo>
  );
}

export function Code({ label, children }: { label: string; children: string }) {
  return (
    <div className="min-w-0">
      <p className={s.label}>{label}</p>
      <pre className={s.code} role="region" aria-label={label} tabIndex={0}>
        <code>{children}</code>
      </pre>
    </div>
  );
}
