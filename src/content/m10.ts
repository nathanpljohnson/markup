import type { Module } from '../types'

export const m10: Module = {
  id: "m10",
  num: 10,
  title: "Amendments I: cut-and-bite",
  blurb: "Read amendment instructions against the text they change. Track exact targets, punctuation, replacement scope, and the order of operations.",
  objectives: ["Match the exact words and target", "Distinguish placement and append", "Read the end of the edit range", "Read punctuation as part of the operation", "Track old and new designations", "Apply serial edits in order"],
  concepts: [
    {
      id: 'replace',
      title: 'Match the exact words and target',
      p: 'amend-edit',
      look: 'Compare each instruction with the original text at the top.',
      stops: [
        {
          at: [1, 1], t: 'The target',
          says: 'Everything in instructions 1 to 3 happens to this sentence.',
        },
        {
          at: [5, 5], t: 'Swap one word',
          says: 'Strike “may”, insert “shall”. The draft report goes from optional to required.',
        },
        {
          at: [6, 6], t: 'Swap every one',
          says: '“Report” appears twice in 4(a), so both change.',
          change: 'Without {each place it appears}, you couldn’t tell which “report” was meant.',
        },
      ],
      check: 'm10.c1',
    },
    {
      id: 'insert',
      title: 'Distinguish placement and append',
      p: 'amend-edit',
      look: 'Find where each new piece lands.',
      stops: [
        {
          at: [7, 7], t: 'Before these words',
          says: '“Redacted” goes right in front of “final summary”, so only the final summary is redacted.',
        },
        {
          at: [10, 11], t: 'At the end of 4(b)',
          says: 'The new paragraph (3) follows paragraph (2).',
          change: '“Section 4 is amended by adding at the end” would put the text after all of section 4, not inside the list.',
        },
      ],
      check: 'm10.c2',
    },
    {
      id: 'range',
      title: 'Read the end of the edit range',
      p: 'amend-range',
      look: 'Look at where each edit stops.',
      stops: [
        {
          at: [4, 4], t: '“Through” takes the last word too',
          says: 'Everything from “an interim notice,” through “and” comes out. The result: “The Board may publish a plan and an annual evaluation.”',
        },
        {
          at: [5, 5], t: 'To the end of the unit',
          says: '{all that follows} takes the rest of 8(b), including the period. That’s why the new text brings its own.',
        },
        {
          at: [6, 7], t: 'The whole unit, replaced',
          says: '{to read as follows} wipes out 8(c) and puts this in its place. Nothing in the old version survives unless it’s repeated here.',
        },
      ],
      check: 'm10.c3',
    },
    {
      id: 'punctuation',
      title: 'Read punctuation as part of the operation',
      p: 'amend-edit',
      look: 'Watch one “and” move down the list.',
      stops: [
        {
          at: [3, 4], t: 'Before: two items',
          says: 'The “and” after (1) joins it to (2). The period ends the list.',
        },
        {
          at: [8, 8], t: 'Out with the old “and”',
          says: '(1) will no longer be the second-to-last item.',
        },
        {
          at: [9, 9], t: 'The period becomes “; and”',
          says: 'Now (2) is second to last, and the new (3) can follow it.',
          why: 'Drafters write these small edits so the finished list reads right. They change no policy.',
        },
      ],
      check: 'm10.c4',
    },
    {
      id: 'redesignate',
      title: 'Track old and new designations',
      p: 'ndaa-redesignation',
      look: 'Track three old letters to their new ones, one at a time.',
      stops: [
        {
          at: [4, 4], t: 'Match them in order',
          says: '{respectively} pairs them: (k) becomes (m), (l) becomes (n), and (m) becomes (l).',
        },
        {
          at: [5, 5], t: 'References follow',
          says: 'Text that pointed to old (k) now has to say (m).',
          change: 'Skip this step, and every old reference to (k) would point to the new, unrelated (k).',
        },
        {
          at: [6, 6], t: 'A new (k)',
          says: 'The letter is free now, so new text takes it. In an older document, “subsection (k)” means something else.',
        },
      ],
      check: 'm10.c5',
    },
    {
      id: 'sequence',
      title: 'Apply serial edits in order',
      p: 'amend-edit',
      look: 'Do the edits in order. One of them won’t work out of order.',
      stops: [
        {
          at: [5, 5], t: 'First: may to shall',
          says: 'The sentence is now “The Office shall publish a draft report and a final report.”',
        },
        {
          at: [6, 6], t: 'Second: report to summary',
          says: 'Now it’s “a draft summary and a final summary”.',
        },
        {
          at: [7, 7], t: 'Third: needs the second',
          says: '“Final summary” exists only after instruction 2 has run.',
        },
        {
          at: [13, 13], t: 'Last: built on all of them',
          says: '{as amended by this section} tells you to start from the edited text. The result: “The Office shall publish annually a draft summary and a redacted final summary.”',
        },
      ],
      check: 'm10.c6',
    },
  ],
  drill: ["m10.d1", "m10.d2", "m10.d3", "m10.d4", "m10.d5", "m10.d6", "m10.d7", "m10.d8", "m10.d9", "m10.d10", "m10.d11", "m10.d12", "m10.d13", "m10.d14", "m10.d15", "m10.d16", "m10.d17", "m10.d18"],
  gauntlet: ["m10.g1", "m10.g2", "m10.g3", "m10.g4", "m10.g5", "m10.g6", "m10.g7", "m10.g8", "m10.g9", "m10.g10"],
  questions: [
    {
      id: "m10.c1", tier: 3, concept: "replace",
      ask: "An invented law says, “(a) The Board may publish the report. (b) The Director may request the report.” An amendment strikes “may” in subsection (b) and inserts “shall.” What changes?",
      opts: [
        { t: "The Director shall request the report. The Board retains discretion to publish.", ok: true, why: "The instruction targets only the occurrence in subsection (b)." },
        { t: "The Board shall publish the report. The Director retains discretion to request it.", why: "This edits the other occurrence in subsection (a)." },
        { t: "The Board shall publish and the Director shall request the report.", why: "The amendment does not apply to every occurrence across the section." },
        { t: "The Director shall publish and the Board retains discretion to request the report.", why: "The amendment changes a modal only. It does not transfer either function." },
      ],
    },
    {
      id: "m10.c2", tier: 3, concept: "insert", p: "amend-edit", hl: [1, 6, 7],
      ask: "What phrase results around the anchor after Instructions 2 and 3?",
      opts: [
        { t: "A redacted final summary", ok: true, why: "The insertion goes before final summary.", at: [6, 7] },
        { t: "A final redacted summary", why: "This would place the word inside the anchor." },
        { t: "A redacted draft summary", why: "The anchor is the final summary." },
        { t: "A final summary redacted", why: "This puts the inserted word after the anchor." },
      ],
    },
    {
      id: "m10.c3", tier: 3, concept: "range", p: "amend-range", hl: [1, 4],
      ask: "Does Instruction A remove the word and at the end of its named range?",
      opts: [
        { t: "Yes; through includes and", ok: true, why: "The inserted words supply a new and.", at: [4] },
        { t: "No; through stops just before and", why: "The named ending word belongs to the removed span." },
        { t: "Yes; it also removes annual evaluation", why: "The end marker precedes that phrase." },
        { t: "No; it removes only the initial quoted words", why: "All that follows through extends the span." },
      ],
    },
    {
      id: "m10.c4", tier: 3, concept: "punctuation", p: "amend-edit", hl: [3, 4, 8, 9],
      ask: "Which old list item receives the new terminal and?",
      opts: [
        { t: "Paragraph (2)", ok: true, why: "Instruction 5 moves it to the old final item before the append.", at: [4, 9] },
        { t: "Paragraph (1)", why: "Instruction 4 removes its and.", at: [3] },
        { t: "Both paragraphs", why: "Only Instruction 5 inserts and." },
        { t: "Paragraph (3)", why: "It is the new last item." },
      ],
    },
    {
      id: "m10.c5", tier: 3, concept: "redesignate", p: "ndaa-redesignation", hl: [4],
      ask: "What becomes of old subsection (m)?",
      opts: [
        { t: "It becomes subsection (l)", ok: true, why: "The old and new lists pair in order.", at: [4] },
        { t: "It becomes subsection (m)", why: "The m label now belongs to former (k)." },
        { t: "It becomes subsection (n)", why: "That is the destination of old (l)." },
        { t: "It becomes subsection (k)", why: "A fresh subsection receives (k)." },
      ],
    },
    {
      id: "m10.c6", tier: 3, concept: "sequence", p: "amend-edit", hl: [1, 6, 7],
      ask: "Why must Instruction 2 precede Instruction 3 in this exercise?",
      opts: [
        { t: "Final summary is created by Instruction 2", ok: true, why: "The insertion’s anchor does not exist in the original.", at: [6, 7] },
        { t: "Instruction 2 removes the word final", why: "Final stays in place." },
        { t: "Instruction 3 adds the first use of summary", why: "That substitution was made by Instruction 2." },
        { t: "Instruction 3 edits only the original draft report", why: "The anchor concerns the final item." },
      ],
    },
    {
      id: "m10.d1", tier: 3, concept: "replace", p: "amend-edit", hl: [1, 2, 6],
      ask: "What happens to report in the § 4(b) lead-in under Instruction 2 alone?",
      opts: [
        { t: "It remains report", ok: true, why: "The replacement is limited to § 4(a).", at: [2, 6] },
        { t: "It becomes summary", why: "That requires Instruction 7." },
        { t: "It is deleted in both subsections", why: "The edit inserts a substitute within a limited target." },
        { t: "It changes only if written twice", why: "The scope is set by unit, not occurrence count outside it." },
      ],
    },
    {
      id: "m10.d2", tier: 3, concept: "insert", p: "amend-edit", hl: [9, 10, 11],
      ask: "Where does the award dates item go?",
      opts: [
        { t: "At the end of § 4(b) as paragraph (3)", ok: true, why: "The append names subsection (b).", at: [10, 11] },
        { t: "At the end of § 4(a) as paragraph (3)", why: "The append targets (b)." },
        { t: "Inside paragraph (2) as a subparagraph", why: "The inserted enumerator is a numbered paragraph." },
        { t: "Before paragraph (1) as a new lead-in", why: "The instruction adds at the end." },
      ],
    },
    {
      id: "m10.d3", tier: 3, concept: "range", p: "amend-range", hl: [2, 5],
      ask: "What is the edited retention sentence?",
      opts: [
        { t: "The Board shall retain records for three years.", ok: true, why: "The replacement includes its own period.", at: [5] },
        { t: "The Board shall retain records for three years..", why: "The old period is within the strike range." },
        { t: "The Board shall retain records for two to three years.", why: "Two years is removed rather than kept as a range." },
        { t: "The Board shall retain records.", why: "The exact replacement preserves the new period of time." },
      ],
    },
    {
      id: "m10.d4", tier: 3, concept: "punctuation", p: "amend-edit", hl: [3, 8],
      ask: "What punctuation remains at the end of paragraph (1) after Instruction 4?",
      opts: [
        { t: "A semicolon", ok: true, why: "Instruction 4 strikes only the word “and” at the end of paragraph (1). The preceding semicolon is outside the quoted strike target and remains.", at: [3, 8] },
        { t: "A period", why: "No period is inserted for paragraph (1)." },
        { t: "A semicolon and and", why: "The terminal word is removed." },
        { t: "No punctuation", why: "The instruction names and, not the semicolon." },
      ],
    },
    {
      id: "m10.d5", tier: 3, concept: "redesignate", p: "tid-top", hl: [5, 6, 7],
      ask: "Which label does the former section 223(h) carry after the instructions?",
      opts: [
        { t: "Subsection (i)", ok: true, why: "The first operation expressly assigns the new designation.", at: [6] },
        { t: "Subsection (g)", why: "That is the insertion anchor." },
        { t: "Subsection (h)", why: "New material reuses that designation." },
        { t: "Paragraph (i) of subsection (h)", why: "The instruction moves a subsection, not a paragraph." },
      ],
    },
    {
      id: "m10.d6", tier: 3, concept: "sequence", p: "ndaa-redesignation", hl: [2],
      ask: "What does as amended by section 631 tell the reader to do?",
      opts: [
        { t: "Use the version that already reflects section 631", ok: true, why: "The next instruction is cumulative.", at: [2] },
        { t: "Ignore the section 631 edits", why: "Further amended presupposes them." },
        { t: "Apply section 631 only to the table of contents", why: "No such limit is stated." },
        { t: "Treat section 631 as a Code title", why: "The phrase references an earlier section of the Act." },
      ],
    },
    {
      id: "m10.d7", tier: 4, concept: "replace", p: "tid-amend2", hl: [1],
      ask: "Before amendment, the defense referred to “subsection (a) or (d) solely for providing access”. What does that segment read after section 2(b)?",
      opts: [
        { t: "“subsection (a), (d), or (h) solely for providing access”", ok: true, why: "Apply the replacement beginning with the comma after (a). The “solely” condition follows the expanded list.", at: [1] },
        { t: "“subsection (a) or (d), or (h) solely for providing access”", why: "This adds (h) but retains the first “or,” which is inside the strike target." },
        { t: "“subsection (a), or (h) solely for providing access”", why: "The replacement expressly restores (d) as a member of the list." },
        { t: "“subsection (a), (d), and (h) solely for providing access”", why: "The inserted connector is “or,” not “and.”" },
      ],
    },
    {
      id: "m10.d8", tier: 4, concept: "insert", p: "tid-amend2", hl: [2],
      ask: "Where does Definitions.— go?",
      opts: [
        { t: "Immediately before For purposes of this section", ok: true, why: "The instruction specifies the quoted anchor.", at: [2] },
        { t: "Immediately after For purposes of this section", why: "The instruction says before." },
        { t: "At the end of subsection (i)", why: "The instruction names an internal anchor." },
        { t: "At the beginning of the amending Act", why: "The target is the redesignated subsection." },
      ],
    },
    {
      id: "m10.d9", tier: 4, concept: "range", p: "amend-range", hl: [3, 6, 7],
      ask: "Which instruction would achieve the same scope of replacement as Instruction C, regardless of similarities in the resulting wording?",
      opts: [
        { t: "Strike subsection (c) and insert a new subsection (c).", ok: true, why: "Instruction C replaces the whole subsection. An explicit strike-and-insert at that level does the same.", at: [6, 7] },
        { t: "Strike “written notice” in subsection (c) and insert “report”.", why: "A phrase replacement leaves the remainder of the subsection in place.", at: [3] },
        { t: "Add a sentence at the end of subsection (c) defining “notice”.", why: "Appending preserves the old subsection text, so it does not replace the unit." },
        { t: "Strike the section and insert a new section with a new subsection (c).", why: "That operates on the entire section, including other subsections, and is broader than Instruction C." },
      ],
    },
    {
      id: "m10.d10", tier: 4, concept: "punctuation", p: "amend-edit", hl: [2, 10, 11, 12],
      ask: "Which text is edited by Instruction 7?",
      opts: [
        { t: "The report shall list—", ok: true, why: "The matter preceding paragraph (1) is the subsection’s lead-in.", at: [2, 12] },
        { t: "Grant amounts", why: "That text is already within paragraph (1)." },
        { t: "Award dates", why: "That is paragraph (3), after the lead-in." },
        { t: "The report terms in § 4(a)", why: "Instruction 7 names the subsection (b) lead-in.", at: [1] },
      ],
    },
    {
      id: "m10.d11", tier: 4, concept: "redesignate", p: "ndaa-redesignation", hl: [3, 4, 5, 6],
      ask: "When the edit strikes each reference to subsection (k), what replaces it?",
      opts: [
        { t: "Subsection (m)", ok: true, why: "The old reference tracks the provision’s new designation.", at: [5] },
        { t: "Subsection (n)", why: "That is the destination of old (l)." },
        { t: "The new subsection (k)", why: "The instruction expressly substitutes (m)." },
        { t: "Subsection (j)", why: "That is only the anchor for inserting the new (k)." },
      ],
    },
    {
      id: "m10.d12", tier: 4, concept: "sequence", p: "amend-edit", hl: [1, 5, 6, 7, 13],
      ask: "What is the final opening after all subsection (a) edits?",
      opts: [
        { t: "The Office shall publish annually", ok: true, why: "The modal replacement precedes the later insertion after publish.", at: [13] },
        { t: "The Office may publish annually", why: "Instruction 1 changed the modal." },
        { t: "The Office shall annually publish", why: "The insertion is after publish." },
        { t: "The Office shall publish a summary annually", why: "This placement puts annually after additional words." },
      ],
    },
    {
      id: "m10.d13", tier: 4, concept: "replace", p: "amend-range", hl: [1, 8],
      ask: "Apply Instruction D to the original subsection (a) alone. Collapse doubled spaces for display, but make no other copy edits. What wording replaces “an interim notice”?",
      opts: [
        { t: "“an notice”", ok: true, why: "The operation deletes “interim” and leaves the article unchanged.", at: [4, 8] },
        { t: "“a notice”", why: "Changing “an” to “a” would be a separate text edit, beyond whitespace normalization." },
        { t: "No notice item remains.", why: "The strike targets a single word, leaving the rest of the item." },
        { t: "“a final notice”", why: "The instruction inserts no substitute for “interim.”" },
      ],
    },
    {
      id: "m10.d14", tier: 4, concept: "insert", p: "amend-edit", hl: [7, 13],
      ask: "Which distinction keeps Instructions 3 and 8 in their proper positions?",
      opts: [
        { t: "Redacted goes before final summary; annually goes after publish", ok: true, why: "Each instruction names a separate anchor and direction.", at: [7, 13] },
        { t: "Both insertions go before final summary", why: "Instruction 8 names publish." },
        { t: "Redacted goes after final summary; annually goes before publish", why: "This reverses both directions." },
        { t: "Both insertions go after publish", why: "Instruction 3 uses the later noun phrase." },
      ],
    },
    {
      id: "m10.d15", tier: 4, concept: "range", p: "amend-range", hl: [1, 4],
      ask: "Which text remains at the end of § 8(a) after Instruction A alone?",
      opts: [
        { t: "A plan and an annual evaluation.", ok: true, why: "The original last item lies just outside the strike range.", at: [4] },
        { t: "A plan and a final notice.", why: "The final notice lies within the strike range." },
        { t: "A plan and an interim notice.", why: "The interim notice is the first material struck." },
        { t: "A plan and only.", why: "The original annual evaluation remains." },
      ],
    },
    {
      id: "m10.d16", tier: 4, concept: "punctuation", p: "amend-margin", hl: [4, 5, 8, 9],
      ask: "After the page 6 amendment prepares (B) for the added paragraph (3), what remains at the end of the neighboring subparagraph (A)?",
      opts: [
        { t: "A semicolon followed by “and”", ok: true, why: "The punctuation edit names line 5. Subparagraph (A) is on line 4, so its inner-list separator remains.", at: [8] },
        { t: "A semicolon alone", why: "The amendment removes “and” on line 2, not the conjunction on line 4." },
        { t: "A period", why: "The amendment changes a period on line 5, not the ending of (A)." },
        { t: "A comma followed by “and”", why: "No instruction changes the semicolon in (A) to a comma." },
      ],
    },
    {
      id: "m10.d17", tier: 4, concept: "redesignate", p: "ndaa-redesignation", hl: [4, 5, 6],
      ask: "Which sequence prevents earlier subsection (k) text from colliding with the new (k)?",
      opts: [
        { t: "Redesignate old (k) as (m), conform references, and insert new (k)", ok: true, why: "Those steps match the instruction order.", at: [4, 5, 6] },
        { t: "Insert new (k), keep the old (k), then conform references", why: "The instruction first moves the old text." },
        { t: "Redesignate old (k) as (n), then insert new (k)", why: "The positional pairing assigns (m)." },
        { t: "Conform every reference to (j), then insert new (k)", why: "Subsection (j) is an insertion marker only." },
      ],
    },
    {
      id: "m10.d18", tier: 4, concept: "sequence", p: "amend-range", hl: [1, 4, 8],
      ask: "Would the target interim still exist if Instruction D followed Instruction A?",
      opts: [
        { t: "No; A removed the entire span containing interim", ok: true, why: "A later strike would need an existing target.", at: [4, 8] },
        { t: "Yes; A strips punctuation only", why: "Its strike range includes substantive words." },
        { t: "Yes; A creates a different interim notice", why: "Its insertion contains a plan and a connector." },
        { t: "No; D itself is a repeal of subsection (a)", why: "D is a narrow strike, but A removed the word earlier." },
      ],
    },
    {
      id: "m10.g1", tier: 5, concept: "replace", p: "amend-edit", hl: [1, 5, 6, 7, 13],
      ask: "Which final pair of products must the Office publish?",
      opts: [
        { t: "A draft summary and a redacted final summary", ok: true, why: "The repeated replacement and targeted insertion produce those two noun phrases.", at: [6, 7] },
        { t: "A redacted draft summary and a final summary", why: "Redacted is inserted before final summary." },
        { t: "A draft report and a redacted final summary", why: "Each place replaces both occurrences of report." },
        { t: "A draft summary and a final redacted summary", why: "The insertion precedes the whole final-summary anchor." },
      ],
    },
    {
      id: "m10.g2", tier: 5, concept: "insert", p: "amend-edit", hl: [10, 11, 12],
      ask: "Does adding paragraph (3) also change the subsection’s report lead-in?",
      opts: [
        { t: "No; the lead-in needs Instruction 7", ok: true, why: "A new final paragraph does not rewrite the chapeau.", at: [12] },
        { t: "Yes; the lead-in is automatically conformed", why: "The bill supplies a separate instruction for that change." },
        { t: "Yes; the append replaces the entire subsection", why: "Adding at the end preserves the prior contents." },
        { t: "No; the lead-in can never be amended", why: "Matter preceding an enumerated paragraph can be a target." },
      ],
    },
    {
      id: "m10.g3", tier: 5, concept: "range", p: "amend-range", hl: [2, 3, 5, 6, 7],
      ask: "Which pair distinguishes Instruction B from Instruction C?",
      opts: [
        { t: "B replaces a tail of (b), and C replaces all of (c)", ok: true, why: "The first names a start string and the second names a whole unit.", at: [5, 6] },
        { t: "Both replace whole subsections", why: "B leaves the sentence prefix in place." },
        { t: "Both replace only the words inside the definition", why: "The targets and operations differ." },
        { t: "B replaces all of (b), and C adds after (c)", why: "This reverses both effects." },
      ],
    },
    {
      id: "m10.g4", tier: 5, concept: "punctuation", p: "amend-edit", hl: [2, 3, 4, 8, 9, 10, 11],
      ask: "Which visible list ending would show that both punctuation edits and the append were applied?",
      opts: [
        { t: "Grant amounts; recipient names; and award dates.", ok: true, why: "The conjunction now sits before the new final item.", at: [8, 9, 11] },
        { t: "Grant amounts; and recipient names; and award dates.", why: "The old conjunction was supposed to be struck." },
        { t: "Grant amounts; recipient names. and award dates.", why: "The old period was supposed to be struck." },
        { t: "Grant amounts; recipient names; award dates and.", why: "The connector is inserted at the end of item (2)." },
      ],
    },
    {
      id: "m10.g5", tier: 5, concept: "redesignate", p: "ndaa-redesignation", hl: [2, 4, 5, 6],
      ask: "Which old-to-new mapping reads all three labels correctly?",
      opts: [
        { t: "k → m, l → n, m → l", ok: true, why: "The pairings follow the order in the two lists.", at: [4] },
        { t: "k → l, l → m, m → n", why: "This assumes consecutive renumbering rather than following the order." },
        { t: "k → m, l → l, m → n", why: "The last two positions are reversed." },
        { t: "k → n, l → m, m → l", why: "The first two positions are reversed." },
      ],
    },
    {
      id: "m10.g6", tier: 5, concept: "sequence", p: "tid-top", hl: [5, 6, 7],
      ask: "What if the drafters had inserted the new (h) before redesignating old (h)?",
      opts: [
        { t: "Two units could temporarily share the (h) label", ok: true, why: "Moving the original first establishes which text is affected.", at: [6, 7] },
        { t: "The original would automatically move to (g)", why: "The insert does not imply a redesignation." },
        { t: "The old text would automatically be struck", why: "Insertion does not replace the old unit by itself." },
        { t: "The new text would necessarily be labeled (i)", why: "The instruction expressly labels the new insertion (h)." },
      ],
    },
    {
      id: "m10.g7", tier: 5, concept: "replace",
      ask: "An invented law contains “annual report” twice in § 9(a)(1), once in § 9(a)(2), and once in § 9(b)(1). The amendment replaces “annual report” each place it appears in § 9(a). What is the result?",
      opts: [
        { t: "Three replacements in subsection (a). The occurrence in (b) remains.", ok: true, why: "The named target includes both paragraphs of (a), but excludes subsection (b)." },
        { t: "Four replacements across section 9.", why: "“Each place” stays within the expressly identified subsection." },
        { t: "Two replacements in paragraph (1) of subsection (a). The other occurrences remain.", why: "The instruction names all of subsection (a), rather than paragraph (1) alone." },
        { t: "Two replacements, one per paragraph in subsection (a).", why: "“Each place” counts individual matches, including both occurrences in paragraph (1)." },
      ],
    },
    {
      id: "m10.g8", tier: 5, concept: "range",
      ask: "An invented sentence reads “The Board may collect forms and receipts and issue guidance.” An amendment strikes from “collect” through the second occurrence of “and” and inserts “review records and”. What results?",
      opts: [
        { t: "“The Board may review records and issue guidance.”", ok: true, why: "The strike includes both occurrences of “and” through the stated endpoint. The replacement supplies a single conjunction." },
        { t: "“The Board may review records and receipts and issue guidance.”", why: "This stops at the first occurrence instead of the second." },
        { t: "“The Board may review records and and issue guidance.”", why: "This leaves the second occurrence in place by stopping just before the endpoint." },
        { t: "“The Board may review records and.”", why: "The strike stops at the second conjunction, so “issue guidance” survives." },
      ],
    },
    {
      id: "m10.g9", tier: 5, concept: "sequence", p: "ndaa-data-council", hl: [3, 4, 5],
      ask: "Which text is replaced by the is amended to read as follows instruction?",
      opts: [
        { t: "All of § 238(d)(3) of the FY2019 Act", ok: true, why: "The target is that paragraph, and the quoted text replaces it.", at: [3, 4] },
        { t: "All of § 238(d) of the FY2019 Act", why: "The paragraph locator narrows the target." },
        { t: "Only one sentence about establishment", why: "The instruction replaces the whole paragraph." },
        { t: "All of § 1521 of the FY2024 Act", why: "That is the location of the amendatory instruction." },
      ],
    },
    {
      id: "m10.g10", tier: 5, concept: "punctuation", p: "amend-edit", hl: [4, 8, 9, 10, 11],
      ask: "If only Instruction 5 were skipped, what defect would remain before the added paragraph (3)?",
      opts: [
        { t: "Paragraph (2) would still end with a period", ok: true, why: "Its terminal punctuation and connector were changed only by Instruction 5.", at: [9] },
        { t: "Paragraph (1) would still end with and", why: "Instruction 4 separately removes that connector." },
        { t: "Paragraph (3) would have no text", why: "Instruction 6 adds its full wording." },
        { t: "Paragraph (2) would already end with ; and", why: "That result depends on executing Instruction 5." },
      ],
    },
  ],
}
