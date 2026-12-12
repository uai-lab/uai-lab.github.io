/*
  PEOPLE (people.html and each person’s page)
  Current members, collaborators, and past members. Only list people who have agreed to appear on the site.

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
  group is one of: "Director and Founder", "Faculty Affiliates", "Postdoctoral Fellows", "PhD Students",
  "Master’s Students", "Undergraduate Students", "Staff", "Visiting Scholars", "Collaborators".
  Groups with nobody in them are hidden on the page.
  status is "current" or "alumni". People with status "alumni" are listed under “Past members”,
  in the order they appear in this file. For past members, "now" says where they went next.
*/
LAB.people = [
  {
    id: "lai-tze-fan", name: "Dr. Lai-Tze Fan", pronouns: "", status: "current",
    group: "Director and Founder", title: "Director and Founder; Canada Research Chair (SSHRC Tier 2); Associate Professor, School of Social, Political and Historical Research and School of Critical and Creative Humanities", years: "2023–present",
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
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow and Lab Manager", years: "",
    bio: "Jin Sol Kim studies the discourse and rhetoric of racial profiling in facial recognition systems’ design and dataset labelling. Her PhD in English examined normative whiteness in digital photography.",
    interests: ["Facial recognition", "Digital photography", "Critical discourse analysis"],
    links: [], photo: ""
  },
  {
    id: "kiera-obbard", name: "Dr. Kiera Obbard", pronouns: "", status: "current",
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow", years: "2025–present",
    bio: "", interests: [], links: [], photo: ""
  },
  {
    id: "ambreesh-parthasarathy", name: "Ambreesh Parthasarathy", pronouns: "", status: "current",
    group: "Master’s Students", title: "Master’s Student, Electrical and Computer Engineering", years: "2025–present",
    bio: "", interests: [], links: [], photo: ""
  },
  {
    id: "caroline-huang", name: "Caroline Huang", pronouns: "", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "",
    bio: "", interests: [], links: [], photo: ""
  },
  {
    id: "alisha-anat", name: "Alisha Anat", pronouns: "", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "",
    bio: "", interests: [], links: [], photo: ""
  },
  {
    id: "haotian-mo", name: "Haotian Mo", pronouns: "", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "",
    bio: "", interests: [], links: [], photo: ""
  },
  {
    id: "deacon-sham", name: "Deacon Sham", pronouns: "", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "",
    bio: "", interests: [], links: [], photo: ""
  },

  /* Past members, listed in this order on the page */
  {
    id: "karmvir-padda", name: "Dr. Karmvir Padda", pronouns: "", status: "alumni",
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow", years: "2025–2026",
    now: "",
    bio: "",
    interests: [], links: [], photo: ""
  },
  {
    id: "michael-iantorno", name: "Dr. Michael Iantorno", pronouns: "", status: "alumni",
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow", years: "2025–2026",
    now: "",
    bio: "",
    interests: [], links: [], photo: ""
  },
  {
    id: "paula-nunez-de-villavicencio", name: "Dr. Paula Nuñez de Villavicencio", pronouns: "", status: "alumni",
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow", years: "2024–2026",
    now: "",
    bio: "",
    interests: [], links: [], photo: ""
  },
  {
    id: "cynthia-zhang", name: "Cynthia Zhang", pronouns: "", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2025–2026",
    now: "",
    bio: "",
    interests: [], links: [], photo: ""
  },
  {
    id: "chloe-nguyen", name: "Chloe Nguyen", pronouns: "", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2024–2025",
    now: "",
    bio: "",
    interests: [], links: [], photo: ""
  },
  {
    id: "amanda-yu", name: "Amanda Yu", pronouns: "", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant, Systems Design Engineering", years: "2023–2025",
    now: "",
    bio: "Amanda Yu clarified the technical language, data, and machine learning methods behind facial recognition systems for the Lab’s research on racial bias in government reporting on facial recognition.",
    interests: [], links: [], photo: ""
  },
  {
    id: "tatum-weicker", name: "Tatum Weicker", pronouns: "", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2023–2024",
    now: "",
    bio: "",
    interests: [], links: [], photo: ""
  },
  {
    id: "cecilia-martin", name: "Cecilia Martin", pronouns: "", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2022–2024",
    now: "",
    bio: "",
    interests: [], links: [], photo: ""
  }
];
