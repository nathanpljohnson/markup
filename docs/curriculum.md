# Markup course curriculum

A game for learning to **read** federal legislation (not write it), built for an incoming super intelligence and technology policy fellow.

The course has 19 sections (0–18) and ten optional Congress units (A–J).

---

## Part 1. Design rules

### What the game is for
- **Reading only.** Every question asks what text *does*, *who* it binds, *when*, *how much*, and *what changed*. You never draft anything.
- **Federal only**, with super intelligence and technology as the main subject matter for real bill excerpts.
- **Goal:** read a bill cold, without super intelligence assistance, and get it right.

### Answers are all multiple choice and auto-graded
Distractors get harder as you go up these tiers. Every module mixes tiers, and tier 4–5 questions show up more often as you move through the course.

| Tier | What makes it hard | Example distractor style |
|---|---|---|
| 1. Recognize | One answer is obviously right | "shall" = required vs. a joke option |
| 2. Near-miss | Options differ by one word | "in consultation with" vs. "with the concurrence of" |
| 3. Trace | You must follow a cross-reference or definition to know the answer | The answer depends on how §2(4) defines "covered entity" |
| 4. Execute | You must apply several steps in order (e.g., carry out 3 amendments) | 4 versions of the resulting law, each wrong in a different place |
| 5. Trap | The text is real or realistic and the "obvious" answer is wrong | A "sense of Congress" that looks binding, or "includes" read as "means" |

**Every wrong option gets its own explanation** of why it's wrong, not just a reveal of the right one.

### Question formats (all MCQ)
1. **What does this do?** Pick the plain-English effect.
2. **Who / what / when / how much?** Name the actor, the duty, the deadline, or the dollar amount.
3. **Binding or not?** Is this enforceable law, a non-binding statement, or just a funding ceiling?
4. **Execute the amendment.** Pick the law as it reads after the bill's changes.
5. **Spot the difference.** Two versions of a provision; which change matters?
6. **Follow the citation.** Where does "section 5(b)(2)(A)(ii) of such Act" point?
7. **Which document?** For a given question, which document answers it: the bill, the committee report, the CBO score, the CRS report, the U.S. Code, or the Federal Register?
8. **Find the catch.** Which clause limits or undercuts the headline provision?

### How each module works (as built)
Every section is open; there are no locks. The course map recommends an order.
1. **Lesson.** 6 ideas. Each one walks down a fully annotated passage with one margin note at a time, then asks one retrieval check question in the margin.
2. **Drill.** Annotations fade across the drill: full for the first third, only the marks that matter for that question in the middle, plain text at the end. A miss comes back 4 questions later as a "second look", at most twice (mastery learning). Order is interleaved across the module's concepts.
3. **Gauntlet.** Ten assessment questions in random order, plus up to two previously answered Gauntlet questions from earlier sections in the main track. Line cues appear after submission. A fresh assessment can earn a pass at 80%. A set with repeated questions is practice and can record a separate practice pass. The capstone has a ten-question reserve with a source-evidence step.
4. **Spaced review.** Confident misses are due immediately, incorrect guesses in 12 hours, and correct guesses in one day. Confident correct answers advance existing cards through the 1-, 3-, 7-, 16-, and 35-day intervals. Mixed practice uses previously answered questions.
5. **Confidence on every answer.** "Check, I'm sure" or "Check, I'm guessing". The home page shows how often you are right when you say you're sure.

The course uses short lessons. Anyone who already knows a section can go straight to the gauntlet. Most questions are tiers 3–5. Every option has an explanation. The content checker reports the current question counts and flags unusually long correct choices.

### Color legend for the annotated phases
| Color / mark | Meaning |
|---|---|
| **Blue** | Actor (who must or may act) |
| **Red, bold** | Modal / operative verb (shall, may, may not, is amended) |
| **Orange** | Condition, exception, or limiter (if, unless, except, subject to, notwithstanding) |
| **Green** | Time (deadlines, effective dates, fiscal years, sunsets) |
| **Gold** | Money (amounts, authorizations, appropriations) |
| **Purple, underlined** | Cross-reference (to another section, Act, or U.S.C. cite) |
| **Teal, dotted underline** | Defined term (hover for a tip; tracing it to the definition is the skill being tested) |
| **Gray box** | Amendatory instruction ("Section 5 is amended by striking…") |
| **Yellow highlight** | Text being inserted into existing law (inside the quotes) |
| ~~Strikethrough~~ | Text being removed |
| **Bold blue** | Enumerator: (a), (1), (A), (i), (I) |

