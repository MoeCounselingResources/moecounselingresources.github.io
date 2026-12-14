/* =========================================================================
   WEEKLY GAME PLAN — every word of the Weekly Game Plan card on How to Learn, Module 10 (Planning and organization).
   (Logic: assets/js/htl-gameplan.js. Look: assets/css/how-to-learn.css, the .htl-gp-* rules.)
   This tool MOVED here from Self-Discovery. Its wording below is the same as it was there.

   !! SAVED ANSWERS !! The plan is saved in the student's own browser under the SAME key and shape Self-Discovery
   always used ("moeller-self-discovery-v1", answers.weekplan = {week:{rows:[{locked, study, down} x 7]}, film, change}),
   so plans students already wrote in Self-Discovery show up here. Do not change the key or the ids.
   TO EDIT WORDING: change the text between the quotation marks. Keep the quotation marks, commas and braces.
   ========================================================================= */
const HTL_GAMEPLAN = {
  storeKey: "moeller-self-discovery-v1",
  exerciseId: "weekplan",
  title: "Weekly Game Plan",
  minutes: "15–20 min",
  why: "A good plan isn't packed. It has room for work, for rest, and for the stuff that gets squeezed out. Sketch your week, then watch the film on last week.",
  tableLabel: "My week",
  tableHint: "Locked in: things that happen no matter what (class, practice, work). Study block: when you'll work. Downtime: when you'll recharge.",
  columns: [
    { key: "day", label: "Day" },
    { key: "locked", label: "Locked in" },
    { key: "study", label: "Study block" },
    { key: "down", label: "Downtime" }
  ],
  rowLabels: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  filmLabel: "Film session: where did time slip away last week?",
  changeLabel: "One change I'll try this week",
  print: "Print my game plan",
  printTitle: "Weekly Game Plan",
  clear: "Clear my game plan",
  clearAsk: "Clear your Weekly Game Plan from this device?",
  clearYes: "Yes, clear it",
  clearNo: "Keep it",
  cleared: "Your game plan was cleared.",
  saved: "Saved on this device.",
  blocked: "This browser is blocking saving, so your work will be lost when you close this page.",
  privacy: "Your game plan is saved only in this browser on this device, and it is the same plan you may have started in Self-Discovery. Nothing is sent anywhere. Please don't type private information like passwords, phone numbers or home addresses."
};
