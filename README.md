# Manvanth Sundareshan — Universal Portfolio

A static, responsive HTML/CSS/JavaScript portfolio for GitHub Pages. No frameworks, build commands, server, tracking or paid dependencies.

## Preview locally

Unzip this package, open `index.html` in a browser, or use a local server from the extracted folder:

```bash
python -m http.server 8000
```

Open http://localhost:8000. Theme preference is stored locally in the browser.

## Publish on GitHub Pages

1. Sign in to GitHub using your `codeflex98` account.
2. Create a public repository named **codeflex98.github.io** (or open that repository if it already exists). Do not overwrite any existing site without reviewing it.
3. Upload the **contents** of this folder, not the enclosing folder or ZIP. The repository root must contain `index.html`, `resume.html`, `assets/`, `README.md`, and optionally `.nojekyll`. Commit to `main`.
4. Under repository **Settings → Pages**, choose **Deploy from a branch**, select branch `main` and folder `/ (root)`, then save.
5. After deployment finishes, open https://codeflex98.github.io/. Check the project gallery, images, theme, contact links and résumé.
6. In your GitHub profile, you can add https://codeflex98.github.io/ to the website field.

Official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

If using Git from your computer, after creating the empty repository run these commands inside this folder:

```bash
git init
git add .
git commit -m "Launch universal portfolio"
git branch -M main
git remote add origin https://github.com/codeflex98/codeflex98.github.io.git
git push -u origin main
```

If the repository already contains commits, clone it and copy the site files into the clone instead. Never force-push over existing content. Authenticate using GitHub's supported authentication method.

## Architecture

```text
index.html                     Main portfolio with section navigation
resume.html                    Printable public résumé
assets/
  css/styles.css               Shared design, responsiveness, print styles
  js/portfolio-data.js         Editable portfolio content (all project records)
  js/app.js                    Rendering, filtering, search, theme, project details
  images/                      Actual CAD drawings and original favicon
.nojekyll                       Optional: bypass Jekyll processing
README.md                       Deployment and maintenance instructions
```

## Updating your portfolio

- Edit `assets/js/portfolio-data.js` to update experience, education, project entries, skills, credentials or links. Each project must have a unique ID.
- Add a new project by copying an existing record and updating its title, category, summary, tags, detail, feature list and evidence. Set `featured:true` to highlight it. The site updates the counts and filters automatically.
- Add your own public-approved photos to `assets/images/`, then attach an optional `images` array to a project, using relative paths and meaningful alt text.
- The hero text and featured drawing are in `index.html`; replace these directly if your featured work changes.
- Use `resume.html` and its Print / Save PDF button to create a public résumé. This is separate from the original private CV.
- The profile includes GitHub and LinkedIn links from the supplied CV. A public email is intentionally unset; add it to `person.email` only if you wish to publish it.
- Raw Python files, transcripts, marks, letters, original certificates, addresses, phone number, and source filesystem paths are not included. Do not copy private input files into the public repository.
- Review your degree completion status, current employment, and whether the CV-described Game AI project is distinct from your game prototypes before launch.
- Confirm that you have permission to publish the final-year project CAD drawings (team or university rights may apply). They are extracted from your supplied report and contain no visible personal identifiers. If necessary remove their files and the image references.
- The site presents 17 previously identified projects plus the separate CV-described Game AI project, marked as CV-only. The Python games and desktop software are described based on the source but have not been executed. Repository-only project details are intentionally modest; no unverified metrics or claims of deployment are included.
- Inspect these source-based facts before making the site public. GitHub Pages is public hosting: anything committed, even if not linked from the site, may be visible.
