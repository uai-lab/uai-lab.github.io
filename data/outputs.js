/*
  OUTPUTS (outputs.html)
  Publications, research-creation, talks, presentations, and workshops. Visitors can filter
  them by type, year, and project.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - To remove an entry, delete its whole line, from { to }, including the comma after it.
  - Empty text ("") or empty lists ([]) are simply hidden on the site. Fill them in when you can.
  - "projects" lists project ids from research.js, which links the output to those projects.
  - labProfile: true also lists an output under “The Lab in the media” on the About page.
  - highlight: true puts an output first in a project’s “Selected outputs”, such as a recorded keynote or panel.
  - A url from YouTube, Vimeo, Spotify, SoundCloud, or Echo360 also gets a “Play here” button.
  - "caseStudies" ties an output to a case study without a project: "software" (Case Study 1),
    "data" (2), "hardware" (3), or "public" (4). Outputs tagged with a project already count
    toward that project’s case study.
  - Italicize titles of books, journals, and other stand-alone works with asterisks: *Masked Making*.
  - Write an em dash as -- (two hyphens).

  type decides which group an entry is filtered under (the “Type” menu on the page):
  - Publications: book, issue, article, proceedings, chapter, elit, essay, entry, resource,
    interview, discussion, review, report, edition
  - Research-creation: creative, exhibition, performance
  - Invited talks: talk
  - Conference presentations: conference (proceedings are listed here too, as well as under Publications)
  - Posters and tool demonstrations: poster, demo
  - Workshops: workshop
  - Media coverage and interviews: media (newspaper, radio, and podcast interviews, features, op-eds, and news coverage)
    For press pieces with no named author, leave authors as [].

  label (optional) replaces the small grey type name shown beside an entry, e.g. "Keynote".

  Titles follow MLA automatically: articles, chapters, talks, and other short works go in
  “quotation marks”; books, games, installations, and other stand-alone works are in italics.
  To override it for one entry, add titleStyle: "quote", "italic", or "plain".

  Author names that match a Lab member’s name (without “Dr.”) are linked to their bio automatically.
*/

window.LAB = window.LAB || {};

/*
  The “Author” menu on the Outputs page lists only current and former Lab members.
  - name must match how the person is written in the authors lists below.
  - label is how the name appears in the menu: Last name, First name.
  - The first entry (the director) stays at the top; the rest are sorted alphabetically.
  - People with no outputs yet are hidden from the menu until they have one.
*/
LAB.outputAuthors = [
  { name: "Lai-Tze Fan", label: "Fan, Lai-Tze" },
  { name: "Alisha Anat", label: "Anat, Alisha" },
  { name: "Caroline Huang", label: "Huang, Caroline" },
  { name: "Michael Iantorno", label: "Iantorno, Michael" },
  { name: "Jin Sol Kim", label: "Kim, Jin Sol" },
  { name: "Cecilia A.W. Martin", label: "Martin, Cecilia A.W." },
  { name: "Haotian Mo", label: "Mo, Haotian" },
  { name: "Chloe Nguyen", label: "Nguyen, Chloe" },
  { name: "Paula Nuñez de Villavicencio", label: "Nuñez de Villavicencio, Paula" },
  { name: "Kiera Obbard", label: "Obbard, Kiera" },
  { name: "Karmvir Padda", label: "Padda, Karmvir" },
  { name: "Ambreesh Parthasarathy", label: "Parthasarathy, Ambreesh" },
  { name: "Deacon Sham", label: "Sham, Deacon" },
  { name: "Tatum Weicker", label: "Weicker, Tatum" },
  { name: "Amanda Yu", label: "Yu, Amanda" },
  { name: "Cynthia Zhang", label: "Zhang, Cynthia" }
];

