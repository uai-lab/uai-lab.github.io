/*
  ABOUT PAGE (about.html)
  Mission, history timeline, lab-life photos, funders and affiliations.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Empty text ("") or empty lists ([]) are simply hidden on the site. Fill them in when you can.
  - Gallery photos go in assets/img/ and each needs an alt description of what it shows.
*/

window.LAB = window.LAB || {};

LAB.about = {
  lede: "The U&AI Lab is a CFI-JELF-funded research lab in the Faculty of Arts at the University of Waterloo, founded in 2023 by Dr. Lai-Tze Fan.",
  mission: [
    "AI shapes how people work, learn, and are seen, often in ways its users cannot see. The U&AI Lab identifies those unseen social implications: the gender norms built into AI assistants, the racial bias in facial recognition datasets, and the environmental and labour costs of AI hardware.",
    "We pair technical methods (literature reviews of auditing research, API analysis, and data and machine learning concepts) with humanities methods such as critical discourse analysis and semiotic analysis. Neither alone tells the full story.",
    "We also make things. Our research-creation projects include games, VR installations, school workshops, and open educational resources, built and tested with the people they are for."
  ],
  history: [
    { year: "2023", text: "The U&AI Lab opened with funding from the Canada Foundation for Innovation’s John R. Evans Leaders Fund." },
    { year: "2024", text: "Lab workshops taught 250 middle school students at Sunnyside Middle School in Kitchener to use creative AI critically, leading to a public art exhibition." },
    { year: "2025", text: "Dr. Fan demonstrated the lab’s critical discourse analysis method with engineers and practitioners at the IEEE Technology & Ethics symposium." },
    { year: "2026", text: "The lab compared a manually built retrieval-augmented generation (RAG) system with an agentic AI-built chatbot for research synthesis, shaping the design of PRRISM." }
  ],
  gallery: [],
  funders: [
    { name: "Canada Foundation for Innovation, John R. Evans Leaders Fund (CFI-JELF)", detail: "Lab infrastructure", url: "https://www.innovation.ca" },
    { name: "Canada Research Chairs Program", detail: "", url: "https://www.chairs-chaires.gc.ca" },
    { name: "Social Sciences and Humanities Research Council (SSHRC)", detail: "", url: "https://www.sshrc-crsh.gc.ca" }
  ],
  affiliations: [
    { name: "Faculty of Arts, University of Waterloo", url: "https://uwaterloo.ca/arts/" },
    { name: "School of Social, Historical, and Political Research", url: "" },
    { name: "School of Critical and Creative Humanities", url: "" },
    { name: "Waterloo.AI Institute", url: "" },
    { name: "Games Institute", url: "" },
    { name: "Critical Media Lab", url: "" },
    { name: "TRuST Network", url: "" }
  ]
};
