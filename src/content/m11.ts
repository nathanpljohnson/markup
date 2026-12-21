import type { Module } from '../types'

export const m11: Module = {
  id: "m11",
  num: 11,
  title: "Amendments II: the boss level",
  blurb: "Execute amendments in sequence, including transfers and margin changes, then check the result against the bill and its comparative print.",
  objectives: ["Execute successive amendments", "Check what a repeal actually removes", "Move the text and update references", "Use indentation to identify scope", "Distinguish bill edits from amendments to law", "Read the comparison legend and baseline"],
  concepts: [
    {
      id: 'execute',
      title: 'Execute successive amendments',
      p: 'amend-transfer',
      look: 'Keep a working copy, and change it one section at a time.',
      stops: [
        {
          at: [5, 5], t: 'Clear the space',
          says: 'Old section 302, Reports, is repealed. The number 302 is free.',
        },
        {
          at: [6, 6], t: 'Move and rename',
          says: 'Old 209 goes to chapter 3 and becomes the new 302.',
        },
        {
          at: [7, 7], t: 'Edit the moved text',
          says: '{as so redesignated} tells you which 302: the one that was 209. Annual inventories become quarterly.',
        },
        {
          at: [8, 8], t: 'Reuse the old number',
          says: 'A new 209 appears, about pilot notices. It has nothing to do with the old one.',
        },
      ],
      check: 'm11.c1',
    },
    {
      id: 'repeal',
      title: 'Check what a repeal actually removes',
      p: 'amend-comparison',
      look: 'Follow a repeal of a repeal.',
      stops: [
        {
          at: [5, 5], t: 'Section 13 stays gone',
          says: 'Section 14 had repealed section 13. Repealing section 14 doesn’t bring 13 back. Under 1 U.S.C. 108, that takes express words.',
          change: 'Add “and section 13 is revived”, and it would return. When you see any repeal, check whether it hits a few words or a whole unit.',
        },
      ],
      check: 'm11.c2',
    },
    {
      id: 'transfer',
      title: 'Move the text and update references',
      p: 'amend-transfer',
      look: 'One section moves. List everything else that has to change because of it.',
      stops: [
        {
          at: [5, 5], t: 'Make room',
          says: 'The old 302 has to go before another section can take its number.',
        },
        {
          at: [6, 6], t: 'Where it goes, and its new name',
          says: 'The instruction gives a chapter, a spot after section 301, and a number.',
        },
        {
          at: [8, 8], t: 'The old number gets reused',
          says: 'So a reference to “209” that nobody fixed would now point to pilot notices.',
        },
        {
          at: [9, 9], t: 'Fix the reference',
          says: 'Section 205 pointed to 209(b). That text is now 302(b), so the reference changes. This is a **conforming** edit. A **technical** edit fixes things like punctuation or citation form.',
        },
      ],
      check: 'm11.c3',
    },
    {
      id: 'margin',
      title: 'Use indentation to identify scope',
      p: 'amend-margin',
      look: 'Use the indents to see what belongs to what.',
      stops: [
        {
          at: [3, 3], t: 'Paragraph (2) opens its own list',
          says: '{for every covered grant—} leads into (A) and (B).',
        },
        {
          at: [4, 5], t: 'Two items inside (2)',
          says: 'Amount and recipient, for each covered grant.',
        },
        {
          at: [9, 9], t: '(3) goes back out',
          says: '{align it with paragraph (2)} makes it a third item in the report, next to (1) and (2), even though it comes right after (B).',
          change: 'Align it with (B) instead, and it would sit inside the per-grant list.',
        },
      ],
      check: 'm11.c4',
    },
    {
      id: 'floor',
      title: 'Distinguish bill edits from amendments to law',
      p: 'amend-margin',
      look: 'These edits point to a page and line, not to a section of law.',
      stops: [
        {
          at: [7, 8], t: 'Small fixes to the print',
          says: 'Floor amendments often change the bill’s text by page and line. These two move the “and” to make room for a new item.',
        },
        {
          at: [9, 9], t: 'The new item',
          says: 'It goes in after line 5.',
        },
        {
          at: [10, 10], t: 'A substitute',
          says: '{Strike all after the enacting clause} replaces the whole bill. The number stays.',
        },
        {
          at: [11, 11], t: 'The title is separate',
          says: 'Replacing the body doesn’t change the long title. That takes its own amendment.',
        },
      ],
      check: 'm11.c5',
    },
    {
      id: 'compare',
      title: 'Read the comparison legend and baseline',
      p: 'amend-comparison',
      look: 'Learn the legend first: brackets come out, italics go in.',
      stops: [
        {
          at: [1, 2], t: 'Two edits in one line',
          says: '{may} becomes {shall}, and {interim} becomes {final}. The Secretary now has a duty to issue final rules.',
        },
        {
          at: [3, 4], t: 'No marks, no change',
          says: 'The two lines are identical, so (b) stays as it is.',
          more: 'Committee reports carry prints like this to show changes to existing law. House Rule XIII, clause 3(e) requires it there (the **Ramseyer rule**), and Senate Rule XXVI, paragraph 12 does in the Senate (the **Cordon rule**). Check which version of the bill the print compares.',
        },
      ],
      check: 'm11.c6',
    },
  ],
  drill: ["m11.d1", "m11.d2", "m11.d3", "m11.d4", "m11.d5", "m11.d6", "m11.d7", "m11.d8", "m11.d9", "m11.d10", "m11.d11", "m11.d12", "m11.d13", "m11.d14", "m11.d15", "m11.d16", "m11.d17", "m11.d18"],
  gauntlet: ["m11.g1", "m11.g2", "m11.g3", "m11.g4", "m11.g5", "m11.g6", "m11.g7", "m11.g8", "m11.g9", "m11.g10"],
  questions: [
    {
      id: "m11.c1", tier: 3, concept: "execute", p: "amend-transfer", hl: [5, 6, 7],
      ask: "Which provision receives the quarterly change?",
      opts: [
        { t: "Former § 209(a), now § 302(a)", ok: true, why: "The as-so-redesignated phrase follows the transfer.", at: [6, 7] },
        { t: "Original § 302(a)", why: "Original section 302 was repealed first.", at: [5] },
        { t: "New § 209’s notice provision", why: "It is added later and is a different section." },
        { t: "Section 301(a)", why: "Section 301 is the insertion anchor." },
      ],
    },
    {
      id: "m11.c2", tier: 3, concept: "repeal", p: "amend-comparison", hl: [5],
      ask: "Does repealing the prior repealer alone revive section 13 under the general nonrevival rule?",
      opts: [
        { t: "No; revival needs express provision", ok: true, why: "Reversing the repealer by itself does not restore the former law.", at: [5] },
        { t: "Yes; repeal always restores the immediate prior text", why: "The general rule requires express revival." },
        { t: "Yes, if both sections were in the same Act", why: "That does not supply the express decision." },
        { t: "No; revival is barred even with express language", why: "The rule allows express revival." },
      ],
    },
    {
      id: "m11.c3", tier: 3, concept: "transfer", p: "amend-transfer", hl: [5, 6],
      ask: "Where does the old inventory provision go?",
      opts: [
        { t: "Chapter 3, immediately after § 301, as § 302", ok: true, why: "The instruction states the chapter, anchor, and designation.", at: [6] },
        { t: "Chapter 2, immediately after § 209, as § 302", why: "The instruction transfers it out of chapter 2." },
        { t: "Chapter 3, immediately before § 301, as § 302", why: "The instruction says after." },
        { t: "Chapter 3, immediately after § 301, keeping § 209", why: "The instruction also redesignates." },
      ],
    },
    {
      id: "m11.c4", tier: 3, concept: "margin", p: "amend-margin", hl: [3, 4, 5, 9],
      ask: "At what level does new item (3) belong?",
      opts: [
        { t: "At the paragraph level with (2)", ok: true, why: "The amendment expressly aligns it with paragraph (2).", at: [9] },
        { t: "Inside paragraph (2) with (A) and (B)", why: "Those are nested subparagraphs." },
        { t: "At the subsection level beside (c)", why: "The inserted designator is a paragraph." },
        { t: "At the section level", why: "It is within the existing report list." },
      ],
    },
    {
      id: "m11.c5", tier: 3, concept: "floor",
      ask: "In an invented May print, page 6, line 2 reads “may request”. In the June print it reads “shall request”. An amendment identified as an amendment to the June print strikes the first word on page 6, line 2. What is struck?",
      opts: [
        { t: "“shall” from the June print", ok: true, why: "The amendment identifies the June print as its base. That print’s line controls." },
        { t: "“may” from the May print", why: "The same coordinates describe different text in the earlier print." },
        { t: "Both “may” and “shall” from the two prints", why: "A page-and-line instruction applies to its specified base text." },
        { t: "“request” from the June print", why: "The June print is right, but the instruction strikes the first word." },
      ],
    },
    {
      id: "m11.c6", tier: 3, concept: "compare", p: "amend-comparison", hl: [1, 2],
      ask: "Which modal would the edited text use?",
      opts: [
        { t: "Shall", ok: true, why: "It is the italicized insertion.", at: [2] },
        { t: "May", why: "It is bracketed for deletion." },
        { t: "May not", why: "The marked change does not insert not." },
        { t: "May or shall", why: "A comparative print is not a list of optional language." },
      ],
    },
    {
      id: "m11.d1", tier: 3, concept: "execute", p: "amend-transfer", hl: [5, 6],
      ask: "Why does the repeal appear before the transfer?",
      opts: [
        { t: "It removes the original § 302 before reusing the number", ok: true, why: "The first edit clears the destination designation.", at: [5] },
        { t: "It removes former § 209 ahead of transferring it", why: "The source provision is in chapter 2 and remains for transfer." },
        { t: "It makes the original report statute reappear under § 301", why: "The repeal has no revival or transfer instruction for the old § 302." },
        { t: "It makes the later transfer effective only after another Act", why: "The given amendments prescribe the operation." },
      ],
    },
    {
      id: "m11.d2", tier: 3, concept: "repeal", p: "amend-transfer", hl: [2, 5, 6],
      ask: "What remains of original § 302 after SEC. 20 alone?",
      opts: [
        { t: "It is repealed", ok: true, why: "The entire Reports section is the named target.", at: [5] },
        { t: "It moves back to chapter 2", why: "SEC. 20 gives no transfer instruction." },
        { t: "It becomes an inventory rule immediately", why: "That requires the next operation on a different section." },
        { t: "It remains because only the TOC changed", why: "The repeal sentence is operative." },
      ],
    },
    {
      id: "m11.d3", tier: 3, concept: "transfer", p: "amend-transfer", hl: [4, 6, 9],
      ask: "What action under the moved provision does the conformed § 205 reference now cite?",
      opts: [
        { t: "Sharing inventories with the Inspector General", ok: true, why: "The reference follows old (b) into new § 302(b).", at: [4, 9] },
        { t: "Collecting quarterly inventories from agencies", why: "That is subsection (a)." },
        { t: "Issuing new pilot notices under the new § 209", why: "The new § 209 has a different function." },
        { t: "The repealed report duty in former § 302", why: "The replacement reference points to transferred records text." },
      ],
    },
    {
      id: "m11.d4", tier: 3, concept: "margin", p: "amend-margin", hl: [2, 3, 4, 5, 9],
      ask: "If the unawarded-applications item were instead placed after (B) within the inner list for “every covered grant,” what designation and scope would fit?",
      opts: [
        { t: "Subparagraph (C), with the item required for each covered grant", ok: true, why: "The position makes it another item governed by paragraph (2)’s lead-in.", at: [9] },
        { t: "Paragraph (3), with the item required for each covered grant", why: "The scope is right, but the inner list uses subparagraph letters." },
        { t: "Subparagraph (C), with one item required for the report as a whole", why: "The label fits the inner list, but the grant-by-grant lead-in would still govern." },
        { t: "Paragraph (3), with one item required for the report as a whole", why: "This describes the original outer-level placement rather than the hypothetical move." },
      ],
    },
    {
      id: "m11.d5", tier: 3, concept: "floor", p: "amend-margin", hl: [10, 11],
      ask: "What remains when the substitute strikes all after the enacting clause?",
      opts: [
        { t: "The enacting clause, followed by the substitute body", ok: true, why: "The instruction starts after the clause.", at: [10] },
        { t: "The old body, followed by the substitute body", why: "The old body is targeted for replacement." },
        { t: "Only an amended title", why: "The substitute supplies a new body." },
        { t: "Neither the enacting clause nor the body", why: "The clause is outside the stated strike boundary." },
      ],
    },
    {
      id: "m11.d6", tier: 3, concept: "compare", p: "amend-comparison", hl: [1, 2],
      ask: "How does the proposal change the type of rules?",
      opts: [
        { t: "From interim to final", ok: true, why: "Interim is bracketed and final is italicized.", at: [2] },
        { t: "From final to interim", why: "This reverses the deletion and insertion." },
        { t: "From interim to both interim and final", why: "The deleted term does not survive." },
        { t: "From interim to unspecified", why: "The inserted word supplies a rule type." },
      ],
    },
    {
      id: "m11.d7", tier: 4, concept: "execute", p: "amend-transfer", hl: [3, 5, 6, 7],
      ask: "What is the updated duty under § 302(a) after SEC. 22?",
      opts: [
        { t: "Quarterly inventories are required", ok: true, why: "The transfer preserves shall, and the targeted strike changes frequency.", at: [7] },
        { t: "Annual inventories are permitted", why: "Neither the frequency nor the modal matches." },
        { t: "Quarterly inventories are permitted", why: "The original mandatory modal survives." },
        { t: "Annual reports are required", why: "The prior Reports section was repealed." },
      ],
    },
    {
      id: "m11.d8", tier: 4, concept: "repeal",
      ask: "An invented bill repeals the earlier provision that repealed § 13 and changes a reference in § 15 from § 14 to § 13. Which added clause would restore the old § 13 itself?",
      opts: [
        { t: "“Section 13, as in effect immediately before its repeal, is revived.”", ok: true, why: "This expressly restores the former provision and identifies the version to restore." },
        { t: "“Any reference to section 14 in section 15 shall be deemed a reference to section 13.”", why: "This directs how to read § 15. It does not restore the text or force of former § 13." },
        { t: "“The requirements once imposed by section 13 are enacted as a new section 16.”", why: "This can reenact similar requirements under a new section, but it does not revive § 13 itself." },
        { t: "“The repeal of the provision that repealed section 13 shall take effect on enactment.”", why: "The timing clause makes repeal effective immediately without expressly reviving the former provision." },
      ],
    },
    {
      id: "m11.d9", tier: 4, concept: "transfer", p: "amend-transfer", hl: [6, 8, 9],
      ask: "Why does the old citation need correction even though a new § 209 exists?",
      opts: [
        { t: "New § 209 is a different provision and the referenced text moved", ok: true, why: "The conforming edit follows the intended substantive referent.", at: [8, 9] },
        { t: "Old § 209 has been restored in chapter 2", why: "The new § 209 is newly added pilot-notice text." },
        { t: "The new label replaces every citation in the entire statute automatically", why: "A specific conforming instruction is supplied here." },
        { t: "New § 209 contains both the old and the new material", why: "The old text has been transferred." },
      ],
    },
    {
      id: "m11.d10", tier: 4, concept: "margin", p: "amend-margin", hl: [3, 4, 5, 8, 9],
      ask: "Does inserting new paragraph (3) make unawarded applications a field for each covered grant?",
      opts: [
        { t: "No; item (3) is outside paragraph (2)’s grant-level sublist", ok: true, why: "The instruction places it at the outer paragraph margin.", at: [9] },
        { t: "Yes; the immediately preceding line is a grant detail", why: "The returned margin establishes the different parent." },
        { t: "Yes; a number always nests inside a capital letter", why: "The practice text uses the opposite nesting at this level." },
        { t: "No; it is an independent subsection replacing (c)", why: "The new designator is a numbered paragraph." },
      ],
    },
    {
      id: "m11.d11", tier: 4, concept: "floor", p: "amend-margin", hl: [7, 8, 9, 10],
      ask: "If the alternative substitute is adopted instead of the page-line edits, what body is before the chamber?",
      opts: [
        { t: "The substitute’s new section 1", ok: true, why: "The substitute replaces the former body.", at: [10] },
        { t: "The original report list with all three page-line edits", why: "Those edits are an alternative to the substitute in the fixture." },
        { t: "Only the former report list’s third paragraph", why: "The substitute replaces the body rather than amending that item alone." },
        { t: "The former section (c) plus new § 1", why: "The strike after the enacting clause covers the former body." },
      ],
    },
    {
      id: "m11.d12", tier: 4, concept: "compare",
      ask: "An invented comparison changes § 12(a) from “interim rules” to “final rules.” The unchanged § 12(b) requires sending Congress a copy of each rule issued under subsection (a). If adopted, what must be sent?",
      opts: [
        { t: "Copies of the final rules issued under subsection (a)", ok: true, why: "The amendment changes the kind of rule issued under the cross-reference. That changes what the unchanged reporting clause reaches." },
        { t: "Copies of the interim rules only", why: "The reporting clause follows the amended subsection, rather than freezing the former contents." },
        { t: "Copies of both interim and final rules under subsection (a)", why: "The edit replaces the old class with the new one." },
        { t: "No copies, because the reporting words were untouched", why: "The unchanged reporting clause continues to operate on rules issued under the amended subsection." },
      ],
    },
    {
      id: "m11.d13", tier: 4, concept: "execute", p: "amend-transfer", hl: [5, 6, 7, 10],
      ask: "Does the chapter 3 TOC edit make § 302 quarterly?",
      opts: [
        { t: "No; SEC. 22 makes the substantive frequency edit", ok: true, why: "The table entry records the section title and location.", at: [7] },
        { t: "Yes; SEC. 25 changes quarterly in both text and title", why: "The inserted entry contains no frequency change.", at: [10] },
        { t: "Yes; repealing the old TOC entry transfers the duty", why: "The transfer is made by SEC. 21." },
        { t: "No; the duty stays annual after SEC. 22", why: "SEC. 22 expressly changes annual to quarterly." },
      ],
    },
    {
      id: "m11.d14", tier: 4, concept: "repeal", p: "amend-transfer", hl: [5, 6, 7],
      ask: "Does repealing and then reusing the number § 302 preserve the old Reports section’s text?",
      opts: [
        { t: "No. The new § 302 contains the transferred inventory section", ok: true, why: "A designation can point to different text after repeal and reuse.", at: [6] },
        { t: "Yes. Reusing a label restores its original content", why: "The transfer instruction identifies another source provision." },
        { t: "Yes, except for the changed word annual", why: "The annual-to-quarterly edit applies to the moved text." },
        { t: "No, because the reused number is left empty", why: "The transfer fills the location." },
      ],
    },
    {
      id: "m11.d15", tier: 4, concept: "transfer", p: "amend-transfer", hl: [6, 9, 10],
      ask: "Which edit is clerical in the narrow sense of adjusting the table of contents?",
      opts: [
        { t: "SEC. 25’s insertion of the new § 302 entry", ok: true, why: "It changes the index rather than the operative section.", at: [10] },
        { t: "SEC. 21’s transfer of a section", why: "This relocates substantive text.", at: [6] },
        { t: "SEC. 22’s quarterly frequency change", why: "This changes an operative obligation.", at: [7] },
        { t: "SEC. 24’s correction of the internal reference", why: "This conforms an operative cross-reference rather than the TOC.", at: [9] },
      ],
    },
    {
      id: "m11.d16", tier: 4, concept: "margin", p: "amend-margin", hl: [2, 3, 4, 5, 7, 8, 9],
      ask: "If paragraph (3) were indented with (A) and (B), what issue would you flag?",
      opts: [
        { t: "The designator and margin would give competing signals about level", ok: true, why: "The explicit instruction requires alignment with (2).", at: [9] },
        { t: "The amendment would be identical because margins are decorative", why: "Indentation helps determine a provision’s parent." },
        { t: "Paragraph (3) would necessarily replace subsection (c)", why: "Its designator and placement do not identify (c)." },
        { t: "The remaining old paragraph would automatically be redesignated", why: "Indentation alone does not issue a renumbering instruction." },
      ],
    },
    {
      id: "m11.d17", tier: 4, concept: "floor",
      ask: "In an invented bill, the existing long title concerns records. The body substitute has a short title, “Review Pilot Act.” A separate amendment changes the long title to one about grants. Both amendments pass. Which titles result?",
      opts: [
        { t: "The grants long title and the “Review Pilot Act” short title", ok: true, why: "The title amendment changes the long title. The substitute separately supplies its own short title in the body." },
        { t: "The records long title and the “Review Pilot Act” short title", why: "The body’s short title survives, but the separate amendment replaces the old long title." },
        { t: "The “Review Pilot Act” long title and the grants short title", why: "This reverses which scope each amendment operates on." },
        { t: "The grants long title and the old short title", why: "The body substitute replaces the former body and includes its own new short title." },
      ],
    },
    {
      id: "m11.d18", tier: 4, concept: "compare", p: "amend-comparison", hl: [1, 2],
      ask: "What is the complete § 12(a) text if enacted as shown?",
      opts: [
        { t: "The Secretary shall issue final rules.", ok: true, why: "Remove the two bracketed terms and apply both insertions.", at: [2] },
        { t: "The Secretary may issue final rules.", why: "This keeps the old modal." },
        { t: "The Secretary shall issue interim rules.", why: "This keeps the old type of rule." },
        { t: "The Secretary shall issue interim and final rules.", why: "Interim is deleted rather than retained." },
      ],
    },
    {
      id: "m11.g1", tier: 5, concept: "execute", p: "amend-transfer", hl: [5, 6, 7, 8, 9],
      ask: "Which final pair correctly describes old and new § 209?",
      opts: [
        { t: "The old records section becomes § 302; new § 209 covers pilot notices", ok: true, why: "The first is transferred and the second is separately added.", at: [6, 8] },
        { t: "The old records section stays § 209; pilot notices become § 302", why: "That reverses the two assigned locations." },
        { t: "Both become § 302 in chapter 3", why: "Pilot notices are added to chapter 2 as § 209." },
        { t: "Old § 209 is repealed; its text never returns", why: "It is transferred after the different original § 302 is repealed." },
      ],
    },
    {
      id: "m11.g2", tier: 5, concept: "repeal",
      ask: "An earlier invented law repealed § 13. Clause A would repeal the repealer and expressly restore § 13 as it previously read. Clause B would repeal the repealer and enact the same duty in a new § 16. Which statement distinguishes the outcomes?",
      opts: [
        { t: "A revives old § 13. B creates a duty in § 16 without reviving § 13.", ok: true, why: "A supplies the express revival. B gives new force to similar text in a different provision." },
        { t: "Both revive old § 13 because they repeal the earlier repealer.", why: "Repealing a repealer ordinarily does not revive the prior law by itself." },
        { t: "Neither restores old § 13 because even express language cannot revive it.", why: "Express revival is possible and stated in A." },
        { t: "Only B revives old § 13 because it enacts similar text.", why: "Enacting a similar duty at a different locator is distinct from reviving the old section." },
      ],
    },
    {
      id: "m11.g3", tier: 5, concept: "transfer", p: "amend-transfer", hl: [6, 7, 8, 9],
      ask: "What error would result from leaving the old § 205 reference to § 209(b) in place?",
      opts: [
        { t: "It would point at the reused § 209, not the moved sharing provision", ok: true, why: "SEC. 24 redirects the target to new § 302(b).", at: [8, 9] },
        { t: "It would point to the moved section automatically, wherever it went", why: "The designation now identifies a new unit." },
        { t: "It would silently restore the former Reports § 302", why: "An unchanged reference cannot revive repealed text." },
        { t: "It would change the inventory frequency back to annual", why: "That frequency is separately edited in subsection (a)." },
      ],
    },
    {
      id: "m11.g4", tier: 5, concept: "margin", p: "amend-margin", hl: [2, 3, 4, 5, 7, 8, 9],
      ask: "Which connector placement makes the added paragraph a required sibling while preserving the two grant details?",
      opts: [
        { t: "Keep and after (A), remove it after (1), and insert it after (B)", ok: true, why: "The first joins subparagraphs. The last joins the outer list at paragraph (2)’s end.", at: [7, 8] },
        { t: "Remove and after both (A) and (1), then add it after (B)", why: "That breaks the inner list’s connector." },
        { t: "Keep both original connectors and also add another after (B)", why: "The outer list would still contain the old connector after (1)." },
        { t: "Move every and after new paragraph (3)", why: "The connector belongs before the final member at each level." },
      ],
    },
    {
      id: "m11.g5", tier: 5, concept: "floor", p: "amend-margin", hl: [7, 9, 10, 11],
      ask: "A staffer applies the page-line edits to the old print after a complete substitute. What is the first thing to verify?",
      opts: [
        { t: "That the amendment targets the current operative text and print", ok: true, why: "The substitute can remove or relocate every cited line.", at: [7, 8, 9] },
        { t: "That page numbers never change across prints of a bill", why: "They can change when a bill is replaced." },
        { t: "That the old committee report repeats the original line", why: "That does not establish the current amendment target." },
        { t: "That the long title is removed by the substitute as well", why: "Its separate title amendment is still distinct." },
      ],
    },
    {
      id: "m11.g6", tier: 5, concept: "compare", p: "amend-comparison", hl: [1, 2, 3, 4],
      ask: "Lawmakers adopt only the “interim” to “final” substitution in § 12(a). They reject the modal substitution and leave § 12(b) untouched. What is the result?",
      opts: [
        { t: "The Secretary may issue final rules and still must send reports to the committees.", ok: true, why: "The adopted edit changes the rule type. The rejected modal change leaves the original discretion, and the reporting duty remains.", at: [2, 4] },
        { t: "The Secretary shall issue final rules and still must send reports to the committees.", why: "This incorrectly applies the rejected modal substitution." },
        { t: "The Secretary may issue interim rules and still must send reports to the committees.", why: "This ignores the adopted rule-type substitution." },
        { t: "The Secretary may issue final rules and may send reports to the committees.", why: "The modal dispute concerned rule issuance. It does not alter subsection (b)’s mandatory reporting language." },
      ],
    },
    {
      id: "m11.g7", tier: 5, concept: "execute", p: "ndaa-redesignation", hl: [2, 4, 5, 6],
      ask: "What must be treated as current immediately before the new (k) is inserted?",
      opts: [
        { t: "The § 631 edits, the redesignations, and the reference substitution", ok: true, why: "The instruction is cumulative and the earlier steps precede insertion.", at: [2, 4, 5] },
        { t: "Only the text as it stood before § 631", why: "The target expressly includes the prior amendment." },
        { t: "Only § 631 and the insertion, with no redesignations", why: "The middle instructions also execute." },
        { t: "The old (k) untouched, with the references pointing to (j)", why: "Old (k) was moved and the substituted reference is (m)." },
      ],
    },
    {
      id: "m11.g8", tier: 5, concept: "transfer", p: "amend-transfer", hl: [5, 6, 10],
      ask: "Which pair distinguishes substantive and table-of-contents changes?",
      opts: [
        { t: "Repeal of the old Reports section and insertion of the new Records entry", ok: true, why: "The first changes operative law and the second updates the index.", at: [5, 10] },
        { t: "Repeal of the Records section and insertion of the old Reports entry", why: "This swaps the named sections." },
        { t: "Transfer of the old Reports duty and repeal of the chapter 3 index", why: "Neither is stated." },
        { t: "Redesignation of the table and repeal of § 301", why: "Section 301 is an insertion anchor." },
      ],
    },
    {
      id: "m11.g9", tier: 4, concept: "compare", p: "reported-comparison",
      ask: "Which comparison shows the reported bill’s change to existing law for a House committee report?",
      opts: [
        { t: "Comparison B, showing two years deleted and four years inserted.", ok: true, why: "The baseline is existing law. The comparison’s result must match the bill as reported.", at: [5] },
        { t: "Comparison A, showing two years deleted and three years inserted.", why: "Its baseline is right, but its endpoint matches the introduced bill.", at: [4] },
        { t: "Comparison C, showing three years deleted and four years inserted.", why: "This compares the introduced and reported bills, omitting the change from existing law.", at: [6] },
        { t: "Comparison D, showing four years deleted and two years inserted.", why: "This reverses the direction of the reported change.", at: [7] },
      ],
    },
    {
      id: "m11.g10", tier: 5, concept: "floor", p: "amend-margin", hl: [7, 9, 10, 11],
      ask: "Why can a substitute leave a mismatch between the long title and the bill’s new body?",
      opts: [
        { t: "It replaces only the body; the title amendment acts separately", ok: true, why: "The boundaries of the two instructions differ.", at: [10, 11] },
        { t: "The substitute replaces only the long title, not the body", why: "It expressly strikes and replaces the body." },
        { t: "A substitute can never be accompanied by a title amendment", why: "The displayed example contains both." },
        { t: "Page-line amendments automatically rewrite the long title", why: "A title change requires a separate instruction or other express text." },
      ],
    },
  ],
}