LAB.outputs = [

  /* ---------- Publications ---------- */

  /* Edited books */

  /* Edited special issues of refereed journals */

  /* Refereed journal articles */
  { type: "article", title: "Trust in Science: The Wicked Problem of Trust in Science and the Role of Rhetorical Problem Setting", authors: ["Ashley Rose Mehlenbacher", "Brad Mehlenbacher", "Paula Nuñez de Villavicencio", "Lai-Tze Fan", "Justin Steinburg", "Kari D. Weaver", "Kieran O’Doherty", "Makhan Virdi", "Samantha B. Meyer", "Mary Wells", "Donna Strickland"], year: 2026, venue: "*POROI (Project on the Rhetoric of Inquiry)*, accepted 15 June 2026", projects: ["trust"] },
  { type: "article", title: "Dreaming Ourselves Forward: The Sunnyside Wisdom Project", authors: ["Lai-Tze Fan", "Sunnyside Middle School students", "Graham Baechler", "Tatum Weicker"], year: 2024, venue: "*the digital review*, vol. 4, 9 June 2024. Special issue: “Augmenting Creativity.”", url: "https://thedigitalreview.com/issue04/sunnyside-wisdom/index.html", projects: ["ai-image-literacy", "trust"] },
  { type: "article", title: "Reverse Engineering the Gendered Design of Amazon’s Alexa: Methods in Testing Closed-Source Code in Grey and Black Box Systems", authors: ["Lai-Tze Fan"], year: 2023, venue: "*Digital Humanities Quarterly*, vol. 17, no. 2, 2023. Special issue: “Critical Code Studies.” Third place in the 2023 Digital Humanities Awards for “Best DH Short Publication.”", url: "http://www.digitalhumanities.org/dhq/vol/17/2/000700/000700.html", projects: ["unseen-hands"] },

  /* Refereed conference proceedings */
  { type: "proceedings", label: "Conference proceedings", title: "Interdisciplinary Approaches to Data Equity and Responsible AI Design", authors: ["Lai-Tze Fan"], year: 2025, venue: "*Proceedings of the 2025 IEEE International Symposium on Ethics in Engineering, Science, and Technology (ETHICS)*, IEEE, 2025", url: "https://doi.org/10.1109/ETHICS65148.2025.11098309", projects: ["responsible-frt"] },
  { type: "proceedings", label: "Conference proceedings", title: "Analyzing Technosolutionism in Synthetic Face Data Companies", authors: ["Jin Sol Kim", "Amanda Yu", "Chloe Nguyen", "Lai-Tze Fan"], year: 2025, venue: "*Proceedings of the 2025 IEEE International Symposium on Ethics in Engineering, Science, and Technology (ETHICS)*, IEEE, 2025", url: "https://doi.org/10.1109/ETHICS65148.2025.11098388", projects: ["responsible-frt"] },
  { type: "proceedings", label: "Conference proceedings", title: "Rethinking the Rhetoric of Surveillance in Public Safety: A Critical Discourse Analysis", authors: ["Kem-Laurin Lubin", "Lai-Tze Fan"], year: 2025, venue: "*Advances in Information and Communication: Proceedings of the 2025 Future of Information and Communication Conference (FICC)*, vol. 3, Springer, 2025, pp. 647–78", url: "https://link.springer.com/chapter/10.1007/978-3-031-84460-7_42", caseStudies: ["data"] },

  /* Refereed book chapters */
  { type: "chapter", title: "Symbiotic Authorship: A Comparative Textual Criticism of AI-Generated and Human-Edited Poetry", authors: ["Lai-Tze Fan"], year: 2019, venue: "*ReRites: Responses*, edited by Stephanie Strickland, Anteism, 2019, pp. 57–64", projects: ["ai-writing-creativity"] },

  /* Electronic literature and digital creative writing */
  { type: "elit", label: "Electronic literature", title: "Masked Making: Uncovering Women’s Craft Labor during COVID-19", authors: ["Lai-Tze Fan", "Anne Sullivan", "Anastasia Salter"], year: 2022, venue: "*Electronic Literature Collection*, vol. 4, edited by Kathi Inman Berens, John Murray, Lyle Skains, Rui Torres, and Mia Zamora, July 2022", url: "https://collection.eliterature.org/4/masked-making", projects: ["unseen-hands"] },

  /* Non-refereed scholarship */
  { type: "discussion", label: "Published discussion", title: "Episode 6: Gendered AI and Editorial Labour in Digital Culture with Lai-Tze Fan", authors: ["Scott Rettberg", "Lai-Tze Fan"], year: 2024, venue: "*electronic book review*, 11 February 2024", url: "https://electronicbookreview.com/essay/episode-6-gendered-ai-and-editorial-labour-in-digital-culture-with-lai-tze-fan/", projects: ["unseen-hands"] },

  /* ---------- Research-creation and artistic works ---------- */

  { type: "creative", label: "VR application", title: "Hands in the Stack: A VR Journey through AI’s Hardware Supply Chain", authors: ["Lai-Tze Fan", "Caroline Huang", "Haotian Mo"], year: 2026, venue: "June 2026. Dr. Fan’s role: researcher, narrative writer, and UX and UI designer. Exhibited at the 4S Conference “Making and Doing” event, Toronto, Canada, October 2026, and the “Serious Games” Arcade, Concordia University, Canada, 10 June 2026", projects: ["hands-in-the-stack"] },
  { type: "creative", label: "AI installation", title: "Dreaming Ourselves Forward: The Sunnyside Wisdom Project", authors: ["Sunnyside Middle School students", "Graham Baechler", "Lai-Tze Fan", "Tatum Weicker"], year: 2024, venue: "Dream.AI art generator. Exhibited at the Stanley Park Community Centre, Kitchener-Waterloo, Canada, 3–15 June 2024", projects: ["ai-image-literacy", "trust"] },
  { type: "creative", label: "Digital art installation", title: "Masked Making: Uncovering Women’s Craft Labor during COVID-19", authors: ["Lai-Tze Fan", "Anne Sullivan", "Anastasia Salter"], year: 2021, venue: "Exhibited in *COVID E-Lit: Digital Art from the Pandemic*, Aarhus University, Denmark, and University of Bergen, Norway, April–May 2021", url: "https://www.asdesigned.com/maskedmaking/", projects: ["unseen-hands"] },

  /* ---------- Invited talks (selected, 2019 onward) ---------- */

  { type: "talk", label: "Keynote", title: "Research-Creation on/in/through AI", authors: ["Lai-Tze Fan"], year: 2027, venue: "Media Arts and Humanities Summer Intensive, Carleton University, Ottawa, Canada, 7–9 July 2027 (upcoming)", projects: ["ai-writing-creativity"] },
  { type: "talk", label: "Plenary", titleStyle: "plain", title: "Title to be announced", authors: ["Lai-Tze Fan"], year: 2027, venue: "Canadian Society for Digital Humanities, University of Alberta, Edmonton, Canada, June 2027 (upcoming)", projects: ["ai-writing-creativity"] },
  { type: "talk", label: "Lecture", title: "How AI Disproportionately Affects Women", authors: ["Lai-Tze Fan"], year: 2027, venue: "Canadian Federation of University Women, virtual, 19 January 2027 (upcoming)", projects: ["unseen-hands"] },
  { type: "talk", label: "Panelist", title: "Show Your Work!", authors: ["Lai-Tze Fan"], year: 2026, venue: "Panel: “Authorship and the Human.” Intelligence Humanities: Authorship, Auctoritas, and Generative AI, Northwestern University, Chicago, USA, 19 November 2026", projects: ["ai-writing-creativity"] },
  { type: "talk", label: "Panelist", title: "An Arts Lab in a STEM World", authors: ["Lai-Tze Fan"], year: 2026, venue: "Panel: “The Lab is Dead. Long Live the Lab!” Centre for Digital Humanities, Toronto Metropolitan University, Canada, 9 November 2026" },
  { type: "talk", label: "Panelist", title: "Responsible Use of AI, Trust, and Transparency in Decision Making", authors: ["Lai-Tze Fan"], year: 2026, venue: "AI & Freshwater Forum, Canada Water Agency, 6 October 2026", projects: ["trust"] },
  { type: "talk", label: "Panelist", title: "Weaving an ‘AI Safety Net’ Knowledge Exchange", authors: ["Lai-Tze Fan"], year: 2026, venue: "University of Toronto, Canada, 17 September 2026", caseStudies: ["public"] },
  { type: "talk", label: "Panelist", title: "Can AI Replace Human Creativity? A Dialogue between Literature, Ethics, and AI", authors: ["Lai-Tze Fan"], year: 2026, venue: "Fatima Jinnah Women University, Pakistan, 29 June 2026", projects: ["ai-writing-creativity"] },
  { type: "talk", label: "Lecture", title: "Approaching AI and Misinformation with Greater Equity", authors: ["Lai-Tze Fan"], year: 2026, venue: "Youth Tech Labs Demo Day, Ken Seiling Waterloo Region Museum, Kitchener-Waterloo, Canada, 9 May 2026", projects: ["trust"] },
  { type: "talk", label: "Plenary", title: "Interdisciplinary Approaches to Responsible AI Development and Regulation", authors: ["Lai-Tze Fan"], year: 2026, venue: "Créativités artificielles: approches critiques de l’IA, CRIHN and Université Côte d’Azur, Nice and Cannes, France, 27 April 2026", projects: ["responsible-frt"] },
  { type: "talk", label: "Panelist", title: "Digital Borders: Technology and Migration", authors: ["Lai-Tze Fan"], year: 2026, venue: "University of Waterloo chapters of Amnesty International and UNICEF, and TechPlus, 26 February 2026", caseStudies: ["data"] },
  { type: "talk", label: "Lecture", title: "AI, Misinformation, and Equity", authors: ["Lai-Tze Fan"], year: 2025, venue: "Science Connections Community of Practice session, Canadian Association of Science Centres, virtual, 25 November 2025", projects: ["trust"] },
  { type: "talk", label: "Lecture", title: "AI & Ethics: Can Facial Recognition Be Responsible?", authors: ["Lai-Tze Fan"], year: 2025, venue: "The GLOCAL Foundation of Canada, virtual, 8 November 2025", projects: ["responsible-frt"] },
  { type: "talk", label: "Panelist", title: "Establishing/Regaining Trust Through Science Communication", authors: ["Lai-Tze Fan"], year: 2026, venue: "Sci Comm Collider, Perimeter Institute for Theoretical Physics, Waterloo, Canada, 21 October 2026", url: "https://pirsa.org/26100118", caseStudies: ["public"] },
  { type: "talk", label: "Panelist", title: "Trust Issues: Science, Skepticism, & Showing Up", authors: ["Lai-Tze Fan"], year: 2025, venue: "Royal Canadian Institute for Science and the Gairdner Foundation, 9 October 2025", url: "https://www.youtube.com/watch?v=H7-NrDum03M", projects: ["trust"], highlight: true },
  { type: "talk", label: "Plenary", title: "Can Facial Recognition AI be both Racially Diverse and Ethical?: Interdisciplinary Approaches to Responsible AI Development and Regulation", authors: ["Lai-Tze Fan"], year: 2025, venue: "2025 IEEE International Symposium on Ethics in Engineering, Science, and Technology (ETHICS), Northwestern University, Evanston, USA, 7 June 2025", projects: ["responsible-frt"] },
  { type: "talk", label: "Panelist", title: "Ethical Data Collection for AI: Bridging Knowledge Platforms and Biometric Datasets", authors: ["Lai-Tze Fan"], year: 2025, venue: "Sponsored by the Canadian Federation for the Humanities and Social Sciences and the INKE (Implementing New Knowledge Environments) Partnership. Congress of the Humanities and Social Sciences, George Brown College, Toronto, Canada, 1 June 2025", projects: ["responsible-frt"] },
  { type: "talk", label: "Lecture", title: "Supports, gestes, écritures après l’intelligence artificielle", authors: ["Lai-Tze Fan"], year: 2025, venue: "Laboratoire Patrimoine, Littérature, Histoire, Université de Toulouse, France, 21 March 2025", projects: ["ai-writing-creativity"] },
  { type: "talk", label: "Lecture", title: "AI Storytelling out of the Black Box", authors: ["Lai-Tze Fan"], year: 2025, venue: "Center for Digital Narrative, University of Bergen, Norway, 18 March 2025", projects: ["ai-writing-creativity"] },
  { type: "talk", label: "Keynote", title: "AI and Ethics: Responsible Approaches to Data Collection", authors: ["Lai-Tze Fan"], year: 2025, venue: "Marilyn Rose Lecture, “AI and Ethics Symposium,” Brock University, Canada, 26 February 2025", projects: ["responsible-frt"] },
  { type: "talk", label: "Panelist", title: "AI: Friend or Foe? Dr. Lai-Tze Fan (U Waterloo) versus Dr. Makhan Virdi (NASA)", authors: ["Lai-Tze Fan"], year: 2024, venue: "Inaugural Groarke Debate, Trent University, Canada, 10 October 2024", url: "https://www.youtube.com/watch?v=uZ_7qeOaqow", caseStudies: ["public"] },
  { type: "talk", label: "Panelist", title: "AI and Diplomacy", authors: ["Lai-Tze Fan"], year: 2024, venue: "Couchiching Conference, Canadian International Council, Aga Khan Museum, Toronto, Canada, 9 October 2024", caseStudies: ["public"] },
  { type: "talk", label: "Panelist", title: "Navigating Misinformation: Trust in Information in the Digital Age", authors: ["Lai-Tze Fan"], year: 2024, venue: "University of Waterloo Libraries alumni event, 3 October 2024", projects: ["trust"] },
  { type: "talk", label: "Lecture", title: "How does Access to AI impact Human Creativity and Humanistic Research?", authors: ["Lai-Tze Fan"], year: 2024, venue: "Center for Digital Narrative, University of Bergen, Norway, 23 August 2024", projects: ["ai-writing-creativity"] },
  { type: "talk", label: "Plenary", title: "How does Access to AI impact Human Creativity and Humanistic Research?", authors: ["Lai-Tze Fan"], year: 2024, venue: "2024 Meeting of the Canadian Society for Digital Humanities, Congress 2024 of the Humanities and Social Sciences, 21 June 2024", projects: ["ai-writing-creativity"] },
  { type: "talk", label: "Panelist", title: "Trust in Research Undertaken in Science and Technology", authors: ["Lai-Tze Fan"], year: 2024, venue: "Canadian Youth STEM Conference, Waterloo, Canada, 15 June 2024", projects: ["trust"] },
  { type: "talk", label: "Lightning talk", title: "How does AI Access Impact Human Creativity?", authors: ["Lai-Tze Fan"], year: 2024, venue: "“At the Nexus of Data and AI” event, Waterloo.AI Institute, University of Waterloo, Canada, 3 May 2024", projects: ["ai-writing-creativity"] },
  { type: "talk", label: "Lecture", title: "U&AI: Examining and Designing Equitable Human-AI Experiences", authors: ["Lai-Tze Fan"], year: 2024, venue: "Transcriptions Center, University of California, Santa Barbara, USA, 16 April 2024" },
  { type: "talk", label: "Keynote", title: "Access and Accessibility in Commercialized Platforms", authors: ["Lai-Tze Fan"], year: 2024, venue: "2024 ELO UnConference, “Access Works!,” 18 January 2024", caseStudies: ["software"] },
  { type: "talk", label: "Panelist", title: "Artificial Intelligence: Should it be Trusted?", authors: ["Lai-Tze Fan"], year: 2024, venue: "TRuST Scholarly Network Lecture Series, University of Waterloo, at the Perimeter Institute, Waterloo, Canada, 17 January 2024", url: "https://www.youtube.com/watch?v=NXZnX5k2m3A", projects: ["trust"], highlight: true },
  { type: "talk", label: "Respondent", title: "Generative Text and the Future of Electronic Literature", authors: ["Lai-Tze Fan"], year: 2024, venue: "Panel at the 2024 Meeting of the Modern Language Association (MLA), January 2024", projects: ["ai-writing-creativity"] },
  { type: "talk", label: "Panelist", title: "Antagonistic Responses to Science and Technology in the Academy", authors: ["Lai-Tze Fan"], year: 2023, venue: "Faculty of Arts and Office of Research, University of Waterloo, Canada, 29 November 2023", caseStudies: ["public"] },
  { type: "talk", label: "Panelist", title: "Gender, Computer Science, and Technology", authors: ["Lai-Tze Fan"], year: 2023, venue: "Urgency of Social Justice lecture series, Gender and Social Justice Program, University of Waterloo, Canada, 17 November 2023", projects: ["unseen-hands"] },
  { type: "talk", label: "Panelist", title: "Mitigating Risks in AI", authors: ["Lai-Tze Fan"], year: 2023, venue: "Math & Computing Research Discovery Days, Faculty of Mathematics, University of Waterloo, Canada, 2 November 2023", caseStudies: ["public"] },
  { type: "talk", label: "Panelist", title: "Waterloo Approaches to Teaching with GenAI", authors: ["Lai-Tze Fan"], year: 2023, venue: "Instructional Innovations Week 2023, Centre for Teaching Excellence, University of Waterloo, Canada, 19 October 2023", caseStudies: ["public"] },
  { type: "talk", label: "Keynote", title: "Playing an Imitation Game with Apple’s Siri: E.Q., I.Q., and the Gendered Design of Artificial and Automated Intelligence", authors: ["Lai-Tze Fan"], year: 2023, venue: "2023 Digital Humanities Summer Institute, University of Victoria, Canada, 15 June 2023", projects: ["unseen-hands"] },
  { type: "talk", label: "Speaker series lecture", title: "Gendered by Design: Uncovering a Material History of Women in Technocapitalism", authors: ["Lai-Tze Fan"], year: 2023, venue: "University of Guelph, Canada, 23 March 2023", projects: ["unseen-hands"] },
  { type: "talk", label: "Speaker series lecture", title: "E.Q. vs. I.Q.: Testing Gendered Artificial Intelligence in Apple’s Siri", authors: ["Lai-Tze Fan"], year: 2023, venue: "Sherman Centre for Digital Scholarship, McMaster University, Canada, 21 March 2023", url: "https://echo360.ca/media/0cb01c76-d32d-436a-99a2-762746722966/public", projects: ["unseen-hands"], highlight: true },
  { type: "talk", label: "Respondent", title: "A Conversation at the Intersection of Race, AI, and Society", authors: ["Lai-Tze Fan"], year: 2021, venue: "Keynote by Safiya Umoja Noble. 2021 IEEE International Symposium on Technology and Society, 29 October 2021", caseStudies: ["data"] },
  { type: "talk", label: "Lecture", title: "Unseen Hands: On the Feminization of Technology", authors: ["Lai-Tze Fan"], year: 2021, venue: "W3: Waterloo Women Wednesdays, University of Waterloo, Canada, 29 September 2021", projects: ["unseen-hands"] },
  { type: "talk", label: "Keynote", title: "Unseen Hands: On the Gendered Design of Virtual Assistants and the Limits of Creative AI", authors: ["Lai-Tze Fan"], year: 2021, venue: "2021 Meeting of the Electronic Literature Organization, University of Bergen, Norway, and Aarhus University, Denmark, 26 May 2021", url: "https://vimeo.com/555311411", projects: ["unseen-hands"], highlight: true },
  { type: "talk", label: "Speaker series lecture", title: "The Gendered Design of Technology from the Typewriter to the AI Virtual Assistant", authors: ["Lai-Tze Fan"], year: 2021, venue: "CCLA Media Materialities Research Group, 30 March 2021", projects: ["unseen-hands"] },
  { type: "talk", label: "Keynote", title: "An Electronic Room of One’s Own: Women and the History of Digital Storytelling", authors: ["Lai-Tze Fan"], year: 2020, venue: "Launch of the Collaborative Digital Research Space, University of Toronto Mississauga, Canada, 2 March 2020", projects: ["unseen-hands"] },

  /* ---------- Conference presentations (selected, 2017 onward) ---------- */

  { type: "conference", title: "Beyond Ethics: Redefining the Arts within the AI Boom", authors: ["Jin Sol Kim", "Leah Govia", "Lai-Tze Fan"], year: 2027, venue: "International Conference on Arts & Humanities (IAFOR), Honolulu, Hawaii, USA, 7–11 January 2027 (upcoming)", projects: ["arts-ai-taskforce"] },
  { type: "conference", title: "From RAGs to Informational Riches: Using A Context-Based LLM to Inform Policymaking for Facial Recognition Systems", authors: ["Jin Sol Kim", "Alisha Anat", "Caroline Huang", "Deacon Sham", "Elliot Creager", "Lai-Tze Fan"], year: 2026, venue: "2026 Meeting of 4S: Society for Social Studies of Science, Toronto, Canada, October 2026", projects: ["responsible-frt"] },
  { type: "conference", title: "Out of Sight, Out of Mind: Problems Perpetuated by Training on Facial Images Collected by De Facto Consent", authors: ["Chloe Nguyen", "Jin Sol Kim", "Lai-Tze Fan", "Elliot Creager"], year: 2025, venue: "2025 IEEE International Symposium on Ethics in Engineering, Science, and Technology (ETHICS), Northwestern University, Evanston, USA, 7 June 2025", projects: ["responsible-frt"] },
  { type: "conference", title: "Beyond Security: Examining the Problematic Rhetoric of Surveillance Technology in Public Safety--A Critical Discourse Analysis", authors: ["Kem-Laurin Lubin", "Lai-Tze Fan"], year: 2025, venue: "Future of Information and Communication Conference, Berlin, Germany, 28 April 2025", caseStudies: ["data"] },
  { type: "conference", title: "Pay for Access: On the Implications of Limiting Access to GPT’s Data and Design in the API Economy", authors: ["Lai-Tze Fan", "Tatum Weicker", "Cecilia A.W. Martin", "Amanda Yu", "Jin Sol Kim"], year: 2024, venue: "From Targeting in Academia to Promoting Trust and Understanding International Conference, University of Waterloo, Canada, 27 June 2024", projects: ["unseen-hands"] },
  { type: "conference", title: "Creating ‘the Type-Writer Girl’: Identifying Gendered Labour in Typewriter Manuals and Advertisements (1890s to 1940s)", authors: ["Lai-Tze Fan", "Sukhmani Mukkar", "Hania Ahmed"], year: 2024, venue: "2024 Meeting of the Canadian Communication Association, Congress 2024 of the Humanities and Social Sciences, Montréal, Canada, 21 June 2024", projects: ["unseen-hands"] },
  { type: "conference", title: "Limitations to Accessing Data, Design, and APIs, focusing on ChatGPT and GPT-4", authors: ["Lai-Tze Fan", "Tatum Weicker", "Cecilia A.W. Martin"], year: 2024, venue: "2024 Meeting of the Canadian Communication Association, Congress 2024 of the Humanities and Social Sciences, Montréal, Canada, 20 June 2024", projects: ["unseen-hands"] },
  { type: "conference", title: "A Means to an End? Ethical Methodologies for Developing Ethical Facial Recognition Training Datasets", authors: ["Jin Sol Kim", "Amanda Yu", "Lai-Tze Fan"], year: 2024, venue: "2024 Meeting of OTESSA (Open/Technology in Education, Society, and Scholarship Association), Congress 2024 of the Humanities and Social Sciences, Montréal, Canada, 12 June 2024", projects: ["responsible-frt"] },
  { type: "conference", title: "AI, Human Creativity, and Access", authors: ["Lai-Tze Fan"], year: 2024, venue: "AI and Human Creativity Summit, Mellichamp Mind and Machine Intelligence Initiative, University of California, Santa Barbara, USA, 19 March 2024", projects: ["ai-writing-creativity"] },
  { type: "conference", title: "How ‘Dumb’ AI became Feminized: Methods in Uncovering the Gendered Design of Modern Technologies", authors: ["Lai-Tze Fan"], year: 2023, venue: "2023 Colloque du CRIHN (Centre de recherche interuniversitaire sur les humanités numériques), Université de Montréal, Canada, 11 October 2023", projects: ["unseen-hands"] },
  { type: "conference", title: "Remarkable Outcomes are Nothing without the Work: On the Significance of Artistic Process and Context in the face of AI Generated Art", authors: ["Lulu Liu", "Lai-Tze Fan"], year: 2023, venue: "2023 Meeting of the Electronic Literature Organization, University of Coimbra, Portugal, 15 July 2023", projects: ["ai-writing-creativity"] },
  { type: "conference", title: "A Material History of Women’s Invisible and Automated Technological Labour", authors: ["Lai-Tze Fan"], year: 2023, venue: "Panel: “Storming the TechBro-Stille: Breaking Down Technology’s Exclusionary Gates.” Canadian Communication Association, Congress 2023 of the Humanities and Social Sciences, Toronto, Canada, 31 May 2023", projects: ["unseen-hands"] },
  { type: "conference", title: "The Evolution of Siri’s Sexism and Apple’s Corporate Social Responsibility", authors: ["Hasti Atapour", "Lai-Tze Fan"], year: 2023, venue: "Canadian Society for Digital Humanities, Congress 2023 of the Humanities and Social Sciences, Toronto, Canada, 29 May 2023", projects: ["unseen-hands"] },
  { type: "conference", title: "Creative Coding as Critical Practice", authors: ["Lai-Tze Fan"], year: 2023, venue: "Panel: “Creative Coding for Creative Writing: Digital Tools in the Poetry Classroom.” 2023 Meeting of the Association of Writers and Writing Programs, Seattle, USA, 11 March 2023", projects: ["ai-writing-creativity"] },
  { type: "conference", title: "What Constitutes ‘Knowledge’ After Artificial Intelligence?: On Automated Knowledge and AI Epistemologies (featuring special guest author, ChatGPT)", authors: ["Lai-Tze Fan"], year: 2023, venue: "2023 Implementing New Knowledge Environments (INKE) Partnership gathering, Victoria, Canada, 17 January 2023", projects: ["ai-writing-creativity"] },
  { type: "conference", title: "How AI Continues to Devalue Gendered Essential Labour in Technocapitalism: A Brief History", authors: ["Lai-Tze Fan"], year: 2022, venue: "Workshop: “Outsourcing Artificial Intelligence: Responding to the Reassertion of the Human Element into Automation.” 2022 ACM SIGCHI (Special Interest Group on Computer-Human Interaction) Conference, New Orleans, USA, 15 April 2022", projects: ["unseen-hands"] },
  { type: "conference", title: "Is it Human or Machine?: Symbiotic Authorship and the Gendered Design of AI", authors: ["Lai-Tze Fan"], year: 2020, venue: "Panel: “Generated Narrative.” 2020 International Conference on Narrative, New Orleans, USA, 5 March 2020", projects: ["unseen-hands"] },
  { type: "conference", title: "Symbiotic Authorship: A Comparative Textual Criticism of AI-Generated and Human-Edited Poetry in *ReRites*", authors: ["Lai-Tze Fan"], year: 2019, venue: "Panel: “*ReRites*: The Implications of A.I. Machine-Learning Neural-Net Generated Poetry.” 2019 Meeting of the Electronic Literature Organization, University College Cork, Ireland, 17 July 2019", projects: ["ai-writing-creativity"] },
  { type: "conference", title: "Readwriting, or, Deformance as Writing Machine Learning Backwards", authors: ["Lai-Tze Fan"], year: 2019, venue: "“TEXT/SOUND/PERFORMANCE: Making in Canadian Space,” Canadian Studies/Craig Dobbin Professor Conference, University College Dublin, Ireland, 27 April 2019", projects: ["ai-writing-creativity"] },
  { type: "conference", title: "The Politics and Poetics of Materiality in Women’s Digital Writing", authors: ["Lai-Tze Fan"], year: 2017, venue: "Panel: “Trans/forming the Machine: Feminist Interventions in Digital Poetics.” Association of Canadian College and University Teachers of English, Congress 2017 of the Humanities and Social Sciences, Toronto, Canada, 29 May 2017", projects: ["unseen-hands"] },

  /* ---------- Posters and tool demonstrations ---------- */

  { type: "demo", title: "Hands in the Stack: A VR Journey through AI’s Hardware Supply Chain", authors: ["Caroline Huang", "Haotian Mo", "Lai-Tze Fan"], year: 2026, venue: "4S Conference “Making and Doing” event, Toronto, Canada, October 2026", projects: ["hands-in-the-stack"] },
  { type: "demo", title: "Hands in the Stack: A VR Journey through AI’s Hardware Supply Chain", authors: ["Lai-Tze Fan", "Caroline Huang", "Haotian Mo"], year: 2026, venue: "“Serious Games” Arcade, Concordia University, Canada, 10 June 2026", projects: ["hands-in-the-stack"] },
  { type: "demo", hidden: true /* HIDDEN while a grant is under review */, titleStyle: "quote", title: "From RAGs to Informational Riches: Using A Context-Based LLM to Inform Policymaking for Facial Recognition Systems", authors: ["Jin Sol Kim", "Alisha Anat", "Caroline Huang", "Elliot Creager", "Lai-Tze Fan"], year: 2026, venue: "4S Conference “Making and Doing” event, Toronto, Canada, October 2026", projects: ["prrism", "responsible-frt"] },
  { type: "poster", title: "Analyzing Technosolutionism in Image-Based Synthetic Data Companies", authors: ["Jin Sol Kim", "Amanda Yu", "Chloe Nguyen", "Lai-Tze Fan"], year: 2025, venue: "2025 IEEE International Symposium on Ethics in Engineering, Science, and Technology (ETHICS), Northwestern University, Evanston, USA, 8 June 2025", projects: ["responsible-frt"] },

  /* ---------- Workshops hosted and organized ---------- */

  { type: "workshop", label: "Symposium co-chair", title: "TRuSTing Health Care in the Age of AI", authors: ["Lai-Tze Fan"], year: 2026, venue: "TRuST Scholarly Network and Balsillie School of International Affairs, 5 May 2026. A symposium of 50 local experts across social sectors on AI and health", projects: ["trust"] },
  { type: "workshop", label: "Workshop co-organizer", title: "Distant Coding for the Digital Humanities", authors: ["Lai-Tze Fan", "Anastasia Salter", "John Murray"], year: 2026, venue: "With the Electronic Literature Organization. 2026 Meeting of the Modern Language Association (MLA), Toronto, Canada, January 2026", projects: ["ai-writing-creativity"] },

  /* ---------- Media coverage and interviews ---------- */

  { type: "media", label: "Newspaper feature", title: "A Skeptic’s Guide to AI", authors: [], year: 2026, venue: "*Globe and Mail*, 16 September 2026. Features Dr. Fan", url: "https://www.theglobeandmail.com/life/article-a-skeptics-guide-to-ai-artificial-intelligence/", projects: ["trust"] },
  { type: "media", label: "Interview", title: "AI and Human-Centered Design", authors: [], year: 2026, venue: "Ontario Council of University Libraries, Beyond the Algorithm Reading Club, 25 March 2026. Interview with Dr. Fan", url: "https://www.youtube.com/watch?v=QGzupOO6t3k", caseStudies: ["public"] },
  { type: "media", label: "Newspaper interview", title: "AI companions fill emotional gaps--and create legal ones", authors: [], year: 2025, venue: "*Canadian Affairs*, 17 November 2025. Interview with Dr. Fan", url: "https://www.canadianaffairs.news/2025/11/17/ai-companions-fill-emotional-gaps-and-create-legal-ones/", projects: ["unseen-hands"] },
  { type: "media", label: "Newspaper interview", title: "How AI is redefining intimacy", authors: [], year: 2025, venue: "*Canadian Affairs*, 30 October 2025. Interview with Dr. Fan", url: "https://www.canadianaffairs.news/2025/10/30/fk-dating-how-ai-is-redefining-intimacy/", projects: ["unseen-hands"] },
  { type: "media", label: "Radio interview", title: "AI Companions", authors: [], year: 2025, venue: "CBC Nova Scotia, 5 September 2025. Interview with Dr. Fan", projects: ["unseen-hands"] },
  { type: "media", label: "Newspaper interview", title: "People are turning to AI for emotional support. Are chatbots up to the job?", authors: [], year: 2025, venue: "*CBC News*, 29 August 2025. Interview with Dr. Fan", url: "https://www.cbc.ca/news/business/companion-ai-emotional-support-chatbots-1.7620087", projects: ["unseen-hands"] },
  { type: "media", label: "Newspaper interview", title: "Why ChatGPT is casting unfair suspicion upon the em dash", authors: [], year: 2025, venue: "*Globe and Mail*, 10 August 2025. Interview with Dr. Fan", url: "https://www.theglobeandmail.com/life/article-em-dash-artificial-intelligence-punctuation-authorship", projects: ["ai-writing-creativity"] },
  { type: "media", label: "Newspaper feature", title: "Illuminating risks and responsibilities to boost benefits", labProfile: true, authors: [], year: 2025, venue: "*Globe and Mail*, 18 June 2025. Features Dr. Fan", url: "https://www.theglobeandmail.com/business/adv/article-illuminating-risks-and-responsibilities-to-boost-benefits/" },
  { type: "media", label: "Newspaper feature", title: "Amplifying innovation with diversity and inclusion", labProfile: true, authors: [], year: 2025, venue: "*Globe and Mail*, 8 March 2025. Features Dr. Fan", url: "https://www.theglobeandmail.com/life/adv/article-amplifying-innovation-with-diversity-and-inclusion/" },
  { type: "media", label: "Op-ed", title: "It’s easier than ever for bad actors to steal women’s faces – and even their voices. We must do more to prevent it.", authors: ["Lai-Tze Fan", "Mary Wells", "Ashley Rose Mehlenbacher"], year: 2024, venue: "*Toronto Star*, 1 October 2024", url: "https://www.thestar.com/opinion/contributors/its-easier-than-ever-for-bad-actors-to-steal-womens-faces-and-even-their-voices/article_a46b2bf4-7aaf-11ef-bd0c-07598cce42f2.html", projects: ["trust"] },
  { type: "media", label: "Radio interview", titleStyle: "italic", title: "The Mike Farwell Show", authors: [], year: 2024, venue: "CityNews, Kitchener, Canada, 22 January 2024. Interview with Dr. Fan", url: "https://kitchener.citynews.ca/2024/01/22/monday-january-22nd-2023", caseStudies: ["public"] },
  { type: "media", label: "News coverage", title: "Is Alexa sexist? In short, yes.", authors: [], year: 2023, venue: "*Waterloo News*, University of Waterloo, 7 December 2023. On Dr. Fan’s research into the gendered design of Amazon’s Alexa", url: "https://uwaterloo.ca/news/media/alexa-sexist-short-yes", projects: ["unseen-hands"] },
  { type: "media", label: "News coverage", title: "University of Waterloo research finds Amazon’s Alexa reinforces gender stereotypes. Here’s how.", authors: ["Reanna Julien"], year: 2023, venue: "*Toronto Star*, 11 December 2023. On Dr. Fan’s research into the gendered design of Amazon’s Alexa", url: "https://www.thestar.com/news/gta/university-of-waterloo-research-finds-amazons-alexa-reinforces-gender-stereotypes-heres-how/article_9aedf3c6-951e-11ee-ad75-43dd81a1d7a3.html", projects: ["unseen-hands"] },
  { type: "media", label: "Podcast interview", title: "Episode 6: Gendered AI and Editorial Labour in Digital Culture with Lai-Tze Fan", authors: [], year: 2023, venue: "*Off Center*, University of Bergen, 10 October 2023. Also published in *electronic book review*, 11 February 2024", url: "https://creators.spotify.com/pod/profile/off-center/episodes/Episode-6-Gendered-AI-and-Editorial-Labour-in-Digital-Culture-with-Lai-Tze-Fan-e2aae1p", projects: ["unseen-hands"] },
  { type: "media", label: "Podcast interview", title: "Process, Context, and Labour: An AI Roundtable with Lai-Tze Fan and Douglas Luman", authors: [], year: 2023, venue: "*Writing the Rapids*, 29 August 2023", url: "https://open.spotify.com/episode/74H1ipS3r2LqtHGZxU7bH6", projects: ["ai-writing-creativity"] },
  { type: "media", label: "Podcast interview", title: "Navigating Artificial Intelligence in the Classroom", authors: [], year: 2023, venue: "*Podagogies*, Toronto Metropolitan University, 5 June 2023. Interview with Dr. Fan", url: "https://soundcloud.com/user-305224768-967971769/navigating-artificial-intelligence-in-the-classroom", caseStudies: ["public"] },
  { type: "media", label: "Podcast interview", title: "How worried should we be about ChatGPT?", authors: [], year: 2023, venue: "*Big Thinking*, Federation for the Humanities and Social Sciences, 19 April 2023. Interview with Dr. Fan", url: "https://www.federationhss.ca/en/how-worried-should-we-be-about-chatgpt", projects: ["trust"], highlight: true }
];
