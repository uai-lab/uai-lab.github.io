/*
  JOIN US (join.html)
  Ways to join the lab and open positions. Openings whose deadline has passed hide themselves.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Empty text ("") or empty lists ([]) are simply hidden on the site. Fill them in when you can.
  - Dates can be "YYYY-MM-DD" (2027-01-21), "YYYY-MM" (2025-09), or just "YYYY" (2025).
*/

window.LAB = window.LAB || {};

LAB.join = {
  intro: "We train undergraduate students, graduate students, and postdoctoral fellows from the Arts, Engineering, and Math. Members gain hands-on experience across the full research cycle, from literature reviews and data analysis to game design and public workshops.",
  paths: [
    { title: "Undergraduate students", text: "Undergraduates help facilitate and analyze workshops, contribute to toolkit and game design, and co-author publications." },
    { title: "Graduate students", text: "Graduate students co-develop research tools and methods, help lead sessions with industry, policy, and community partners, and co-organize conference panels and workshops." },
    { title: "Postdoctoral fellows", text: "Postdoctoral fellows coordinate partnerships across sectors and lead parts of the lab’s research projects." }
  ],
  openings: []
};
