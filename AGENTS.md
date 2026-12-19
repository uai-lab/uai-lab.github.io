# Guidelines for AI agents and contributors

These rules apply to anyone changing this repository, human or AI (Claude Code, Copilot, Cursor, Codex, etc.). Read them before editing.

## What this is

The public website of the U&AI Lab (University of Waterloo), served by GitHub Pages at https://uai-lab.github.io/ straight from the `main` branch. There is no build step, framework, or package manager. Anything merged into `main` is live within minutes, so treat every merge as a publication.

## Where things go

- **Content changes go in the `data/` files only**, one file per section: `home.js` (home page and site-wide settings), `research.js`, `people.js`, `news.js`, `outputs.js`, `resources.js`, `about.js`, `join.js`. Each sets one part of `window.LAB`. Do not hard-code content into HTML or JS.
- `assets/js/pages.js` says which sections go on each page, and holds the menu. Change it only for real layout changes.
- **The design is shared.** Styles, fonts, the header, footer, cards, scrolling rows, photo viewer, icons, and search come from https://github.com/uai-lab/site-template, which both this site and laitzefan.github.io load live. Change the design there, and it changes on both sites. `assets/css/theme.css` holds the few choices for this site only (text font, logo).
- The `.html` files are near-identical shells. They differ only in `data-page` and `<title>`. If you change one shell (for example the `<head>`), change all of them the same way.
- Images go in `assets/img/`, with lowercase, hyphenated file names.

## Hard rules

1. **Privacy.** Never add personal contact details (personal emails, phone numbers, home addresses), student numbers, grades, unpublished grant text, or internal documents. Only list a person on the site if they have agreed to be listed. Do not commit files from grant applications, HR, or ethics files.
2. **No secrets.** Never commit API keys, tokens, passwords, or `.env` files. This repo is public.
3. **No tracking.** No analytics, cookies, trackers, tracking pixels, or third-party scripts, fonts, or CDNs. The site promises this on every page. The only exception, approved by the maintainer, is click-to-load audio and video players on the Resources page: they load only after a visitor selects “Play here”, and their hosts are the only ones listed in `frame-src`.
4. **Content-Security-Policy.** Every `.html` file has a CSP `<meta>` tag that only allows the site's own files and the Lab's shared template (`https://uai-lab.github.io/site-template/`). Do not weaken it, and do not add inline `<script>` blocks or `on…=` event handlers. If an outside resource is truly needed, ask a maintainer first and update the policy in every `.html` file.
5. **Escape all content.** In `pages.js`, wrap every value from the `data/` files or the URL in `esc()` before inserting it into HTML.
6. **Accessibility (WCAG 2.1 AA).** Keep one `h1` per page, semantic landmarks, visible focus, and keyboard operation. Every meaningful image needs `alt` text; decorative images use `alt=""`. Keep contrast at AA in light and dark mode. Respect reduced motion.
7. **Relative links only.** Use relative paths (`assets/...`, `people.html`) so the site works locally and on GitHub Pages.
8. **Keep it static.** Don't add a build system, framework, or dependencies without a maintainer's approval.

## Writing style

These rules apply everywhere: in every file in `data/` and wherever the text appears on the site (cards, headlines, the home page, search results).

- **History and news are in the present tense.** Entries in the About page timeline (`history` in `data/about.js`) and News and events items (titles and bodies in `data/news.js`) use the historical present: "Dr. Fan is appointed", "The Lab opens", "Dr. Fan receives", not "was appointed", "opened" or "received". When reviewing or adding entries, flag any that slip into the past tense.
- **“Lab” is capitalized** whenever it means the U&AI Lab: “the Lab”, “Lab members”, “the Lab’s research”. Other labs keep their own names (“Critical Media Lab”).
- **Always use the Oxford comma** in lists of three or more: “Arts, Engineering, and Math”. The only exception is an official name that leaves it out, such as the School of Social, Political and Historical Research.
- **Italicize titles the MLA way.** Books, journals, newspapers, and dissertations are italic; write them between asterisks in the `data/` files: `*Masked Making*`, `the *Globe and Mail*`. Articles, chapters, and conference papers go in “curly quotes”. On the Outputs page this is automatic by `type`.
- **Em dashes are written as a double hyphen** with no spaces: `Waterloo--most especially`. The site shows every `--` in displayed text as an em dash (—). Don't use `--` for anything else in text.
- **Always use curly quotes and apostrophes** in site text: ’ “ ” (for example “Dr. Fan’s CRC”), never straight ' or ". Straight quotes are only for JavaScript syntax, such as the quotes that wrap each text value in the `data/` files.
- **Official names.** Write the school as **School of Social, Political and Historical Research** (SSPHR: “Political” before “Historical”, no comma before “and”), never “Social, Historical, and Political”. “Waterloo.AI Institute” is the accepted short name for the Waterloo Data and Artificial Intelligence Institute. The Faculty’s AI group is the **Arts AI Task Force** (two words), not “Taskforce”. Call Waterloo’s Global Futures Fund grants **internal University of Waterloo funding** until the program’s new name is announced. Leave job postings as they were published. Always write **Ashley Rose Mehlenbacher** with her middle name.

## Before you open a pull request

- Preview locally with `python3 -m http.server 8000` and check every page you touched, plus the search page.
- Open the browser console and confirm there are no errors or CSP violations.
- Confirm the `data/` file you edited still loads: one missing comma blanks that section, and the console shows an error naming it.
- Update `lastUpdated` in `data/home.js` when you change content.
- If you add a new file to `data/`, add its `<script>` tag to every `.html` file, before `assets/js/pages.js`.
- Keep each pull request focused on one change and explain it in plain language. Collaborators are not all programmers.

## Git

- Work on a branch and open a pull request into `main`. Don't force-push to `main`.
- Write short, descriptive commit messages ("Add Jane Doe to people", "Fix broken link on Outputs").
- Commit with your GitHub noreply email so your personal address isn't public. See CONTRIBUTING.md.
