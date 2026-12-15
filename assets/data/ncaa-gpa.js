/* =========================================================================
   NCAA CORE GPA CALCULATOR — all the wording for ncaa-gpa.html lives in this file.
   (The logic is assets/js/ncaa-gpa.js and the look is assets/css/ncaa-gpa.css.)
   Courses come from assets/data/course-catalog.js (the same list the Course Planner uses).
   The disclaimer comes from the "ncaa" entry in assets/data/course-rules.js, so it matches the NCAA page.

   TO EDIT WORDING: change the text between the quotation marks. To use a quotation mark inside text, write \" instead of ".

   BLOCKS are the worksheet's course groups. For each one:
     id, title, min (the minimum units), note (small text under the title), depts (which departments of the course list
     can be added to it; these are the "dept" values in course-catalog.js).
   GRADE POINTS: A 4, B 3, C 2, D 1, F 0 (the "Points" column of the worksheet).
   ========================================================================= */

const NCAA_GPA = {
  title: "NCAA Core GPA Calculator",
  intro: "Pick your courses and enter your final grades. The calculator fills in the points and quality points for you and adds up your core GPA, the same way the worksheet does.",
  back: { text: "← Back to NCAA Athletes", href: "ncaa.html" },

  // Same key the Course Planner saves its plan under. Do not change it, or "Fill from my Course Planner" stops working.
  plannerKey: "moeller-ex-course-plan",
  storeKey: "moeller-ex-ncaa-core-gpa",

  scale: [
    { grade: "A", points: 4 }, { grade: "B", points: 3 }, { grade: "C", points: 2 }, { grade: "D", points: 1 }, { grade: "F", points: 0 }
  ],
  unitChoices: [0.25, 0.5, 1, 1.5],

  blocks: [
    { id: "english", title: "English", min: 4, note: "Minimum 4 units", depts: ["English"] },
    { id: "math", title: "Math", min: 3, note: "Minimum 3 units, including Algebra and a higher level math class", depts: ["Mathematics"] },
    { id: "science", title: "Natural and Physical Science", min: 2, note: "Minimum 2 units, including one lab course if available", depts: ["Science"] },
    { id: "addcore", title: "Additional core course in English, Math, or Science", min: 1, note: "Minimum 1 unit", depts: ["English", "Mathematics", "Science"] },
    { id: "social", title: "Social Science", min: 2, note: "Minimum 2 units", depts: ["Social Studies"] },
    { id: "addacad", title: "Additional academic courses", min: 4, note: "Minimum 4 units from any of the areas above or additional core courses", depts: ["English", "Mathematics", "Science", "Social Studies", "World Languages", "Religion"] }
  ],

  // Reference numbers from the Curriculum Guide (p.8), shown next to the result. They are information, not a decision.
  guideMin: { text: "Minimum core GPA in the Curriculum Guide: 2.3 for Division I, 2.2 for Division II.", total: 16 },

  text: {
    totalCore: "Core GPA",
    unitsLabel: "Core units (minimum {total})",
    qualityPoints: "Quality points",
    blockUnits: "{n} of {min} units",
    gradeFirst: "Add a grade to count a course.",
    empty: "No courses yet. Add one below, or fill from your Course Planner.",
    addPlaceholder: "Add a course…",
    other: "Other course (type its name)…",
    otherName: "Course name",
    otherLabel: "Name of the course",
    course: "Course",
    grade: "Grade",
    points: "Points",
    units: "Units",
    quality: "Quality points",
    choose: "Choose",
    remove: "Remove {course}",
    fill: "Fill from my Course Planner",
    filled: "Added {n} courses from your Course Planner. Now enter your grades.",
    filledNone: "Nothing new to add. Your Course Planner has no more core courses.",
    noPlan: "No saved Course Planner plan was found on this device. Open the Course Planner and add your courses first.",
    skipped: "{n} courses were not added because they are not English, math, science, social studies, or language courses.",
    print: "Print",
    clear: "Clear everything",
    confirmClear: "Clear all of your courses and grades on this device? This can't be undone.",
    saved: "Saved on this device.",
    blocked: "Saving is blocked in this browser, so your entries will disappear when you leave. You can still print.",
    ncaaApproved: "NCAA-approved per the Curriculum Guide",
    listNote: "Only courses on Moeller's NCAA-approved list count toward your NCAA core GPA.",
    listLink: "Open Moeller's list of NCAA-approved courses",
    sheetLink: "Download the blank worksheet"
  }
};
