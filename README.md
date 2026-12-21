# Personal academic website

A static, single-page academic site for GitHub Pages: no build step, no Jekyll, just HTML, CSS and JS.

## Structure

```
index.html                     ← all of your content lives here
assets/
  css/style.css                ← design (change --accent to recolor the site)
  js/main.js                   ← dark mode, BibTeX toggle/copy, publication filter
  img/profile.jpg              ← ADD: your photo (square, ≥ 400×400)
  img/favicon.svg              ← browser-tab icon (put your initials in it)
  img/pubs/paperN.jpg          ← ADD: one teaser image per paper (≈ 16:10)
  cv.pdf                       ← ADD: your full CV
```

Until you add `profile.jpg` and the paper images, placeholder graphics are shown.

## What to edit in `index.html`

Search for `EDIT` and `Your Name`. The parts to change are:

1. `<title>` and the `<meta>` tags at the top
2. The header: name, position, affiliation, email
3. Social links: replace each `href`, and delete any icon you don't use
4. About me text and the research-interest tags
5. News (optional; delete the whole `<section id="news">` if you don't want it,
   and remove its link from the nav)
6. Publications: copy one `<article class="pub">` block per paper
   - `data-selected="true"` shows it under **Selected**; `false` shows it only under **All**
   - Wrap your name in `<span class="me">…</span>` to highlight it
   - Add a `<div class="pub-year">YYYY</div>` line before each year's papers

More icons: [Font Awesome](https://fontawesome.com/search?ic=free) (e.g. `fa-brands fa-youtube`)
and [Academicons](https://jpswalsh.github.io/academicons/) (e.g. `ai ai-researchgate`, `ai ai-arxiv`, `ai ai-dblp`).

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a public repository named exactly **`<your-github-username>.github.io`**.
2. Push these files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/<your-github-username>/<your-github-username>.github.io.git
   git push -u origin main
   ```
3. In the repo, open **Settings → Pages**, set **Source: Deploy from a branch**, branch `main`, folder `/ (root)`.
4. After a minute, the site is live at `https://<your-github-username>.github.io`.

To update the CV, replace `assets/cv.pdf` and push again.
