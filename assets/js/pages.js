/* U&AI Lab: page layouts.
   Says which sections appear on each page, and in what order. The text comes from data/; the design
   (styles, header, footer, cards, rows, photo viewer) comes from the shared template at
   https://github.com/uai-lab/site-template. You shouldn't need to edit this file to change text. */
(function () {
  "use strict";

  const D = window.LAB || (window.LAB = {});
  const main = document.getElementById("main");
  if (!main) return;
  if (!window.SiteTemplate) { main.innerHTML = '<p class="wrap">This page could not load its design files. Please refresh, or try again in a few minutes.</p>'; return; }

  const STATUS = { ongoing: "Ongoing", completed: "Completed", development: "Early development" };
  const T = window.SiteTemplate(D, {
    name: "U&AI Lab",
    /* The label on a project card. */
    cardTag: (p) => STATUS[p.status] || "",
    sections: { site: { name: "U&AI Lab" }, about: {}, researchIntro: "", caseStudies: [], projects: [], people: [], peoplePhotos: [], outputs: [], news: [], resources: {}, join: { paths: [], openings: [] } },
    drafts: ["projects", "outputs", "news", "resources.tools", "resources.teaching", "resources.recordings"],
    /* Fields that hold links, ids, and file paths, where "--" stays as typed. */
    rawKeys: /^(id|url|universityUrl|email|contactEmail|directorEmail|photo|image|src|project|projects|caseStudies|caseStudy|team|date|endDate|deadline|kind|status)$/
  });
  const { S, page, esc, emph, rich, plain, unlink, list, paras, parseDate, timeTag, today, isUpcoming, dateRange, param, byDateDesc, link, extLink, linkItem, art, visual, arrow, mail, slug, playerHtml, projects, projectHref, setTitle, head, split, wide, projectCard, newsCard, newsRow, mediaRow, resRow, notFound, photoRow, cardRow, start } = T;
  D.join.paths = D.join.paths || [];
  D.join.openings = D.join.openings || [];

  /* LinkedIn, Google Scholar, and ORCID links show their logo. */
  const iconFor = (u) => (/linkedin\.com/.test(u) ? "linkedin" : /scholar\.google/.test(u) ? "scholar" : /orcid\.org/.test(u) ? "orcid" : "");
  /* A list with a small arrow before each item (partners, funding, funders, affiliations). */
  const arrows = (items) => (items.length ? `<ul class="arrow-list">${items.map((x) => `<li>${x}</li>`).join("")}</ul>` : "");
  const bare = (name) => String(name).replace(/^(Dr\.|Prof\.)\s+/, "");
  const people = new Map(D.people.map((p) => [p.id, p]));
  const caseStudyMap = new Map(D.caseStudies.map((t) => [t.id, t]));
  /* "Case Study 1: Title" when the case study has a number. */
  const csName = (t) => (t.number ? `Case Study ${t.number}: ${t.title}` : t.title);
  /* Menus use the descriptive subtitle: “Case Study 3: AI hardware and the environment”. */
  const csLong = (t) => (t.number ? `Case Study ${t.number}: ${plain(t.subtitle || t.title)}` : plain(t.subtitle || t.title));
  const personByName = new Map(D.people.map((p) => [bare(p.name), p]));

  const personHref = (p) => `person.html?id=${encodeURIComponent(p.id)}`;
  const hasBio = (p) => list(p.bio).length > 0;
  /* Same person if first and last names match, so “Cecilia A.W. Martin” in a citation matches “Cecilia Martin”. */
  const sameName = (a, b) => { const x = bare(a).trim().split(/\s+/), y = bare(b).trim().split(/\s+/); return x[0] === y[0] && x[x.length - 1] === y[y.length - 1]; };
  const initials = (name) => { const w = bare(name).split(/\s+/).filter(Boolean); return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase(); };

  const OUTPUT_TYPES = {
    book: "Book", issue: "Edited special issue", article: "Journal article", proceedings: "Conference proceedings",
    chapter: "Book chapter", elit: "Electronic literature", essay: "Essay", entry: "Encyclopedia entry",
    resource: "Professional resource", interview: "Interview", discussion: "Published discussion", review: "Book review",
    report: "Report", edition: "Digital edition",
    creative: "Research-creation", exhibition: "Exhibition", performance: "Performance",
    talk: "Invited talk", conference: "Conference presentation", poster: "Poster", demo: "Tool demonstration",
    workshop: "Workshop", media: "Press coverage", podcast: "Podcast", dataset: "Dataset", software: "Software"
  };
  /* The "Type" filter on the Outputs page groups the types above. A type may sit in more than one group:
     conference proceedings are listed under both Publications and Conference presentations. */
  const OUTPUT_GROUPS = [
    ["publications", "Publications", ["book", "issue", "article", "proceedings", "chapter", "elit", "essay", "entry", "resource", "interview", "discussion", "review", "report", "edition"]],
    ["research-creation", "Research-creation", ["creative", "exhibition", "performance"]],
    ["talks", "Invited talks (selected)", ["talk"]],
    ["presentations", "Conference presentations (selected)", ["conference", "proceedings"]],
    ["posters", "Posters and tool demonstrations", ["poster", "demo"]],
    ["workshops", "Workshops", ["workshop"]],
    ["media", "Media coverage and interviews", ["media"]],
    ["other", "Other", ["podcast", "dataset", "software"]]
  ];
  /* ---------- tallies and highlights for case studies and projects ---------- */
  const PUB_TYPES = OUTPUT_GROUPS.find((g) => g[0] === "publications")[2];
  const PRES_TYPES = ["talk", "conference", "poster", "demo"];
  /* funding entries are text, or { name: "...", amount: 12345 } (Canadian dollars) to count toward the total. */
  const fundName = (f) => (f && typeof f === "object" ? f.name : f);
  const fundAmount = (f) => (f && typeof f === "object" && Number(f.amount)) || 0;
  const projectOutputs = (ps) => { const ids = ps.map((p) => p.id); return D.outputs.filter((o) => list(o.projects).some((id) => ids.includes(id))); };
  const tallyHtml = (ps, label) => {
    const outs = projectOutputs(ps);
    const money = ps.reduce((n, p) => n + list(p.funding).reduce((m, f) => m + fundAmount(f), 0), 0);
    /* The funding tile shows only when an amount is entered (a grant counted under a parent project has none). */
    const tiles = [
      [outs.filter((o) => PUB_TYPES.includes(o.type)).length, "Publications"],
      [outs.filter((o) => PRES_TYPES.includes(o.type)).length, "Presentations"],
      ...(!money ? [] : [["$" + money.toLocaleString("en-CA"), "Funding (CAD)"]])
    ];
    return `<dl class="tally" aria-label="${esc(plain(label))}">${tiles.map(([n, l]) => `<div><dt>${l}</dt><dd>${n}</dd></div>`).join("")}</dl>`;
  };
  /* The most visible outputs: entries marked highlight: true, or else books, journal work, and creative work first. */
  const RANK = { book: 0, issue: 1, article: 2, chapter: 3, proceedings: 4, elit: 5, creative: 6, exhibition: 6, media: 7 };
  const rankOf = (o) => (o.highlight ? -1 : o.type in RANK ? RANK[o.type] : o.type === "talk" && /keynote|plenary/i.test(o.label || "") ? 7.5 : 9);
  const highlights = (outs, n) => {
    const seen = new Set();
    return outs.map((o, i) => [o, i]).sort((a, b) => rankOf(a[0]) - rankOf(b[0]) || (b[0].year || 0) - (a[0].year || 0) || a[1] - b[1]).map((x) => x[0])
      .filter((o) => { const k = plain(o.title).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, n);
  };
  const groupIndex = (t) => { const i = OUTPUT_GROUPS.findIndex((g) => g[2].includes(t)); return i < 0 ? OUTPUT_GROUPS.length - 1 : i; };
  const GROUPS = ["Director", "Lab Manager", "Faculty Affiliates", "Postdoctoral Fellows", "PhD Students", "Master’s Students", "Undergraduate Students", "Staff", "Visiting Scholars"];

  const authorsHtml = (authors) => list(authors).map((a) => {
    const p = personByName.get(bare(a)) || D.people.find((x) => bare(a).startsWith(bare(x.name) + " ") || sameName(a, x.name));
    return p && hasBio(p) ? `<a class="inline-link" href="${personHref(p)}">${esc(a)}</a>` : esc(a);
  }).join(", ");

  /* MLA: articles, chapters, and conference papers go in quotation marks; books and other stand-alone works in italics. */
  const QUOTED_TYPES = new Set(["issue", "article", "proceedings", "chapter", "elit", "essay", "entry", "resource", "interview", "discussion", "talk", "conference", "poster", "workshop", "media"]);
  /* Add a period unless the text already ends with one (or with ? or !), even inside closing quotes. */
  const stop = (v) => (/[.?!][”’")]*$/.test(plain(v).trim()) ? "" : ".");
  const outputTitle = (o) => {
    const style = o.titleStyle || (QUOTED_TYPES.has(o.type) ? "quote" : "italic");
    if (style === "quote") return `“${emph(o.title)}${stop(o.title)}”`;
    if (style === "plain") return `${emph(o.title)}${stop(o.title)}`;
    return `<cite>${emph(o.title)}</cite>${stop(o.title)}`;
  };
  /* skip: the id of the project whose page shows the row, so the row doesn’t link back to it. */
  const outputRow = (o, skip) => {
    const projs = list(o.projects).map((id) => projects.get(id)).filter(Boolean);
    const cs = list(o.caseStudies).map((id) => caseStudyMap.get(id)).filter(Boolean);
    const shown = projs.filter((p) => p.id !== skip);
    const where = shown.length ? `Project: ${shown.map((p) => `<a class="inline-link" href="${projectHref(p)}">${esc(p.title)}</a>`).join(", ")}` : !projs.length && cs.length ? `${cs.map((t) => `<a class="inline-link" href="research.html#case-study-${esc(t.id)}">${esc(csName(t))}</a>`).join(", ")}` : "";
    return `<li>
      <p class="k">${esc(o.label || OUTPUT_TYPES[o.type] || o.type)}</p>
      <div>
        <p class="cite-line">${list(o.authors).length ? `${authorsHtml(o.authors)}${o.year ? ` (${esc(o.year)})` : ""}. ` : ""}${outputTitle(o)}${o.venue ? ` ${rich(o.venue)}${stop(o.venue)}` : ""}</p>
        ${o.url ? playerHtml(o.url, o.title) : ""}
        ${o.url || where ? `<p class="sub">${o.url ? (/^https?:/.test(o.url) ? extLink(o.url, "View", o.title) : `<a class="inline-link" href="${esc(o.url)}">View<span class="visually-hidden">: ${esc(unlink(o.title))}</span></a>`) : ""}${o.url && where ? " &nbsp; " : ""}${where}</p>` : ""}
      </div>
    </li>`;
  };

  /* note: an optional project role shown under the name, such as “Research Lead”. href: a link for people outside the Lab. */
  const personCard = (p, note, href) => {
    const inner = `
      <div class="img">${p.photo ? `<img src="${esc(p.photo)}" alt="">` : art(p.name)}${p.photo ? "" : `<span class="initials" aria-hidden="true">${esc(initials(p.name))}</span>`}</div>
      <h3 class="t">${esc(p.name)}</h3>
      ${note ? `<p class="when">${esc(note)}</p>` : ""}
      <p class="sub">${esc(p.title)}</p>`;
    const link = href || (hasBio(p) ? personHref(p) : "");
    return `<li class="card person">${link ? `<a href="${esc(link)}">${inner}</a>` : `<div>${inner}</div>`}</li>`;
  };
  /* A project's team lists Lab members by id ("jin-sol-kim"), or { id, note } to add a role,
     or { id, title, note } to show a different title on this project only,
     or { name, title, url, note } for someone outside the Lab. */
  const teamIds = (pr) => list(pr.team).map((x) => (typeof x === "string" ? x : x && x.id)).filter(Boolean);
  const teamCard = (x) => {
    if (typeof x === "string") return people.has(x) ? personCard(people.get(x)) : "";
    if (x && x.id) return people.has(x.id) ? personCard(x.title ? { ...people.get(x.id), title: x.title } : people.get(x.id), x.note) : "";
    return x && x.name ? personCard({ name: x.name, title: x.title || "", photo: "" }, x.note, x.url) : "";
  };

  const pages = {};

  pages.home = () => {
    setTitle("");
    const upcoming = D.news.filter(isUpcoming).sort((a, b) => parseDate(a.date) - parseDate(b.date));
    const soon = upcoming[0];
    const later = upcoming.slice(1);
    const latest = D.news.filter((n) => !isUpcoming(n)).sort(byDateDesc).slice(0, 4);
    return `
    <section class="wrap intro" aria-labelledby="intro-title">
      <h1 id="intro-title"><span class="visually-hidden">${esc(S.name)}. </span>${S.tagline.split("\n").map((l) => emph(l).replace(/ (\S+)$/, "&nbsp;$1")).join("<br>")}</h1>
      <p>${esc(S.intro)}</p>
    </section>
    ${D.caseStudies.length ? `<section class="wrap sec" aria-labelledby="s-research">
      <h2 class="sec-title" id="s-research">Our research</h2>
      <ul class="grid g4 home-grid">${D.caseStudies.map((t) => `
        <li class="card"><a href="research.html#case-study-${esc(t.id)}">
          <div class="img">${visual("", "cs-" + t.id)}</div>
          ${t.number ? `<p class="when">Case Study ${esc(t.number)}</p>` : ""}
          <h3 class="t">${esc(t.title)}</h3>
          ${t.subtitle ? `<p class="sub"><strong>${esc(t.subtitle)}</strong></p>` : ""}
        </a></li>`).join("")}</ul>
      ${arrow("research.html", "All research and projects")}
    </section>` : ""}
    ${soon ? `<section class="wrap sec" aria-labelledby="s-soon"><div class="soon">
      <div><h2 id="s-soon">Coming soon</h2>${soon.image ? `<img class="soon-img" src="${esc(soon.image)}" alt="${esc(soon.imageAlt || "")}" loading="lazy">` : ""}</div>
      <div><p class="when">${dateRange(soon)}</p><h3 class="t">${emph(soon.title)}</h3><p>${esc(unlink(soon.body))}</p>${arrow(soon.url || "news.html", "Read more")}</div>
    </div></section>` : ""}
    ${later.length ? `<section class="wrap sec" aria-labelledby="s-events">
      <h2 class="sec-title" id="s-events">More events</h2>
      <ul class="grid g3 home-grid">${later.slice(0, 3).map((n) => newsCard(n)).join("")}</ul>
      ${arrow("news.html", "All events")}
    </section>` : ""}
    ${latest.length ? `<section class="wrap sec" aria-labelledby="s-news">
      <h2 class="sec-title" id="s-news">News</h2>
      <ul class="grid g4 home-grid">${latest.map((n) => newsCard(n, true)).join("")}</ul>
      ${arrow("news.html", "All news")}
    </section>` : ""}
    ${D.outputs.length ? `<section class="wrap sec" aria-labelledby="s-outputs"><div class="promo">
      <div>
        <h2 class="sec-title" id="s-outputs">Our outputs</h2>
        <p>Publications, research-creation, invited talks, conference presentations, posters and demos, workshops, and media coverage and interviews from the Lab.</p>
        ${arrow("outputs.html", "Browse all outputs")}
      </div>
      <div class="img">${art("outputs-archive-promo")}</div>
    </div></section>` : ""}`;
  };

  pages.about = () => {
    setTitle("About");
    const A = D.about;
    const gallery = list(A.gallery);
    const profiles = D.outputs.filter((o) => o.labProfile);
    return head("About", A.lede) +
      (list(A.mission).length ? split("mission", "What we do", `<div class="prose">${paras(A.mission)}</div>`) : "") +
      (list(A.history).length ? split("history", "History", `<ol class="timeline">${A.history.map((h) => `<li><span class="year">${esc(h.year)}</span><span>${rich(h.text)}</span></li>`).join("")}</ol>`) : "") +
      (profiles.length ? split("in-the-media", "The Lab in the media", `<ul class="plain-list arrow-list">${profiles.map((o) => `<li><p>${link(o.url, outputTitle(o))}</p>${o.venue ? `<p class="sub">${rich(o.venue)}</p>` : ""}</li>`).join("")}</ul>`) : "") +
      (gallery.length ? wide("lab-life", "Lab life", `<ul class="grid g3 home-grid">${gallery.map((g) => `<li class="card"><figure style="margin:0"><div class="img">${g.src ? `<img src="${esc(g.src)}" alt="${esc(g.alt)}">` : ""}</div><figcaption class="sub">${esc(g.caption)}</figcaption></figure></li>`).join("")}</ul>`) : "") +
      (list(A.funders).length ? split("funders", "Funders", `<ul class="plain-list arrow-list">${A.funders.map((f) => `<li><p>${link(f.url, esc(f.name))}</p>${f.detail ? `<p class="sub">${esc(f.detail)}</p>` : ""}</li>`).join("")}</ul>`) : "") +
      (list(A.affiliations).length ? split("affiliations", "Affiliations", `<ul class="plain-list arrow-list">${A.affiliations.map((a) => `<li>${link(a.url, esc(a.name))}</li>`).join("")}</ul>`) : "") +
      (list(A.partners).length ? split("partners", "Community partners", `<ul class="plain-list arrow-list">${A.partners.map((c) => `<li><p>${link(c.url, esc(c.name))}</p>${c.description ? `<p class="sub">${rich(c.description)}</p>` : ""}</li>`).join("")}</ul>`) : "") +
      (S.landAcknowledgement ? split("land", "Land acknowledgement", `<p class="prose land-ack">${esc(S.landAcknowledgement)}</p>`) : "");
  };

  pages.research = () => {
    setTitle("Research and projects");
    const caseStudyRows = D.caseStudies.map((t) => {
      const count = D.projects.filter((p) => list(p.caseStudies).includes(t.id)).length;
      return `<li id="case-study-${esc(t.id)}">
        <p class="k">${t.number ? `Case Study ${esc(t.number)}<br>` : ""}${count} project${count === 1 ? "" : "s"}</p>
        <div><h3 class="t">${t.number ? `<span class="visually-hidden">Case Study ${esc(t.number)}: </span>` : ""}${esc(t.title)}</h3>${t.subtitle ? `<p class="cs-sub">${esc(t.subtitle)}</p>` : ""}<p>${esc(t.summary)}</p>
        ${list(t.disciplines).length ? `<p class="sub">${esc(t.disciplines.join(", "))}</p>` : ""}
        ${count ? `<p style="margin-top:0.5rem">${arrow(`research.html?cs=${encodeURIComponent(t.id)}#projects`, "See projects").replace('class="arrow"', 'class="arrow" style="margin-top:0;font-size:1rem"')}</p>` : ""}</div>
      </li>`;
    }).join("");
    const filters = `
      <form class="filters" id="project-filters" aria-label="Filter projects">
        <div><label for="f-case-study">Case study</label><select id="f-case-study"><option value="">All case studies</option>${D.caseStudies.map((t) => `<option value="${esc(t.id)}">${esc(csLong(t))}</option>`).join("")}</select></div>
        <div><label for="f-status">Status</label><select id="f-status"><option value="">All</option>${Object.entries(STATUS).filter(([k]) => D.projects.some((p) => p.status === k)).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select></div>
      </form>
      <p class="result-count" id="project-count" role="status" aria-live="polite"></p>
      ${cardRow("Projects", [], { id: "project-list", scroll: false })}`;
    return head("Research and projects", D.researchIntro) + wide("case-studies", "Case studies", `<ul class="rows">${caseStudyRows}</ul>`) + wide("projects", "Projects", filters);
  };

  const initResearch = () => {
    const csSel = document.getElementById("f-case-study");
    const status = document.getElementById("f-status");
    const out = document.getElementById("project-list");
    const count = document.getElementById("project-count");
    const initial = param("cs");
    if (initial && caseStudyMap.has(initial)) csSel.value = initial;
    const apply = () => {
      const items = D.projects.filter((p) => (!csSel.value || list(p.caseStudies).includes(csSel.value)) && (!status.value || p.status === status.value));
      out.innerHTML = items.length ? items.map((p) => projectCard(p, true)).join("") : `<li class="empty">No projects match these filters. Try choosing “All case studies.”</li>`;
      count.textContent = `Showing ${items.length} of ${D.projects.length} projects`;
    };
    csSel.addEventListener("change", apply);
    status.addEventListener("change", apply);
    apply();
  };

  pages.project = () => {
    const p = projects.get(param("id"));
    if (!p) return notFound("Project");
    setTitle(p.title);
    const team = list(p.team).map(teamCard).filter(Boolean);
    const outs = D.outputs.filter((o) => list(o.projects).includes(p.id)).sort((a, b) => (b.year || 0) - (a.year || 0));
    const facts = [
      ["Status", esc(STATUS[p.status] || "")],
      ["Years", esc(p.years)],
      ["Case studies", list(p.caseStudies).map((id) => caseStudyMap.get(id)).filter(Boolean).map((t) => `<a class="inline-link" href="research.html?cs=${encodeURIComponent(t.id)}#projects">${esc(csName(t))}</a>`).join("<br>")],
      ["Partners", arrows(list(p.partners).map((c) => (typeof c === "string" ? esc(c) : link(c.url, esc(c.name)))))],
      ["Funding", arrows(list(p.funding).map((f) => esc(fundName(f))))]
    ].filter(([, v]) => v);
    return `<article>
      ${head(p.title, p.summary, `<a class="back" href="research.html#projects"><span aria-hidden="true">←</span> All projects</a>`)}
      <div class="wrap">${tallyHtml([p], "This project at a glance")}</div>
      <div class="wrap" style="margin-bottom:clamp(2rem,4vw,3rem)">${p.image
        ? `<div class="project-img"><button type="button" class="photo-open" data-credit="${esc(p.imageCredit || "")}"><img src="${esc(p.image)}" alt="${esc(plain(p.imageAlt || ""))}"><span class="visually-hidden"> (enlarge)</span></button></div>`
        : `<div class="promo-img" style="aspect-ratio:21/9;overflow:hidden">${art(p.id)}</div>`}</div>
      <section class="wrap"><div class="split">
        <h2 class="visually-hidden">About this project</h2>
        <dl class="facts">${facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
        <div class="prose">${list(p.description).length ? paras(p.description) : `<p>${esc(p.summary)}</p>`}</div>
      </div></section>
      ${team.length ? wide("team", "Team", `<ul class="grid g4 home-grid">${team.join("")}</ul>`, true) : ""}
      ${outs.length <= 5 && outs.length ? wide("outputs", "Outputs", `<ul class="rows">${outs.map((o) => outputRow(o, p.id)).join("")}</ul>`, true) : ""}
      ${outs.length > 5 ? wide("outputs", "Selected outputs", `<ul class="rows">${highlights(outs, 5).map((o) => outputRow(o, p.id)).join("")}</ul><p class="more-link">${arrow(`outputs.html?project=${encodeURIComponent(p.id)}`, `See all ${outs.length} outputs from this project`)}</p>`, true) : ""}
      ${list(p.gallery).length ? `<section class="wrap wide-sec">${photoRow("photos", "Photos", p.gallery)}</section>` : ""}
    </article>`;
  };

  pages.people = () => {
    setTitle("People");
    const current = D.people.filter((p) => p.status !== "alumni" && p.group !== "Affiliated researchers");
    const groups = GROUPS.map((g) => [g, current.filter((p) => p.group === g)]).filter(([, ps]) => ps.length);
    /* Affiliated researchers: their own entries, plus past members who also have an "affiliated" title and link. */
    const affiliated = D.people.filter((p) => p.group === "Affiliated researchers" && p.status !== "alumni")
      .concat(D.people.filter((p) => p.affiliated && !p.affiliated.after).map((p) => ({ name: p.name, title: p.affiliated.title, url: p.affiliated.url })));
    /* after: the id of the person this one follows in the list (the end of the list if that id isn't there). */
    D.people.filter((p) => p.affiliated && p.affiliated.after).forEach((p) => {
      const i = affiliated.findIndex((x) => x.id === p.affiliated.after);
      affiliated.splice(i < 0 ? affiliated.length : i + 1, 0, { name: p.name, title: p.affiliated.title, url: p.affiliated.url });
    });
    const alumni = D.people.filter((p) => p.status === "alumni");
    const slug = (g) => "g-" + g.toLowerCase().replace(/[^a-z]+/g, "-");
    const groupHtml = ([g, ps]) => `<section aria-labelledby="${slug(g)}"><h3 id="${slug(g)}" style="font-size:1.1rem;font-weight:600;margin-bottom:1rem">${esc(g)}</h3><ul class="grid g4 home-grid">${ps.map((x) => personCard(x)).join("")}</ul></section>`;
    /* The Director and the Lab Manager sit side by side, in two columns. */
    const lead = groups.filter(([g]) => g === "Director" || g === "Lab Manager");
    return head("People", "The researchers, students, and collaborators of the U&AI Lab, past and present.") +
      (D.peoplePhotos.length ? `<div class="wrap people-photos">${photoRow("lab-photos", "Photos of the Lab", D.peoplePhotos)}</div>` : "") +
      `<section class="wrap wide-sec" aria-labelledby="current-members"><h2 id="current-members" class="visually-hidden">Current members</h2>
        ${lead.length ? `<div class="lead-row">${lead.map(groupHtml).join("")}</div>` : ""}${groups.filter((g) => !lead.includes(g)).map(groupHtml).join("")}
      </section>` +
      (affiliated.length ? wide("affiliated", "Affiliated researchers", `<ul class="plain-list arrow-list">${affiliated.map((p) => `<li><p>${link(p.url, esc(p.name))}</p>${p.title ? `<p class="sub">${emph(p.title)}</p>` : ""}</li>`).join("")}</ul>`) : "") +
      (alumni.length ? wide("past-members", "Past members", `<ul class="rows">${alumni.map((p) => `<li><p class="k">${esc(p.years || "Past member")}</p><div><h3 class="t">${hasBio(p) ? `<a href="${personHref(p)}">${esc(p.name)}</a>` : esc(p.name)}</h3><p class="sub">${esc(p.title)}</p>${p.now ? `<p>Now: ${esc(p.now)}</p>` : ""}</div></li>`).join("")}</ul>`) : "");
  };

  pages.person = () => {
    const p = people.get(param("id"));
    if (!p) return notFound("Person");
    setTitle(p.name);
    const projs = D.projects.filter((pr) => teamIds(pr).includes(p.id));
    const outs = D.outputs.filter((o) => list(o.authors).some((a) => bare(a).startsWith(bare(p.name)) || sameName(a, p.name))).sort((a, b) => (b.year || 0) - (a.year || 0));
    const authorKey = (list(D.outputAuthors).find((a) => a && sameName(a.name, p.name)) || { name: bare(p.name) }).name;
    /* Roles, under the photo: the roles list if there is one; otherwise the title, split at its first comma into role and place. */
    const roles = p.showRoles === false ? [] : list(p.roles).length ? p.roles : String(p.title || "").split("; ").filter(Boolean).map((t) => {
      const i = t.indexOf(", ");
      return i < 0 ? { title: t } : { title: t.slice(0, i), place: t.slice(i + 2) };
    });
    const facts = [
      [p.labLine ? '<span class="visually-hidden">In the Lab</span>' : "In the Lab", p.labLine ? esc(p.labLine) : esc(p.years) + (p.status === "alumni" && p.years ? " (past member)" : "") + (p.affiliated && p.affiliated.years ? `<br>${esc(p.affiliated.years)} (affiliated researcher)` : "")],
      ["Case study", esc(p.caseStudy)],
      ["Supervision", esc(p.supervision)],
      ["Projects", p.showProjects === false ? "" : arrows(D.projects.filter((pr) => teamIds(pr).includes(p.id)).map((pr) => `<a class="inline-link" href="${projectHref(pr)}">${esc(pr.title)}</a>`))],
      ["Now", p.status === "alumni" ? esc(p.now) : ""],
      ["Links", list(p.links).length ? `<ul class="arrow-list">${p.links.map((l) => linkItem({ ...l, icon: iconFor(l.url) })).join("")}</ul>` : ""]
    ].filter(([, v]) => v);
    /* Under the name: a button to the person's own website (with a line above it) and the pronunciation button. */
    const site = p.website && p.website.url ? p.website : null;
    const siteBtn = site ? `<a class="site-btn" href="${esc(site.url)}" target="_blank" rel="noopener">${esc(site.label)}<span class="visually-hidden"> (opens in a new tab)</span><span aria-hidden="true">↗︎</span></a>` : "";
    const pron = p.pronunciation ? (p.pronunciationAudio ? `<button type="button" class="pron-pill" data-audio="${esc(p.pronunciationAudio)}"><svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>Pronunciation<span class="visually-hidden">: play how to say ${esc(plain(p.name))}</span></button>` : `<a class="pron-pill" href="${esc(p.pronunciation)}" target="_blank" rel="noopener"><svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>Pronunciation<span class="visually-hidden"> of ${esc(plain(p.name))} (opens in a new tab)</span></a>`) : "";
    const under = (site && site.note ? `<p class="lede">${esc(site.note)}</p>` : "") + (siteBtn || pron ? `<p class="pronounce">${siteBtn}${pron}</p>` : "");
    return `<article>
      ${head(p.name, "", `<a class="back" href="people.html"><span aria-hidden="true">←</span> All people</a>`, under)}
      <section class="wrap"><div class="split">
        <div>
          <div class="portrait">${p.photo ? `<img src="${esc(p.photo)}" alt="Portrait of ${esc(p.name)}">` : art(p.name)}</div>
          ${roles.length ? `<div class="appt-side"><h2 class="appt-head">${roles.length > 1 ? "Roles" : "Role"}</h2><ul class="appt-list">${roles.map((r) => `<li>${rich(r.title)}${r.place ? `<span class="appt-place">${rich(r.place)}</span>` : ""}</li>`).join("")}</ul></div>` : ""}
          <dl class="facts">${facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
        </div>
        <div>
          <h2 class="visually-hidden">Biography</h2>
          <div class="prose">${paras(p.bio)}</div>
          ${list(p.interests).length ? `<h3 style="font-size:1.1rem;font-weight:600;margin-top:2rem">Research interests</h3><ul class="chips">${p.interests.map((i) => `<li class="chip">${esc(i)}</li>`).join("")}</ul>` : ""}
        </div>
      </div></section>
      ${projs.length && p.showProjects !== false ? wide("projects", "Projects", cardRow("Projects", projs.map((p) => projectCard(p, true))), true) : ""}
      ${outs.length && p.showOutputs !== false ? wide("outputs", "Outputs", `<ul class="rows">${outs.slice(0, 10).map(outputRow).join("")}</ul>${outs.length > 10 ? `<p class="more-link">${arrow(`outputs.html?author=${encodeURIComponent(authorKey)}`, `See all ${outs.length} outputs`)}</p>` : ""}`, true) : ""}
    </article>`;
  };

  pages.outputs = () => {
    setTitle("Outputs");
    const years = [...new Set(D.outputs.map((o) => o.year).filter(Boolean))].sort((a, b) => b - a);
    const groups = OUTPUT_GROUPS.filter((g, i) => D.outputs.some((o) => groupIndex(o.type) === i));
    const authors = outputAuthors();
    return head("Outputs", "Publications, research-creation, invited talks, conference presentations, posters, and workshops by Dr. Fan and Lab members, plus media coverage and interviews. Talks and presentations are a selection.") +
      `<section class="wrap wide-sec" aria-label="Outputs list">
        <form class="filters" id="output-filters" aria-label="Filter outputs">
          <div><label for="o-type">Type</label><select id="o-type"><option value="">Choose a type</option><option value="all">Show all</option>${groups.map((g) => `<option value="${g[0]}">${esc(g[1])}</option>`).join("")}</select></div>
          <div><label for="o-year">Year</label><select id="o-year"><option value="">All years</option>${years.map((y) => `<option>${y}</option>`).join("")}</select></div>
          <div><label for="o-cs">Case study</label><select id="o-cs"><option value="">All case studies</option>${D.caseStudies.map((t) => `<option value="${esc(t.id)}">${esc(csLong(t))}</option>`).join("")}</select></div>
          <div><label for="o-project">Project</label><select id="o-project"><option value="">All projects</option>${D.projects.map((p) => `<option value="${esc(p.id)}">${esc(plain(p.fullTitle || p.title))}</option>`).join("")}</select></div>
          <div><label for="o-author">Author</label><select id="o-author"><option value="">All authors</option>${authors.map((a) => `<option value="${esc(a.name)}">${esc(a.label || a.name)}</option>`).join("")}</select></div>
          <div><label for="o-q">Search title or keywords</label><input id="o-q" type="search" autocomplete="off"></div>
        </form>
        <p class="result-count" id="output-count" role="status" aria-live="polite"></p>
        <div id="output-list"></div>
      </section>`;
  };

  /* The Author menu: Lab members from LAB.outputAuthors (outputs.js) who have at least one output.
     The first entry (the director) stays at the top; the rest are sorted by their “Last, First” label. */
  const lastName = (a) => String(a).replace(/\s*\(.*\)\s*$/, "").trim().split(/\s+/).pop();
  const outputAuthors = () => {
    const all = list(D.outputAuthors).filter((a) => a && a.name && D.outputs.some((o) => byAuthor(o, a.name)));
    const [first, ...rest] = all;
    return first ? [first, ...rest.sort((a, b) => (a.label || a.name).localeCompare(b.label || b.name))] : [];
  };
  /* An entry counts for an author if they are listed, or if its text names them in full or as “Dr. Last name” (press coverage, roles). */
  const byAuthor = (o, a) => list(o.authors).map(bare).includes(a) || plain(o.title + " " + (o.venue || "")).includes(a) ||
    new RegExp(`Dr\\. ${lastName(a).replace(/[^\p{L}-]/gu, "")}(?!\\p{L})`, "u").test(plain(o.title + " " + (o.venue || "")));

  const initOutputs = () => {
    const f = { type: "o-type", year: "o-year", cs: "o-cs", project: "o-project", author: "o-author", q: "o-q" };
    Object.keys(f).forEach((k) => { f[k] = document.getElementById(f[k]); });
    const out = document.getElementById("output-list");
    const count = document.getElementById("output-count");
    const apply = () => {
      const q = f.q.value.trim().toLowerCase();
      /* Nothing is listed until a type, "Show all", or another filter is chosen. */
      const anyFilter = f.year.value || f.cs.value || f.project.value || f.author.value || q;
      if (!f.type.value && !anyFilter) {
        out.innerHTML = `<p class="empty">Choose a type, “Show all”, or any other filter above to see the Lab’s outputs.</p>`;
        count.textContent = "";
        return;
      }
      const items = D.outputs.filter((o) =>
        (!f.type.value || f.type.value === "all" || OUTPUT_GROUPS.some((g) => g[0] === f.type.value && g[2].includes(o.type))) &&
        (!f.year.value || String(o.year) === f.year.value) &&
        (!f.cs.value || list(o.caseStudies).includes(f.cs.value) || list(o.projects).some((id) => projects.has(id) && list(projects.get(id).caseStudies).includes(f.cs.value))) &&
        (!f.project.value || list(o.projects).includes(f.project.value)) &&
        (!f.author.value || byAuthor(o, f.author.value)) &&
        (!q || plain(`${o.title} ${o.venue || ""} ${o.label || ""}`).toLowerCase().includes(q))
      ).map((o, i) => [o, i]).sort((a, b) => groupIndex(a[0].type) - groupIndex(b[0].type) || a[1] - b[1]).map((x) => x[0]);
      const years = [...new Set(items.map((o) => o.year || "Undated"))].sort((a, b) => (b === "Undated" ? -1 : a === "Undated" ? 1 : b - a));
      out.innerHTML = items.length
        ? years.map((y) => `<section class="year-group" aria-labelledby="y-${y}"><h2 id="y-${y}">${y}</h2><ul class="rows">${items.filter((o) => (o.year || "Undated") === y).map(outputRow).join("")}</ul></section>`).join("")
        : `<p class="empty">No outputs match these filters. Clear a filter to see more.</p>`;
      count.textContent = `Showing ${items.length} of ${D.outputs.length} outputs`;
    };
    /* outputs.html?author=… (linked from bio pages) or ?q=… pre-fills the filters and shows all types. */
    const params = new URLSearchParams(location.search);
    if (params.get("author") && [...f.author.options].some((x) => x.value === params.get("author"))) { f.author.value = params.get("author"); f.type.value = "all"; }
    if (params.get("q")) { f.q.value = params.get("q"); f.type.value = "all"; }
    /* outputs.html?project=… or ?cs=… (linked from the Research pages) shows everything from that project or case study. */
    if (params.get("project") && projects.has(params.get("project"))) { f.project.value = params.get("project"); f.type.value = "all"; }
    if (params.get("cs") && caseStudyMap.has(params.get("cs"))) { f.cs.value = params.get("cs"); f.type.value = "all"; }
    if (params.get("type") && [...f.type.options].some((x) => x.value === params.get("type"))) f.type.value = params.get("type");
    Object.values(f).forEach((el) => el.addEventListener("input", apply));
    apply();
  };

  pages.news = () => {
    setTitle("News and events");
    const up = D.news.filter(isUpcoming).sort((a, b) => parseDate(a.date) - parseDate(b.date));
    const past = D.news.filter((n) => !isUpcoming(n)).sort(byDateDesc);
    return head("News and events", "Talks, workshops, awards, and other Lab news.") +
      wide("upcoming", "Upcoming events", up.length ? cardRow("Upcoming events", up.map((n) => newsCard(n))) : `<p class="empty">No events are scheduled right now.</p>`) +
      (past.length ? wide("news", "News and past events", `<ul class="rows">${past.map(newsRow).join("")}</ul>`) : "");
  };

  pages.resources = () => {
    setTitle("Resources");
    const R = D.resources;
    const recs = list(R.recordings);
    return head("Resources", "Tools, methods, teaching materials, and recordings of talks and interviews for teachers, students, and community groups.") +
      (list(R.tools).length ? wide("tools", "Tools and methods", `<ul class="rows">${R.tools.map(resRow).join("")}</ul>`) : "") +
      (list(R.teaching).length ? wide("teaching", "Teaching materials", `<ul class="rows">${R.teaching.map(resRow).join("")}</ul>`) : "") +
      (recs.length ? wide("recordings", "Talks and interviews", `<p class="res-note">Links marked <span aria-hidden="true">↗</span><span class="visually-hidden">with an arrow</span> open the original site in a new tab.</p>` + D.caseStudies.filter((t) => recs.some((r) => r.caseStudy === t.id)).map((t) =>
        `<h3 class="res-group"><a href="research.html#case-study-${esc(t.id)}">Case Study ${esc(t.number)}: ${esc(t.subtitle || t.title)}</a></h3><ul class="rows">${recs.filter((r) => r.caseStudy === t.id).map(mediaRow).join("")}</ul>`).join("")) : "");
  };

  pages.join = () => {
    setTitle("Join us");
    const J = D.join;
    const open = list(J.openings).filter((o) => !o.deadline || parseDate(o.deadline) >= today);
    /* Escapes text, then turns email addresses into mailto links. */
    const linkMail = (v) => rich(v).replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, (m) => `<a class="inline-link" href="mailto:${m}">${m}</a>`);
    const opening = (o) => `<li><p class="k">${o.deadline ? `Apply by ${timeTag(o.deadline)}` : ""}</p><div>
        <h3 class="t">${o.url ? `<a href="${esc(o.url)}">${esc(o.title)}</a>` : esc(o.title)}</h3>
        ${list(o.description).map((t) => `<p style="margin-top:0.75rem">${linkMail(t)}</p>`).join("")}
        ${list(o.details).length ? `<dl class="facts" style="margin-top:1.25rem">${o.details.map((d) => `<dt>${esc(d.label)}</dt><dd>${linkMail(d.text)}</dd>`).join("")}</dl>` : ""}
      </div></li>`;
    const notes = list(J.notes).map((n) => `<li><p>${linkMail(n)}</p></li>`).join("");
    const ask = J.contactEmail ? `<p style="margin-top:1rem">For further inquiries, email Dr. Fan at ${linkMail(J.contactEmail)}.</p>` : "";
    return head("Join us", J.intro) +
      (notes || ask ? split("good-to-know", "Good to know", `<div class="prose">${notes ? `<ul class="plain-list">${notes}</ul>` : ""}${ask}</div>`) : "") +
      wide("openings", "Open positions", open.length
        ? `<ul class="rows">${open.map(opening).join("")}</ul>`
        : `<p class="empty">There are no open positions right now.${S.email ? ` You can still email ${mail} to introduce yourself.` : ""}</p>`);
  };

  pages.contact = () => {
    setTitle("Contact");
    return head("Contact", "") +
      split("email", "Email", S.email
        ? `<p><a class="big-link" href="mailto:${esc(S.email)}">${esc(S.email)}</a></p><p class="prose" style="margin-top:1rem">Use this address for all inquiries, including research collaborations, media requests, and questions about working with the Lab.</p>${S.directorEmail ? `<p class="prose" style="margin-top:1rem">If you have questions for Dr. Fan specifically, email her at <a class="inline-link" href="mailto:${esc(S.directorEmail)}">${esc(S.directorEmail)}</a>.</p>` : ""}`
        : `<p class="empty">Contact details are coming soon.</p>`);
  };

  pages.accessibility = () => {
    setTitle("Accessibility");
    return head("Accessibility", "We want everyone to be able to use this website.") +
      split("standard", "Our approach", `<div class="prose"><p>This site aims to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA. It works with keyboards and screen readers, respects your device’s reduced-motion setting, and keeps text readable when you zoom to 200 percent or more.</p><p>It also has a dark mode. If your device or browser is set to dark mode, the site switches to light text on a dark background automatically, with the same level AA colour contrast as the light version.</p><p>Images on this site are decorative placeholders unless they have a text description.</p><p>This site does not use cookies, tracking, or analytics. Some recordings on the Resources page can play on the page, using players from YouTube, Vimeo, Spotify, SoundCloud, or Echo360. These players load only after you select “Play here”, and those services may then set their own cookies. Every recording also has a link to watch or listen on the original site.</p></div>`) +
      split("report", "Report a problem", `<p class="prose">If something on this site is hard to use, or you need content in another format, ${S.email ? `email ${mail} and tell us the page and what went wrong.` : "please contact the Lab."}</p>`);
  };

  /* ---------- search ---------- */

  const searchEntries = () => {
    return [].concat(
      D.projects.map((p) => ({ group: "Projects", title: p.title, url: projectHref(p), text: p.summary, hay: [p.title, p.summary, list(p.description).join(" "), list(p.partners).map((c) => (typeof c === "string" ? c : c.name)).join(" ")] })),
      D.people.map((p) => ({ group: "People", title: p.name, url: hasBio(p) ? personHref(p) : "people.html", text: p.title, hay: [p.name, p.title, list(p.bio).join(" "), list(p.interests).join(" "), p.now] })),
      D.outputs.map((o) => ({ group: "Outputs", title: unlink(o.title), url: o.url || "outputs.html", text: `${list(o.authors).join(", ")}${o.year ? ` (${o.year})` : ""}. ${unlink(o.venue || "")}`, hay: [o.title, list(o.authors).join(" "), o.venue] })),
      D.news.map((n) => ({ group: "News and events", title: unlink(n.title), url: n.url || "news.html", text: unlink(n.body), hay: [n.title, plain(n.body), n.location] })),
      [].concat(list(D.resources.tools), list(D.resources.teaching)).map((r) => ({ group: "Resources", title: r.title, url: r.url || "resources.html", text: r.description, hay: [r.title, r.description, r.type] })),
      list(D.resources.recordings).map((r) => ({ group: "Resources", title: r.title, url: "resources.html#recordings", text: r.venue, hay: [r.title, r.venue, r.type] })),
      D.caseStudies.map((t) => ({ group: "Case studies", title: csName(t), url: `research.html#case-study-${t.id}`, text: t.summary, hay: [t.title, t.subtitle, t.summary] }))
    );
  };

  /* ---------- menu and footer ---------- */

  const MENU = [
    ["Research and projects", [["research.html", "Research and projects"], ["outputs.html", "Outputs"]]],
    ["People", [["people.html", "People"], ["people.html#affiliated", "Affiliated researchers"], ["people.html#past-members", "Past members"]].filter(([h]) => h !== "people.html#affiliated" || D.people.some((p) => p.affiliated) || D.people.some((p) => p.group === "Affiliated researchers" && p.status !== "alumni"))],
    ["Take part", [["news.html", "News and events"], ["resources.html", "Resources"], ["join.html", "Join us"]]],
    ["The Lab", [["about.html", "About"], ["contact.html", "Contact"], ["accessibility.html", "Accessibility"]]]
  ];
  /* The footer's "Explore" list, in this order. */
  const FOOTER_LINKS = [["about.html", "About"], ["people.html", "People"], ["research.html", "Research and projects"], ["outputs.html", "Outputs"], ["resources.html", "Resources"], ["news.html", "News and events"], ["join.html", "Join us"], ["contact.html", "Contact"], ["accessibility.html", "Accessibility"]];
  const QUICK = [["about.html", "About", "about"], ["people.html", "People", "people"], ["research.html", "Research and projects", "research"], ["outputs.html", "Outputs", "outputs"], ["resources.html", "Resources", "resources"], ["news.html", "News and events", "news"]];
  const nameParts = S.name.split(" ");
  const logoLast = nameParts.length > 1 ? nameParts.pop() : "";
  const logoHtml = `${esc(nameParts.join(" "))}${logoLast ? ` <span>${esc(logoLast)}</span>` : ""}`;

  const funders = list(D.about && D.about.funders);

  start({
    pages,
    logo: logoHtml,
    nav: QUICK,
    navParent: { project: "research", person: "people" },
    menu: MENU,
    search: { label: "Search projects, people, outputs, news, and resources", entries: searchEntries },
    footer: {
      brand: (logo) => `
        <h2>${esc(S.faculty)}, ${esc(S.university)}</h2>
        <p class="big ft-logo">${logo}</p>
        ${S.email ? `<p style="margin-top:1rem"><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>` : ""}`,
      explore: FOOTER_LINKS.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`),
      columns: [funders.length ? `<div><h2>Supported by</h2><ul class="arrow-list">${funders.map((f) => `<li>${f.url ? `<a href="${esc(f.url)}">${esc(f.name)}</a>` : esc(f.name)}</li>`).join("")}</ul></div>` : ""]
    },
    after: { research: initResearch, outputs: initOutputs }
  });
})();
