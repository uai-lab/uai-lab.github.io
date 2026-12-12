/*
  OUTPUTS (outputs.html)
  Publications and other research outputs. Visitors can filter them by type, year, and project.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Empty text ("") or empty lists ([]) are simply hidden on the site. Fill them in when you can.
  - "projects" lists project ids from research.js, which links the output to those projects.
*/

window.LAB = window.LAB || {};

/*
  type is one of: article, book, chapter, conference, exhibition, performance, creative,
  podcast, edition, dataset, software, report.
  Author names that match a Lab member’s name (without “Dr.”) are linked to their bio automatically.
*/
LAB.outputs = [
  { type: "article", title: "Trust in Science: The Wicked Problem of Trust in Science and the Role of Rhetorical Problem Setting", authors: ["Ashley Rose Mehlenbacher", "Brad Mehlenbacher", "Paula Nuñez de Villavicencio", "Lai-Tze Fan", "Justin Steinburg", "Kari D. Weaver", "Kieran O’Doherty", "Makhan Virdi", "Samantha B. Meyer", "Mary Wells", "Donna Strickland"], year: 2026, venue: "*POROI (Project on the Rhetoric of Inquiry)*, accepted", url: "", projects: [] },
  { type: "creative", title: "Hands in the Stack", authors: ["Lai-Tze Fan"], year: 2026, venue: "VR installation", url: "", projects: ["hands-in-the-stack"] },
  { type: "book", title: "EnTwine", authors: ["Lai-Tze Fan (co-editor)"], year: 2026, venue: "Open-access collection, forthcoming November 2026", url: "", projects: ["ai-assistants"] },
  { type: "article", title: "Reverse Engineering the Gendered Design of Amazon’s Alexa", authors: ["Lai-Tze Fan"], year: 2023, venue: "", url: "", projects: ["ai-assistants"] },
  { type: "chapter", title: "From Screen to Silicon", authors: ["Lai-Tze Fan"], year: 2021, venue: "", url: "", projects: ["hands-in-the-stack"] }
];
