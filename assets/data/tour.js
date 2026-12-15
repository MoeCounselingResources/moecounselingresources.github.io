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
  buttonHint: "A short, step-by-step guide to this page",
  dialogLabel: "Page tour",
  next: "Next",
  back: "Back",
  done: "Done",
  close: "Close tour",
  stepOf: "Step {n} of {total}",
  welcome: "You are on: {title}.",
  onThisPage: "On this page",
  onThisPageText: "The main sections are: {list}.",
  policyTitle: "Policies",
  policyText: "Links to the privacy, accessibility, and terms pages are at the bottom of every page.",
  policySelector: ".footer-links",
  endTitle: "That's the tour",
  endText: "You can take this tour again on any page with the Take a tour button under the page title.",

  // What each type of page is for (shown on the first step, after the page's own description).
  intro: {
    landing: "This is the home page. From here you can open School Counseling or College Counseling, see upcoming events, and meet the counseling team.",
    hub: "This page is a starting point. Each box opens a page on one topic, and the class buttons take you to the page for your grade.",
    grade: "This page is built for one graduating class. Use the menu to move between its sections.",
    topic: "This page collects resources on one topic. Use the menu or the section titles to move around.",
    tool: "This is an interactive tool. Follow the steps on the page; what you type is saved only on this device."
  },

  steps: {
    common: [
      { selector: ".site-brand .wordmark", title: "Home", text: "Select Moeller Counseling at any time to go back to the home page." },
      { selector: ".hub-links", title: "School Counseling and College Counseling", text: "Switch between the two parts of the site here. School Counseling is about school life and academics. College Counseling is about planning for college and what comes after." },
      { selector: ".year-tabs", title: "Your class", text: "Choose Freshman, Sophomore, Junior, or Senior to open the page for your class." }
    ],
    landing: [
      { selector: "#updates-box", title: "Upcoming events", text: "Events and college rep visits coming up. Use the arrows or the dots to move through them." },
      { selector: ".class-row", title: "Class pages", text: "Open the page for your class." },
      { selector: ".panel", title: "Two parts of the site", text: "School Counseling and College Counseling each have their own page with topics, tools, and resources." },
      { selector: "#counselor-grid", title: "Your counseling team", text: "Meet the team. Each counselor card shows who to contact." }
    ],
    hub: [
      { selector: ".dash-grid, #dashboard", title: "Topics", text: "Each box opens a page on one topic. Select a box to open it." },
      { selector: ".class-row", title: "Class pages", text: "These buttons open the page for each class." },
      { selector: "#updates-box", title: "Upcoming events", text: "Events and college rep visits coming up." },
      { selector: "#counselor-grid", title: "Your counseling team", text: "Meet the team. Each counselor card shows who to contact." }
    ],
    grade: [
      { selector: "[role=tablist]", title: "Two views", text: "Switch between the College Counseling and School and Academics views of this class page." },
      { selector: "#index-nav", title: "Section menu", text: "Pick a section to read it. On a phone, the menu is at the top of the page." },
      { selector: ".index-content", title: "The section", text: "The section you picked shows here. Checklists can be ticked off, and the tick marks stay on this device." },
      { selector: ".resource-card", title: "Resource cards", text: "Each card is a resource. Buttons open another page on this site, or a different website in a new tab." },
      { selector: "#updates-box", title: "Upcoming events", text: "Events and college rep visits coming up." },
      { selector: "#counselor-grid", title: "Your counseling team", text: "Meet the team and see who to contact." }
    ],
    topic: [
      { selector: ".back-link", title: "Back link", text: "Use this link to go back to the page you came from." },
      { selector: "#index-nav", title: "Section menu", text: "Pick a section to read it. On a phone, the menu is at the top of the page." },
      { selector: ".section-head-row", title: "Section titles", text: "On pages with stacked sections, select a title to close or open that section." },
      { selector: ".resource-card", title: "Resource cards", text: "Each card is a resource. Buttons open another page on this site, or a different website in a new tab." },
      { selector: "table", title: "Tables", text: "Tables compare options side by side. On a narrow screen, scroll sideways inside the table." }
    ],
    tool: [
      { selector: ".back-link", title: "Back link", text: "Use this link to go back to the page you came from." },
      { selector: "[role=tablist]", title: "Tabs", text: "Use the tabs to move between parts of this tool." },
      { selector: ".tool-wrap, .calc, #htl-root, #sd-root", title: "The tool", text: "Work through it from the top. What you type stays on this device, and most tools have a button to clear it." }
    ]
  }
};
