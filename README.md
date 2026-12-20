# Markup

A course in reading federal bill text, built for a tech-policy fellow. Each section follows the same arc: pretest, annotated lesson, a drill where the annotations fade, then a plain-text gauntlet. Spaced review and confidence tracking run underneath. Progress stays in your browser's localStorage.

```bash
npm install
npm run dev
```

- Content lives in `src/content/` (one file per module plus `passages.ts`). Inline marks are documented at the top of `src/types.ts`.
- Curriculum and design rules: `docs/curriculum.md`. Verbatim source texts: `docs/sources/`.
- Design handoff: `docs/design-brief.md` and `AGENTS.md`. The live course has Sections 0–18, and the optional procedure track (Units A–J) has its own page at `#congress`.
- Before a pull request, run `npm run check`, `npm run lint`, and `npm run build`.
- `npm run build` writes a static site to `dist/` with relative paths, ready for GitHub Pages.

## Deploy

In the GitHub repository, open **Settings → Pages** and set **Source** to
**GitHub Actions**. The workflow checks, lints, and builds every pull request,
and on pushes to `main` it also publishes `dist/`. You can also run **Deploy to GitHub
Pages** manually from the **Actions** tab.
