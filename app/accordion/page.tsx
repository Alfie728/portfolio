import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Code,
  DraftDemo,
  HeaderActionDemo,
  LoadOnOpenDemo,
  OverflowDemo,
  SelectAndExpandDemo,
} from "@/components/accordion-demos";
import { Rule } from "@/components/art";

const title = "Moving a web app onto one accordion";
const description =
  "How I found the hand-built accordions in a web app, designed one to replace them, and checked the screens I moved.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
};

const before = `<Item>
  <Header>
    <Trigger>
      <Label>
        <Title />
        <Description />
      </Label>
      <Meta />
    </Trigger>
    <Actions />
  </Header>
  <Content />
</Item>`;

const after = `<Item>
  <Summary headingLevel={3}>
    <TitleStack>
      <Title />
      <Description />
    </TitleStack>
    <Meta />
  </Summary>
  <SummaryActions />
  <Details />
</Item>`;

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14 [&>p+p]:mt-4 [&>figure+p]:mt-8 [&>div+p]:mt-8">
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
          {title}
        </h1>
        <div className="mt-6 mb-12 space-y-4 text-soft">
          <p>
            In July and August 2026 I replaced the hand-built accordions in a recruiting
            marketplace’s web app and Chrome extension with one shared component.
          </p>
          <p>
            They looked alike, but some loaded data when opened, some had buttons in the header, and
            some held half-typed settings. The hard part was finding one API that suited them all.
            Coding agents did most of the searching, editing and screenshots. I designed the API,
            decided what each screen had to keep doing, and reviewed the results.
          </p>
        </div>
        <Rule />

        <Part title="Finding them">
          <p>
            I had an agent search the codebase and turn what it found into a table. It had 48 rows.
            17 of the accordions, in 12 files, used the browser’s own details element. Most of the
            rest were a button, a piece of state and an arrow. For each row we wrote down how it
            opened, what it looked like, what had to keep working and what could break.
          </p>
          <p>
            A rotating arrow wasn’t enough to get on the list. I asked what the control was mainly
            for. If it was there to show or hide a titled section, it counted, even if there was only
            one. We left out radio buttons that reveal extra fields, because that’s choosing an
            option. Expandable table rows stayed with their table. JSON trees, menus, sidebar groups
            and “show more” links stayed as they were too.
          </p>
          <p>
            The hardest ones to call had buttons in the header or other components nested inside.
            The hardest ones to call had buttons in the header or other components nested inside.
            The list wasn’t a full count, either. Some rows covered several accordions, and at least
            six files I ended up moving weren’t on it. By the end I’d moved more than 60.
          </p>
        </Part>

        <Part title="The awkward ones">
          <p>
            In the extension’s side panel, the header was one big button with smaller buttons inside
            it. Each small button had to stop its click from reaching the header. Here’s what happens
            when someone forgets. I made all the examples on this page from scratch, with invented
            content.
          </p>
          <HeaderActionDemo />
          <p>
            One list of people did two jobs. Pressing a row marked that person as a favourite, and an
            arrow inside the same button opened their candidates. I split it into two buttons that
            sit next to each other, so each has its own name and its own place in the tab order.
          </p>
          <SelectAndExpandDemo />
          <p>
            The report history was an accordion of accordions, and the outer one didn’t request
            anything until it was opened. That meant its open state had to stay with the screen,
            where the request could see it. Each report inside kept track of itself.
          </p>
          <LoadOnOpenDemo />
          <p>
            An email settings panel had a daily limit you could type and then close the panel on. The
            shared component removes closed content from the page, which would lose the number if it
            lived in there. It was kept one level up, so it survived, and I added a test that types
            37, closes the panel and opens it again. Five panels do stay on the page while closed,
            including an AI assistant’s reasoning, which is still streaming in.
          </p>
          <DraftDemo />
        </Part>

        <Part title="The API">
          <p>
            A teammate started the shared component, then was pulled onto other work. I took over
            their branch. The draft there was a single component built on the details element, with
            props for a title and a subtitle. I rebuilt it on Radix, in separate parts, because the
            headers I had to support held prices, badges and menus, and each would have needed
            another prop. Radix also handled single-open lists and letting a screen control what’s
            open.
          </p>
          <p>
            That version came in three looks: inline, for a small toggle inside something else;
            divided, for rows in a list; and card. I made them three components instead of one with a
            variant prop, so the name in the code tells you which one you’re looking at.
          </p>
          <p>
            It merged, and the next day I changed the API. It felt too complicated. To make one
            header you had to put a label in a trigger in a header, and remember that the actions
            went in the header but outside the trigger.
          </p>
          <p>
            I looked at how some popular component libraries name their parts, and took Summary and
            Details from MUI. They made the most sense for our screens: one is what you can always
            see, and the other is what opens.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Code label="First version">{before}</Code>
            <Code label="A day later">{after}</Code>
          </div>
          <p>
            Summary now makes the heading and the button itself, and you tell it the heading level.
            Actions were already outside the button. Now they sit directly in the item, so there’s
            one less layer to get wrong. What you give up is the space between the heading and the
            button: you can’t put anything there any more.
          </p>
          <p>
            I moved a few simpler screens first, then the report history and the favourites list, then
            the extension. I wanted the difficult ones to break the API before I had moved everything
            else. They did show that the arrow was misaligned when a header ran to several lines,
            which I fixed in the component.
          </p>
          <p>
            There was also an unstyled version, for anything the three looks didn’t suit. By the end
            only its own test used it, so I deleted it.
          </p>
          <p>
            I left the select-and-expand rows unfinished. My plan said to extend the API if they kept
            needing the same workaround, and three files of an internal tracker ended up with the
            same CSS override. I noticed, and shipped it that way. In December a teammate added an
            option for those rows.
          </p>
        </Part>

        <Part title="Storybook">
          <p>
            There are 10 stories from this work, and most copy a real screen: a list of payments, an
            audit feed, the extension’s side panel with two sections open and two disabled. The
            comment above each one names the screens it stands for. While I was moving screens, the
            agent would find the closest story and start from it without being asked.
          </p>
          <p>
            The guide next to them has a table for choosing between the three looks, and rules for
            things I kept having to decide, such as when a screen should control what’s open and when
            closed content should stay on the page.
          </p>
          <p>
            I also wrote a lint rule that points new hand-built accordions to the shared one. It looks
            for the details element, direct Radix imports and components with Accordion in the name.
            It ignores rotating arrows, because menus and trees have those too. It began as a
            warning. In November a teammate made it an error, after fixing the one thing it had
            wrongly flagged: a hook for the sidebar.
          </p>
          <p>
            A rule only works if people leave it on. I found no comments switching this one off, but
            when I added it there were 79 switching off another rule, the one against restyling
            shared components. Six of those were mine, from fitting the accordion into the
            extension’s side panel. Next I’d try a scheduled agent that scans the codebase for those
            comments and asks the code’s owners to clean them up.
          </p>
        </Part>

        <Part title="Checking the screens">
          <p>
            I moved the screens in nine pull requests over three weeks. For the last two, the agent
            ran the old and new versions side by side on the same database and took screenshots of
            each accordion closed and open in both. It also tried the mouse, Enter
            and Space, and checked that nothing in a closed section could be reached.
          </p>
          <p>
            The round that replaced the details elements covered 19 variants in 76 screenshots. Going
            back over them showed that I’d moved the arrow from the left to the right in four places.
            Three more screens couldn’t be checked that way. One was in the extension, which the
            agent’s browser couldn’t load.
          </p>
          <p>
            The tracker was the last, and the most heavily checked: 52 checks passed, and one error state couldn’t be
            triggered safely. On a narrow window, the first screenshots showed the whole page
            scrolling sideways. Each row had a title hidden for screen readers. It was positioned
            absolutely, at the far end of a wide table, so the table’s own scroll area didn’t contain
            it and the page stretched to reach it. The button already had a name, so I removed the
            title.
          </p>
          <OverflowDemo />
          <p>
            No regressions were reported after the screens shipped. The ones I’ve described here were
            caught before merging.
          </p>
        </Part>

        <Part title="What I’d do differently">
          <p>
            The hardest part was the API: finding one shape that fitted all of those one-off
            behaviours. But the thing I’d change is the checking. Until the last round was merged,
            the method lived in the agent’s memory and in handoff notes. I turned it into a reusable
            skill the day after, when there was nothing left to move. I’d write it before the first
            screen next time, because it would have made every round faster.
          </p>
        </Part>

        <p className="mt-16">
          <Link className="link" href="/#interfaces">Back to my other work</Link>
        </p>
      </main>
    </div>
  );
}