### Real vs. synthetic text
- **Every passage is labeled** with a source tag: "Real text, enacted law", "Real text, introduced bill", or "Practice text, written for this lesson". Real passages link to GovInfo.
- **Modules 0–2 as built:** verbatim excerpts of the TAKE IT DOWN Act (Pub. L. 119–12, enacted; S. 146 IS, introduced) plus practice bills that name real agencies with invented bill numbers and members.
- **Module 4 on:** more and more real excerpts, quoted exactly with a citation and link (Congress.gov, GovInfo, uscode.house.gov). Federal text is public domain.
- **Why the language won't go stale:** the House drafting manual says nearly all federal laws since the 1980s follow its style, appropriations bills excepted. So modern text reads consistently.

---

## Part 2. Track 1: Reading bill text

Sources behind each module are listed at the end. Items marked *(verify)* get checked against a primary source before they go into the game.

### Module 0. Where bill text lives
- The path from **bill → Act → slip law → Public Law → Statutes at Large → U.S. Code**.
  - A bill becomes "An Act" once it passes one chamber. Joint resolutions keep the name "joint resolution."
  - Public Law **118–31** means the 31st law enacted by the 118th Congress.
  - Slip laws and the Statutes at Large are **not** updated when later laws amend them. The U.S. Code is.
  - Code section numbers usually differ from the bill's section numbers, and the wording can differ slightly too.
- **Positive-law vs. non-positive-law titles of the U.S. Code.** This explains why one bill amends "section 3 of title 41, United States Code" and another amends "section 2 of the XYZ Act (42 U.S.C. 1234)."
  - In a positive-law title, the Code itself is the law.
  - In a non-positive-law title, the Code is only evidence of the law; the Act is the law.
- **Measure types:** H.R. / S. (bills), H.J.Res. / S.J.Res. (joint resolutions), H.Con.Res. / S.Con.Res. (concurrent resolutions), H.Res. / S.Res. (simple resolutions).
  - Bills and joint resolutions can become law; there's no legal difference between the two.
  - Concurrent and simple resolutions never become law.
- **Bill version codes:** IH/IS (introduced), RH/RS (reported), RFH/RFS (referred), EH/ES (engrossed, i.e., passed its first chamber), PCS (placed on calendar, Senate) *(verify)*, ENR (enrolled, the final text sent to the President), Rules Committee Prints.
- **Traps:**
  - Reading a slip law and thinking it's current law.
  - Reading the U.S. Code and missing that a provision is only a "note."
  - Treating a resolution like law.

### Module 1. Anatomy of a bill
- Congress/session header, bill number, sponsor line, and committee referral line.
- **Long title:**
  - "To amend [law] to…" means the bill is mostly amendments to existing law.
  - "…and for other purposes" means it does more than the title says.
- **Enacting clause:** "Be it enacted by the Senate and House of Representatives…" (a joint resolution uses a resolving clause instead).
- **Sec. 1:** short title ("This Act may be cited as…"), acronyms, and the table of contents (usual when there are 10+ sections).
- **Findings and purposes.** They usually don't bind anyone. Drafters discourage them; they sometimes matter for constitutional hooks like the Commerce Clause.
- **Sense of Congress / Sense of the Senate.** Never binding.
- **The usual order of a section:** general rule → exceptions → special rules → transition rules → other provisions → definitions → effective date. This order is a map for skimming.
- **Effective date.** If the bill says nothing, it takes effect on the date of enactment.
- **Traps:**
  - A short title that oversells (the drafting manual says short titles are often political).
  - A findings section that sounds like it requires something.

### Module 2. The outline: structure and citation
- **Above the section level:** Division → Title → Subtitle → Part → Subpart (Chapter/Subchapter are rare).
- **Below the section level:**

  ```
  SEC. 5.        section
   (a)           subsection
    (1)          paragraph
     (A)         subparagraph
      (i)        clause
       (I)       subclause
        (aa)     item
         (AA)    subitem
  ```

- **Reading citations:** "section 503(b)(2)(A)(i)" = clause (i) of subparagraph (A) of paragraph (2) of subsection (b) of section 503.
  - "Clauses (i) and (ii) of section 503(b)(2)(A)" is a common way to cite two siblings at once.
