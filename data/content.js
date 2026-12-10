/*
  ALL SITE CONTENT LIVES IN THIS FILE.
  Edit the entries below to change what the website shows. You never need to touch the HTML.

  Tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas.
  - Empty text ("") or empty lists ([]) are simply hidden on the site. Fill them in when you can.
  - Dates can be "YYYY-MM-DD" (2027-01-21), "YYYY-MM" (2025-09), or just "YYYY" (2025).
    Only events with a full date in the future appear as upcoming.
  - "id" values are short labels used in links: lowercase letters and hyphens, no spaces, never repeated.
  - To add a photo, put the image in assets/img/ and set photo: "assets/img/filename.jpg"
    (for people) or image: "assets/img/filename.jpg" (for projects).
*/

window.LAB = {
  site: {
    name: "U&AI Lab",
    tagline: "We study the unseen social implications of AI, and build new ways to communicate them.",
    intro: "The U&AI Lab (pronounced “you and AI”) is a research lab at the University of Waterloo. We combine methods from the Arts, Engineering, and Math to identify bias and harm in AI software, data, and hardware, and we turn that research into games, workshops, and tools that help people make informed decisions about AI.",
    disciplines: ["Media studies", "Science and technology studies", "Critical AI studies", "Interactive storytelling", "Critical design", "Research-creation"],
    faculty: "Faculty of Arts",
    university: "University of Waterloo",
    universityUrl: "https://uwaterloo.ca",
    email: "",
    landAcknowledgement: "",
    lastUpdated: "2026-11-15",
    copyrightHolder: "U&AI Lab",
    contentLicense: { name: "", url: "" },
    accessNote: "",
    privacyNote: "This site does not use cookies, tracking, or analytics."
  },

  about: {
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
  },

  researchIntro: "Our research follows AI through its software, its data, and its hardware, and turns what we find into tools, games, and workshops for the public.",

  themes: [
    {
      id: "software",
      title: "AI software and assistants",
      summary: "How AI assistants are designed around hierarchical models of labour, such as maids and personal assistants, and what that design teaches their users about gender and service.",
      disciplines: []
    },
    {
      id: "data",
      title: "Big data and facial recognition",
      summary: "How facial recognition systems trained on data that lacks racial diversity can produce discrimination, and how institutions use AI to collect and act on citizen data.",
      disciplines: []
    },
    {
      id: "hardware",
      title: "AI hardware and the environment",
      summary: "The natural resources, unsustainable computing practices, and unethical labour behind AI hardware, and the planned obsolescence and obfuscation that hide them from users.",
      disciplines: []
    },
    {
      id: "literacy",
      title: "AI literacy and public engagement",
      summary: "Workshops, games, and open resources that build critical AI literacy among students, educators, policymakers, and the general public.",
      disciplines: []
    }
  ],

  /* status is "ongoing", "completed", or "development". featured: true shows the project first on the home page. */
  projects: [
    {
      id: "hands-in-the-stack",
      title: "Hands in the Stack",
      themes: ["hardware", "literacy"],
      status: "ongoing",
      years: "",
      featured: true,
      summary: "An immersive VR game about the environmental and labour costs of AI hardware.",
      description: [
        "Drawing on the lab’s research into the natural resources, unsustainable computing practices, and unethical labour behind AI hardware, Hands in the Stack responds to the design ideologies of planned obsolescence and obfuscation that keep these costs out of view.",
        "The game was built in three stages: a visual storyboard translating research into narrative, an HTML proof of concept for play testing, and an immersive VR game built in Unity. Lab members first assessed how well the research translated into story, and 25 participants then evaluated the proof of concept through an anonymous survey on time spent in the game, narrative clarity, and knowledge gained. A final version is in progress."
      ],
      team: ["lai-tze-fan"],
      partners: [],
      funding: [],
      image: ""
    },
    {
      id: "prrism",
      title: "PRRISM",
      themes: ["data"],
      status: "development",
      years: "",
      featured: true,
      summary: "A bilingual research tool that gathers ethical benchmarks and frameworks for AI used by governments and institutions.",
      description: [
        "PRRISM is a bilingual (English and French), retrieval-augmented generation (RAG) research tool. It synthesizes ethical benchmarks and frameworks for AI systems used in institutional and government contexts, including predictive policing, border and immigration screening, and surveillance infrastructure, with facial recognition technology as its flagship case.",
        "Resources are tagged so that people searching in different vocabularies find the same material: “responsible AI” in academia, “trustworthy AI” in industry, “human rights-based AI” in policy, and “surveillance accountability” in community advocacy. The tool is designed so that policymakers and the communities most affected by institutional AI share the same evidence base.",
        "Its design follows a 2026 lab experiment comparing a manually built RAG system with an agentic AI-built chatbot interface; the manual system produced more precise results."
      ],
      team: ["lai-tze-fan"],
      partners: [],
      funding: [],
      image: ""
    },
    {
      id: "ai-image-literacy",
      title: "Youth AI literacy toolkit",
      themes: ["literacy"],
      status: "development",
      years: "",
      featured: false,
      summary: "A free, bilingual toolkit that teaches young people to read AI-synthesized images critically.",
      description: [
        "This interactive, bilingual (English and French) toolkit will be free and open-access online, with an optional printable format. It teaches critical interpretation of images, including their source, context, provenance, and representation, rather than detection techniques that new AI models quickly outpace.",
        "The toolkit has five parts: an orientation pack, case studies of good, bad, and ambiguous uses, an investigative toolbox adapting STEM auditing techniques for young people, reflection prompts, and a facilitator’s guide, all accompanied by short instructional videos. It is developed and tested through workshops with students."
      ],
      team: ["lai-tze-fan"],
      partners: [],
      funding: [],
      image: ""
    },
    {
      id: "responsible-frt",
      title: "Interdisciplinary Approaches toward Responsible Facial Recognition AI",
      themes: ["data"],
      status: "completed",
      years: "",
      featured: false,
      summary: "Research on racial bias in facial recognition technology, combining technical auditing with critical discourse analysis.",
      description: [
        "This project paired a decade-long review of facial recognition auditing research, including NIST’s Facial Recognition Vendor Test, with critical discourse analysis of how facial recognition companies describe their systems, and semiotic analysis of how images of faces are labelled as data.",
        "The team developed a reusable critical discourse analysis template for examining how facial recognition companies represent their own ethical data practices. Dr. Fan tested it with engineers and practitioners at the 2025 IEEE Technology & Ethics symposium and has since used it in ethics workshops at Communitech for co-op students."
      ],
      team: ["lai-tze-fan", "jin-sol-kim", "amanda-yu"],
      partners: [],
      funding: [],
      image: ""
    },
    {
      id: "ai-assistants",
      title: "Gendered design of AI assistants",
      themes: ["software", "literacy"],
      status: "completed",
      years: "",
      featured: false,
      summary: "How AI assistants are designed after hierarchical models of labour, and how to teach critical AI literacy in response.",
      description: [
        "This project identified how AI assistants and their APIs are designed to complete tasks modelled on hierarchical labour, such as maids and personal assistants, and examined reports of users forming romantic, dependent, or verbally abusive relationships with them.",
        "In 2024, the lab ran workshops on creative and critical prompt engineering with 250 students at Sunnyside Middle School in Kitchener, Ontario. The workshops led to a public art exhibition of students’ work and a publication on the research-creation process, co-written with a classroom teacher."
      ],
      team: ["lai-tze-fan"],
      partners: ["Sunnyside Middle School, Kitchener"],
      funding: [],
      image: ""
    },
    {
      id: "unseen-hands",
      title: "Unseen Hands",
      themes: ["software"],
      status: "ongoing",
      years: "",
      featured: false,
      summary: "A SSHRC-funded book tracing a century of gendered technology design, from typewriters to AI assistants.",
      description: [],
      team: ["lai-tze-fan"],
      partners: [],
      funding: ["SSHRC"],
      image: ""
    }
  ],

  /*
    group is one of: "Director", "Faculty affiliates", "Postdoctoral fellows", "Graduate students",
    "Undergraduate research assistants", "Staff", "Visiting scholars", "Collaborators".
    status is "current" or "alumni". For alumni, "now" says where they went next.
  */
  people: [
    {
      id: "lai-tze-fan", name: "Dr. Lai-Tze Fan", pronouns: "", status: "current",
      group: "Director", title: "Director; Canada Research Chair (Tier 2); Associate Professor, School of Social, Historical, and Political Research and School of Critical and Creative Humanities", years: "2023–present",
      bio: [
        "Lai-Tze Fan is an interdisciplinary researcher who combines media studies, science and technology studies, science communication, interactive storytelling, critical design, and research-creation to understand complex systems of technology and to communicate their benefits and risks.",
        "Her awards include the Canadian Society for Digital Humanities’ Outstanding Career Achievement Award (2026), Waterloo’s Arts Outstanding Research Award (2023), the Electronic Literature Organization’s N. Katherine Hayles Award for Criticism (2022), and the Alliance of Digital Humanities Organizations’ Young Scholar Prize (2015).",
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
      bio: "Amanda Yu clarified the technical language, data, and machine learning methods behind facial recognition systems for the lab’s research on racial bias in government reporting on facial recognition.",
      interests: [], links: [], photo: ""
    }
  ],

  /*
    type is one of: article, book, chapter, conference, exhibition, performance, creative,
    podcast, edition, dataset, software, report.
    Author names that match a lab member’s name (without “Dr.”) are linked to their bio automatically.
  */
  outputs: [
    { type: "article", title: "Trust in Science: The Wicked Problem of Trust in Science and the Role of Rhetorical Problem Setting", authors: ["Ashley Rose Mehlenbacher", "Brad Mehlenbacher", "Paula Nuñez de Villavicencio", "Lai-Tze Fan", "Justin Steinburg", "Kari D. Weaver", "Kieran O’Doherty", "Makhan Virdi", "Samantha B. Meyer", "Mary Wells", "Donna Strickland"], year: 2026, venue: "POROI (Project on the Rhetoric of Inquiry), accepted", url: "", projects: [] },
    { type: "creative", title: "Hands in the Stack", authors: ["Lai-Tze Fan"], year: 2026, venue: "VR installation", url: "", projects: ["hands-in-the-stack"] },
    { type: "book", title: "EnTwine", authors: ["Lai-Tze Fan (co-editor)"], year: 2026, venue: "Open-access collection, forthcoming November 2026", url: "", projects: ["ai-assistants"] },
    { type: "article", title: "Reverse Engineering the Gendered Design of Amazon’s Alexa", authors: ["Lai-Tze Fan"], year: 2023, venue: "", url: "", projects: ["ai-assistants"] },
    { type: "chapter", title: "From Screen to Silicon", authors: ["Lai-Tze Fan"], year: 2021, venue: "", url: "", projects: ["hands-in-the-stack"] }
  ],

  /* kind is one of: event, news, award, grant. Optional: project (a project id) and access (a list). */
  news: [
    { kind: "award", date: "2026", title: "Dr. Lai-Tze Fan receives Outstanding Career Achievement Award", time: "", location: "", body: "The Canadian Society for Digital Humanities recognized Dr. Fan with its Outstanding Career Achievement Award.", url: "" },
    { kind: "news", date: "2025", title: "Dr. Fan becomes Co-Director of the TRuST Network", time: "", location: "", body: "Dr. Fan now co-directs TRuST alongside Nobel Laureate Donna Strickland and advising Dean Mary Wells, with a shared focus on responsible AI design, training, and implementation.", url: "" },
    { kind: "event", date: "2025", title: "Plenary at the IEEE Technology & Ethics symposium", time: "", location: "", body: "Dr. Fan demonstrated the lab’s critical discourse analysis method for facial recognition with engineers and practitioners.", url: "", project: "responsible-frt" },
    { kind: "news", date: "2025", title: "Dr. Fan joins the Faculty of Arts AI Taskforce", time: "", location: "", body: "As an inaugural member, Dr. Fan helps shape the Faculty’s plans for AI research and curricula.", url: "" },
    { kind: "news", date: "2024", title: "250 middle school students explore creative AI", time: "", location: "", body: "Lab workshops on creative and critical prompt engineering at Sunnyside Middle School in Kitchener led to a public art exhibition of students’ work.", url: "", project: "ai-assistants" },
    { kind: "news", date: "2024", title: "AI consulting for a United Nations global risks report", time: "", location: "", body: "Dr. Fan served as an AI consultant on a global risks report published by the United Nations Environment Programme and the International Science Council.", url: "" },
    { kind: "news", date: "2023", title: "The U&AI Lab opens", time: "", location: "", body: "The lab opened with infrastructure funded by the Canada Foundation for Innovation’s John R. Evans Leaders Fund.", url: "" },
    { kind: "award", date: "2023", title: "Arts Outstanding Research Award", time: "", location: "", body: "Dr. Fan received Waterloo’s Arts Outstanding Research Award, as its only non-tenured recipient.", url: "" }
  ],

  resources: {
    tools: [
      { title: "PRRISM", type: "Research tool (in development)", description: "A bilingual RAG research tool synthesizing ethical benchmarks and frameworks for institutional AI.", url: "", license: "" },
      { title: "Critical discourse analysis template", type: "Method", description: "A reusable template for examining how facial recognition companies represent their own ethical data practices.", url: "", license: "" }
    ],
    teaching: [
      { title: "Teaching resources for creative digital models", type: "Repository", description: "A repository of teaching resources, forthcoming in the open-access collection EnTwine (November 2026).", url: "", license: "" },
      { title: "Youth AI literacy toolkit", type: "Toolkit (in development)", description: "A free, bilingual toolkit for reading AI-synthesized images critically.", url: "", license: "" }
    ],
    community: [
      { partner: "Sunnyside Middle School, Kitchener", description: "Hosted the lab’s 2024 workshops on creative and critical prompt engineering with 250 students.", url: "" },
      { partner: "Communitech", description: "Hosts Dr. Fan’s ethics workshops for co-op students integrating AI into company workflows.", url: "" }
    ],
    media: [
      { outlet: "The Toronto Star", title: "Feature on the lab’s research into the gendered design of Amazon’s Alexa", date: "", people: "Dr. Lai-Tze Fan", url: "" }
    ]
  },

  join: {
    intro: "We train undergraduate students, graduate students, and postdoctoral fellows from the Arts, Engineering, and Math. Members gain hands-on experience across the full research cycle, from literature reviews and data analysis to game design and public workshops.",
    paths: [
      { title: "Undergraduate students", text: "Undergraduates help facilitate and analyze workshops, contribute to toolkit and game design, and co-author publications." },
      { title: "Graduate students", text: "Graduate students co-develop research tools and methods, help lead sessions with industry, policy, and community partners, and co-organize conference panels and workshops." },
      { title: "Postdoctoral fellows", text: "Postdoctoral fellows coordinate partnerships across sectors and lead parts of the lab’s research projects." }
    ],
    openings: []
  }
};
