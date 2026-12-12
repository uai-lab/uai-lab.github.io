/*
  JOIN US (join.html)
  Ways to join the Lab and open positions. Openings whose deadline has passed hide themselves.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Empty text ("") or empty lists ([]) are simply hidden on the site. Fill them in when you can.
  - Dates can be "YYYY-MM-DD" (2027-01-21), "YYYY-MM" (2025-09), or just "YYYY" (2025).
*/

window.LAB = window.LAB || {};

LAB.join = {
  intro: "We train undergraduate students, graduate students, and postdoctoral fellows from multiple Faculties across the University of Waterloo--most especially in Arts, Engineering, and Math. Members gain hands-on experience across the full research cycle, from literature reviews and data analysis to game design and public workshops.",
  paths: [
    { title: "Undergraduate students", text: "Undergraduates help facilitate and analyze workshops, contribute to toolkit and game design, and co-author conference presentations and publications." },
    { title: "Graduate students", text: "Graduate students co-develop research tools and methods, help lead sessions with industry, policy, and community partners, and co-organize conference panels and workshops." },
    { title: "Postdoctoral fellows", text: "Postdoctoral fellows coordinate partnerships across sectors, lead Lab research projects, and provide mentorship to students." }
  ],
  /*
    Each opening has a title, a deadline ("YYYY-MM-DD"; the opening hides itself after that day),
    an optional url, a description (one or more paragraphs), and details (label and text pairs).
    Email addresses in the text become clickable automatically.
  */
  openings: [
    {
      title: "Undergraduate Research Assistants (5 positions): TRuST and Innovation",
      deadline: "2027-01-10",
      url: "",
      description: [
        "The TRuST Scholarly Network, co-directed by Dr. Lai-Tze Fan and Nobel Laureate Donna Strickland, studies and promotes informed trust in scientific, technical, and health-related information. Its two-year initiative TRuST and Innovation, supported by the University of Waterloo’s Global Futures Fund, works with researchers, industry, policymakers, and community partners to identify 15 real-world case studies of trust and innovation across Waterloo’s five Global Futures: Societal, Technological, Health, Economic, and Sustainable."
      ],
      details: [
        { label: "What you’ll do", text: "Help recruit and interview case study stakeholders, facilitate stakeholder meetings, and find patterns and themes in interview transcripts, working with a cohort of five research assistants." },
        { label: "Who can apply", text: "University of Waterloo undergraduates in any program and any year. You must not be on co-op in Winter 2027 (co-op afterward is fine), and you must stay enrolled through the end of Fall 2027. Applicants from every discipline are welcome to make a case for one or more Global Futures." },
        { label: "Skills", text: "Communication and comfort speaking with external stakeholders, teamwork, critical thinking, academic writing, time management, and adaptability." },
        { label: "Terms", text: "Part-time, starting February 1, 2027. Hybrid, with some local travel to meet stakeholders. $25 to $32 per hour, plus a transit or gas allowance for local travel." },
        { label: "How to apply", text: "Email a CV and a one-page cover letter to Dr. Fan at lychee@uwaterloo.ca, cc’ing TRuST Research Project Coordinator Mary Culham at mculham@uwaterloo.ca, by 11:59 p.m. on January 10, 2027. In your letter, say which Global Future(s) interest you and why. You may also briefly describe your connections or contributions to equity, diversity, and inclusion. Interviews begin the week of January 18, 2027. University of Waterloo students can also find this posting on WaterlooWorks (job ID 498509)." },
        { label: "Equity", text: "We encourage applications from members of equity-deserving groups. If you need accommodations at any stage of the hiring process, please let us know." }
      ]
    }
  ],

  /* Shown on the Join us page under “Good to know”. */
  notes: [
    "All positions with Dr. Fan are paid. She does not accept volunteers or interns.",
    "Dr. Fan is not currently accepting international graduate students (Master’s or PhD)."
  ],
  contactEmail: "lychee@uwaterloo.ca"
};