- **NDAA-style numbering.** Each division continues the section numbers: Division A starts at Sec. 101, Division B at Sec. 2001, Division C at Sec. 3001.
- **Omnibus edge case.** Bills stitched together late can contain **two sections with the same number**. Then you need to know whether "this Act" really means "this division."
- **Lists:**
  - The "and" or "or" sits at the end of the **second-to-last item** and controls the whole list. "and" means every item applies; "or" means any one item.
  - A list after a dash has lowercase items ending in semicolons. A list after a colon has full sentences.
- **"Flush" text.** Words that appear after the last paragraph at the left margin apply to the whole list. Readers call this "the matter following paragraph (3)." The matter before paragraph (1) is "the matter preceding paragraph (1)."
- **Edge cases:**
  - An unindented "(1)" inside a sentence is called a clause, not a paragraph.
  - Old laws use their own naming. The FD&C Act, for example, calls its "(a)" units "paragraphs."
  - The U.S. Code itself contains duplicate designations, marked "so in original."

### Module 3. Who must do what: operative words
| Phrase | What it does |
|---|---|
| shall | Required |
| may | Permitted, not required |
| may not | Prohibited (the modern standard for prohibitions) |
| shall not | Usually the same as "may not." Historically it could leave open whether a forbidden act is still valid (rare). |
| must | Avoided by House drafters, but you'll see it, especially in older or Senate text |
| is authorized to | Older way of granting power; reads like "may" |
| shall, under section X, do Y | Requires the actor to use power granted elsewhere |
| shall ensure / shall seek to / shall endeavor to | A duty that weakens down the list |
| to the maximum extent practicable / as appropriate / as the Secretary determines appropriate | Discretion escape hatches |
| is deemed / shall treat as | A legal fiction: treat X as Y even though it isn't |
| considers | The actor uses judgment |
| hereby | Usually adds nothing, except to signal that the text itself does something now |

- **Passive voice trap:** "Proceeds shall be deposited…" says something must happen but never says by whom.
- **Prohibition placement:** "No person may…" vs. "A person may not…" Same meaning; know both.

### Module 4. Actors, agencies, and how they relate
- **"The Secretary" means whatever the definitions section says.** Always check. Related phrases:
  - "the Secretary concerned"
  - "the head of each Federal agency"
  - "acting through the Director of NIST" (one agency carries out the work of the parent)
