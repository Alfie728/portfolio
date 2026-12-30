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

        <Part title="Sixty versions of one idea">
          <p>
            People had built their own accordions whenever they needed one, so each had its own
            styles, its own API and its own behaviour. Some were a button that tracked whether it was
            open. Some used the browser’s built-in element. One part of the product had a component of
            its own. Even the arrows disagreed: some pointed down and turned up, others pointed right
            and turned down.
          </p>
          <p>Every fix or change to the design had to be made again in each one.</p>
        </Part>

        <Part title="One component">
          <p>
            A teammate built the first shared version. As I moved the first screens onto it, I renamed
            and rearranged its parts, so that every accordion has a summary you click, details that
            open, and a separate place for buttons that shouldn’t open anything.
          </p>
          <p>
            Once everything had moved, I cut it down to three looks: inline, divided and card. There
            is no unstyled version to build a fourth from.
          </p>
          <p>
            This is a small one I made for this page. It isn’t the client’s code. It works with a
            keyboard too: Tab moves between the headings, and Enter or Space opens one.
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
                <p>Some sections only loaded their content once they were opened.</p>
              </AccordionItem>
              <AccordionItem title="Rows that do two things">
                <p>
                  In some lists you could also select, drag or delete a row. Those actions had to stay
                  separate from opening it.
                </p>
              </AccordionItem>
            </Accordion>
          </div>
        </Part>

        <Part title="Moving the screens">
          <p>
            I moved the screens in nine pull requests over three weeks, one area of the product at a
            time. The look could change slightly. What was open by default, what loaded when, and what
            each button did had to stay the same.
          </p>
          <p>
            Checking that by hand is slow, so I automated it with a skill for an AI agent. It compares
            each migrated screen with the original and adds before-and-after screenshots to the pull
            request. One round covered 19 accordions in 76 screenshots. Checking that round also
            showed I’d moved the arrow to the wrong side in four places, which I fixed.
          </p>
        </Part>

        <Part title="Keeping it to one">
          <p>
            I wrote an ESLint rule that flags new one-off accordions and points people to the shared
            one. It started as a warning. A teammate later made it an error, so a new one now fails CI.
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
