# shubhambakre.com — Portfolio

Static personal portfolio. One page, no framework, no build step. Served from
GitHub Pages (`shubhambakre.github.io`) on the custom domain **shubhambakre.com**.

## File Structure

```
portfolio/
├── index.html      ← main page (hero, projects, experience, skills)
├── styles.css      ← all styles — dark glassmorphism theme
├── script.js       ← terminal typing, particles, glow + scroll reveal
├── lab.html        ← interactive experiments (NL2SQL diagram, game, essays)
├── game.html       ← standalone game
├── CNAME           ← custom domain (shubhambakre.com)
├── robots.txt / sitemap.xml
└── assets/
    ├── favicon.svg
    ├── og-share.png    ← social share card
    ├── photo.jpg
    └── resume.pdf
```

## Deploying

The site is a GitHub Pages project served from the default branch of
`shubhambakre/shubhambakre.github.io`. To publish changes:

```bash
git add -A
git commit -m "your message"
git push
```

Pages rebuilds automatically; the custom domain is pinned by the `CNAME` file.
Authentication uses the `gh` credential helper — no tokens are stored in the repo.

## Updating Content

All content is in `index.html`. Section anchors:

| Section    | Search for        |
|------------|-------------------|
| Hero copy  | `id="hero"`       |
| Projects   | `id="projects"`   |
| Experience | `id="experience"` |
| Skills     | `id="skills"`     |

To add a project: copy any `<a class="project-card">` block inside `#projects`
and edit the title, description, link, and tech pills. To update the resume,
replace `assets/resume.pdf` with the same filename.

## Tech

- Plain HTML5 / CSS3 / vanilla JS — no dependencies, no build step
- Google Fonts: Inter + Outfit + Fira Code (CDN)
- Dark glassmorphism theme with animated particle background
- Scroll-reveal via CSS `animation-timeline: view()` with IntersectionObserver fallback
- Mobile responsive down to 360px
