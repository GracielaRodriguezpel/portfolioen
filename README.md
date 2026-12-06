# Portfolio · Graciela Rodríguez Peláez

Static website (HTML + CSS + JavaScript, no build step, no dependencies).
Works on desktop and mobile and can be published for free on GitHub Pages.

## Structure

```
index.html              Home: hero, about, skills, projects, education, contact
project.html            Project page template (project.html?p=<project-id>)
assets/js/data.js       ALL the content: edit only this file to update the site
assets/js/main.js       Renders the content (no need to touch it)
assets/css/style.css    Design: colours and fonts are variables at the top
assets/img/             Images, one folder per project
```

## Updating content

Everything is in `assets/js/data.js`:

- **Photo**: save it as `assets/img/profile.jpg` (portrait, about 4:5) and set `photo: "assets/img/profile.jpg"`.
- **Contact**: `email`, `linkedin`, `phone` (empty = hidden), `cv` (path to a PDF, empty = hidden).
- **New project**: copy a whole `{ ... }` block inside `projects`, give it a new `id`, and put its images in `assets/img/<folder>/`. Order in the list = order on the page. The first project uses `size: "feature"` (large card).
- Any field left as `""` or `[]` is simply not shown.
- `coverFit: "contain"` shows the full cover image (useful for charts) instead of cropping it.

To preview locally, open a terminal in this folder and run `python3 -m http.server`, then go to http://localhost:8000.

## Publishing on GitHub Pages

1. Create a free account at github.com.
2. Create a new **public** repository, for example `portfolio`.
3. On the repository page: **Add file → Upload files**, drag in all the contents of this folder (including `assets/` and `.nojekyll`), and click **Commit changes**.
4. Go to **Settings → Pages**, under *Build and deployment* choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
5. After about a minute the site is live at `https://<your-username>.github.io/portfolio/`.

Tip: if you name the repository `<your-username>.github.io`, the address becomes just `https://<your-username>.github.io`.

To add the site to LinkedIn: **Profile → Add profile section → Recommended → Add featured → Add a link**, and also in **Contact info → Website**.
