# U&AI Lab website

The website of the U&AI Lab at the University of Waterloo: **https://uai-lab.github.io/**

It is a static, accessible site with no build step, hosted for free on GitHub Pages. Every change merged into `main` goes live within a minute or two.

- Want to help edit the site? See [CONTRIBUTING.md](CONTRIBUTING.md).
- Using an AI coding agent (Claude Code, Copilot, Cursor, etc.)? It should follow [AGENTS.md](AGENTS.md).

## Editing content

**All content lives in the `data/` folder, with one file per part of the site.** You never need to touch the HTML. Open the file for the page you want to change:

| File | What it controls |
|---|---|
| [`data/home.js`](data/home.js) | Home page headline and intro, plus site-wide details: lab name, faculty and university, general email, land acknowledgement, license, footer, last-updated date |
| [`data/research.js`](data/research.js) | Research and projects page: intro, the four case studies, and every project (each gets its own page) |
| [`data/people.js`](data/people.js) | People page: current members, collaborators, and past members, with bios |
| [`data/news.js`](data/news.js) | News and events (future-dated events appear as upcoming) |
| [`data/outputs.js`](data/outputs.js) | Outputs: publications, research-creation, talks, presentations, posters, workshops, and media coverage (filterable) |
| [`data/resources.js`](data/resources.js) | Resources: tools, methods, and teaching materials |
| [`data/about.js`](data/about.js) | About page: mission, history timeline, Lab life photos, funders, affiliations, and community partners |
| [`data/join.js`](data/join.js) | Join us page: ways to join and open positions (past deadlines hide themselves) |

Each file starts with editing tips. If one file has a typo, only that part of the site goes blank; the rest keeps working.

Fields left empty (`""` or `[]`) are hidden on the site until you fill them in: the lab email, the land acknowledgement, the content license, project years, and some publication venues.

Dates can be written as `"2026-11-15"`, `"2026-11"`, or `"2026"`.

### Photos and images

Put images in `assets/img/` and refer to them by path, for example `photo: "assets/img/jane-doe.jpg"`. Keep images reasonably small (under ~500 KB; 1600 px wide is plenty). Gallery images need an `alt` description of what the photo shows.

Until you add photos, projects, news, and people show generated abstract artwork. Add a photo by setting `image` (projects) or `photo` (people).

The design (styles, header, footer, cards, photo viewer, and fonts) comes from the [shared template](https://github.com/uai-lab/site-template), which this site and laitzefan.github.io both load live. Change it there, and it changes on both sites.

The site uses two fonts, both under the SIL Open Font License: **Fraunces** for headings and **Public Sans** for text. They are stored in the shared template.

## Previewing locally

Open `index.html` in a browser, or run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then go to http://localhost:8000.

## Hosting

- Hosted by GitHub Pages from the `main` branch, root folder (`Settings → Pages`).
- `.nojekyll` tells GitHub to serve the files as-is.
- The site uses no cookies, tracking, analytics, or third-party scripts. A Content-Security-Policy tag in each page only allows the site's own files and the Lab's shared template to load. The one exception is click-to-load players on the Resources page: YouTube (no-cookie), Vimeo (do-not-track), Spotify, SoundCloud, and Echo360 players load only after a visitor selects “Play here”. Their hosts are listed in `frame-src` in every `.html` file; to add another player host, update that list in every file and in `playerFor()` in `assets/js/site.js`.

## Accessibility

- Semantic landmarks, a skip link, and one `h1` per page
- Visible keyboard focus and a keyboard-operable menu (Esc closes it)
- Colours meet WCAG 2.1 AA contrast in both light and dark modes
- Respects reduced-motion settings
- Filter and search results are announced to screen readers
- Readable at 200%+ zoom and on small screens

When you add content, write alt text for images and provide transcripts or captions for audio and video.

## Files

```
index.html, about.html, research.html, project.html, people.html, person.html,
outputs.html, news.html, resources.html, join.html, contact.html,
accessibility.html, search.html, 404.html
data/*.js              all content, one file per section (home, research, people, news, ...)
assets/css/theme.css   the few design choices for this site only (text font, logo)
assets/js/pages.js     which sections go on each page, and the menu
assets/img/            images and favicon
(shared design)        https://github.com/uai-lab/site-template
```

## Copyright

© U&AI Lab. All rights reserved unless a license is stated in `data/home.js`. The Fraunces and Public Sans fonts are licensed separately under the SIL Open Font License (see the shared template).

## Hidden drafts

A project or resource marked `hidden: true` in `data/` stays in the file but is left off every page, search result, filter, and link. The browser console notes how many items are hidden on every page load. To publish one, delete its `hidden: true`.

Hidden drafts are not secret: the `data/` files are public in this repository, so anyone reading the code can see them.

Currently hidden:
- **Youth AI literacy toolkit** (`ai-image-literacy` in `data/research.js`, and its entry in `data/resources.js`)
