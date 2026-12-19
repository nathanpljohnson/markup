# Markup

A course in reading federal bill text, built for a tech-policy fellow. Each section follows the same arc: pretest, annotated lesson, a drill where the annotations fade, then a plain-text gauntlet. Spaced review and confidence tracking run underneath. Progress stays in your browser's localStorage.

```bash
npm install
npm run dev
```

- Content lives in `src/content/` (one file per module plus `passages.ts`). Inline marks are documented at the top of `src/types.ts`.
- Curriculum and design rules: `docs/curriculum.md`. Verbatim source texts: `docs/sources/`.
- Design handoff: `docs/design-brief.md` and `AGENTS.md`. The live course includes Sections 0–11. Track 2 Unit A is validated by the content checker and has no live route.
- `npm run build` writes a static site to `dist/` with relative paths, ready for GitHub Pages.

## Deploy

In the GitHub repository, open **Settings → Pages** and set **Source** to
**GitHub Actions**. The workflow checks the content, builds the site, and
publishes `dist/` on pushes to `main`. You can also run **Deploy to GitHub
Pages** manually from the **Actions** tab.
