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
  - caseStudy names the Lab case study the person works on. It shows on their page once filled in.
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
    bio: [
      "Jin Sol Kim is a Postdoctoral Fellow and the Lab Manager of the U&AI Lab, where she leads the Lab’s research on responsible facial recognition AI. She studies the discourse and rhetoric of racial profiling in the design and dataset labelling of facial recognition systems.",
      "Her PhD in English Language and Literature at the University of Waterloo (2025) examined normative whiteness in digital photography. She is a member of the Faculty of Arts AI Taskforce."
    ],
    caseStudy: "",
    interests: ["Facial recognition", "Critical race theory", "Digital photography", "Critical discourse analysis", "Science and technology studies"],
    links: [], photo: ""
  },
  {
    id: "kiera-obbard", name: "Dr. Kiera Obbard", pronouns: "", status: "current",
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow", years: "2025–present",
    bio: [
      "Kiera Obbard is a SSHRC Postdoctoral Fellow in the U&AI Lab. She studies the feminization of women’s writing, cultural labour, and publishing technologies, drawing on feminist media and literary studies, science and technology studies, and digital humanities.",
      "She holds a PhD in Literary Studies from the University of Guelph, where her research brought together contemporary Canadian poetry, social media, and digital humanities. She is also a poet."
    ],
    caseStudy: "",
    interests: ["Feminist media studies", "Women’s writing", "Publishing technologies", "Digital humanities", "Contemporary Canadian poetry"], links: [], photo: ""
  },
  {
    id: "ambreesh-parthasarathy", name: "Ambreesh Parthasarathy", pronouns: "", status: "current",
    group: "Master’s Students", title: "Master’s Student, Electrical and Computer Engineering", years: "2025–present",
    bio: "Ambreesh Parthasarathy is a Master’s student in Electrical and Computer Engineering at the University of Waterloo and began a Master’s thesis in the U&AI Lab in 2025.",
    caseStudy: "",
    interests: [], links: [], photo: ""
  },
  {
    id: "caroline-huang", name: "Caroline Huang", pronouns: "", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "",
    bio: [
      "Caroline Huang is an Undergraduate Research Assistant in the U&AI Lab. Caroline co-developed *Hands in the Stack*, the Lab’s VR game about AI’s hardware supply chain, and contributed to PRRISM, the Lab’s research tool for AI policy.",
      "In 2026, Caroline demonstrated *Hands in the Stack* and co-presented research on PRRISM at the Society for Social Studies of Science (4S) in Toronto."
    ],
    caseStudy: "",
    interests: ["Virtual reality", "AI hardware and supply chains", "Research tools for AI policy"], links: [], photo: ""
  },
  {
    id: "alisha-anat", name: "Alisha Anat", pronouns: "", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "",
    bio: [
      "Alisha Anat is an Undergraduate Research Assistant in the U&AI Lab who co-develops PRRISM, a retrieval-augmented generation (RAG) tool that synthesizes research and policy on facial recognition systems.",
      "In 2026, Alisha co-presented “From RAGs to Informational Riches” at the Society for Social Studies of Science (4S) in Toronto."
    ],
    caseStudy: "",
    interests: ["Retrieval-augmented generation", "AI policy", "Facial recognition"], links: [], photo: ""
  },
  {
    id: "haotian-mo", name: "Haotian Mo", pronouns: "", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "",
    bio: "Haotian Mo is an Undergraduate Research Assistant in the U&AI Lab. Haotian co-developed *Hands in the Stack*, the Lab’s VR game about AI’s hardware supply chain, and demonstrated it at the Society for Social Studies of Science (4S) in Toronto in 2026.",
    caseStudy: "",
    interests: ["Virtual reality", "Game development", "AI hardware and supply chains"], links: [], photo: ""
  },
  {
    id: "deacon-sham", name: "Deacon Sham", pronouns: "", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "",
    bio: "Deacon Sham is an Undergraduate Research Assistant in the U&AI Lab. In 2026, Deacon co-presented “From RAGs to Informational Riches,” on using a context-based large language model to inform policymaking for facial recognition systems, at the Society for Social Studies of Science (4S) in Toronto.",
    caseStudy: "",
    interests: ["Large language models", "AI policy", "Facial recognition"], links: [], photo: ""
  },

  /* Past members, listed in this order on the page */
  {
    id: "karmvir-padda", name: "Dr. Karmvir Padda", pronouns: "", status: "alumni",
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow", years: "2025–2026",
    now: "",
    bio: "As a Postdoctoral Fellow in the U&AI Lab, Karmvir Padda studied platform governance and gendered misinformation at the Digital Policy Hub of the Centre for International Governance Innovation (CIGI).",
    caseStudy: "",
    interests: ["Platform governance", "Gendered misinformation", "Digital policy"], links: [], photo: ""
  },
  {
    id: "michael-iantorno", name: "Dr. Michael Iantorno", pronouns: "", status: "alumni",
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow", years: "2025–2026",
    now: "Assistant Professor, Creative and Cultural Industries, University College Dublin",
    bio: [
      "Michael Iantorno studies videogame history, games industry labour, and intellectual property law. As a Postdoctoral Fellow in the U&AI Lab, he researched economically sustainable game studios in Canada through the Longplay project.",
      "His work also looks at how worker co-operatives, unions, game jams, and incubators shape game development."
    ],
    caseStudy: "",
    interests: ["Game studies", "Games industry labour", "Intellectual property", "Videogame history"], links: [], photo: ""
  },
  {
    id: "paula-nunez-de-villavicencio", name: "Dr. Paula Nuñez de Villavicencio", pronouns: "", status: "alumni",
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow", years: "2024–2026",
    now: "",
    bio: [
      "Paula Nuñez de Villavicencio was the TRuST Network’s first postdoctoral scholar, supported by the University of Waterloo’s Provost’s Program for Interdisciplinary Postdoctoral Scholars. Her research examines how people come to trust or distrust wearable technologies, including AI in everyday devices.",
      "She completed her PhD at the University of Toronto’s Faculty of Information, with a dissertation on optical media from the Middle Ages to AI."
    ],
    caseStudy: "",
    interests: ["Trust in technology", "Wearable technologies", "Media history", "Rhetoric of science"], links: [], photo: ""
  },
  {
    id: "cynthia-zhang", name: "Cynthia Zhang", pronouns: "", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2025–2026",
    now: "",
    bio: "",
    caseStudy: "",
    interests: [], links: [], photo: ""
  },
  {
    id: "chloe-nguyen", name: "Chloe Nguyen", pronouns: "", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2024–2025",
    now: "",
    bio: "Chloe Nguyen contributed to the U&AI Lab’s research on responsible facial recognition AI. At IEEE ETHICS 2025, Chloe presented “Out of Sight, Out of Mind,” on the problems of training AI with facial images collected by de facto consent, and co-authored a paper on technosolutionism in synthetic face data companies.",
    caseStudy: "",
    interests: ["Facial recognition", "Data ethics", "Consent and AI training data"], links: [], photo: ""
  },
  {
    id: "amanda-yu", name: "Amanda Yu", pronouns: "", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant, Systems Design Engineering", years: "2023–2025",
    now: "",
    bio: [
      "Amanda Yu clarified the technical language, data, and machine learning methods behind facial recognition systems for the Lab’s research on racial bias in government reporting on facial recognition.",
      "Amanda co-presented ethical methods for building facial recognition training datasets at Congress 2024 and co-authored a paper on technosolutionism in synthetic face data companies for IEEE ETHICS 2025."
    ],
    caseStudy: "",
    interests: ["Facial recognition", "Machine learning", "Data ethics"], links: [], photo: ""
  },
  {
    id: "tatum-weicker", name: "Tatum Weicker", pronouns: "", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2023–2024",
    now: "",
    bio: [
      "Tatum Weicker worked on the Lab’s creative AI workshops with 250 students at Sunnyside Middle School in Kitchener and co-authored “Dreaming Ourselves Forward: The Sunnyside Wisdom Project” in *the digital review*.",
      "At Congress 2024, Tatum co-presented research on the limits to accessing GPT’s data and design in the API economy."
    ],
    caseStudy: "",
    interests: ["AI and creativity", "Youth AI literacy", "Access to AI systems"], links: [], photo: ""
  },
  {
    id: "cecilia-martin", name: "Cecilia Martin", pronouns: "", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2022–2024",
    now: "",
    bio: "Cecilia Martin co-presented research at Congress 2024 on the limits to accessing GPT’s data and design in the API economy.",
    caseStudy: "",
    interests: ["Large language models", "Access to AI systems", "Platform economies"], links: [], photo: ""
  }
];
