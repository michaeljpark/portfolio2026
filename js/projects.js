/* ============================================================
   Project data. Edit this file to change the work section.

   title    : project name (card caption and panel heading)
   pitch    : one-line summary under the card
   year     : shown on the right of the caption
   category : comma-separated, each part becomes a pill on the card (first letter
              capitalised, unless the first word is cased already, like iOS)
   poster   : 4:3 thumbnail image (path relative to index.html)
   art      : optional HTML used instead of a poster (see SHERWAY_ART)
   video    : optional 16:9 mp4, a short muted loop: plays on hover, the card opening
              from 4:3 to 16:9 while it does, and while the card is open
   problem  : Problem definition row
   kpi      : exactly three { v: value, l: label }; \n in a label starts a new line
   tldr     : TL;DR row
   href     : case study page ("View case study")
   newTab   : optional, true opens href in a new tab
   ============================================================ */

const BASE = 'https://michaeljpark.github.io/portfolio2026/';

/* CF Sherway: CF monogram on Cadillac Fairview blue, with the project title. */
const SHERWAY_ART =
  '<div class="art" style="background:#006197">' +
  '<img class="art-mark" src="assets/images/cf-mark-white.svg" alt="">' +
  '<span class="art-title">The New Roots</span>' +
  '</div>';

const PROJECTS = [
  {
    title: "Clink", pitch: "Dynamic workspace for small teams", year: "2026",
    category: "Full-stack web app, incubating",
    video: "assets/video/card-clink.mp4", poster: "assets/images/clink.webp",
    problem: "A small team's context is scattered across its tools, and information that can't be reached when it's needed is effectively lost.",
    kpi: [{ v: "3", l: "Team members" }, { v: "30+", l: "User feedback\n(from the feedback loop)" }, { v: "20+", l: "Active users, closed beta" }],
    tldr: "A shared canvas where a small team plans, makes and reviews its work on one board.",
    href: "clink.html"
  },
  {
    title: "OnGen Radio", pitch: "Personalized, curated radio experience driven by AI", year: "2026",
    category: "Thesis project, AI radio",
    video: "assets/video/card-ongen.mp4", poster: "assets/images/ongen-radio.webp",
    problem: "What shapes a person's day is spread across many apps and feeds, and radio, the one medium that works hands-free, still plays the same broadcast to everyone.",
    kpi: [{ v: "147", l: "Field pilot users, 408 sessions" }, { v: "35.6s", l: "Median interaction time" }, { v: "73", l: "SUS score, Pilot 1 (n=17)" }],
    tldr: "An AI radio that plays short shows about a person's own day between their music.",
    href: "ongenoverview.html"
  },
  {
    title: "Finboard", pitch: "Widget-first banking for early-career adults", year: "2026",
    category: "Case study, iOS banking app",
    video: "assets/video/card-finboard.mp4", poster: "assets/images/finboard.webp",
    problem: "Early-career adults can't read their own spending. Bank apps already collect the data, but keep it behind a login, so it never becomes self-understanding.",
    kpi: [{ v: "8", l: "Screens audited, WCAG 2.2 AA" }, { v: "224", l: "Text layers measured for contrast" }, { v: "105", l: "Below 4.5:1 before the redesign" }],
    tldr: "An iOS banking app that shows spending in widgets, readable without opening the app.",
    href: "finboard.html"
  },
  {
    title: "TokenTrust", pitch: "AI transparency and user data governance", year: "2026",
    category: "Service design, team lead",
    video: "assets/video/card-tokentrust.mp4", poster: "assets/images/tokentrust.webp",
    problem: "People have no way to see what their data is worth, where it goes, or who profits from it, and no law requires that its value be returned to them.",
    kpi: [{ v: "81%", l: "Saw a pricing problem in AI (n=28)" }, { v: "86%", l: "Idea acceptance, via Google Form" }, { v: "6", l: "Audit axes across 3 AI services" }],
    tldr: "A platform that puts a value on the data people give AI and pays it back in tokens.",
    href: "tokentrust.html"
  },
  {
    title: "CF Sherway Gardens: The New Roots", pitch: "A public realm for newcomers", year: "2024",
    category: "Client project, Cadillac Fairview",
    video: "", poster: "", art: SHERWAY_ART,
    problem: "Sherway Gardens works for shopping but not for visiting. Its car-first layout gives people no reason to come without a purchase in mind.",
    kpi: [{ v: "7", l: "On-site interviews" }, { v: "13", l: "Mentions of cultural welcome" }, { v: "10", l: "Mentions of shopping in person" }],
    tldr: "A stamp trail of audio stories that gives people a reason to visit the mall beyond shopping.",
    href: BASE + "cf-sherway.html"
  }
];
