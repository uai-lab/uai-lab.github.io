/*
  RESOURCES (resources.html)
  Tools, methods, and teaching materials from the Lab.
  Entries with hidden: true are drafts: kept here but not shown on the site. Hidden now: Youth AI literacy toolkit and PRRISM.
  (Media coverage is listed in outputs.js; community partners are in about.js.)

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Empty text ("") or empty lists ([]) are simply hidden on the site. Fill them in when you can.
*/

window.LAB = window.LAB || {};

LAB.resources = {
  tools: [
    { title: "PRRISM", hidden: true /* HIDDEN while a grant is under review */, type: "Research tool", description: "A bilingual RAG research tool synthesizing ethical benchmarks and frameworks for institutional AI.", url: "", license: "" },
    { title: "Critical discourse analysis template", type: "Method", description: "A reusable template for examining how facial recognition companies represent their own ethical data practices.", url: "", license: "" }
  ],
  teaching: [
    { title: "Teaching resources for creative digital models", type: "Repository", description: "A repository of teaching resources, forthcoming in the open-access collection *EnTwine* (November 2026).", url: "", license: "" },
    { title: "Youth AI literacy toolkit", hidden: true /* DRAFT: delete to publish */, type: "Toolkit (early development)", description: "A free, bilingual toolkit for reading AI-synthesized images critically.", url: "", license: "" }
  ]
};
