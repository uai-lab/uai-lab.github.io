/*
  HOME PAGE AND SITE-WIDE SETTINGS
  The homepage headline (tagline) and intro paragraph, plus the lab name, email, land
  acknowledgement, license and footer details shown on every page. The "Current work" and
  news on the home page come from research.js and news.js.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Empty text ("") or empty lists ([]) are simply hidden on the site. Fill them in when you can.
  - In the tagline, wrap a word in *asterisks* to show it in italics.
  - Update lastUpdated whenever you change any content file.
*/

window.LAB = window.LAB || {};

LAB.site = {
  name: "U&AI Lab",
  tagline: "The social side of AI, made *visible*.",
  intro: "The U&AI Lab (pronounced “you and AI”) at the University of Waterloo uncovers the bias and harm built into AI software, data, and hardware, and turns that research into games, workshops, and tools.",
  disciplines: ["Media studies", "Science and technology studies", "Critical AI studies", "Interactive storytelling", "Critical design", "Research-creation"],
  faculty: "Faculty of Arts",
  university: "University of Waterloo",
  universityUrl: "https://uwaterloo.ca",
  email: "",
  landAcknowledgement: "",
  lastUpdated: "2026-12-10",
  copyrightHolder: "U&AI Lab",
  contentLicense: { name: "", url: "" },
  accessNote: "",
  privacyNote: "This site does not use cookies, tracking, or analytics."
};
