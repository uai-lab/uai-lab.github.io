/*
  RESEARCH (research.html and each project page)
  The page intro, the Lab’s four case studies, and every project. Each project gets its own page
  (project.html?id=...). Featured projects also appear under "Current work" on the home page.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Empty text ("") or empty lists ([]) are simply hidden on the site. Fill them in when you can.
  - "id" values are short labels used in links: lowercase letters and hyphens, no spaces, never repeated.
  - team lists Lab members by their id from people.js. To add a role, write { id: "jin-sol-kim", note: "Research Lead" }.
    For someone outside the Lab, write { name: "...", title: "...", url: "...", note: "Collaborator" }.
  - partners can be plain names, or { name, url } to link to the partner’s website.
  - hidden: true keeps a draft project in this file but off the site (no page, card, search result, or link).
    Hidden now: Youth AI literacy toolkit (ai-image-literacy) and PRRISM (prrism). Delete a hidden line to publish it.
  - fullTitle (optional) is a longer name shown in the Outputs page’s Project menu, when the short title isn’t clear on its own.
  - To add a project image, put it in assets/img/ and set image: "assets/img/filename.jpg".
*/

window.LAB = window.LAB || {};

LAB.researchIntro = "Our research follows AI through its software, its data, and its hardware, and turns what we find into publications, presentations, tools, interactive artwork and games, and workshops.";

/*
  CASE STUDIES (listed as LAB.caseStudies). number shows as “Case Study 1” and so on.
  title is the short name; subtitle says plainly what the case study covers.
  A project joins a case study by listing its id in the project’s caseStudies, e.g. caseStudies: ["data"].
*/
LAB.caseStudies = [
  {
    id: "software",
    number: 1,
    title: "Unseen Labour",
    subtitle: "AI assistants and large language models",
    summary: "How AI assistants and large language models are designed, who they serve, and what they change: from the gendered labour built into technologies since the typewriter, to limits on public access to models such as GPT, to what generative AI means for authorship and creative writing.",
    disciplines: []
  },
  {
    id: "data",
    number: 2,
    title: "Unseen Faces",
    subtitle: "AI facial recognition, data, and biases",
    summary: "How facial recognition systems trained on data that lacks racial diversity can produce discrimination, and how institutions use AI to collect and act on citizen data.",
    disciplines: []
  },
  {
    id: "hardware",
    number: 3,
    title: "Unseen Matters",
    subtitle: "AI hardware and the environment",
    summary: "The natural resources, unsustainable computing practices, and unethical labour behind AI hardware, and the planned obsolescence and obfuscation that hide them from users.",
    disciplines: []
  },
  {
    id: "public",
    number: 4,
    title: "Making AI Visible",
    subtitle: "Responsible AI and public trust",
    summary: "Workshops, games, and open resources that build critical AI literacy among students, educators, policymakers, and the general public.",
    disciplines: []
  }
];

