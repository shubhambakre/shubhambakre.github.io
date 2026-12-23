# shubhambakre.com — Portfolio

Zero-build, static personal portfolio served via GitHub Pages (`shubhambakre.github.io`) on **shubhambakre.com**. No React, no bundler, no npm build step.

## File Structure

```text
shubhambakre.github.io/
├── index.html                                 # Main page (Hero, FDE workflow, 5-system stack, Experience, Skills, About)
├── styles.css                                 # Cool-slate light/dark theme tokens, SVG diagram & @media print styles
├── script.js                                  # Minimal vanilla JS (theme toggle, mobile nav, scroll spy, reveal)
├── case-studies/
│   ├── production-llm-stack.html              # 1-page design doc: gateway failover, asymmetric RAG & CI evals
│   └── nl2sql-and-ratings-scale.html          # 1-page design doc: 550M-SKU NL2SQL & Ratings migration
├── CNAME                                      # Custom domain (shubhambakre.com)
├── robots.txt / sitemap.xml                   # SEO & sitemap including case-study pages
├── lab.html / game.html                       # Standalone experiments
└── assets/
    ├── favicon.svg
    ├── og-share.png / og-share.svg
    ├── photo.jpg
    └── resume.pdf
```

## Local Preview

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

## Design & Technical Stack

- Semantic HTML5 + modern CSS custom properties + minimal vanilla JS
- Typography: `Space Grotesk` (display), `Inter` (body), `JetBrains Mono` (metrics/code)
- Light default + full dark mode respecting `prefers-color-scheme` and manual toggle
- Print-friendly `@media print` stylesheets on `/case-studies/*.html`
- Inline responsive SVG architecture diagrams and WCAG AA contrast
