/*
  NEWS AND EVENTS (news.html and the home page)
  Newest items appear first. Events with a full future date appear as upcoming on the home page.

  Editing tips
  - Keep the punctuation exactly as it is: each entry is wrapped in { }, lists in [ ],
    text in "double quotes", and items are separated by commas. One missing comma or quote
    hides this section on the site. If text needs quotation marks, use curly ones: “like this”.
  - Empty text ("") or empty lists ([]) are simply hidden on the site. Fill them in when you can.
  - Dates can be "YYYY-MM-DD" (2027-01-21), "YYYY-MM" (2025-09), or just "YYYY" (2025).
  - "project" can be a project id from research.js to link the item to that project.
*/

window.LAB = window.LAB || {};

/* kind is one of: event, news, award, grant. Optional: project (a project id) and access (a list). */
LAB.news = [
  { kind: "award", date: "2026", title: "Dr. Lai-Tze Fan receives Outstanding Career Achievement Award", time: "", location: "", body: "The Canadian Society for Digital Humanities recognized Dr. Fan with its Outstanding Career Achievement Award.", url: "" },
  { kind: "news", date: "2025", title: "Dr. Fan becomes Co-Director of the TRuST Network", time: "", location: "", body: "Dr. Fan now co-directs TRuST alongside Nobel Laureate Donna Strickland and advising Dean Mary Wells, with a shared focus on responsible AI design, training, and implementation.", url: "" },
  { kind: "event", date: "2025", title: "Plenary at the IEEE Technology & Ethics symposium", time: "", location: "", body: "Dr. Fan demonstrated the lab’s critical discourse analysis method for facial recognition with engineers and practitioners.", url: "", project: "responsible-frt" },
  { kind: "news", date: "2025", title: "Dr. Fan joins the Faculty of Arts AI Taskforce", time: "", location: "", body: "As an inaugural member, Dr. Fan helps shape the Faculty’s plans for AI research and curricula.", url: "" },
  { kind: "news", date: "2024", title: "250 middle school students explore creative AI", time: "", location: "", body: "Lab workshops on creative and critical prompt engineering at Sunnyside Middle School in Kitchener led to a public art exhibition of students’ work.", url: "", project: "ai-assistants" },
  { kind: "news", date: "2024", title: "AI consulting for a United Nations global risks report", time: "", location: "", body: "Dr. Fan served as an AI consultant on a global risks report published by the United Nations Environment Programme and the International Science Council.", url: "" },
  { kind: "news", date: "2023", title: "The U&AI Lab opens", time: "", location: "", body: "The lab opened with infrastructure funded by the Canada Foundation for Innovation’s John R. Evans Leaders Fund.", url: "" },
  { kind: "award", date: "2023", title: "Arts Outstanding Research Award", time: "", location: "", body: "Dr. Fan received Waterloo’s Arts Outstanding Research Award, as its only non-tenured recipient.", url: "" }
];
