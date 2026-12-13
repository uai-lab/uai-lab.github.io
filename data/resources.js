/*
  RESOURCES (resources.html)
  Tools, methods, teaching materials, and recordings of talks and interviews.
  Entries with hidden: true are drafts: kept here but not shown on the site. Hidden now: Youth AI literacy toolkit and PRRISM.
  (Media coverage is listed in outputs.js; community partners are in about.js.)

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Empty text ("") or empty lists ([]) are simply hidden on the site. Fill them in when you can.
  - "year" shows under the type, for example "2026".
  - PDFs live in assets/docs/. A url ending in .pdf opens in a new tab and is marked “PDF”.
*/

window.LAB = window.LAB || {};

LAB.resources = {
  tools: [
    { title: "PRRISM", hidden: true /* HIDDEN while a grant is under review */, type: "Research tool", description: "A bilingual RAG research tool synthesizing ethical benchmarks and frameworks for institutional AI.", url: "", license: "" },
    { title: "Critical discourse analysis template: data privacy and surveillance", type: "Method", year: "2025", description: "By Dr. Kem-Laurin Lubin and Dr. Lai-Tze Fan. A fill-in template for analyzing how a text, such as a company’s website or a government statement, uses persuasive language to justify or challenge privacy, data, and surveillance practices.", url: "assets/docs/lubin-fan-critical-discourse-analysis-template.pdf", license: "" }
  ],
  teaching: [
    { title: "Responsible Consultant-in-Training Notebook", type: "Training notebook", year: "2026", description: "By Dr. Lai-Tze Fan and Dr. Jin Sol Kim. A fill-in notebook that guides consultants-in-training through diagnosing a client’s problem, mapping power, making defensible and ethical recommendations, and reflecting on the results.", url: "assets/docs/fan-kim-responsible-consultant-in-training-notebook.pdf", license: "" },
    { title: "*EnTwine* teaching resources", type: "Repository", year: "2026", description: "Open materials for teaching critical and creative storytelling with the digital storytelling platform Twine. They accompany Dr. Fan’s 2026 edited collection *EnTwine: A Critical and Creative Companion to Teaching with Twine*, co-edited with Emily Christina Murphy. [Read the book on the publisher’s site](https://www.fulcrum.org/concern/monographs/gh93h2880).", url: "https://entwine-collection.github.io/EnTwineCollectionResources/", license: "" },
    { title: "Youth AI literacy toolkit", hidden: true /* DRAFT: delete to publish */, type: "Toolkit (early development)", description: "A free, bilingual toolkit for reading AI-synthesized images critically.", url: "", license: "" }
  ],

  /*
    Talks and interviews: recordings of Lab talks, panels, and interviews, grouped by case study.
    caseStudy is one of: software (Case Study 1), data (2), hardware (3), public (4).
    kind is "audio" (shows “Listen”) or "video" (shows “Watch”). transcript is an optional second link;
    more is an optional list of other links, each { label: "…", url: "…" }.
    Links from YouTube, Vimeo, Spotify, SoundCloud, and Echo360 also get a “Play here” button that loads the player on the page;
    other sites (such as PIRSA) open as links only.
  */
  recordings: [
    { title: "AI and Human-Centered Design", type: "Interview", kind: "video", year: "2026", caseStudy: "software", venue: "Ontario Council of University Libraries, Beyond the Algorithm Reading Club, 25 March 2026.", url: "https://www.youtube.com/watch?v=QGzupOO6t3k", more: [{ label: "Event page", url: "https://ocul.on.ca/may-2026-ai-ethics-reading-club-human-centered-design" }] },
    { title: "Episode 6: Gendered AI and Editorial Labour in Digital Culture with Lai-Tze Fan", type: "Podcast interview", kind: "audio", year: "2024", caseStudy: "software", venue: "Scott Rettberg with Dr. Fan. *Off Center* podcast, published in *electronic book review*, 11 February 2024.", url: "https://creators.spotify.com/pod/profile/off-center/episodes/Episode-6-Gendered-AI-and-Editorial-Labour-in-Digital-Culture-with-Lai-Tze-Fan-e2aae1p", transcript: "https://electronicbookreview.com/essay/episode-6-gendered-ai-and-editorial-labour-in-digital-culture-with-lai-tze-fan/" },
    { title: "Process, Context, and Labour: An AI Roundtable with Lai-Tze Fan and Douglas Luman", type: "Podcast interview", kind: "audio", year: "2023", caseStudy: "software", venue: "*Writing the Rapids*, 29 August 2023.", url: "https://open.spotify.com/episode/74H1ipS3r2LqtHGZxU7bH6" },
    { title: "How worried should we be about ChatGPT?", type: "Podcast interview", kind: "audio", year: "2023", caseStudy: "software", venue: "*Big Thinking* podcast, Federation for the Humanities and Social Sciences, 19 April 2023.", url: "https://www.federationhss.ca/en/how-worried-should-we-be-about-chatgpt" },
    { title: "E.Q. vs. I.Q.: Testing Gendered Artificial Intelligence in Apple’s Siri", type: "Speaker series lecture", kind: "video", year: "2023", caseStudy: "software", venue: "Sherman Centre for Digital Scholarship, McMaster University, Canada, 21 March 2023.", url: "https://echo360.ca/media/0cb01c76-d32d-436a-99a2-762746722966/public" },
    { title: "Unseen Hands: On the Gendered Design of Virtual Assistants and the Limits of Creative AI", type: "Keynote", kind: "video", year: "2021", caseStudy: "software", venue: "2021 Meeting of the Electronic Literature Organization, University of Bergen, Norway, and Aarhus University, Denmark, 26 May 2021.", url: "https://vimeo.com/555311411" },
    { title: "Establishing/Regaining Trust Through Science Communication", type: "Panel", kind: "video", year: "2026", caseStudy: "public", venue: "Sci Comm Collider, Perimeter Institute for Theoretical Physics, Waterloo, Canada, 21 October 2026.", url: "https://pirsa.org/26100118" },
    { title: "Trust Issues: Science, Skepticism, & Showing Up", type: "Panel", kind: "video", year: "2025", caseStudy: "public", venue: "Royal Canadian Institute for Science and the Gairdner Foundation, 9 October 2025.", url: "https://www.youtube.com/watch?v=H7-NrDum03M" },
    { title: "AI: Friend or Foe? Dr. Lai-Tze Fan (U Waterloo) versus Dr. Makhan Virdi (NASA)", type: "Debate", kind: "video", year: "2024", caseStudy: "public", venue: "Inaugural Groarke Debate, Trent University, Canada, 10 October 2024.", url: "https://www.youtube.com/watch?v=uZ_7qeOaqow" },
    { title: "Artificial Intelligence: Should it be Trusted?", type: "Panel", kind: "video", year: "2024", caseStudy: "public", venue: "TRuST Scholarly Network Lecture Series, University of Waterloo, at the Perimeter Institute, Waterloo, Canada, 17 January 2024.", url: "https://www.youtube.com/watch?v=NXZnX5k2m3A" },
    { title: "Navigating Artificial Intelligence in the Classroom", type: "Podcast interview", kind: "audio", year: "2023", caseStudy: "public", venue: "*Podagogies*, Toronto Metropolitan University, 5 June 2023.", url: "https://soundcloud.com/user-305224768-967971769/navigating-artificial-intelligence-in-the-classroom" }
  ]
};
