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
  - showOutputs: false hides the Outputs list on that person’s page (used for Dr. Fan, whose list is too long).
  - showProjects: false hides the person’s projects on their page (used for Dr. Fan, who is on every project).
  - labLine replaces the “In the Lab” years on a person’s page with a sentence, such as “Founded the Lab in 2023”.
  - On a person’s page, the title shows under the photo as their role, with everything after its first comma
    (department or place) on a smaller second line. Separate several roles with “; ”.
    For links or more detail, add a roles list, as in Dr. Fan’s entry; the card on People still uses title.
  - caseStudy names the Lab case study the person works on. It shows on their page once filled in.
  - supervision names a postdoc’s or student’s supervisors, if other than (or in addition to) Dr. Fan.
  - pronunciation (optional) is a link to a name-pronunciation page, shown under the person’s name.
    pronunciationAudio (optional) is a recording in assets/audio/; the button then plays it on the page instead.
  - Each person’s page also lists the projects they’re on, from the team lists in research.js.
*/

window.LAB = window.LAB || {};

/* The scrolling row of photos at the top of the People page, in this order. Files go in assets/img/projects/uai-lab-people/.
   alt says what the photo shows, for people who can’t see it. An empty list hides the row. */
LAB.peoplePhotos = [
  { src: "assets/img/projects/uai-lab-people/uai-lab-group.jpg", alt: "Dr. Fan with Lab members and colleagues around a restaurant table" },
  { src: "assets/img/projects/uai-lab-people/01.jpg", alt: "Dr. Fan and three Lab members in front of a Lab research poster at a conference" },
  { src: "assets/img/projects/uai-lab-people/02.jpg", alt: "Dr. Fan and three colleagues at a conference reception" },
  { src: "assets/img/projects/uai-lab-people/03.jpg", alt: "Dr. Fan and five colleagues wearing conference badges in front of an indoor garden" },
  { src: "assets/img/projects/uai-lab-people/04.jpg", alt: "Dr. Fan and her co-presenter in front of their title slide, “The Evolution of Siri’s Sexism & Apple’s Corporate Social Responsibility”" },
  { src: "assets/img/projects/uai-lab-people/05.jpg", alt: "Dr. Fan and three Lab members beside the Lab’s poster on synthetic data marketing" },
  { src: "assets/img/projects/uai-lab-people/06.jpg", alt: "Dr. Fan beside the Lab’s poster, “Analyzing Technosolutionism in Image-Based Synthetic Data Marketing”" }
];

