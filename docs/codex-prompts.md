# Codex prompts

Codex reads `AGENTS.md` automatically. It holds the content rules, the files Codex must not touch (the design work owns the CSS and components), and the checks to run. Give each prompt its own branch.

Prompts 1, 2, and 6 touch different files and can run at the same time. Run prompts 3–5 and 7 one at a time, because each adds a line to `src/content/index.ts`.

---

## 1. Fact-check Modules 0–2

```
Fact-check every factual claim in src/content/m0.ts, m1.ts, m2.ts and the
passages they use in src/content/passages.ts. For each claim about law,
procedure, citations, version codes, or numbering, verify it against a primary
source (GovInfo, uscode.house.gov, congress.gov, the House Office of the
Legislative Counsel drafting manual, House/Senate rules) or a current CRS report.
Compare every passage marked enacted/introduced against the raw text in
docs/sources/ character by character (typographic quotes are fine).
Fix anything wrong in place. Do not restyle or rewrite questions that are correct.
Write docs/research/fact-check-m0-m2.md listing each fix (old → new, source URL)
and anything you could not verify. Follow AGENTS.md and run its checks.
```

## 2. Gather real source text for upcoming modules

```
Collect verbatim real text for Track 1 Modules 3–15 (see docs/curriculum.md) and
add it as passages only. Write no questions. Prioritize AI/tech law:
- National Artificial Intelligence Initiative Act of 2020 (Division E of Pub. L.
  116–283), including the 15 U.S.C. 9401 definitions
- CHIPS and Science Act (Pub. L. 117–167): a section with an authorization of
  appropriations and a section with a reporting deadline
- an FY2023+ NDAA AI or cyber section, plus its division/title header
- a cut-and-bite amendment with "striking … and inserting", a redesignation, and
  "each place it appears"
- an appropriations paragraph with a proviso ("Provided, That") and "of which"
- a "notwithstanding any other provision of law" clause and a rule of construction
For each: save the raw text in docs/sources/ (name it by GovInfo package id), add a
passage to src/content/passages.ts with source, label, url, and marks, and add a
line to docs/research/passage-index.md saying which module it serves and what it
teaches. Keep each passage under about 15 lines; note any elisions in foot.
Follow AGENTS.md and run its checks.
```

## 3. Write a new section (repeat for 3, 4, 5, 6, 7, …)

```
Build Track 1 Section 3, "Operative words: shall, may, must, should", as
src/content/m3.ts, following the plan for Module 3 in docs/curriculum.md and the
rules in AGENTS.md. Use m1.ts as the shape. Register it in src/content/index.ts.
Use real passages from src/content/passages.ts where they fit (add new verbatim
ones if needed, with sources saved in docs/sources/), and practice passages where
real text would be too long. Cover the edge cases the curriculum lists for this
module, including the ones in its edge-case bank. Calibrate for a fast learner:
terse concepts, mostly tier 3–5 questions, distractors that differ by one word or
one level. Aim for 6 concepts, a 5-question pretest, an 18-question drill, and a
10-question gauntlet. Run the AGENTS.md checks and report the tier summary and
anything unverified.
```

Swap the section number and title for the next ones. They must match `OUTLINE` in `src/content/index.ts`:
- 4: Actors, agencies, and how they relate
- 5: Definitions
- 6: Time
- 7: Logic and grammar traps
- 8: Which provision wins
- 9: Cross-references and citations
- 10: Amendments I: cut-and-bite
- 11: Amendments II: the boss level

## 4. Grow Modules 0–2 to about 45 questions each

```
Expand src/content/m0.ts, m1.ts, and m2.ts from 32 to about 45 questions each.
Add drill questions (target 24) and widen the gauntlet pool where the module's
concepts are thin. Look at each module's concepts and the edge-case bank in
docs/curriculum.md, and add questions for concepts that currently have fewer than
4 questions. New questions must use different passages or different lines than
existing ones. Do not just reword old questions. Keep the existing ids; number
new ones after the last. Keep the pretest at 5 and the gauntlet at 10 (you may
swap in stronger gauntlet items). Follow AGENTS.md and run its checks.
```

## 5. Track 2, Unit A (optional procedure track)

```
Build Track 2 Unit A, "Fundamentals", as src/content/pa.ts using the same Module
shape (id 'pa', num 0, question ids pa.c1, pa.d1, pa.g1, …). Do NOT add it to
BUILT or mark it built in OUTLINE yet: the module screen still says "Track 1" and
the UI is being redesigned, so Track 2 stays out of the live app for now. Instead,
add `export const TRACK2: Module[] = [pa]` to src/content/index.ts and make
scripts/check-content.ts validate TRACK2 modules too (ids must be unique across
both tracks). Base the unit on docs/research/crs-notes.md and the Unit A plan in
docs/curriculum.md. First resolve the "Discrepancies to resolve" in crs-notes.md
against the current CRS reports or House/Senate rules, and update crs-notes.md.
Questions should test procedure as a staffer meets it in text: bill status,
measure types, how a bill becomes law, where text lives. Follow AGENTS.md and run
its checks.
```

## 6. GitHub Pages deploy

```
Add a GitHub Actions workflow at .github/workflows/deploy.yml that builds this
Vite app (npm ci, npm run check, npm run build) and deploys dist/ to GitHub Pages
using the official actions/upload-pages-artifact and actions/deploy-pages actions,
pinned to current major versions. vite.config.ts already uses base './', and
routing is hash-based, so no 404 fallback is needed. Add a "Deploy" section to
README.md explaining the one-time setting (Settings → Pages → Source: GitHub
Actions). Do not push or create a remote. Run npm run build to confirm.
```

## 7. Question-quality audit (after new sections land)

```
Audit every question in src/content/ for quality and report it; do not change
anything. Flag: questions answerable without reading the passage when they have
one; distractors that are obviously wrong (no half-knowing reader would pick
them); two options that are both defensible; "why" text that only restates the
answer; tier labels that don't match difficulty; repeated question patterns
within a module. Write docs/research/question-audit.md with one line per issue
(id, problem, suggested fix), sorted by severity.
```

## 8. Add answer lines and margin comments (one section at a time)

```
Read the `at` and `notes` rules in AGENTS.md and study src/content/m2.ts, which
has both. Then add them to src/content/m3.ts only:
- notes: 2–5 per concept that has a passage, in line order. Each title is under
  about 6 words and names what that line does. Add a one-sentence b only when the
  title is not enough. Do not repeat the body word for word.
- at: on every question whose right answer points to specific lines of its passage.
  Count lines in the passage's blocks array, starting at 1. Add at to a wrong option
  only when that option points to real lines on the same page.
Do not change any question, option, why, passage, or body text. Open three of the
changed questions in npm run dev, pick a wrong answer, and confirm the brackets
land on the right lines. Run the AGENTS.md checks and list the ids you changed.
```

Then repeat with m0, m1 (both already have notes and need only `at`), m4–m11, and pa.
