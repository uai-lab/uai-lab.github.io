# Contributing to the U&AI Lab website

Thanks for helping keep the site up to date. You don't need to know how to code. Almost every change is a small edit to one file in the `data/` folder: `home.js` for the home page, `research.js` for Research Projects, `people.js`, `news.js`, `outputs.js`, `resources.js`, `about.js` or `join.js`.

## Getting access

Lab maintainers add you to the [uai-lab GitHub organization](https://github.com/uai-lab). Use your own GitHub account; never share logins.

Before your first commit, keep your personal email private:

1. Go to https://github.com/settings/emails.
2. Turn on **Keep my email addresses private** and **Block command line pushes that expose my email**.
3. If you use git on your computer, run this inside the repo, using the noreply address shown on that page:

   ```bash
   git config user.email "ID+USERNAME@users.noreply.github.com"
   ```

## Option 1: edit in the browser (easiest)

1. Open the [`data`](data) folder on GitHub, click the file for the page you want to change, then click the pencil icon.
2. Make your change. Keep the punctuation: text in `"double quotes"`, items separated by commas.
3. Click **Commit changes…** and choose **Create a new branch and start a pull request**.
4. Describe the change and open the pull request. A maintainer reviews and merges it, and the site updates within a few minutes.

To add a photo, open the `assets/img` folder on GitHub, choose **Add file → Upload files**, then point to it from the right file in `data/` (for example `photo: "assets/img/jane-doe.jpg"`).

## Option 2: edit on your computer

```bash
git clone https://github.com/uai-lab/uai-lab.github.io.git
```

```bash
cd uai-lab.github.io && git checkout -b my-change
```

Edit, then preview:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000, check your pages, then commit, push your branch, and open a pull request.

## Rules of thumb

- Only list people who have agreed to appear on the site.
- No personal phone numbers, home addresses, student numbers, or internal or grant documents.
- Write `alt` text for every meaningful image.
- No tracking, analytics, or third-party embeds without asking a maintainer.
- Update `lastUpdated` in `data/home.js` when you change content.

The full rules for humans and AI agents are in [AGENTS.md](AGENTS.md).
