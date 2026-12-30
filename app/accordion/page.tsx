import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Accordion, AccordionItem } from "@/components/accordion";
import { Rule } from "@/components/art";

const description =
  "How I replaced more than 60 hand-built accordions in a web app and Chrome extension with one shared component.";

export const metadata: Metadata = {
  title: "One accordion instead of sixty",
  description,
  openGraph: { title: "One accordion instead of sixty", description },
};

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14 [&_p+p]:mt-4">
      <h2 className="mb-3 text-[1.375rem] leading-snug font-medium tracking-[-0.01em]">{title}</h2>
      {children}
    </section>
  );
}

export default function AccordionStory() {
  return (
    <div className="px-5 sm:px-8">
      <main id="main" className="guides relative mx-auto max-w-[39rem] pt-10 pb-24 lg:pt-14">
        <p>
          <Link className="link" href="/#accordion">Alfie Chen</Link>
        </p>
        <h1 className="mt-12 text-[1.75rem] leading-[1.3] font-medium tracking-[-0.018em] text-balance sm:text-[2.125rem] sm:leading-tight">
          One accordion instead of sixty
        </h1>
        <p className="mt-6 mb-12 text-soft">
          I replaced more than 60 hand-built accordions, across a web app and its Chrome extension,
          with one shared component. There were no reported regressions.
        </p>
        <Rule />

        <Part title="The shared component">
          <p>
            A teammate built the first version. I redesigned its API and its accessibility before
            moving any screens onto it. It lives in the team’s Storybook.
          </p>
          <p>
            This is a small version I made for this page. It isn’t the client’s code. Try it with a
            keyboard: Tab moves between the headings, and Enter or Space opens one.
          </p>
          <div className="mt-8">
            <Accordion>
              <AccordionItem title="Sections inside sections" open>
                <p>Some accordions had more accordions inside them, and each level had to work alone.</p>
                <Accordion>
                  <AccordionItem title="An inner section">
                    <p>Closing the outer section leaves this one as you left it.</p>
                  </AccordionItem>
                </Accordion>
              </AccordionItem>
              <AccordionItem title="Content that loads late">
                <p>Some sections only loaded their content once they were needed.</p>
              </AccordionItem>
              <AccordionItem title="Mixed state">
                <p>The screens didn’t all keep track of what was open in the same way.</p>
              </AccordionItem>
            </Accordion>
          </div>
        </Part>

        <Part title="Checking every screen">
          <p>
            Checking that many screens by hand is slow, and it’s easy to miss something. I automated
            it with a skill for an AI agent. The agent compares each migrated screen with the
            original, then adds before-and-after screenshots to the pull request.
          </p>
        </Part>

        <Part title="Keeping it to one">
          <p>
            I wrote an ESLint rule that flags one-off accordions. It started as a warning. A teammate
            later made it an error, so a new one now fails CI.
          </p>
          <p>
            I also wrote the team’s frontend standards for using the design system, accessibility and
            reduced motion.
          </p>
        </Part>

        <p className="mt-16">
          <Link className="link" href="/#interfaces">Back to my other work</Link>
        </p>
      </main>
    </div>
  );
}
