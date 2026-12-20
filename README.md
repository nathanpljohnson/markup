# Markup

A course in reading federal bill text, built for a tech-policy fellow. Each section follows the same arc: annotated lesson, a drill where the annotations fade, then a plain-text gauntlet. Spaced review and confidence tracking run underneath. Progress stays in your browser. The progress backup in Reference exports completed results, review cards, and confidence totals. An interrupted lesson, drill, Gauntlet, or review can resume in the same browser.

```bash
npm install
npm run dev
```

- Content lives in `src/content/` (one file per module plus `passages.ts`). Inline marks are documented at the top of `src/types.ts`.
- Curriculum and design rules: `docs/curriculum.md`. Verbatim source texts: `docs/sources/`.
- Design handoff: `docs/design-brief.md` and `AGENTS.md`. The live course has Sections 0–18, and the optional procedure track (Units A–J) has its own page at `#congress`.
- Before a pull request, run `npm run check`, `npm run check:sources`, `npm run lint`, and `npm run build`.
- The source check compares quoted text against saved source snapshots, allowing for typography and printed page layout. It checks passage text, while the content checker validates the question structure and evidence coordinates. Summaries are labeled in the course.
- `npm run dev` and `npm run build` generate per-section payloads from the authored content. Restart the dev server after editing the authored question bank.
- To run the browser regression checks on the production build, start `npm run preview`, then run `npx --yes --package=@playwright/cli@0.1.27 playwright-cli -s=markup-smoke open http://localhost:4173/#course --browser=chrome` and `npx --yes --package=@playwright/cli@0.1.27 playwright-cli -s=markup-smoke run-code --filename scripts/smoke-browser.js`. Use the default preview port with Chrome installed.
- `npm run build` writes a static site to `dist/` with relative paths, ready for GitHub Pages.

## Deploy

In the GitHub repository, open **Settings → Pages** and set **Source** to
**GitHub Actions**. The workflow checks, lints, and builds every pull request,
and on pushes to `main` it also publishes `dist/`. You can also run **Deploy to GitHub
Pages** manually from the **Actions** tab.
