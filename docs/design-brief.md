# Design brief: Markup

## What it is
Markup is a web app that teaches a policy fellow to read federal bill text, the way LeetCode teaches algorithms and Duolingo teaches languages. It is for one learner who is fast and motivated. It has to feel like a real ed-tech product a funded team shipped, and right now it looks AI-generated.

Live build: https://claude.ai/artifact/1QNjG9uBA6kaP9fZsSBJGQ
Code: Vite + React 19 + TypeScript. Styles live in one file, `src/index.css`. Components are in `src/components/` (Home, Runner, QuestionCard, BillPage, Review, Reference).

## Why it looks AI-generated now (fix all of these)
- The home page is a centered serif masthead with a double rule and a "Practice edition" eyebrow, then three equal stat cards, then a long text list. It is the default AI landing layout.
- Every surface is the same rounded, bordered, softly shadowed card on pale gray.
- It has no visual hierarchy, no illustration, no sense of progress or place, and no moment of reward.
- The color is timid gray with one blue. Nothing feels tactile or clickable.
- Feedback after an answer is a flat tinted box.

## References
Take these qualities from each reference. Do not copy any product's branding, mascot, or exact colors.
- **LeetCode problem view:** a split screen with the "problem" on the left and the work area on the right, a dense and confident layout, a difficulty tag, a sticky action bar at the bottom, and a problem list with status icons and an acceptance-style percentage.
- **Duolingo:** a path you can see through the course, chunky 3D-pressed buttons, big celebratory feedback, bold friendly type, satisfying micro-animation on correct answers, and a progress bar that fills with weight.
- **Ed-tech polish in general (Brilliant, Khan Academy, Codecademy):** clear mastery states, an illustrated or iconographic identity per unit, and generous spacing in lessons with dense spacing in practice.

## Hard constraints (from the learner)
- No timers, no hearts or lives, no lifelines, and no daily-streak pressure. Progress is by module, not by day.
- Nothing is locked. Every section is open, but there should be a clearly recommended "next".
- Every question is multiple choice. Every option shows its own explanation after the answer.
- Each answer is submitted as either "I'm sure" or "I'm guessing". Keep both buttons; they drive spaced review.
- Bill text must still look like real bill text: serif, numbered lines in a gutter, small-caps headings, and nested indentation. This is the "code editor" of this product. Make that pane feel like a tool, the way LeetCode's editor does.
- Keep the annotation colors meaningful and distinct in both themes: actor (blue), operative verb (red, bold), condition (orange), time (green), money (gold), cross-reference (purple underline), defined term (teal dotted underline), amendatory instruction (gray box), inserted text (yellow), struck text (strikethrough), enumerator (bold).
- Every passage must keep its source label: "Real text, enacted law", "Real text, introduced bill", or "Practice text".
- It must work at 375px with no sideways scroll, with 44px tap targets, visible focus, and motion turned off under prefers-reduced-motion.
- It needs light and dark themes. The host sets `data-theme="light"` or `"dark"` on `<html>`, and with neither it follows the system.
- Keep the routes (`#course`, `#m0`, `#review`, `#reference`), the localStorage key `markup.v1`, and all behavior. This is a visual redesign, not a rewrite.
- No new npm packages without asking. Google Fonts are fine.

## Screens to design
1. **Course map (home).** Replace the table-of-contents list with a path or skill map. Track 1 has Sections 0–18 grouped into 5 titles. Track 2 ("Procedure", optional) has 5 units. Each node has these states: not started, in progress (pretest score, lesson done, or drill done), gauntlet attempted but not passed (best %), passed (mastery), and "not yet written". Show the recommended next node, the review queue count, and calibration ("right X% of the time when you said I'm sure") as a compact header strip, not three equal cards. Give each title its own small icon or illustration motif drawn from legislation: a gavel, the Capitol dome, a section sign §, a red pen, a ledger.
2. **Module intro.** The title, a one-paragraph blurb, 5 objectives, and a choice between "Take the 5-question pretest" (recommended) and "Go straight to the lesson". After a pretest of 4/5 or better, offer "Skip to gauntlet". Show the 4 steps (Pretest, Lesson, Drill, Gauntlet) as a stepper with per-step state.
3. **Lesson card.** The annotated bill page on the left; on the right, a concept card with a title, short prose, bullets, and inline bill quotes, then "Check yourself". On mobile, stack the page above the card.
4. **Question (the core screen, so get this one perfect).** The LeetCode-style split: bill page left (when the question has a passage), question right. It needs:
   - a meta row with phase and count ("Drill · 4 of 17", with "second look" on a requeued question) and a difficulty tag (tiers 1–5: Recognize, Near miss, Trace, Execute, Trap);
   - the prompt;
   - 4 options with keyboard hints (1–4);
   - a sticky bottom bar with "Check, I'm sure" and "Check, I'm guessing".
   
   Design the answered states: correct, wrong, a confident miss (sure and wrong, which should feel like a meaningful "learn this one" moment, not punishment), and a lucky guess. The per-option explanations need to be readable, not cramped. In the drill the annotations fade from full, to only the relevant marks, to none, so the bill page has to look good in all three states.
5. **End of phase.** Drill complete; gauntlet passed (a real celebration moment); gauntlet not passed (encouraging, showing the misses). Show the score big, list the missed questions, and give the next actions.
6. **Review.** The same question screen, labeled with the section each question came from, then a done screen.
7. **Reference.** A cheat sheet: the annotation key and tables (outline levels, measure types, version codes, where law lives). It should look like a good docs page.

## Deliverables: options first, then build
Give me real choices at every stage. Each option should be a genuinely different idea, not the same layout recolored, and each should be labeled with a one-line rationale. Stop after each round and wait for my pick, or a mix like "A's palette with B's buttons", before going on.

1. **Overall direction: 3 options.** Each one covers palette (light and dark), type pairing, button style, iconography or illustration approach, and motion rules. Show each as the same sample screen, the question screen, so they are easy to compare side by side.
2. **Per screen: 2–3 options.** Do this for each of the 7 screens above, in the chosen direction. Push hardest on:
   - **Course map:** for example, a winding path, a grid skill tree, and a LeetCode-style dense list with progress.
   - **Question screen:** for example, the split pane, a stacked layout, and a focus mode with a collapsible bill drawer.
   - **Answer feedback:** for example, a bottom sheet, inline expansion, and a full-card flip.
   - **End-of-phase celebration.**
3. **Per component: 2–3 options** for the parts that carry the brand: the primary button, the option and answer tile, the progress bar, the difficulty tag, the bill-page frame and source label, and the module node on the map.
4. **Mockups of my picks** for screens 1, 4 (all answered states), and 5, at desktop and 375px.
5. **Implementation, only after I approve the mockups.** Rewrite `src/index.css` and adjust JSX class names and structure in the components as needed, keeping all logic and props. Run `npm run build` and check every screen in both themes and at both widths before calling it done.
