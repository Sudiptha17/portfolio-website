# Portfolio Website – Sudiptha Janardhana

A simple, accessible, responsive portfolio built with semantic **HTML**, modern **CSS**, and vanilla **JavaScript**. Includes:

- Semantic HTML structure and landmarks
- Accessibility features (`alt`, labels, keyboard-friendly controls)
- Responsive layout via Flexbox/Grid and media queries
- Interactivity: theme toggle, mobile menu, filters, client-side form validation 

## Project Structure

```
portfolio-site/
├─ index.html
├─ css/
│  └─ styles.css
├─ js/
│  └─ script.js
└─ assets/
   └─ img/
      ├─ profile.svg
      ├─ project1.svg
      ├─ project2.svg
      └─ project3.svg
```

## Run Locally
Open `index.html` directly in a browser, or run a local server:

```bash
# Python 3
python -m http.server 8080
# then visit http://localhost:8080/portfolio-site
```

## Deploy on GitHub Pages

1. Create a new GitHub repository (e.g., `portfolio-website`).
2. Add, commit, and push:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repository-name>.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, select **Deploy from a branch**.
5. Choose **Branch: main** and **Folder: /** (or `/docs` if using a docs folder), then **Save**.
6. Your site URL will be `https://<username>.github.io/<repository-name>/`.

> Tip: GitHub Pages looks for `index.html` (or `index.md`/`README.md`) as the entry file at the root of the selected source folder.

## Customize
- Update text in `index.html` (name, bio, projects).
- Replace SVG placeholders in `assets/img/` with your screenshots.
- Tweak colors in `css/styles.css` or extend components.

## License
MIT