/* status is "ongoing", "completed", or "development". featured: true shows the project first on the home page. */
LAB.projects = [
  {
    id: "hands-in-the-stack",
    image: "assets/img/projects/hands-in-the-stack/main.jpg",
    imageAlt: "*Hands in the Stack*",
    gallery: [
      { src: "assets/img/projects/hands-in-the-stack/01.jpg", alt: "U&AI Lab members at a conference" },
      { src: "assets/img/projects/hands-in-the-stack/02.jpg", alt: "U&AI Lab members at a conference" },
      { src: "assets/img/projects/hands-in-the-stack/03.jpg", alt: "U&AI Lab members at a conference" }
    ],
    title: "*Hands in the Stack*",
    fullTitle: "*Hands in the Stack: A VR Journey through AI’s Hardware Supply Chain*",
    caseStudies: ["hardware"],
    status: "ongoing",
    years: "2024–present",
    featured: true,
    summary: "An immersive VR game about the environmental and labour costs of AI hardware.",
    description: [
      "Drawing on the Lab’s research into the natural resources, unsustainable computing practices, and unethical labour behind AI hardware, *Hands in the Stack: A VR Journey through AI’s Hardware Supply Chain* responds to the design ideologies of planned obsolescence and obfuscation that keep these costs out of view. The research stems from Dr. Fan’s early work on e-waste, natural resources, and invisible labour.",
      "The game was built in three stages: a visual storyboard translating research into narrative, an HTML proof of concept for play testing, and an immersive VR game built in Unity. Lab members first assessed how well the research translated into story, and 25 participants then evaluated the proof of concept through an anonymous survey on time spent in the game, narrative clarity, and knowledge gained. A final version is in progress."
    ],
    team: [
      { id: "lai-tze-fan", note: "Principal Investigator" },
      { id: "caroline-huang", note: "Research Lead" },
      { id: "haotian-mo", note: "Development Lead" }
    ],
    partners: [],
    funding: [],
  },
  {
    id: "prrism",
    hidden: true, /* HIDDEN while a grant is under review. Delete this line to publish. */
    title: "PRRISM",
    caseStudies: ["data"],
    status: "ongoing",
    years: "2026–present",
    featured: true,
    summary: "PRRISM (Policy Retrieval, Research, and Information Synthesis Model) is a bilingual research tool that gathers ethical benchmarks and frameworks for AI used by governments and institutions.",
    description: [
      "PRRISM is a bilingual (English and French), retrieval-augmented generation (RAG) research tool. It synthesizes ethical benchmarks and frameworks for AI systems used in institutional and government contexts, including predictive policing, border and immigration screening, and surveillance infrastructure, with facial recognition technology as its flagship case.",
      "Resources are tagged so that people searching in different vocabularies find the same material: “responsible AI” in academia, “trustworthy AI” in industry, “human rights-based AI” in policy, and “surveillance accountability” in community advocacy. The tool is designed so that policymakers and the communities most affected by institutional AI share the same evidence base.",
      "PRRISM is a direct output of the Lab’s SSHRC-funded project [Interdisciplinary Approaches toward Responsible Facial Recognition AI](project.html?id=responsible-frt).",
      "Its design follows a 2026 Lab experiment comparing a manually built RAG system with an agentic AI-built chatbot interface; the manual system produced more precise results."
    ],
    team: [
      { id: "lai-tze-fan", note: "Principal Investigator" },
      { id: "jin-sol-kim", note: "Research Lead" },
      { name: "Dr. Elliot Creager", title: "Assistant Professor, Electrical and Computer Engineering", url: "https://ece.uwaterloo.ca/~ecreager/", note: "Co-Principal Investigator" },
      "alisha-anat",
      "caroline-huang",
      { id: "deacon-sham", note: "Past team member" }
    ],
    partners: [],
    funding: ["SSHRC Insight Grant (2025–2030), through the Interdisciplinary Approaches toward Responsible Facial Recognition AI project"],
    image: ""
  },
  {
    id: "ai-image-literacy",
    hidden: true, /* DRAFT: not yet public. Delete this line to publish. */
    title: "Youth AI literacy toolkit",
    caseStudies: ["public"],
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
    image: "assets/img/projects/responsible-frt/main.jpg",
    imageAlt: "Dr. Fan speaking, IEEE ETHICS conference, 2025",
    gallery: [
      { src: "assets/img/projects/responsible-frt/01.jpg", alt: "Research poster at the IEEE ETHICS conference, 2025" },
      { src: "assets/img/projects/responsible-frt/02.jpg", alt: "U&AI Lab members at a conference" },
      { src: "assets/img/projects/responsible-frt/03.jpg", alt: "Dr. Fan speaking, Brock University" },
      { src: "assets/img/projects/responsible-frt/04.jpg", alt: "U&AI Lab members at a conference" },
      { src: "assets/img/projects/responsible-frt/05.jpg", alt: "op-ed with Mary Wells" },
      { src: "assets/img/projects/responsible-frt/06.jpg", alt: "*Toronto Star* op-ed by Lai-Tze Fan, Ashley Mehlenbacher, and Mary Wells, 2024", credit: "*Toronto Star*, 1 October 2024" }
    ],
    title: "Interdisciplinary Approaches toward Responsible Facial Recognition AI",
    caseStudies: ["data"],
    status: "ongoing",
    years: "2025–present",
    featured: false,
    summary: "Research on racial bias in facial recognition technology, combining technical auditing with critical discourse analysis.",
    description: [
      "This project pairs a decade-long review of facial recognition auditing research, including NIST’s Facial Recognition Vendor Test, with critical discourse analysis of how facial recognition companies describe their systems, and semiotic analysis of how images of faces are labelled as data.",
      "The team developed a reusable critical discourse analysis template for examining how facial recognition companies represent their own ethical data practices. Dr. Fan presented it to engineers and practitioners at the 2025 IEEE International Symposium on Ethics in Engineering, Science, and Technology (ETHICS) and has since adapted it for ethics workshops for co-operative education students in Waterloo Region, through Kitchener’s Communitech Hub and its [AI@Work program](https://www.communitech.ca/programs/ai-at-work/).",
      "In 2026, the Lab ran early research comparing retrieval-augmented generation (RAG) with AI agent methods for synthesizing research on ethical AI frameworks. A custom-built RAG system, which searches and cites source material rather than generating prescriptive answers, was tested against an off-the-shelf AI agent chatbot on the primary-resource collection from the Lab’s earlier Case Study 2 work (2022–2026). The custom-built RAG system produced more precise and relevant results."
    ],
    team: [
      { id: "lai-tze-fan", note: "Principal Investigator" },
      { id: "jin-sol-kim", note: "Research Lead" },
      { name: "Dr. Elliot Creager", title: "Assistant Professor, Electrical and Computer Engineering", url: "https://ece.uwaterloo.ca/~ecreager/", note: "Co-Principal Investigator" },
      "ambreesh-parthasarathy",
      "alisha-anat",
      "caroline-huang",
      { id: "deacon-sham", note: "Past team member" },
      { id: "amanda-yu", note: "Past team member" }
    ],
    partners: [],
    funding: [
      { name: "SSHRC Insight Grant (2025–2030)", amount: 382300 },
      { name: "Waterloo.AI Nexus Seed Funding (2024–2025)", amount: 20000 },
      { name: "Bob Harding and Lois Claxton Humanities and Social Sciences Endowment Fund, University of Waterloo (2025–2026)", amount: 7000 }
    ],
  },
  {
    id: "unseen-hands",
    image: "assets/img/projects/unseen-hands/main.jpg",
    imageAlt: "Historical photo of a woman typing on a typewriter",
    gallery: [
      { src: "assets/img/projects/unseen-hands/01.jpg", alt: "Dr. Fan speaking, Electronic Literature Organization keynote, 2021" },
      { src: "assets/img/projects/unseen-hands/02.jpg", alt: "U&AI Lab members at a conference" },
      { src: "assets/img/projects/unseen-hands/03.jpg", alt: "Typewriter from Dr. Fan’s research archive" },
      { src: "assets/img/projects/unseen-hands/04.jpg", alt: "Typewriter from Dr. Fan’s research archive" },
      { src: "assets/img/projects/unseen-hands/05.jpg", alt: "Typewriter from Dr. Fan’s research archive" },
      { src: "assets/img/projects/unseen-hands/06.jpg", alt: "Historical photo of a woman at a word processor", credit: "Woman at a word processor" },
      { src: "assets/img/projects/unseen-hands/07.jpg", alt: "Historical photo of programmers at the ENIAC computer", credit: "Programmers at ENIAC, US Army photo, c. 1946, public domain" },
      { src: "assets/img/projects/unseen-hands/08.jpg", alt: "Historical photo of switchboard operators", credit: "Telephone switchboard operators, historical photograph" }
    ],
    title: "Unseen Hands: The Gendered Design of Technology from Typewriters to AI Assistants",
    caseStudies: ["software"],
    status: "ongoing",
    years: "2017–present",
    featured: false,
    summary: "How AI assistants are designed around hierarchical models of labour, such as maids and personal assistants, and what that design teaches their users about gender and service.",
    description: [
      "This project traces how technologies have been designed around women’s invisible labour, from typewriters and the “Type-Writer Girl” to today’s AI assistants and large language models. It identifies how AI assistants and their APIs are designed to complete tasks modelled on hierarchical labour, such as maids and personal assistants, and examines reports of users forming romantic, dependent, or verbally abusive relationships with them.",
      "The project’s larger output is a monograph, *Unseen Hands*, funded by Dr. Fan’s 2020–2022 SSHRC Insight Development Grant."
    ],
    team: ["lai-tze-fan", "tatum-weicker", "cecilia-martin"],
    partners: [],
    funding: [
      { name: "SSHRC Insight Development Grant (2020–2022)", amount: 45231 },
      { name: "SSHRC Explore Seed Grant, University of Waterloo (2019–2020)", amount: 7000 }
    ],
  },
  {
    id: "ai-writing-creativity",
    image: "assets/img/projects/ai-writing-creativity/main.jpg",
    imageAlt: "Poster for a talk by Dr. Fan, 2026",
    gallery: [
      { src: "assets/img/projects/ai-writing-creativity/01.jpg", alt: "Artwork" },
      { src: "assets/img/projects/ai-writing-creativity/02.jpg", alt: "Dr. Fan speaking, Center for Digital Narrative, University of Bergen" },
      { src: "assets/img/projects/ai-writing-creativity/03.jpg", alt: "Dr. Fan speaking, Toulouse" },
      { src: "assets/img/projects/ai-writing-creativity/04.jpg", alt: "Dr. Fan speaking, University of Toronto Scarborough" }
    ],
    title: "AI, Writing, and Creativity",
    caseStudies: ["software"],
    status: "ongoing",
    years: "2019–present",
    featured: false,
    summary: "What generative AI means for authorship, creative writing, and the value of artistic process.",
    description: [
      "This project asks how generative AI changes what it means to write and to create. It compares AI-generated and human-edited poetry, examines creative coding as a critical practice in the writing classroom, and argues that artistic process and context matter more than ever when AI can produce remarkable-looking outcomes on demand."
    ],
    team: ["lai-tze-fan"],
    partners: [],
    funding: [],
  },
  {
    id: "trust",
    image: "assets/img/projects/trust/main.jpg",
    imageAlt: "Panel, TRuST Network AI event, 2023",
    gallery: [
      { src: "assets/img/projects/trust/01.jpg", alt: "Dr. Fan with colleagues" },
      { src: "assets/img/projects/trust/02.jpg", alt: "Dr. Fan with colleagues" },
      { src: "assets/img/projects/trust/03.jpg", alt: "Dr. Fan with colleagues" },
      { src: "assets/img/projects/trust/04.jpg", alt: "Event at the Balsillie School of International Affairs" },
      { src: "assets/img/projects/trust/05.jpg", alt: "Panel, TRuST Network AI event, 2023" },
      { src: "assets/img/projects/trust/06.jpg", alt: "Panel, TRuST Network AI event, 2023" },
      { src: "assets/img/projects/trust/07.jpg", alt: "Panel, TRuST Network AI event, 2023" },
      { src: "assets/img/projects/trust/08.jpg", alt: "Poster for a talk by Dr. Fan, 2025" }
    ],
    title: "TRuST Scholarly Network",
    caseStudies: ["public"],
    status: "ongoing",
    years: "2023–present",
    featured: false,
    summary: "Studying and promoting informed trust in research across science, technology, and health.",
    description: [
      "The [Trust in Research Undertaken in Science and Technology (TRuST) Scholarly Network](https://uwaterloo.ca/trust-research-undertaken-science-technology-scholarly-network/) launched at the University of Waterloo in January 2023, with inaugural Co-Directors Dr. Ashley Rose Mehlenbacher and Dr. Donna Strickland (2018 Nobel Laureate in Physics). It studies and promotes informed trust in scientific, technical, and health-related information. Dr. Fan joined as a Board Member in 2023 and became Co-Director with Dr. Strickland in 2025.",
      "TRuST convenes researchers, practitioners, and publics. In May 2026, Dr. Fan co-chaired “TRuSTing Health Care in the Age of AI” with the Balsillie School of International Affairs, a symposium that brought together 50 local experts across social sectors on AI and health.",
      "In Fall 2026, TRuST launched a new two-year initiative, “TRuST and Innovation,” internally funded by the University of Waterloo. This project works with local stakeholders across research, industry, policy, and community to build infrastructures of trust, from insight to impact."
    ],
    team: [
      { id: "lai-tze-fan", note: "Co-Director; Principal Investigator, “TRuST and Innovation”" },
      { name: "Dr. Donna Strickland", title: "Nobel Laureate; Professor, Physics and Astronomy", note: "Co-Director; Co-Principal Investigator, “TRuST and Innovation”" },
      { name: "Dr. Ashley Rose Mehlenbacher", title: "Canada Research Chair (SSHRC Tier 2)", note: "Inaugural Co-Director" },
      { name: "Dr. Mary Wells", title: "Dean of Engineering", note: "Advising Dean; Executive Member" },
      { id: "jin-sol-kim", title: "U&AI Lab Manager", note: "Member, Technology Working Group" },
      { id: "paula-nunez-de-villavicencio", title: "Assistant Professor, Communication Studies, Wilfrid Laurier University", note: "Affiliated Faculty" },
      { id: "cynthia-zhang", note: "Past team member" }
    ],
    partners: [
      { name: "Royal Canadian Institute for Science", url: "https://www.rciscience.ca/" },
      { name: "Canadian Association of Science Centres", url: "https://canadiansciencecentres.ca/" },
      { name: "Ingenium – Canada’s Museums of Science and Innovation", url: "https://ingenium.ca/en/" },
      { name: "Let’s Talk Science", url: "https://letstalkscience.ca/" },
      { name: "Waterloo.AI Institute", url: "https://uwaterloo.ca/artificial-intelligence-institute/" },
      { name: "Future of Work Institute", url: "https://uwaterloo.ca/future-of-work-institute/" },
      { name: "Anthony Morgan, CBC", url: "https://www.anthonymorganscience.com/" }
    ],
    funding: [
      { name: "University of Waterloo Provost funding (2025–2027)", amount: 200000 },
      { name: "University of Waterloo internal funding: “TRuST and Innovation” (2026–2028)", amount: 183662 }
    ],
  },
  {
    id: "ai-literacy",
    image: "assets/img/projects/ai-literacy/main.jpg",
    imageAlt: "Panel, gender and technology, Kitchener-Waterloo",
    gallery: [
      { src: "assets/img/projects/ai-literacy/01.jpg", alt: "Podcast featuring Dr. Fan" },
      { src: "assets/img/projects/ai-literacy/02.jpg", alt: "Poster for a talk by Dr. Fan, 2025" },
      { src: "assets/img/projects/ai-literacy/03.jpg", alt: "Poster for a talk by Dr. Fan, 2024" },
      { src: "assets/img/projects/ai-literacy/04.jpg", alt: "Poster for a talk by Dr. Fan, 2023" },
      { src: "assets/img/projects/ai-literacy/05.jpg", alt: "Poster for a talk by Dr. Fan, 2025" },
      { src: "assets/img/projects/ai-literacy/06.jpg", alt: "Dr. Fan speaking, AI literacy", credit: "Diagram from the Stanford AI Lab blog, “LinkBERT,” 2022" },
      { src: "assets/img/projects/ai-literacy/07.jpg", alt: "Dr. Fan speaking, AI literacy" }
    ],
    title: "AI Literacy and Public Education",
    caseStudies: ["public"],
    status: "ongoing",
    years: "2023–present",
    featured: false,
    summary: "Helping students, educators, and the public understand how AI works, where it falls short, and how to use it critically.",
    description: [
      "This project brings together the Lab’s teaching and public education on AI: workshops, talks, interviews, and classroom conversations that help students, educators, and the public understand how AI systems work, what they can and cannot do, and how to use them critically.",
      "In 2024, Lab workshops on creative and critical prompt engineering at Sunnyside Middle School in Kitchener brought together 250 students. Their work led to a public art exhibition, “Dreaming Ourselves Forward: The Sunnyside Wisdom Project,” and to an article of the same name, co-authored with the students and Tatum Weicker in [*the digital review*](https://thedigitalreview.com/issue04/sunnyside-wisdom/index.html).",
      "Dr. Fan also speaks with educators and the public about AI, from teaching with generative AI at the University of Waterloo’s Centre for Teaching Excellence and on the *Podagogies* podcast to public events such as the Inaugural Groarke Debate at Trent University and the Ontario Council of University Libraries’ Beyond the Algorithm Reading Club."
    ],
    team: [
      { id: "lai-tze-fan", note: "Principal Investigator" },
      { id: "tatum-weicker", note: "Past team member" }
    ],
    partners: [
      { name: "Sunnyside Middle School, Kitchener" }
    ],
    funding: [],
  },
  {
    id: "future-of-work",
    image: "assets/img/projects/future-of-work/main.jpg",
    imageAlt: "Future of Work Institute logo",
    title: "Future of Work Institute: Ethics, Equity, and Responsibility Stream",
    caseStudies: ["public"],
    status: "ongoing",
    years: "2025–present",
    featured: false,
    summary: "Dr. Fan co-leads the Ethics, Equity, and Responsibility stream of the University of Waterloo’s Future of Work Institute.",
    description: [
      "The [Future of Work Institute](https://uwaterloo.ca/future-of-work-institute/) is a University of Waterloo initiative partnered with Google and led by Dr. Edith Law (Computer Science) as Principal Investigator, with $450,000 in internal University of Waterloo funding (2025–2028). Dr. Fan is a Co-PI and co-leads one of the Institute’s streams, on ethics, equity, and responsibility. This page covers that stream, not the Institute as a whole.",
      "Dr. Kim works with the Institute as Dr. Fan’s postdoctoral fellow. Dr. Fan and Dr. Kim do this work as part of the Communitech Hub’s [AI@Work program](https://www.communitech.ca/programs/ai-at-work/). Together, they created the [Responsible Consultant-in-Training Notebook](assets/docs/fan-kim-responsible-consultant-in-training-notebook.pdf), a notebook now available on the [Resources](resources.html) page."
    ],
    team: [
      { id: "lai-tze-fan", note: "Co-Principal Investigator; Co-Lead, Ethics, Equity, and Responsibility Stream" },
      { id: "jin-sol-kim", note: "Postdoctoral Fellow" }
    ],
    partners: [{ name: "Google", url: "https://about.google/" }, { name: "Cohere", url: "https://cohere.com/" }, { name: "Communitech Hub", url: "https://www.communitech.ca/" }],
    funding: ["University of Waterloo internal funding: The Future of Work Institute ($450,000, 2025–2028; PI: Dr. Edith Law)"],
  },
  {
    id: "arts-ai-taskforce",
    image: "assets/img/projects/arts-ai-task-force/arts-ai.jpg",
    imageAlt: "Arts AI: Innovative. Responsible. Creative.",
    title: "Arts AI Task Force",
    caseStudies: ["public"],
    status: "ongoing",
    years: "2025–present",
    featured: false,
    summary: "Responding to the AI-related needs and concerns of the Faculty of Arts through programming, resources, events, and curriculum.",
    description: [
      "Assembled by Dean of Arts Alexie Tcheuyap, the [Arts AI Task Force](https://uwaterloo.ca/arts-ai/about-arts-ai/arts-ai-task-force) listens to the AI-related needs and concerns of the University of Waterloo’s Faculty of Arts and responds through new programming, resources, events, and curriculum. Dr. Fan and Dr. Kim are members.",
      "With the Task Force and the Waterloo.AI Institute, Dr. Fan is co-organizing a Responsible AI symposium, forthcoming in April 2027."
    ],
    team: [
      { id: "lai-tze-fan", note: "Member; Co-Organizer, Responsible AI Symposium" },
      { id: "jin-sol-kim", note: "Member" }
    ],
    partners: [{ name: "Waterloo.AI Institute", url: "https://uwaterloo.ca/artificial-intelligence-institute/" }],
    funding: [],
  }
];
