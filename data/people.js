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
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow and Lab Manager", years: "2023–present",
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
    bio: [
      "Ambreesh Parthasarathy is a Master’s student in Electrical and Computer Engineering at the University of Waterloo. Before coming to Waterloo, he was a Post-Baccalaureate Fellow at the Centre for Responsible AI (CeRAI) at IIT Madras, where he co-authored papers with the Vidhi Centre for Legal Policy on participatory approaches to AI development and governance.",
      "His research also examines how well large language models design reward functions for resource allocation across languages. He holds an undergraduate degree in Computer Science, with a minor in Sociology, from the Shiv Nadar Institute of Eminence."
    ],
    caseStudy: "",
    interests: ["Responsible AI", "Participatory AI governance", "Large language models", "AI for social good"], links: [], photo: ""
  },
  {
    id: "caroline-huang", name: "Caroline Huang", pronouns: "", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2024–present",
    bio: [
      "Caroline Huang is a Computer Science student at the University of Waterloo and a 2023 Schulich Leader Scholar. Her interests include how to build less biased AI and what fairness in AI should look like. Before university, she was the 2021 national champion of Sanofi Biogenius Canada, and she has served as a Plan International Canada Youth Ambassador.",
      "In the Lab, she co-developed the VR game *Hands in the Stack* and contributed to PRRISM, presenting both at the Society for Social Studies of Science (4S) in 2026."
    ],
    caseStudy: "",
    interests: ["Fairness in AI", "AI ethics", "Virtual reality", "Science communication"], links: [], photo: ""
  },
  {
    id: "alisha-anat", name: "Alisha Anat", pronouns: "", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2026–present",
    bio: [
      "Alisha Anat is an engineering student at the University of Waterloo and has worked as a co-op undergraduate research assistant in Dr. Elliot Creager’s SEMI Lab in Electrical and Computer Engineering.",
      "In the Lab, Alisha co-develops PRRISM, a retrieval-augmented generation (RAG) tool that synthesizes research and policy on facial recognition systems, and co-presented the project at the Society for Social Studies of Science (4S) in 2026."
    ],
    caseStudy: "",
    interests: ["Applied machine learning", "Retrieval-augmented generation", "AI policy"], links: [], photo: ""
  },
  {
    id: "haotian-mo", name: "Haotian Mo", pronouns: "", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2025–present",
    bio: "Haotian Mo is an Undergraduate Research Assistant in the U&AI Lab. Haotian co-developed *Hands in the Stack*, the Lab’s VR game about AI’s hardware supply chain, and demonstrated it at the Society for Social Studies of Science (4S) in Toronto in 2026.",
    caseStudy: "",
    interests: ["Virtual reality", "Game development", "AI hardware and supply chains"], links: [], photo: ""
  },
  {
    id: "deacon-sham", name: "Deacon Sham", pronouns: "", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2026–present",
    bio: [
      "Deacon Sham is an Electrical Engineering student at the University of Waterloo. Deacon is a member of the electrical and firmware team of Midnight Sun, Waterloo’s solar car team, and has worked as an undergraduate research assistant in Dr. Elliot Creager’s SEMI Lab.",
      "In the Lab, Deacon co-presented research on using a context-based large language model to inform policymaking for facial recognition systems at the Society for Social Studies of Science (4S) in 2026."
    ],
    caseStudy: "",
    interests: ["Embedded systems and hardware", "Large language models", "AI policy"], links: [], photo: ""
  },

  /* Past members, listed in this order on the page */
  {
    id: "karmvir-padda", name: "Dr. Karmvir Padda", pronouns: "", status: "alumni",
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow, CIGI Digital Policy Hub", years: "2025–2026",
    now: "SSHRC Canada Postdoctoral Research Award Fellow, Sociology, University of Toronto",
    bio: [
      "Karmvir Padda is a computational social scientist who studies online harms, the digital manosphere, misogyny, and violent extremism. She is a SSHRC Canada Postdoctoral Research Award Fellow in Sociology at the University of Toronto.",
      "With Dr. Fan, she was a Digital Policy Hub Postdoctoral Fellow at the Centre for International Governance Innovation (CIGI), funded by Mitacs Accelerate, where she worked on online harms, AI, platform governance, and digital policy. She holds a PhD in Sociology and Legal Studies from the University of Waterloo (2025), with a dissertation on misogyny and extremism across forums, podcasts, and manifestos.",
      "She is also a Senior Fellow at the Canadian Institute for Far-Right Studies, a Senior Researcher with the SIGNAL Network, and co-lead of Catalyst at the Christchurch Call Foundation."
    ],
    caseStudy: "",
    interests: ["Online harms", "Misogyny and the manosphere", "Violent extremism", "Platform governance", "AI and content moderation", "Computational social science"], links: [], photo: ""
  },
  {
    id: "michael-iantorno", name: "Dr. Michael Iantorno", pronouns: "", status: "alumni",
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow", years: "2025–2026",
    now: "Assistant Professor, Creative and Cultural Industries, University College Dublin",
    bio: [
      "Michael Iantorno studies videogame history, games industry labour, and intellectual property law, including how worker co-operatives, unions, game jams, and incubators shape game development. He is an Assistant Professor in Creative and Cultural Industries at University College Dublin.",
      "As a Postdoctoral Fellow in the U&AI Lab, he researched economically sustainable game studios in Canada through the Longplay project. He is an alumnus of Concordia University’s Communication Studies program."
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
    bio: "Cynthia Zhang is a Computer Engineering student at the University of Waterloo, with minors in Cognitive Science and Psychology. She worked with the Lab on the TRuST Network’s research as a research assistant.",
    caseStudy: "Case Study 4",
    interests: ["Computer engineering", "Cognitive science", "Trust in technology"], links: [], photo: ""
  },
  {
    id: "chloe-nguyen", name: "Chloe Nguyen", pronouns: "", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2024–2025",
    now: "",
    bio: [
      "Chloe Nguyen is a Systems Design Engineering student at the University of Waterloo and a Loran Scholar. She is a project lead for the student design team Reality Labs.",
      "In the Lab, she investigated AI ethics and policy. At IEEE ETHICS 2025, she presented “Out of Sight, Out of Mind,” on training AI with facial images collected by de facto consent, and co-authored a paper on technosolutionism in synthetic face data companies."
    ],
    caseStudy: "",
    interests: ["AI ethics and policy", "Facial recognition", "Data ethics"], links: [], photo: ""
  },
  {
    id: "amanda-yu", name: "Amanda Yu", pronouns: "", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant, Systems Design Engineering", years: "2023–2025",
    now: "",
    bio: [
      "Amanda Yu graduated in Systems Design Engineering from the University of Waterloo in 2025 and has worked as a software engineer at Amazon, DoorDash, and Shopify, with a focus on natural language processing.",
      "In the Lab, Amanda clarified the technical language, data, and machine learning methods behind facial recognition systems, co-presented ethical methods for building facial recognition training datasets at Congress 2024, and co-authored a paper for IEEE ETHICS 2025."
    ],
    caseStudy: "",
    interests: ["Machine learning", "Natural language processing", "Facial recognition"], links: [], photo: ""
  },
  {
    id: "tatum-weicker", name: "Tatum Weicker", pronouns: "", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2023–2024",
    now: "",
    bio: [
      "Tatum Weicker studied Sociology at the University of Waterloo, with minors in Political Science and Human Rights, before beginning a Master’s in Sociology at Acadia University.",
      "In the Lab, she co-led creative AI workshops with students at Sunnyside Middle School in Kitchener, co-authored “Dreaming Ourselves Forward: The Sunnyside Wisdom Project” in *the digital review*, and co-presented research on access to GPT’s data and design at Congress 2024."
    ],
    caseStudy: "",
    interests: ["Sociology of technology", "Human rights", "Youth AI literacy", "AI and creativity"], links: [], photo: ""
  },
  {
    id: "cecilia-martin", name: "Cecilia A.W. Martin", pronouns: "", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant", years: "2022–2024",
    now: "",
    bio: "Cecilia A.W. Martin co-presented research at Congress 2024 on the limits to accessing GPT’s data and design in the API economy.",
    caseStudy: "",
    interests: ["Large language models", "Access to AI systems", "Platform economies"], links: [], photo: ""
  }
];
