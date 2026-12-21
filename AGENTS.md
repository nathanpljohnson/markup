# Markup: agent instructions

Markup teaches a policy fellow to **read** federal bill text. The user never drafts bills. Read `README.md`, `docs/curriculum.md` (the course design and the plan for each module), and `src/types.ts` (the content format and inline marks) before you start.

## Who owns what
The design pass is done. The look lives in the files below. Unless your task says otherwise:
- **Do not edit** `src/index.css`, `src/components/*`, `src/App.tsx`, `index.html`, or `src/marks.tsx`.
- **Content work** happens in `src/content/` (`mN.ts`, `passages.ts`, and one line per new module in `index.ts`), `docs/`, and `scripts/`.
- Do not install packages without asking.

## Content rules
- **Module file:** `src/content/mN.ts` exports a `Module`. Copy the shape of `m1.ts`.
  - 6 concepts, each with a check question.
  - A drill of about 16+ questions, interleaving the concepts and ordered roughly easy to hard.
  - A gauntlet of 10 questions, none of which appear in the drill.
  - Question ids are `mN.cK` (concept checks), `mN.dK` (drill), and `mN.gK` (gauntlet).
- **Registering:** add the module to `BUILT` (or `TRACK2` for a procedure unit) in `src/content/index.ts` and set `built: true` on its row in `OUTLINE` (`src/content/outline.ts`). Module titles must match `docs/curriculum.md`.
- **Questions:**
  - Exactly 4 options and exactly 1 correct.
  - Every option gets a one- or two-sentence `why` that says why it is right or wrong, not just "Incorrect."
  - Distractors are near misses that someone who half-knows the material would pick: off by one word, one level, one cross-reference, or one exception.
- **Difficulty:** mostly tiers 3–5. Tier meanings:
  - 1 recognize
  - 2 near miss
  - 3 trace a definition or cross-reference
  - 4 execute or apply several provisions
  - 5 trap
- **Length:** the correct option must not stand out by length. Keep it close to the distractors and put the reasoning in `why`. The checker rejects a correct option more than 1.6× the longest distractor.
- **Passages** live in `src/content/passages.ts`.
  - `source` is one of `enacted`, `introduced`, `code`, `practice`, or `document`.
  - Real text must be **verbatim** from GovInfo, Congress.gov, or uscode.house.gov, with the URL in `url`. Save the raw text you quote under `docs/sources/`. Elisions are allowed only with a `foot` note saying what was omitted.
  - Practice text may name real agencies and laws but must use invented bill numbers and members, and its `label` must say it is invented.
  - A question's `hl` line numbers are 1-based indexes into `blocks`, and the checker verifies them.
- **Answer lines (`at`, optional, on each option):** the passage lines that answer points to, 1-based like `hl`. After the answer, the right option's lines get a green bracket on the bill, and a wrong pick's lines get a red one and a struck enumerator.
  - A citation lists every ancestor line plus the line itself, such as `[2, 3, 4, 5, 7]`.
  - Leave it off an option that points to no line on the page. If the right option has none, the bracket falls back to `hl`.
  - A wrong option may have `at` only if the right option does too.
- **Lesson notes (`stops`, on every concept):** a lesson is a walk down the concept's passage `p`, one note at a time. `look` is one line saying what to look for.
  - Each stop is `{ at: [first, last], t, says }`, in line order. Add `head: true` to count header lines instead of numbered ones.
  - `why`, `change`, and `more` are optional and start closed. Use one only when it adds something `says` can't: `why` is the reason for this wording, `change` is what different wording would do, and `more` is background. Most stops have none.
  - Text in `{}` must be on the page. Put invented wording in “quotes”.
  - `inset` shows a few lines from another passage. `teach: 'm3/4'` links to the idea that teaches a point.
- **Cross-references:** every `[r:…]` in real text that a lesson walks must open something, either a line on the page or a note in `src/content/refs.ts`. The checker enforces this.
- **Inline marks:** `[a:actor]`, `[v:verb]`, `[c:condition]`, `[t:time]`, `[m:money]`, `[r:cross-ref]`, `[d:defined term]`, `[e:enumerator]`, `[n:instruction]`, `[i:inserted]`, `[x:struck]`, `^Small Caps^`, `{quoted bill text}`, `**bold**`, `*italic*`. Marks do not nest.
- **Facts:** do not state a procedural number, date, citation, or statute name from memory. Verify it against a primary source or a current CRS report, and list anything you could not verify in your final message.
- **Sensitive subject matter:** the TAKE IT DOWN Act is about nonconsensual intimate images. Use its structure and drafting, and keep explicit content out of questions.

## Before you finish
Run all of these. All must pass:

```bash
npm run check
npm run build
npm run lint
```

Report what you added, the checker's tier summary, and anything unverified.
