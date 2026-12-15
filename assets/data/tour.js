/* =========================================================================
   SITE TOUR — all the wording for the "Take a tour" guide lives in this file.
   (The logic is assets/js/tour.js and the look is assets/css/tour.css.)

   HOW IT WORKS: every page gets a "Take a tour" button under the page title. The tour walks the visitor through the page,
   one highlighted part at a time. Each page type below ("landing", "hub", "grade", "topic", "tool") has a list of steps.
   A step is { selector, title, text }: "selector" finds the part of the page to highlight. If the page does not have that
   part (or it is hidden on a small screen) the step is skipped, so one list works for many pages.
   The first step (the page's own title and description) and the "On this page" step (its section headings) are built from
   the page itself, so every page gets its own guide without anyone writing it by hand.

   TO EDIT WORDING: change the text between the quotation marks. To use a quotation mark inside text, write \" instead of ".
   ========================================================================= */

const SITE_TOUR = {
  button: "Take a tour",
  buttonHint: "A quick guide to this page",
  dialogLabel: "Page tour",
  next: "Next",
  back: "Back",
  done: "Done",
  close: "Close",
  stepOf: "{n} of {total}",
  welcome: "Quick tour",
  onThisPage: "On this page",
  onThisPageText: "{list}",

  // Shown on the first step. Keep it to one short sentence.
  intro: {
    landing: "Let's look around the home page.",
    hub: "Let's look around this page.",
    grade: "Let's look around your class page.",
    topic: "Let's look around this page.",
    tool: "Let's look at how this works."
  },

  steps: {
    common: [
      { selector: ".hub-links", title: "Two parts", text: "School Counseling and College Counseling." },
      { selector: ".year-tabs", title: "Your class", text: "Tap your grade to see your page." }
    ],
    landing: [
      { selector: "#updates-box", title: "Upcoming events", text: "Use the arrows to see what's coming up." },
      { selector: ".panel", title: "Pick a topic", text: "Open School or College Counseling." },
      { selector: "#counselor-grid", title: "Your counselors", text: "Find your counselor here." }
    ],
    hub: [
      { selector: ".dash-grid, #dashboard", title: "Topics", text: "Tap a box to open it." },
      { selector: "#counselor-grid", title: "Your counselors", text: "Find your counselor here." }
    ],
    grade: [
      { selector: "[role=tablist]", title: "Two views", text: "Switch between college and school help." },
      { selector: "#index-nav", title: "Menu", text: "Pick a section to read." },
      { selector: ".resource-card", title: "Resources", text: "Tap a button to open it." }
    ],
    topic: [
      { selector: "#index-nav", title: "Menu", text: "Pick a section to read." },
      { selector: ".section-head-row", title: "Sections", text: "Tap a title to open or close it." },
      { selector: ".resource-card", title: "Resources", text: "Tap a button to open it." }
    ],
    tool: [
      { selector: "[role=tablist]", title: "Tabs", text: "Tap a tab to switch parts." },
      { selector: ".tool-wrap, .calc, #htl-root, #sd-root", title: "Try it", text: "Start at the top. It saves on your device only." }
    ]
  }
};