/*
  group is one of: "Director", "Lab Manager", "Faculty Affiliates", "Postdoctoral Fellows", "PhD Students",
  "Master’s Students", "Undergraduate Students", "Staff", "Visiting Scholars", "Affiliated researchers".
  Affiliated researchers are listed by name and title only, linked to url if given; they get no page of their own.
  A past member can also be listed under Affiliated researchers: add affiliated: { title: "…", url: "…", years: "…" } to their entry.
  They go at the end of that list, unless you add after: "…" with the id of the person they should follow.
  The years show on their page under “In the Lab” as “(affiliated researcher)”.
  Groups with nobody in them are hidden on the page.
  status is "current" or "alumni". People with status "alumni" are listed under “Past members”,
  in the order they appear in this file. For past members, "now" says where they went next.
*/
LAB.people = [
  {
    id: "lai-tze-fan", name: "Dr. Lai-Tze Fan", status: "current", showOutputs: false, showProjects: false,
    labLine: "Founded the Lab in 2023",
    pronunciation: "https://www.name-coach.com/lai-tze-fan", pronunciationAudio: "assets/audio/lai-tze-fan-name.mp3",
    group: "Director", title: "Director and Founder; Canada Research Chair (SSHRC Tier 2); Associate Professor", years: "2023–present",
    roles: [
      { title: "[Canada Research Chair](https://www.chairs-chaires.gc.ca/about_us-a_notre_sujet/index-eng.aspx) (SSHRC Tier 2)", place: "Technology and Social Change, University of Waterloo" },
      { title: "Associate Professor", place: "[Social, Political and Historical Research](https://uwaterloo.ca/school-social-political-historical-research/); [Critical and Creative Humanities](https://uwaterloo.ca/school-critical-creative-humanities/), University of Waterloo" },
      { title: "Associate Professor II", place: "[Center for Digital Narrative](https://www.uib.no/forskning/forskningssentre/senter-for-digitale-fortellinger), University of Bergen, Norway" },
      { title: "Founder and Director", place: "U&AI Lab" },
      { title: "Co-Director", place: "[TRuST Network](https://uwaterloo.ca/trust-research-undertaken-science-technology-scholarly-network/)" }
    ],
    bio: [
      "Lai-Tze Fan is an interdisciplinary researcher who combines media studies, science and technology studies, science communication, interactive storytelling, critical design, and research-creation to understand complex systems of technology and to communicate their benefits and risks.",
      "She is the Canada Research Chair (SSHRC Tier 2) in Technology and Social Change at the University of Waterloo, Canada, where she is an Associate Professor in the School of Social, Political and Historical Research and the School of Critical and Creative Humanities. She is also an Associate Professor II in the Center for Digital Narrative at the University of Bergen, Norway.",
      "Her awards include the Canadian Society for Digital Humanities’ Outstanding Early Career Award (2026), Waterloo’s Arts Award for Excellence in Research (2023), the Electronic Literature Organization’s N. Katherine Hayles Award for Criticism (2022), and the Alliance of Digital Humanities Organizations’ Young Scholar Prize (2015).",
      "She is Co-Director of the TRuST Network, an Editor of *electronic book review*, and co-founder of *the digital review*."
    ],
    interests: ["Critical AI studies", "Media studies", "Science and technology studies", "Research-creation", "Interactive storytelling"],
    links: [{ label: "Personal website", url: "https://laitzefan.github.io/index.html" }], photo: "assets/img/people/lai-tze-fan.jpg"
  },
  {
    id: "jin-sol-kim", name: "Dr. Jin Sol Kim", status: "current",
    group: "Lab Manager", title: "Postdoctoral Fellow and Lab Manager, Sociology and Electrical and Computer Engineering", years: "2023–present",
    bio: [
      "Jin Sol Kim (she/her) is a postdoctoral fellow and interdisciplinary scholar at the University of Waterloo. Her research focuses on AI ethics and governance, with a specialization in facial recognition technologies (FRTs) and synthetic images, to help determine the implications of image-based AI in the Canadian context.",
      "Collaborating with Dr. Fan (Sociology and Legal Studies) and Dr. Elliot Creager (Electrical and Computer Engineering), Jin Sol is the Manager of the U&AI Lab and the lead social sciences and humanities researcher at the SEMI Lab in Electrical and Computer Engineering. She is the Research Lead of the Lab’s Case Study 2, the SSHRC-funded project [Interdisciplinary Approaches toward Responsible Facial Recognition AI](project.html?id=responsible-frt). She is also a member of the Arts AI Task Force and a member of the Trust in Research Undertaken in Science and Technology (TRuST) Network at the University of Waterloo.",
      "Jin Sol holds a PhD in English (Digital Media Studies) from the University of Waterloo."
    ],
    caseStudy: "Case Study 2 (Research Lead)", supervision: "Co-supervisor: Dr. Elliot Creager",
    interests: ["AI ethics and governance", "Facial recognition technologies", "Synthetic images", "Digital media studies"],
    links: [], photo: ""
  },
  {
    id: "kiera-obbard", name: "Dr. Kiera Obbard", status: "current",
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow, English and Sociology", years: "2025–present",
    bio: [
      "Kiera Obbard is a SSHRC Postdoctoral Fellow in the U&AI Lab. She studies the feminization of women’s writing, cultural labour, and publishing technologies, drawing on feminist media and literary studies, science and technology studies, and digital humanities.",
      "She holds a PhD in Literary Studies from the University of Guelph, where her research brought together contemporary Canadian poetry, social media, and digital humanities. She is also a poet."
    ],
    caseStudy: "", supervision: "Co-supervisor: Dr. Brianna Wiens",
    interests: ["Feminist media studies", "Women’s writing", "Publishing technologies", "Digital humanities", "Contemporary Canadian poetry"], links: [], photo: ""
  },
  {
    id: "ambreesh-parthasarathy", name: "Ambreesh Parthasarathy", status: "current",
    group: "Master’s Students", title: "Master’s Student, Electrical and Computer Engineering", years: "2025–present",
    bio: [
      "Ambreesh Parthasarathy is a Master’s student in Electrical and Computer Engineering at the University of Waterloo. Before coming to Waterloo, he was a Post-Baccalaureate Fellow at the Centre for Responsible AI (CeRAI) at IIT Madras, where he co-authored papers with the Vidhi Centre for Legal Policy on participatory approaches to AI development and governance.",
      "His research also examines how well large language models design reward functions for resource allocation across languages. He holds an undergraduate degree in Computer Science, with a minor in Sociology, from the Shiv Nadar Institute of Eminence."
    ],
    caseStudy: "Case Study 2", supervision: "Main supervisor: Dr. Elliot Creager",
    interests: ["Responsible AI", "Participatory AI governance", "Large language models", "AI for social good"], links: [], photo: ""
  },
  {
    id: "caroline-huang", name: "Caroline Huang", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant, Computer Science", years: "2024–present",
    bio: [
      "Caroline Huang is a Computer Science student and an undergraduate research assistant at the U&AI Lab at the University of Waterloo. Interested in how technology is governed, she is pursuing a minor in Political Science, which included studying digital and EU law on exchange in Paris.",
      "She has worked as a machine learning and data engineer at Apple and Nokia, as well as at several startups during co-operative education terms. Caroline is also passionate about tech community building as an organizer of Hack the North, Canada’s largest undergraduate hackathon, and a founding organizer of Waterloo Tech Week."
    ],
    caseStudy: "Case Studies 2 and 3",
    interests: ["Technology governance", "Digital and EU law", "Machine learning", "Tech community building"], links: [], photo: ""
  },
  {
    id: "alisha-anat", name: "Alisha Anat", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant, Computer Engineering", years: "2026–present",
    bio: [
      "Alisha Anat is a Computer Engineering student at the University of Waterloo and has worked as a co-op undergraduate research assistant in Dr. Elliot Creager’s SEMI Lab in Electrical and Computer Engineering.",
      "In the Lab, Alisha contributes to early research comparing retrieval-augmented generation (RAG) and AI agent methods for synthesizing research on ethical AI frameworks, and co-presented the Lab’s work at the Society for Social Studies of Science (4S) in 2026."
    ],
    caseStudy: "Case Study 2",
    interests: ["Applied machine learning", "Retrieval-augmented generation", "AI policy"], links: [], photo: ""
  },
  {
    id: "haotian-mo", name: "Haotian Mo", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant, Computer Engineering", years: "2025–present",
    bio: [
      "Haotian Mo is a Computer Engineering student and researcher at the U&AI Lab at the University of Waterloo, where he is the lead technical developer of the VR game *Hands in the Stack*. He studied on exchange at the Tokyo Institute of Technology, where he took engineering classes in Japanese.",
      "He has worked as a game developer at the indie studio Bluecurse Studios and as a software engineer at the mobile game company Zynga, as well as at Magnet Forensics and Liburdi Automation during co-op terms. Haotian has also been active in student life as an Engineering Society class representative and as a member of the UW Game Development Club and the UW Orbit firmware team."
    ],
    caseStudy: "Case Study 3",
    interests: ["Game development", "Virtual reality", "Software engineering", "Firmware"], links: [], photo: ""
  },
  {
    id: "deacon-sham", name: "Deacon Sham", status: "current",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant, Electrical Engineering", years: "2026–present",
    bio: [
      "Deacon Sham is an Electrical Engineering student at the University of Waterloo. Deacon is a member of the electrical and firmware team of Midnight Sun, Waterloo’s solar car team, and has worked as an undergraduate research assistant in Dr. Elliot Creager’s SEMI Lab.",
      "In the Lab, Deacon co-presented research on using a context-based large language model to inform policymaking for facial recognition systems at the Society for Social Studies of Science (4S) in 2026."
    ],
    caseStudy: "Case Study 2",
    interests: ["Embedded systems and hardware", "Large language models", "AI policy"], links: [], photo: ""
  },

  /* Past members, listed in this order on the page */
  {
    id: "karmvir-padda", name: "Dr. Karmvir Padda", status: "alumni",
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow", years: "2025–2026",
    now: "SSHRC Canada Postdoctoral Research Award Fellow, Sociology, University of Toronto",
    affiliated: { title: "SSHRC Canada Postdoctoral Research Award Fellow, Sociology, University of Toronto", url: "person.html?id=karmvir-padda", after: "anthony-morgan" },
    bio: [
      "Karmvir Padda is a computational social scientist who studies online harms, the digital manosphere, misogyny, and violent extremism. She is a SSHRC Canada Postdoctoral Research Award Fellow in Sociology at the University of Toronto.",
      "With Dr. Fan, she was a Digital Policy Hub Postdoctoral Fellow at the Centre for International Governance Innovation (CIGI), funded by Mitacs Accelerate, where she worked on online harms, AI, platform governance, and digital policy. She holds a PhD in Sociology and Legal Studies from the University of Waterloo (2025), with a dissertation on misogyny and extremism across forums, podcasts, and manifestos.",
      "She is also a Senior Fellow at the Canadian Institute for Far-Right Studies, a Senior Researcher with the SIGNAL Network, and co-lead of Catalyst at the Christchurch Call Foundation."
    ],
    caseStudy: "",
    interests: ["Online harms", "Misogyny and the manosphere", "Violent extremism", "Platform governance", "AI and content moderation", "Computational social science"], links: [], photo: ""
  },
  {
    id: "michael-iantorno", name: "Dr. Michael Iantorno", status: "alumni",
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow", years: "2025–2026",
    now: "Assistant Professor, Creative and Cultural Industries, University College Dublin",
    bio: [
      "Michael Iantorno studies videogame history, games industry labour, and intellectual property law, including how worker co-operatives, unions, game jams, and incubators shape game development. He is an Assistant Professor in Creative and Cultural Industries at University College Dublin.",
      "As a Postdoctoral Fellow in the U&AI Lab, he researched economically sustainable game studios in Canada through the Longplay project. He is an alumnus of Concordia University’s Communication Studies program."
    ],
    caseStudy: "", supervision: "Main supervisor: Dr. Jennifer Whitson",
    interests: ["Game studies", "Games industry labour", "Intellectual property", "Videogame history"], links: [], photo: ""
  },
  {
    id: "paula-nunez-de-villavicencio", name: "Dr. Paula Nuñez de Villavicencio", status: "alumni",
    group: "Postdoctoral Fellows", title: "Postdoctoral Fellow", years: "2024–2026",
    now: "Assistant Professor, Communication Studies, Wilfrid Laurier University",
    bio: [
      "Paula Nuñez de Villavicencio was the TRuST Network’s first postdoctoral scholar, supported by the University of Waterloo’s Provost’s Program for Interdisciplinary Postdoctoral Scholars. Her research examines how people come to trust or distrust wearable technologies, including AI in everyday devices.",
      "She completed her PhD at the University of Toronto’s Faculty of Information, with a dissertation on optical media from the Middle Ages to AI."
    ],
    caseStudy: "", supervision: "Main supervisors: Dr. Ashley Rose Mehlenbacher and Dr. Mary Wells",
    interests: ["Trust in technology", "Wearable technologies", "Media history", "Rhetoric of science"], links: [], photo: ""
  },
  {
    id: "cynthia-zhang", name: "Cynthia Zhang", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant, Computer Engineering", years: "2025–2026",
    now: "",
    bio: "Cynthia Zhang is a Computer Engineering student at the University of Waterloo, with minors in Cognitive Science and Psychology. She worked with the Lab on the TRuST Network’s research as a research assistant.",
    caseStudy: "Case Study 4",
    interests: ["Computer engineering", "Cognitive science", "Trust in technology"], links: [], photo: ""
  },
  {
    id: "chloe-nguyen", name: "Chloe Nguyen", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant, Systems Design Engineering", years: "2024–2025",
    now: "",
    bio: [
      "Chloe Nguyen is a Systems Design Engineering student at the University of Waterloo and a Loran Scholar. She is a project lead for the student design team Reality Labs.",
      "In the Lab, she investigated AI ethics and policy. At IEEE ETHICS 2025, she presented “Out of Sight, Out of Mind,” on training AI with facial images collected by de facto consent, and co-authored a paper on technosolutionism in synthetic face data companies."
    ],
    caseStudy: "Case Study 2",
    interests: ["AI ethics and policy", "Facial recognition", "Data ethics"], links: [], photo: ""
  },
  {
    id: "amanda-yu", name: "Amanda Yu", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant, Systems Design Engineering", years: "2023–2025",
    now: "",
    bio: [
      "Amanda Yu graduated in Systems Design Engineering from the University of Waterloo in 2025 and has worked as a software engineer at Amazon, DoorDash, and Shopify, with a focus on natural language processing.",
      "In the Lab, Amanda clarified the technical language, data, and machine learning methods behind facial recognition systems, co-presented ethical methods for building facial recognition training datasets at Congress 2024, and co-authored a paper for IEEE ETHICS 2025."
    ],
    caseStudy: "Case Study 2",
    interests: ["Machine learning", "Natural language processing", "Facial recognition"], links: [], photo: ""
  },
  {
    id: "tatum-weicker", name: "Tatum Weicker", status: "alumni",
    group: "Undergraduate Students", title: "Undergraduate Research Assistant, Sociology, Political Science, and Human Rights", years: "2023–2024",
    now: "",
    bio: [
      "Tatum Weicker studied Sociology at the University of Waterloo, with minors in Political Science and Human Rights, before beginning a Master’s in Sociology at Acadia University.",
      "In the Lab, she co-led creative AI workshops with students at Sunnyside Middle School in Kitchener, co-authored “Dreaming Ourselves Forward: The Sunnyside Wisdom Project” in *the digital review*, and co-presented research on access to GPT’s data and design at Congress 2024."
    ],
    caseStudy: "Case Study 1",
    interests: ["Sociology of technology", "Human rights", "Youth AI literacy", "AI and creativity"], links: [], photo: ""
  },
  {
    id: "cecilia-martin", name: "Cecilia A.W. Martin", status: "alumni",
    affiliated: { title: "Master’s Student, Future Cities, Faculty of Environment, University of Waterloo", url: "person.html?id=cecilia-martin", years: "2024–present" },
    group: "Undergraduate Students", title: "Undergraduate Research Assistant, Sociology and Legal Studies", years: "2022–2024",
    now: "",
    bio: [
      "Cecilia A.W. Martin is a Master’s student in the Future Cities program in the Faculty of Environment at the University of Waterloo.",
      "While with the Lab as an undergraduate student in Sociology and Legal Studies, she co-presented research at Congress 2024 on the limits to accessing GPT’s data and design in the API economy."
    ],
    caseStudy: "Case Study 1",
    interests: ["Large language models", "Access to AI systems", "Platform economies"], links: [{ label: "LinkedIn", url: "https://www.linkedin.com/in/cecilia-martin-/" }], photo: ""
  },
  {
    id: "elliot-creager", name: "Dr. Elliot Creager", status: "current",
    group: "Affiliated researchers", title: "Assistant Professor, Electrical and Computer Engineering, University of Waterloo", url: "https://ece.uwaterloo.ca/~ecreager/",
    years: "", now: "", bio: [], caseStudy: "", interests: [], links: [], photo: ""
  },
  {
    id: "makhan-virdi", name: "Dr. Makhan Virdi", status: "current",
    group: "Affiliated researchers", title: "Lead Research Scientist, NASA", url: "https://www.linkedin.com/in/mlvirdi/",
    years: "", now: "", bio: [], caseStudy: "", interests: [], links: [], photo: ""
  },
  {
    id: "anthony-morgan", name: "Anthony Morgan", status: "current",
    group: "Affiliated researchers", title: "Host, *The Nature of Things*, CBC", url: "https://www.anthonymorganscience.com/",
    years: "", now: "", bio: [], caseStudy: "", interests: [], links: [], photo: ""
  },
  {
    id: "renee-downey", name: "Renee Downey", status: "current",
    group: "Affiliated researchers", title: "U&AI Lab Project Coordinator, University of Waterloo; J.D. Candidate, Faculty of Law, University of Windsor", url: "https://www.linkedin.com/in/renee-downey-395a7b207/",
    years: "", now: "", bio: [], caseStudy: "", interests: [], links: [], photo: ""
  }
];
