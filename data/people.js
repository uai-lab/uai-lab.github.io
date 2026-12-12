/*
  PEOPLE (people.html and each person’s page)
  Current members, collaborators, and alumni. Only list people who have agreed to appear on the site.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Empty text ("") or empty lists ([]) are simply hidden on the site. Fill them in when you can.
  - "id" values are short labels used in links: lowercase letters and hyphens, no spaces, never repeated.
  - To add a photo, put it in assets/img/ and set photo: "assets/img/filename.jpg".
  - A person gets their own page only when they have a bio.
*/

window.LAB = window.LAB || {};

/*
  group is one of: "Director", "Faculty affiliates", "Postdoctoral fellows", "Graduate students",
  "Undergraduate research assistants", "Staff", "Visiting scholars", "Collaborators".
  status is "current" or "alumni". For alumni, "now" says where they went next.
*/
LAB.people = [
  {
    id: "lai-tze-fan", name: "Dr. Lai-Tze Fan", pronouns: "", status: "current",
    group: "Director", title: "Director; Canada Research Chair (Tier 2); Associate Professor, School of Social, Political and Historical Research and School of Critical and Creative Humanities", years: "2023–present",
    bio: [
      "Lai-Tze Fan is an interdisciplinary researcher who combines media studies, science and technology studies, science communication, interactive storytelling, critical design, and research-creation to understand complex systems of technology and to communicate their benefits and risks.",
      "Her awards include the Canadian Society for Digital Humanities’ Outstanding Early Career Award (2026), Waterloo’s Arts Award for Excellence in Research (2023), the Electronic Literature Organization’s N. Katherine Hayles Award for Criticism (2022), and the Alliance of Digital Humanities Organizations’ Young Scholar Prize (2015).",
      "She is Co-Director of the TRuST Network, an Editor of electronic book review, and co-founder of the digital review."
    ],
    interests: ["Critical AI studies", "Media studies", "Science and technology studies", "Research-creation", "Interactive storytelling"],
    links: [], photo: ""
  },
  {
    id: "jin-sol-kim", name: "Dr. Jin Sol Kim", pronouns: "", status: "current",
    group: "Postdoctoral fellows", title: "Postdoctoral Fellow and Lab Manager", years: "",
    bio: "Jin Sol Kim studies the discourse and rhetoric of racial profiling in facial recognition systems’ design and dataset labelling. Her PhD in English examined normative whiteness in digital photography.",
    interests: ["Facial recognition", "Digital photography", "Critical discourse analysis"],
    links: [], photo: ""
  },
  {
    id: "amanda-yu", name: "Amanda Yu", pronouns: "", status: "alumni",
    group: "Undergraduate research assistants", title: "Undergraduate student, Systems Design Engineering", years: "2023–2024",
    now: "",
    bio: "Amanda Yu clarified the technical language, data, and machine learning methods behind facial recognition systems for the Lab’s research on racial bias in government reporting on facial recognition.",
    interests: [], links: [], photo: ""
  }
];
