export const links = {
  email: "zegro728@gmail.com",
  github: "https://github.com/Alfie728",
  linkedin: "https://www.linkedin.com/in/alfie-chen-959076267/",
  resume: "/alfie-chen-resume.pdf",
};

export type Work = {
  id: string;
  title: string;
  /** Short name for the page outline. */
  short: string;
  body: string;
  links?: { label: string; href: string }[];
};

export const agents: Work[] = [
  {
    id: "booking",
    short: "Booking by SMS",
    title: "Booking appointments by text message",
    body: "An SMS agent that books real appointments for patients, inside a care assistant for a healthcare service with 5,000 of them. I added a guardrail that passes the conversation to a nurse when someone seems confused or frustrated, and evals that helped me fix how it handled vague requests.",
  },
  {
    id: "operations",
    short: "Operations agent",
    title: "An operations agent, used through Claude",
    body: "An internal MCP server for a recruiting marketplace’s operations team. It asks for confirmation before it writes anything. Usage grew sevenfold in six weeks, to more than 2,500 requests a week.",
  },
  {
    id: "in-chat",
    short: "Hiring in chat",
    title: "Hiring decisions inside ChatGPT and Claude",
    body: "For the same marketplace, I built an integration that lets hiring managers review candidates on interactive cards without leaving the chat. Within a month of launch, managers at 11 companies were making more than 100 decisions a week with it.",
  },
  {
    id: "budgie",
    short: "Budgie",
    title: "Budgie, a personal finance agent",
    body: "My own project, still in progress. So far it imports bank exports and statements and sorts the spending. I test it against 120 invented transactions, including some with instructions planted in them to try to mislead it.",
    links: [{ label: "Budgie code", href: "https://github.com/Alfie728/Budgie" }],
  },
];

export const interfaces: Work[] = [
  {
    id: "accordion",
    short: "Accordion",
    title: "Moving a web app onto one accordion",
    body: "A search of a web app and its Chrome extension listed 48 places with a hand-built accordion. I designed one to replace them, moved the screens over in nine rounds with coding agents, and compared the results with the originals. There were no reported regressions.",
    links: [{ label: "Read how I did it", href: "/accordion" }],
  },
  {
    id: "landing-pages",
    short: "Landing pages",
    title: "Three client landing pages",
    body: "One site’s WebGL hero ran at half the display’s refresh rate. Rendering it at 55% scale with 40% fewer shader steps brought it up to the full 60 or 120 frames a second. These are copies, with the clients’ names, words and pictures replaced by invented ones.",
    links: [
      { label: "Ocean lab (WebGL hero)", href: "/demos/tidelark" },
      { label: "Sports archive", href: "/demos/touchreel" },
      { label: "Work guides", href: "/demos/stepfolio" },
    ],
  },
  {
    id: "career-canvas",
    short: "Career Canvas",
    title: "Career Canvas",
    body: "A drag-and-drop resume builder with a live preview, and export to Markdown and Word.",
    links: [
      { label: "Open Career Canvas", href: "https://careercanvas-mu.vercel.app" },
      { label: "Career Canvas code", href: "https://github.com/Alfie728/Career-Canvas" },
    ],
  },
];

export const experiments = {
  orbit: {
    title: "Orbit loader",
    body: "The ball passes behind the ring as well as in front. When you stop it, it slows down and settles where it started.",
    code: "https://github.com/Alfie728/linear-orbit-loading-animation",
  },
  toc: {
    title: "Table of contents",
    body: "A line that traces the shape of the outline and follows you as you scroll.",
    code: "https://github.com/Alfie728/animated-toc",
  },
  lines: {
    title: "Dashed lines",
    body: "Each line has its own speed, delay and direction. The bright part is a second copy of the line, shown through a moving mask.",
    code: "https://github.com/Alfie728/animated-dashed-lines",
  },
  mask: {
    title: "SVG mask reveals, compared",
    body: "The same scroll effect built with blend modes and with mask-image. Blend modes were faster on large screens. On small ones the two were close, and mask-image is simpler.",
    code: "https://github.com/Alfie728/svg-mask-scroll-with-mix-blend-mode",
  },
};

export type Role = { years: string; role: string; place: string; note?: string };

export const experience: Role[] = [
  {
    years: "2025–now",
    role: "Software Engineer",
    place: "Lyra Technologies",
    note: "Joined as one of the first 25 people. I build AI agents, integrations and design system components for clients.",
  },
  {
    years: "2024",
    role: "Training Program Lead",
    place: "DevSoc, UNSW",
    note: "Ran hands-on frontend workshops for 60 trainees.",
  },
  {
    years: "2022–2023",
    role: "International Sales Manager",
    place: "Guilin Woodpecker Medical Instrument",
    note: "Looked after nine major clients in the Turkish market.",
  },
];

export const education: Role[] = [
  { years: "2024–2026", role: "M.S., Information Technology", place: "UNSW" },
  {
    years: "2018–2022",
    role: "B.E., Electrical Engineering",
    place: "South China University of Technology",
  },
];
