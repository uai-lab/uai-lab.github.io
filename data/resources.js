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
  - "year" shows under the type, for example "2026".
  - PDFs live in assets/docs/. A url ending in .pdf opens in a new tab and is marked “PDF”.
*/

window.LAB = window.LAB || {};

LAB.resources = {
  tools: [
    { title: "PRRISM", hidden: true /* HIDDEN while a grant is under review */, type: "Research tool", description: "A bilingual RAG research tool synthesizing ethical benchmarks and frameworks for institutional AI.", url: "", license: "" },
    { title: "Critical discourse analysis template: data privacy and surveillance", type: "Method", year: "2025", description: "By Dr. Kem-Laurin Lubin and Dr. Lai-Tze Fan. A fill-in template for analyzing how a text, such as a company’s website or a government statement, uses persuasive language to justify or challenge privacy, data, and surveillance practices.", url: "assets/docs/lubin-fan-critical-discourse-analysis-template.pdf", license: "" }
  ],
  teaching: [
    { title: "Responsible Consultant-in-Training Notebook", type: "Workbook", year: "2026", description: "By Dr. Lai-Tze Fan and Dr. Jin Sol Kim. A fill-in workbook that guides consultants-in-training through diagnosing a client’s problem, mapping power, making defensible and ethical recommendations, and reflecting on the results.", url: "assets/docs/fan-kim-responsible-consultant-in-training-notebook.pdf", license: "" },
    { title: "*EnTwine: A Critical and Creative Companion to Teaching with Twine*: teaching resources", type: "Repository", year: "2026", description: "Open materials for teaching critical and creative storytelling with the digital storytelling platform Twine, from Dr. Fan’s 2026 edited collection [*EnTwine: A Critical and Creative Companion to Teaching with Twine*](https://www.fulcrum.org/concern/monographs/gh93h2880), co-edited with Emily Christina Murphy.", url: "https://entwine-collection.github.io/EnTwineCollectionResources/", license: "" },
    { title: "Youth AI literacy toolkit", hidden: true /* DRAFT: delete to publish */, type: "Toolkit (early development)", description: "A free, bilingual toolkit for reading AI-synthesized images critically.", url: "", license: "" }
  ]
};
