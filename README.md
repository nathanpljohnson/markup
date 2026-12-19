# Markup

A course in reading federal bill text, built for a tech-policy fellow. Each section follows the same arc: pretest, annotated lesson, a drill where the annotations fade, then a plain-text gauntlet. Spaced review and confidence tracking run underneath. Progress stays in your browser's localStorage.

```bash
npm install
npm run dev
```

- Content lives in `src/content/` (one file per module plus `passages.ts`). Inline marks are documented at the top of `src/types.ts`.
- Curriculum and design rules: `docs/curriculum.md`. Verbatim source texts: `docs/sources/`.
- `npm run build` writes a static site to `dist/` with relative paths, ready for GitHub Pages.
