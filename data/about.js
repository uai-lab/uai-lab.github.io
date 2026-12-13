/*
  ABOUT PAGE (about.html)
  Mission, history timeline, Lab life photos, funders, affiliations, and community partners.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Empty text ("") or empty lists ([]) are simply hidden on the site. Fill them in when you can.
  - Gallery photos go in assets/img/ and each needs an alt description of what it shows.
*/

window.LAB = window.LAB || {};

LAB.about = {
  lede: "The U&AI Lab is a CFI-JELF-funded research lab in the Faculty of Arts at the University of Waterloo, founded in 2023 by [Dr. Lai-Tze Fan](person.html?id=lai-tze-fan).",
  mission: [
    "AI shapes how people work, learn, and are seen, often in ways its users cannot see. The U&AI Lab identifies those unseen social implications, including through the gender norms built into AI assistants, the racial bias in facial recognition datasets, and the environmental and labour costs of AI hardware.",
    "We pair technical methods (literature reviews of auditing research, API analysis, and data and machine learning concepts) with social sciences and humanities methods such as ethnographic research, critical discourse analysis, and semiotic analysis. None alone tells the full story.",
    "We also make things. Our research-creation projects include interactive games, VR installations, school workshops, and open educational resources, built and tested with the people they are for."
  ],
  history: [
    { year: "2022", text: "Dr. Fan is appointed as the SSHRC Tier II Canada Research Chair (CRC) in Technology and Social Change, endowed by the Government of Canada." },
    { year: "2023", text: "The U&AI Lab opens at the University of Waterloo (UW) with funding from the Canada Foundation for Innovation’s John R. Evans Leaders Fund, in association with Dr. Fan’s CRC." },
    { year: "2024", text: "Dr. Fan is selected as a delegate for the Canadian Science Policy Centre’s Science Meets Parliament program and for the International Science Council’s Global Roster of Experts." },
    { year: "2025", text: "Dr. Fan becomes Co-Director of the TRuST Scholarly Network with Nobel Laureate Donna Strickland. Dr. Fan joins UW’s Arts AI Task Force. The U&AI Lab partners with UW Engineering’s SEMI Lab for its [Case Study 2](research.html#theme-data) on facial recognition, and Dr. Fan partners with the Future of Work Institute and Google as a Co-PI and co-lead of its Ethics, Equity, and Responsibility stream." },
    { year: "2026", text: "Dr. Fan receives internal UW funding to launch “TRuST and Innovation” through the TRuST Network, part of the Lab’s [Case Study 4](research.html#theme-literacy)." }
  ],
  gallery: [],
  funders: [
    { name: "Canada Foundation for Innovation, John R. Evans Leaders Fund (CFI-JELF)", detail: "Lab infrastructure", url: "https://www.innovation.ca" },
    { name: "Canada Research Chairs Program", detail: "", url: "https://www.chairs-chaires.gc.ca" },
    { name: "Social Sciences and Humanities Research Council (SSHRC)", detail: "", url: "https://www.sshrc-crsh.gc.ca" }
  ],
  affiliations: [
    { name: "Faculty of Arts, University of Waterloo", url: "https://uwaterloo.ca/arts/" },
    { name: "School of Social, Political and Historical Research", url: "https://uwaterloo.ca/school-social-political-historical-research/" },
    { name: "School of Critical and Creative Humanities", url: "https://uwaterloo.ca/school-critical-creative-humanities/" },
    { name: "Waterloo.AI Institute", url: "https://uwaterloo.ca/artificial-intelligence-institute/" },
    { name: "Games Institute", url: "https://uwaterloo.ca/games-institute/" },
    { name: "Critical Media Lab", url: "https://criticalmedia.uwaterloo.ca/crimelab/" },
    { name: "TRuST Network", url: "https://uwaterloo.ca/trust-research-undertaken-science-technology-scholarly-network/" }
  ],
  partners: [
    { name: "Royal Canadian Institute for Science", description: "Collaborates with the Lab on public engagement.", url: "https://www.rciscience.ca/" },
    { name: "Sunnyside Middle School, Kitchener", description: "Hosted the Lab’s 2024 workshops on creative and critical prompt engineering with 250 students.", url: "" },
    { name: "Communitech", description: "Hosts Dr. Fan’s ethics workshops for co-op students integrating AI into company workflows, through its [AI@Work program](https://www.communitech.ca/programs/ai-at-work/).", url: "https://www.communitech.ca/" }
  ]
};
