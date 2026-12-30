import type { ReactNode } from "react";
import { GrainArt, Rule, WorkMark } from "@/components/art";
import { DashedLines } from "@/components/experiments/dashed-lines";
import { OrbitLoader } from "@/components/experiments/orbit-loader";
import { Toc, TocDemo } from "@/components/experiments/toc";
import {
  agents,
  education,
  experience,
  experiments,
  interfaces,
  links,
  type Role,
  type Work,
} from "@/content/site";

const nested = (items: Work[]) => items.map(({ id, short }) => ({ id, title: short, depth: 1 }));

const outline = [
  { id: "intro", title: "Alfie Chen" },
  { id: "agents", title: "Agents" },
  ...nested(agents),
  { id: "interfaces", title: "Interfaces" },
  ...nested(interfaces),
  { id: "experiments", title: "Experiments" },
  { id: "orbit", title: "Orbit loader", depth: 1 },
  { id: "toc", title: "Contents", depth: 1 },
  { id: "lines", title: "Dashed lines", depth: 1 },
  { id: "mask", title: "Mask reveals", depth: 1 },
  { id: "experience", title: "Experience" },
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <>
      <div className="mt-16">
        <Rule />
      </div>
      <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 pt-16">
        <h2 id={`${id}-title`} className="text-[1.625rem] leading-tight font-medium tracking-[-0.015em]">
          {title}
        </h2>
        {children}
      </section>
    </>
  );
}

function WorkList({ items }: { items: Work[] }) {
  return (
    <div className="mt-8 space-y-10">
      {items.map((item) => (
        <article
          key={item.id}
          id={item.id}
          className="scroll-mt-16 sm:grid sm:grid-cols-[3rem_1fr] sm:gap-x-6"
        >
          <div className="max-sm:mb-3">
            <WorkMark id={item.id} />
          </div>
          <div>
            <h3 className="text-lg leading-snug font-medium">{item.title}</h3>
            <p className="mt-2 text-soft">{item.body}</p>
            {item.links && (
              <p className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
                {item.links.map((link) => (
                  <a key={link.href} className="link" href={link.href}>
                    {link.label}
                  </a>
                ))}
              </p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

function Experiment({
  id,
  link,
  demo,
  note,
}: {
  id: keyof typeof experiments;
  link: string;
  demo?: ReactNode;
  note?: ReactNode;
}) {
  const { title, body, code } = experiments[id];
  return (
    <article id={id} className="scroll-mt-16">
      {demo}
      <h3 className="text-lg leading-snug font-medium">{title}</h3>
      <p className="mt-2 text-soft">
        {body} {note}
        <a className="link text-ink" href={code}>
          {link}
        </a>
      </p>
    </article>
  );
}

function Roles({ items }: { items: Role[] }) {
  return (
    <ul className="mt-6 space-y-6">
      {items.map((item) => (
        <li key={item.role} className="sm:grid sm:grid-cols-[7.5rem_1fr]">
          <p className="text-soft tabular-nums">{item.years}</p>
          <div>
            <p>
              {item.role}, {item.place}
            </p>
            {item.note && <p className="text-soft">{item.note}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-[62rem] px-5 sm:px-8 lg:grid lg:grid-cols-[13rem_minmax(0,39rem)] lg:gap-x-20">
      <aside className="hidden lg:block [@media(max-height:620px)]:hidden">
        <div className="sticky top-14">
          <Toc items={outline} label="On this page" />
        </div>
      </aside>

      <main id="main" className="guides relative mx-auto max-w-[39rem] pt-10 pb-24 lg:col-start-2 lg:pt-14">
        <header id="intro">
          <GrainArt />
          <Rule />
          <h1 className="mt-12 text-[1.75rem] leading-[1.3] font-medium tracking-[-0.018em] text-balance sm:text-[2.125rem] sm:leading-tight">
            Alfie Chen is a software engineer in Sydney who builds AI agents and the interfaces
            people use them through.
          </h1>
          <p className="mt-6 text-soft">
            At Lyra Technologies I work directly with clients in healthcare and recruiting, on
            everything from tools, prompts and evals to design system components. I care about how
            things feel, not just how they work.
          </p>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
            <a className="link" href={`mailto:${links.email}`}>Email</a>
            <a className="link" href={links.github}>GitHub</a>
            <a className="link" href={links.linkedin}>LinkedIn</a>
            <a className="link" href={links.resume}>Resume (PDF)</a>
          </p>
        </header>

        <Section id="agents" title="Agents">
          <WorkList items={agents} />
        </Section>

        <Section id="interfaces" title="Interfaces">
          <WorkList items={interfaces} />
        </Section>

        <Section id="experiments" title="Motion experiments">
          <div className="mt-8 space-y-14">
            <Experiment id="orbit" link="Orbit loader code" demo={<div className="mb-5"><OrbitLoader /></div>} />
            <Experiment
              id="toc"
              link="Table of contents code"
              demo={<div className="mb-5 lg:hidden"><TocDemo /></div>}
              note={<span className="hidden lg:inline">It’s the one on the left of this page. </span>}
            />
            <Experiment id="lines" link="Dashed lines code" demo={<div className="mb-5"><DashedLines /></div>} />
            <Experiment id="mask" link="Notes and code" />
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <Roles items={experience} />
          <h3 className="mt-12 text-lg font-medium">Education</h3>
          <Roles items={education} />
        </Section>
      </main>
    </div>
  );
}