- **Relationship verbs**, ranked by how much power the second party gets:
  1. "after notice to"
  2. "in consultation with" (must ask; doesn't have to agree)
  3. "in coordination with"
  4. "jointly with"
  5. "with the concurrence of" / "with the approval of" (effectively a veto)
- **"The appropriate congressional committees"** is almost always a defined list. Who's on it tells you who has oversight.
- **AI/tech agency roster:**
  - White House and budget: OSTP, OMB (and OIRA)
  - Commerce: NIST and its AI Safety/Standards institute *(verify current name)*, NTIA, BIS (export controls)
  - Independent regulators: FTC, FCC
  - Research and science: NSF, DOE and the national labs
  - Defense and security: DoD (CDAO, DARPA), DHS (CISA), Office of the National Cyber Director, ODNI
  - Congress's own support agencies: GAO (headed by the Comptroller General), CRS, CBO
  - Inspectors general
  - Independent agencies vs. executive departments
- **Traps:**
  - "Comptroller General" means GAO, not a Treasury official.
  - "Administrator" depends entirely on the definitions section.

### Module 5. Definitions
- **"means" is exhaustive.** "includes" is not: X covers the listed items plus anything else that ordinarily fits.
- "…except that such term does not include…" carves things out.
- **Borrowed definitions:** "has the meaning given the term in section 5002 of the National AI Initiative Act of 2020 (15 U.S.C. 9401)." Many AI bills borrow this "artificial intelligence" definition. You have to know what's in it.
- **Scope of a definition:** "In this section" vs. "In this title" vs. "In this Act." The same word can mean different things in different titles.
- **Parenthetical definitions:** "(in this section referred to as the 'Secretary')."
- **Definition chains:** "covered entity" uses "covered platform," which uses "covered user"…
- **Default rules in 1 U.S.C. 1:**
  - The singular includes the plural.
  - "Person" includes corporations, companies, partnerships, and others.
  - The present tense includes the future.
- **Traps:**
  - Reading a defined term with its everyday meaning.
  - A definition far below the section that uses it.
  - A definition that excludes the obvious case.

### Module 6. Time
- "not later than 180 days after the date of enactment of this Act" is a deadline.
  - "within 180 days" is ambiguous: before, after, or both? That's why drafters avoid it.
- "beginning on," "on or after," "before," "until," "for fiscal year 2027 and each fiscal year thereafter."
- **Fiscal years.** FY2027 runs Oct 1, 2026 through Sept 30, 2027.
- **Effective date vs. application date.** A change can appear in the law now and apply only to events after a later date: "shall apply with respect to … commencing on or after."
- "The amendments made by this section shall take effect…" sets the date for the amendments, not the date the bill itself takes effect.
- **Contingent effective dates** ("upon the Secretary certifying…") make it hard to know what the law currently says.
- **Sunsets:**
  - "shall cease to have effect on"
  - "the authority under this section shall terminate on"
- **Recurring reports:** "annually thereafter," "not less frequently than once every 2 years."
- **Traps:**
  - Calendar days vs. business days vs. "days of continuous session."
  - A sunset buried in one subsection that covers only part of the program.

### Module 7. Logic and grammar traps
- **"and" vs. "or"** in conditions and lists.
- **Does a modifier at the end of a list apply to every item?**
  - Rule of the last antecedent: it applies only to the item right before it (*Lockhart v. United States*, 2016).
  - Series-qualifier canon: it applies to the whole list (*Facebook v. Duguid*, 2021).
  - A comma before the modifier ("…apples, oranges, and bananas, imported from Peru") is the drafter's signal that it applies to all.
- **Limiter words:**
  - "except that," "other than," "unless," "provided that"
  - "subject to" (the other provision wins)
  - "notwithstanding" (this provision wins)
  - "except as provided in subsection (c)"
- **"by" / "under" / "pursuant to"**: done directly by the provision, done through action the provision authorizes, or derived more remotely from it.
- **"if" / "when" / "where"**: a general condition, a time condition, a place condition.
- "any" pairs with "may" and "each" pairs with "shall." "such" points back to something already mentioned.
- **Provisos:** "Provided, That" / "Provided further, That."
  - Common in appropriations bills, rare elsewhere.
  - A proviso can state a condition, an exception, or something unrelated.
- **Consistency canons:**
  - The same word is presumed to mean the same thing everywhere.
  - A different word is presumed to mean something different (*Russello*).
- **Double negatives and buried exceptions to exceptions.**

### Module 8. Which provision wins
- "Notwithstanding any other provision of law": this section overrides conflicting law. Ask how far that override really reaches.
- "Subject to section X": section X controls.
- **Rules of construction:** "Nothing in this section shall be construed to…" These often carve out the provision's biggest effects. Read them first.
- **Savings clauses:** existing rights or authorities are preserved.
- **Preemption:**
  - Express ("No State or political subdivision may…"). This is a live issue in AI bills.
  - Floor vs. ceiling: does federal law set a minimum states can exceed, or a maximum?
- **Severability clauses.** Mostly boilerplate, since courts sever invalid parts anyway. A detailed one matters.
- **Non-binding text:** sense of Congress, findings, purposes.
- **Traps:**
  - A headline mandate quietly limited by a rule of construction three sections later.
  - "Notwithstanding" that only reaches one subsection.

### Module 9. Cross-references and citations
- "(42 U.S.C. 1234)" is a finding aid pointing to where the Act lives in the Code.
- **Other citation forms:**
  - "(15 U.S.C. 9401 note)": the text sits in the notes, not the Code's numbered text
  - "et seq.": this section and the ones after it
  - "(5 U.S.C. App.)": an appendix to a Code title
  - "(Public Law 117–167)", "(136 Stat. 1366)"
- "such Act," "such section," "the preceding sentence," "this paragraph" are chain references. Track the antecedent.
- **Citations outside the Code:** C.F.R. regulations, Executive Orders ("Executive Order 14110 (88 Fed. Reg. …)"), treaties.
- **Inside vs. outside the quotes.**
  - Inside quoted amendment text, "this Act" means the Act being amended, not the bill.
  - Inside quoted amendment text, "section 5" means section 5 of the amended Act.
  - This is the single most important amendment-reading rule.
- **Traps:**
  - Section 5 of the bill vs. section 5 of the amended Act.
  - A cited provision that was later redesignated.

### Module 10. Amendments I: cut-and-bite
- **Amendments to existing law take effect on their own.** They're written as statements: "Section 12 of the XYZ Act is amended by striking 'X' and inserting 'Y'."
- **Amendment verbs:**

  | Instruction | What happens |
  |---|---|
  | striking "X" | Delete exactly X |
  | inserting "Y" | Put Y where the strike happened |
  | inserting "Y" after "Z" / before "Z" | Put Y next to Z |
  | adding at the end the following | Append at the end of the unit (versus "inserting," which goes inside it) |
  | striking "X" and all that follows through "Z" | Delete a block from X through Z |
  | striking "X" and all that follows | Delete from X to the end of the unit |
  | striking "X" each place it appears and inserting "Y" | Replace every occurrence |
  | by striking "and" at the end of paragraph (2) | Reflow the list |
  | by striking the period at the end of paragraph (3) and inserting "; and" | Reflow the list |
  | redesignating paragraphs (3) and (4) as paragraphs (4) and (5), respectively | Renumber to make room |
  | in the matter preceding paragraph (1) | Edit the lead-in text |
  | amended to read as follows | Replace the whole unit (and re-enact the parts that didn't change) |

- **Serial amendments:** "Section 5 is amended— (1) by…; (2) by…; (3) by…"
- **Cumulative amendments:** "Title I (as amended by section 802 of this Act) is further amended…" Assume earlier amendments are already done.
- "(as so redesignated)" and "(as added by subsection (a))" are pointers to text the same bill already changed.

### Module 11. Amendments II: the boss level
- **Execute several amendments in order** and pick the resulting law. This is the main Tier-4 question type.
- **Repeals:**
  - Repealing a law does **not** revive what that law repealed or changed (1 U.S.C. 108), unless the text says so.
  - "repeal" and "strike" have the same legal effect; "repeal" is used for sections and larger units.
- **Transfers:** "Section 2309 is transferred to chapter 24, inserted after section 2401, and redesignated as section 2402."
- **Margin amendments:** "moving clause (iii) two ems to the left," "adjust the margins accordingly." Indentation is legal structure.
- **Clerical amendments** fix the table of contents.
  - The newer form is a parenthetical: "(and conforming the table of contents … accordingly)."
- **Conforming amendments vs. technical amendments.**
- **Committee and floor amendments** are instructions to the clerk, written as commands: "Page 12, line 5, strike 'X' and insert 'Y'."
  - They cite page and line, not section.
  - "Strike all after the enacting clause and insert the following" is an amendment in the nature of a substitute (ANS).
  - Title amendments come at the end.
- **Comparative prints:** the Ramseyer (House) and Cordon (Senate) comparisons in committee reports show current law with the changes marked. Reading them is a skill of its own.

### Module 12. Money in authorizing bills
- "There is authorized to be appropriated to the Secretary $X for fiscal year 2027 for…" sets a ceiling and a signal. **It is not money.**
- "such sums as may be necessary" is an authorization with no cap.
- **Direct (mandatory) spending:** "There is appropriated, out of any money in the Treasury not otherwise appropriated…" This **is** money, with no appropriations act needed.
- **Funding qualifiers:**
  - "subject to the availability of appropriations"
  - "from amounts otherwise made available"
  - "to remain available until expended"
- **Grant language:**
  - "eligible entity" (defined)
  - "may award grants on a competitive basis"
  - matching requirements ("not less than 25 percent of the cost")
  - "not more than 5 percent may be used for administrative costs"
  - priority criteria
- Fees, offsetting collections, and pay-fors.
- **Traps:**
  - "Authorized" read as "funded."
  - A big headline number that's spread over 5 fiscal years.

### Module 13. Appropriations: its own dialect
- **Structure:**
  - Divisions (one per regular bill in an omnibus) → titles by agency → **unnumbered paragraphs under account headings** ("SALARIES AND EXPENSES") → general provisions (numbered sections) and administrative provisions.
  - The standard opener is "For necessary expenses of…, $X."
- **Provisos.** Courts generally read a proviso as limited to its paragraph's subject, but not always.
- **Earmarks inside a lump sum:**
  - "of which $X shall be for…"
  - "of which not less than $X shall be available for…"
  - "not to exceed $X" (a cap)
  - "shall be available only for"
- **How long money is available:**
  - One-year funding is the default when the act is silent.
  - "to remain available until September 30, 2028" means multi-year.
  - "to remain available until expended" means no-year.
  - Expired funds can still pay existing obligations for 5 more years.
- **Heading flags:** "(INCLUDING TRANSFER OF FUNDS)," "(INCLUDING RESCISSION OF FUNDS)," "(LIMITATION ON OBLIGATIONS)."
  - "may transfer" (optional) vs. "shall be transferred" (required).
- **Limitation riders:** "None of the funds made available by this Act may be used to…"
  - They block spending, not the underlying legal duty.
  - They typically last only that fiscal year.
- **Continuing resolutions (CRs):**
  - Funding "at a rate for operations as provided in" the prior year's act
  - "No new starts"
  - **Anomalies** (exceptions that begin "Notwithstanding section 101…")
  - Duration runs "until whichever of the following first occurs"
  - Full-year CRs
- **Emergency designations** under BBEDCA §251(b)(2)(A)(i) exempt funding from the spending caps. *(verify current statutory cite)*
- **Other appropriations terms:**
  - Community Project Funding (House) and Congressionally Directed Spending (Senate), i.e., earmarks
  - CHIMPs (changes in mandatory programs) *(verify)*
  - Supplementals, minibus, omnibus
- **Report language vs. bill text:**
  - Committee report directives aren't binding law but are expected to be followed.
  - The **Joint Explanatory Statement** is the most authoritative.
  - Incorporation by reference can make report tables binding ("in the amounts specifically designated in the respective tables").
- **Traps:**
  - Missing that a rider is in a general provision 400 pages from the account it affects.
  - Treating report language as statute.
  - Confusing budget authority, obligations, and outlays.

### Module 14. Provisions that direct the executive branch
- **Rulemaking:**
  - "shall promulgate regulations," "shall issue guidance"
  - "interim final rule"
  - notice and comment (5 U.S.C. 553)
  - deadlines for final rules
- **Reports and briefings:**
  - required contents ("shall include—")
  - "submitted in unclassified form, but may include a classified annex"
  - "brief the appropriate congressional committees"
- **Studies and outside reviews:**
  - GAO reviews (the Comptroller General "shall conduct a review"), IG reviews
  - National Academies studies
  - strategies, roadmaps, and pilot programs
- **Waivers and certifications:** "may waive … if the Secretary certifies to the appropriate congressional committees that…"
- **Delegation:** "may delegate," "may not delegate below the level of…"
- **Enforcement:**
  - "a violation … shall be treated as a violation of a rule defining an unfair or deceptive act or practice under section 18(a)(1)(B) of the FTC Act." This is very common in tech bills.
  - state attorneys general enforcement, civil penalties
  - private right of action (or "Nothing in this Act shall be construed to create a private right of action")
  - judicial review
- **Procurement provisions:**
  - "may not procure or obtain"
  - "covered telecommunications equipment"
  - "entity of concern," "covered nation" *(verify the 10 U.S.C. 4872 cite)*

### Module 15. NDAA and defense dialect (for AI/tech)
- The NDAA is the main annual vehicle for AI/tech provisions, so it gets its own module.
- **Structure:** Divisions A–E+. Title II is research and development (R&D); Title VIII is acquisition; Title XV/XVI covers cyber and space; Division E and later often carry non-defense bills.
- **Funding tables:** Division D, "Funding Tables," authorizes amounts by line item. You read the tables, not the prose.
- **Key terms:**
  - Under Secretary of Defense for Research and Engineering; CDAO
  - "Secretary of Defense, acting through…"
  - "the congressional defense committees" (defined in 10 U.S.C. 101)
- **Recurring forms:**
  - "Sec. XXX. Pilot program on…"
  - "Sec. XXX. Limitation on availability of funds pending report"
  - "Sec. XXX. Prohibition on…"
- **Traps:**
  - Fencing: "not more than 75 percent of the funds … may be obligated until…"
  - "Notwithstanding" overrides of acquisition law

### Module 16. The documents around a bill
- **What each document is for**, and how much weight it carries (from "is law" down to "is spin"):
  - **Committee report** (H. Rept. / S. Rept.): purpose, background, hearings, committee votes, section-by-section, the Ramseyer/Cordon comparison, CBO estimate, earmark disclosures, and the constitutional authority statement.
  - **CBO cost estimate:** direct spending, revenues, discretionary costs "subject to appropriation," and mandates on states and the private sector.
  - **CRS reports:** neutral explainers.
  - **Statement of Administration Policy (SAP):** the White House position, including veto threats.
  - **Section-by-section summaries and one-pagers** from sponsors. Partisan; compare them to the text.
  - **Dear Colleague letters.**
  - **Congressional Record:** floor statements and colloquies used as legislative history.
  - **Rules Committee Prints and amendment reports.**
  - **Joint Explanatory Statement / Statement of Managers.**
  - **Federal Register and C.F.R.:** ANPRMs, proposed rules, final rules, the preamble vs. regulatory text.
  - **Executive Orders, OMB memos** (e.g., the M-series AI memos), **GAO reports, IG reports.**
  - **Hearing transcripts and markup summaries.**
  - **U.S. Code notes:** source credits, amendment history, "so in original," "probably should be," "executed to reflect the probable intent of Congress."
- **Question types for this module:**
  - "Which document answers this?"
  - "Does this one-pager match the text?" (a sponsor summary that overstates the bill)
  - Reading excerpts of each document type

### Module 17. Comparing versions
- Introduced vs. reported vs. engrossed vs. enrolled.
- Reading an ANS against the original bill.
- The House-passed bill with a Senate amendment (the "ping-pong" text).
- Redlines and comparative prints.
- Finding what changed and whether it matters, such as "shall" softened to "may," a new rule of construction, a narrowed definition, or a dropped deadline.

### Module 18. Capstone gauntlets (gradually longer real bills)
1. A 2-page AI bill: who, what, and when.
2. A 10–20 page tech bill: definitions, preemption, enforcement.
3. An AI subtitle from an NDAA.
4. An appropriations division excerpt: account paragraphs, provisos, and riders.
5. A big package: navigate an omnibus with duplicate section numbers and "this division" references.
6. "Brief your boss" mode: 10 MCQs on one long real bill, with a mix of every question type.

### Edge-case bank (spread across all modules)
- An unindented "(1)" is a clause; the FD&C Act's "(a)" units are called paragraphs.
- Duplicate section numbers in omnibus bills; "this Act" really meaning "this division."
- "so in original" and two paragraph (5)s in the actual U.S. Code.
- "(as so redesignated)" and "(as added by…)" pointing to text that exists only after an earlier amendment in the same bill.
- Contingent effective dates.
- Repealing a repealer doesn't revive the original.
- "includes, but is not limited to" being read as a limit.
- "shall not" vs. "may not."
- A modifier at the end of a list (last antecedent vs. series qualifier).
- "within" used as a deadline.
- A sunset covering only part of a program.
- Report language that seems binding; incorporation by reference that makes it binding.
- A proviso that carries unrelated legislation.
- A rule of construction undoing the headline.
- A borrowed definition that was later amended.
- An "authorization of appropriations" headline with no actual money.
- "Notwithstanding any other provision of law" with an exception for one law.
- A passive-voice duty with no actor.
- A definition that sits in a different title than the provision using it.

---

## Part 3. Track 2 (tentative): Congressional procedure, committees, jurisdiction

Built around your 32-report CRS reading tracker. Each unit links its CRS reports as optional "deep reads," with the MCQs testing what's in them. Same format: learn, drill, gauntlet.

### Unit A. Fundamentals
*R42843, RL30945, RL33686, R46603, R46262, R48533*
- How a bill moves; how House and Senate procedures differ and why; what Members and staff actually do.
- The legal effect of each measure type; nominations (PN numbers) and treaties.
- Researching legislative history.

### Unit B. Committees and jurisdiction
*RL30244, R48298, R46251, R46815, RL30539, 98-489, RS22477, 98-279*
- **House referral.**
  - Rule X lists each committee's jurisdiction; the Speaker refers bills to every committee with jurisdiction.
  - A primary committee is designated, plus additional and sequential referrals; the parliamentarian decides day to day.
  - Precedent and memoranda of understanding between committees matter.
- **Senate referral.**
  - Under Rule XVII, the bill goes to the committee whose subject "predominates."
  - Rule XXV lists jurisdiction; revenue provisions go to Finance.
  - Multiple referral requires unanimous consent and is rare.
- **AI/tech jurisdiction map** *(verify against current Rule X and Rule XXV)*:
  - House: Energy & Commerce; Science, Space & Technology; Oversight; Homeland Security; Judiciary (IP); Armed Services; Financial Services; Education & Workforce; the Select Committee on the CCP (no legislative jurisdiction).
  - Senate: Commerce, Science & Transportation; Homeland Security & Governmental Affairs; Judiciary; Armed Services; Banking; HELP; Intelligence; Foreign Relations.
- **Hearings:** prep, witnesses, and the briefing memo.
- **Markup:** the chairman's mark, the ANS, "ordered reported" vs. "reported," and the committee report.
- Subcommittees can't report bills.
- Sponsorship and cosponsorship mechanics.

### Unit C. The floor and strategy
*95-563, 96-548, R48308, R47314, R45920, R41003*
- **House floor:**
  - Suspension of the rules: 40 minutes of debate, no amendments, two-thirds vote.
  - Special rules (open, structured, closed) come from the Rules Committee.
  - Committee of the Whole; the previous question; the motion to recommit.
  - Discharge petitions (218 signatures).
- **Senate floor:**
  - Unanimous consent and UC agreements; holds; the motion to proceed.
  - Filibuster and cloture (three-fifths, then 30 hours post-cloture).
  - Germaneness isn't generally required in the Senate.
  - Nominations cloture by simple majority.
- **Resolving differences:** amendment exchange (ping-pong) vs. conference committee; the conference report can't be amended.
- **The NDAA process** (an AI fellow's annual cycle): HASC/SASC markups, Rules Committee amendment filing, and the final negotiated text.

### Unit D. Budget, appropriations, funding fights
*R46240, R47235, R42388, R42098, R48284, R48444, R48640, R46595*
- Budget resolution; 302(a) and 302(b) allocations; authorizers vs. appropriators.
- The 12 subcommittees; CRs and shutdowns (the Antideficiency Act).
- Reconciliation and the Byrd rule; points of order.
- This unit pairs with Track 1, Module 13.

### Unit E. Oversight and the executive branch
*IF10015, RL30240, IF10023, IF10003*
- Oversight tools: hearings, letters, subpoenas, GAO and IG requests.
- The Congressional Review Act.
- Rulemaking and OIRA; Statements of Administration Policy; agency legislative affairs offices.

### Units not in your tracker that I'd add
- **F. Enactment and after:** enrollment, presentment, the 10-day clock (Sundays excepted), signing statements, pocket vetoes, overrides, Public Law numbering, codification by the Law Revision Counsel.
- **G. The calendar and timing:** sessions, recesses, lame duck, must-pass vehicles (NDAA, appropriations, FAA bills, the debt limit), and why tech provisions ride on them.
- **H. The ecosystem:** CRS, CBO, GAO, and Legislative Counsel (what each will and won't do for you); lobbyists, think tanks, trade associations, and coalitions; caucuses.
- **I. Staff craft (reading-focused):** reading a hearing transcript, a markup, and a floor schedule (the whip notice); tracking a bill on Congress.gov.
- **J. Nominations:** the committee questionnaire, hearing, vote, holds, and Rule XXXI returns (pending nominations go back to the President).

---

## Part 4. Primary sources used so far
- House Office of Legislative Counsel, *Manual on Drafting Style* (HLC 117-2, Dec. 2022). Read in full; the backbone for Modules 1–11.
- HOLC, *Guide to Legislative Drafting* (web) and *Quick Guide to Legislative Drafting* (rev. 6/10/2026).
- *Standing Rules of the Senate* (S. Doc. 113-18), Rule XXV.
- GAO, *Principles of Federal Appropriations Law*, ch. 2 (GAO-16-464SP), and *Glossary of Terms Used in the Federal Budget Process* (GAO-05-734SP).
- CRS: R42843, R46251, R46815, R46603, R47106, R44124, R46595, R46899.
- 1 U.S.C. 1, 108; 15 U.S.C. 9401 (AI definition).
- Not yet read, to mine before building each module:
  - CRS R46484 (*Understanding Federal Legislation*; the copy on fas.org is fetchable)
  - CRS RS20617 (amendment forms)
  - Senate Office of Legislative Counsel, *Legislative Drafting Manual*
  - The remaining reports in your tracker
  - Current House Rule X text
