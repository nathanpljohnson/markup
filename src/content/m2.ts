import type { Module } from '../types'

export const m2: Module = {
  id: 'm2',
  num: 2,
  title: 'Outline and citation',
  blurb:
    'Bills nest. A single requirement can sit five levels deep, and the word "and" at the end of one line can join two items four levels up. Learn the hierarchy, how to cite any unit, and how to tell which list a connector belongs to.',
  objectives: [
    'Name every level from section down to item: (a) (1) (A) (i) (I) (aa)',
    'Write and read full pinpoint citations like {section 3(a)(1)(A)(ii)}',
    'Resolve short cross-references ("paragraph (2)", "subparagraph (C)") to the right unit',
    'Tell which list an "and" or "or" governs, and what flush language at the end applies to',
    'Navigate divisions, titles, and subtitles, and the NDAA numbering pattern',
  ],
  concepts: [
    {
      id: 'levels',
      title: 'The six levels below a section',
      p: 'pr-outline',
      focus: ['e'],
      body: [
        'Modern bills use a standard order for units below a section, though some levels may be skipped and older laws may use other conventions. Each has a name, and the name matters because cross-references use it.',
        '- {(a)} subsection · {(1)} paragraph · {(A)} subparagraph · {(i)} clause · {(I)} subclause · {(aa)} item.',
        'Indentation tracks depth in printed bills, but the enumerator style is the reliable signal. Lowercase letter, number, capital letter, lowercase roman, capital roman.',
        'Watch (i). After subsection (h) it is the letter i, a subsection: TAKE IT DOWN redesignated 47 U.S.C. 223(h) as 223(i). Under a capital-letter subparagraph it is roman numeral one, a clause. Position decides.',
      ],
      notes: [
        { at: 2, t: 'Lowercase letter: subsection' },
        { at: 4, t: 'Number: paragraph' },
        { at: 5, t: 'Capital letter: subparagraph' },
        { at: 7, t: 'Lowercase roman: clause' },
        { at: 9, t: 'Capital roman: subclause' },
      ],
      check: 'm2.c1',
    },
    {
      id: 'cite',
      title: 'Pinpoint citations',
      p: 'pr-outline',
      hl: [8],
      body: [
        'A full citation strings the enumerators together with no spaces: line 8 is {section 204(a)(2)(B)(ii)}.',
        'You name a unit by its lowest level: that is a **clause** (ii), even though it is cited with five pieces.',
        'Inside the same section, drafters drop the parts you already share. From elsewhere in subsection (a), line 8 is "paragraph (2)(B)(ii)". From elsewhere in section 204, it is "subsection (a)(2)(B)(ii)".',
      ],
      notes: [
        { at: 4, t: 'Drop what you share', b: 'From elsewhere in (a), line 8 is “paragraph (2)(B)(ii)”.' },
        { at: 8, t: 'Section 204(a)(2)(B)(ii)', b: 'Named by its lowest level, so this is a clause.' },
      ],
      check: 'm2.c2',
    },
    {
      id: 'xref',
      title: 'Resolving short cross-references',
      p: 'tid-offense',
      hl: [2, 10],
      body: [
        'A short reference is resolved from where it appears. {subparagraph (C)} inside 223(h)(2)(A) means 223(h)(2)(C): the subparagraph (C) of the same paragraph.',
        '{paragraph (2)(A) or (3)(A)} in the penalties paragraph means 223(h)(2)(A) and 223(h)(3)(A), paragraphs of the same subsection (h).',
        'The rule: the named level tells you how far up to go. "Paragraph" means look within the same subsection; "subsection" means within the same section; "section" means within the Act (or the Code title).',
      ],
      notes: [
        { at: 2, t: '“subparagraph (C)”', b: 'Same paragraph: 223(h)(2)(C).' },
        { at: 10, t: '“paragraph (2)(A) or (3)(A)”', b: 'Same subsection: 223(h)(2)(A) and 223(h)(3)(A).' },
      ],
      check: 'm2.c3',
    },
    {
      id: 'connectors',
      title: 'Which list does "and" belong to?',
      p: 'pr-outline',
      hl: [5, 9, 10],
      focus: ['c', 'e'],
      body: [
        'A connector ("and", "or") goes at the end of the second-to-last item of its list and governs that entire list.',
        'When the second-to-last item has its own sublist, the connector lands at the end of the sublist\'s last line. Line 10 ends "a usage limit; and". That "and" is not about (I) and (II). It joins paragraphs (1), (2), and (3).',
        'So: the report includes all three paragraphs; for each model it includes both (A) and (B); an incident counts if (i) or (ii) occurred; a safeguard includes (I) or (II).',
      ],
      notes: [
        { at: 5, t: '“and” joins (A) and (B)', b: 'The report covers both for each model.' },
        { at: 7, t: '“or” joins (i) and (ii)', b: 'Either one makes it an incident.' },
        { at: 9, t: '“or” joins (I) and (II)', b: 'Either one counts as a safeguard.' },
        { at: 10, t: '“and” joins (1), (2), and (3)', b: 'The tricky one. It sits under (II) but closes the bigger list.' },
      ],
      check: 'm2.c4',
    },
    {
      id: 'flush',
      title: 'Flush language after a list',
      p: 'pr-outline',
      hl: [12],
      body: [
        'Text that returns to an outer margin after a list (called "flush" or "cut-in" text) applies to the whole unit at that margin, not only the last item.',
        'Line 12 ({except that the report may not identify any person by name}) sits at the subsection margin. It limits everything in subsection (a), including the incident details in paragraph (2).',
        'Flush text is easy to miss on screen. When a list ends with a comma instead of a period, look for the flush line.',
      ],
      notes: [
        { at: 11, t: 'Ends with a comma', b: 'Your cue to look for flush text.' },
        { at: 12, t: 'Back at the outer margin', b: 'Limits everything in (a), including paragraph (2).' },
      ],
      check: 'm2.c5',
    },
    {
      id: 'above',
      title: 'Above the section, and odd enumerators',
      p: 'pr-ndaa',
      body: [
        'Long bills group sections into **divisions**, **titles**, **subtitles**, and **parts**, in that order. Sections are numbered through the whole Act, so you cite "section 231", not "title II, section 231".',
        'In many NDAAs, section numbers start a new range at each division. In the FY2024 NDAA, Division A starts at section 101, Division B at 2001, and Division E at 5001. Use the table of contents to confirm the division.',
        'Watch scope words: {In this division} applies only to that division. In an omnibus, two divisions can have their own "section 101" and their own definitions.',
        'Edge case from real text: TAKE IT DOWN section 4(3)(A) prints {(ii)(I)} on one line. Clause (ii) has no text of its own; it goes straight into subclause (I). The pair is cited as "subparagraph (A)(ii)(I)".',
      ],
      notes: [
        { at: 4, t: '“Section 231”', b: 'Cite the number alone, without the division and title.' },
        { at: 6, t: 'Section 2001', b: 'A new number range starts with Division B.' },
        { at: 11, t: '“In this division”', b: 'Reaches only Division E.' },
      ],
      check: 'm2.c6',
    },
  ],
  drill: [
    'm2.d1', 'm2.d2', 'm2.d3', 'm2.d4', 'm2.d5', 'm2.d6', 'm2.d7', 'm2.d8',
    'm2.d9', 'm2.d10', 'm2.d11', 'm2.d12', 'm2.d13', 'm2.d14', 'm2.d15', 'm2.d16',
    'm2.d17', 'm2.d18', 'm2.d19', 'm2.d20', 'm2.d21', 'm2.d22', 'm2.d23', 'm2.d24',
  ],
  gauntlet: ['m2.g1', 'm2.g2', 'm2.g3', 'm2.g4', 'm2.g5', 'm2.g6', 'm2.g7', 'm2.g8', 'm2.g9', 'm2.g10'],
  questions: [
    // Concept checks
    {
      id: 'm2.c1', tier: 1, concept: 'levels', p: 'pr-outline', hl: [9],
      ask: 'What level is the unit on line 9, {(I)}?',
      opts: [
        { t: 'Subclause', ok: true, why: 'Capital roman numerals are subclauses, one level below clauses.', at: [9] },
        { t: 'Clause', why: 'Clauses use lowercase roman: (i), (ii).' },
        { t: 'Subparagraph', why: 'Subparagraphs use capital letters: (A), (B).' },
        { t: 'Item', why: 'Items use doubled lowercase letters: (aa), (bb).' },
      ],
    },
    {
      id: 'm2.c2', tier: 3, concept: 'cite', p: 'pr-outline', hl: [10],
      ask: 'What is the full citation for line 10 ("a usage limit")?',
      opts: [
        { t: 'Section 204(a)(2)(B)(ii)(II)', ok: true, why: 'Section, subsection, paragraph, subparagraph, clause, subclause.', at: [2, 4, 6, 8, 10] },
        { t: 'Section 204(a)(2)(B)(II)', why: 'Skips clause (ii). Every level must be included.' },
        { t: 'Section 204(a)(2)(ii)(II)', why: 'Skips subparagraph (B).' },
        { t: 'Section 204(2)(B)(ii)(II)', why: 'Skips subsection (a).' },
      ],
    },
    {
      id: 'm2.c3', tier: 3, concept: 'xref', p: 'tid-offense', hl: [2],
      ask: '{Except as provided in subparagraph (C)} appears in 47 U.S.C. 223(h)(2)(A). Where is the exception?',
      opts: [
        { t: '223(h)(2)(C)', ok: true, why: 'A subparagraph reference stays inside the same paragraph, (h)(2).' },
        { t: '223(h)(C)', why: 'There is no subparagraph directly under a subsection; a paragraph level is needed.' },
        { t: '223(h)(1)(C), the definitions', why: '(1)(C) is in another paragraph. A plain "subparagraph (C)" means within the current paragraph.' },
        { t: 'Section 2(C) of the TAKE IT DOWN Act', why: 'The reference is inside the new Code text, so it resolves within section 223.' },
      ],
    },
    {
      id: 'm2.c4', tier: 5, concept: 'connectors', p: 'pr-outline', hl: [10],
      ask: 'The "and" at the end of line 10 joins which units?',
      opts: [
        { t: 'Paragraphs (1), (2), and (3)', ok: true, why: 'It ends the last line of paragraph (2), the second-to-last paragraph. That makes it the paragraph-level connector.', at: [3, 4, 11] },
        { t: 'Subclauses (I) and (II)', why: 'The (I)/(II) connector is the "or" at the end of line 9.', at: [9, 10] },
        { t: 'Clauses (i) and (ii)', why: 'That connector is the "or" on line 7.', at: [7, 8] },
        { t: 'Subparagraphs (A) and (B)', why: 'That connector is the "and" on line 5.', at: [5, 6] },
      ],
    },
    {
      id: 'm2.c5', tier: 4, concept: 'flush', p: 'pr-outline', hl: [12],
      ask: 'Does the "except that" language on line 12 limit paragraph (2)\'s incident details?',
      opts: [
        { t: 'Yes. At the subsection margin, it limits the whole report under (a)', ok: true, why: "Yes. Line 12 returns to the subsection margin after paragraph (3). That placement makes it a limit on the report under subsection (a), including paragraph (2)’s incident details.", at: [2, 12] },
        { t: 'No. It modifies only paragraph (3), the indented line just above it', why: 'The margin tells you: it returns to subsection level, not paragraph level.', at: [11] },
        { t: 'No. It applies only to subsection (b), which follows it', why: 'It appears before (b) and is part of (a).', at: [13] },
        { t: 'Only for classified annexes attached to the report', why: 'Nothing ties it to the annex.' },
      ],
    },
    {
      id: 'm2.c6', tier: 3, concept: 'above', p: 'pr-ndaa', hl: [6],
      ask: 'In this NDAA-style bill, section 2001 is in which division?',
      opts: [
        { t: 'Division B', ok: true, why: 'Section 2001 follows the Division B heading on line 5, the NDAA pattern of starting Division B at 2001.', at: [5, 6] },
        { t: 'Division A, title XX', why: 'Division A runs from section 101 through the 1000s.' },
        { t: 'Division E', why: 'Division E sections start at 5001.' },
        { t: 'You cannot tell without the table of contents', why: 'The Division B heading on line 5 answers it, and the numbering agrees.', at: [5] },
      ],
    },

    // Drill
    {
      id: 'm2.d1', tier: 2, concept: 'levels',
      ask: 'Which shows the correct order from larger to smaller unit?',
      opts: [
        { t: 'Subsection (a) → paragraph (1) → subparagraph (A) → clause (i)', ok: true, why: 'That is the standard order.' },
        { t: 'Subsection (a) → subparagraph (A) → paragraph (1) → clause (i)', why: 'Paragraphs (numbers) come before subparagraphs (capital letters).' },
        { t: 'Paragraph (1) → subsection (a) → clause (i) → subparagraph (A)', why: 'Subsections are the largest unit under a section.' },
        { t: 'Subsection (a) → paragraph (1) → clause (i) → subparagraph (A)', why: 'Subparagraphs come before clauses.' },
      ],
    },
    {
      id: 'm2.d2', tier: 2, concept: 'levels', p: 'tid-notice', hl: [5],
      ask: 'Line 5 begins {(i) notify the covered platform…}. What is it?',
      opts: [
        { t: 'Clause (i) of subparagraph (A)', ok: true, why: 'Lowercase roman under a capital letter is a clause.', at: [4, 5] },
        { t: 'Subsection (i) of section 3', why: 'A subsection (i) would sit at the outermost margin after (h). This one sits under (A).' },
        { t: 'Paragraph (i) of subsection (a)', why: 'Paragraphs are numbered (1), (2).' },
        { t: 'Subclause (i) of paragraph (1)', why: 'Subclauses use capital roman: (I).' },
      ],
    },
    {
      id: 'm2.d3', tier: 3, concept: 'levels',
      ask: 'You see {(bb)}. What level is it, and what is directly above it?',
      opts: [
        { t: 'An item, under a subclause like (I)', ok: true, why: 'Items (aa), (bb) sit under subclauses.' },
        { t: 'A subparagraph, under a paragraph', why: 'Subparagraphs are single capital letters.' },
        { t: 'A subsection, under a section', why: 'Subsections are single lowercase letters.' },
        { t: 'A clause, under a subparagraph', why: 'Clauses are lowercase roman numerals.' },
      ],
    },
    {
      id: 'm2.d4', tier: 3, concept: 'cite', p: 'tid-notice', hl: [7],
      ask: 'Cite line 7 ("was published without the consent…") within the TAKE IT DOWN Act.',
      opts: [
        { t: 'Section 3(a)(1)(A)(i)(II)', ok: true, why: 'Section 3, subsection (a), paragraph (1), subparagraph (A), clause (i), subclause (II).', at: [2, 3, 4, 5, 7] },
        { t: 'Section 3(a)(1)(A)(ii)', why: 'Clause (ii) is line 8, the request to remove.', at: [2, 3, 4, 8] },
        { t: 'Section 3(a)(1)(i)(II)', why: 'Skips subparagraph (A).' },
        { t: 'Section 3(1)(A)(i)(II)', why: 'Skips subsection (a).' },
      ],
    },
    {
      id: 'm2.d5', tier: 3, concept: 'xref', p: 'tid-notice', hl: [9],
      ask: 'Paragraph (3) refers to {the process described in paragraph (1)(A)(ii)}. What is that?',
      opts: [
        { t: 'Section 3(a)(1)(A)(ii): submitting a request for removal', ok: true, why: '"Paragraph (1)" resolves within the same subsection, (a). Then (A)(ii).', at: [8] },
        { t: 'Section 3(a)(1)(A)(i): notifying the platform of a depiction', why: 'That is clause (i). The reference is to (ii).', at: [5] },
        { t: 'Section 1(A)(ii) of the Act', why: '"Paragraph" stays within the current subsection, not section 1.' },
        { t: 'Section 4(1)(A)(ii)', why: 'Section 4 is the definitions section, not the same subsection.' },
      ],
    },
    {
      id: 'm2.d6', tier: 4, concept: 'xref', p: 'tid-offense', hl: [10],
      ask: 'The penalty in 223(h)(4)(A) applies to violations of {paragraph (2)(A) or (3)(A)}. What does "(3)(A)" refer to?',
      opts: [
        { t: '223(h)(3)(A), in the same subsection', ok: true, why: 'Both references share "paragraph": the first names (2)(A); the second, (3)(A).' },
        { t: '223(h)(4)(3)(A)', why: 'A paragraph cannot sit inside another paragraph.' },
        { t: 'Section 3(a) of the TAKE IT DOWN Act', why: 'The reference is to Code text in section 223, not to the Act\'s sections.' },
        { t: '223(h)(2)(3)(A)', why: '"Or (3)(A)" starts fresh at paragraph level.' },
      ],
    },
    {
      id: 'm2.d7', tier: 4, concept: 'connectors', p: 'tid-offense', hl: [3, 4, 5, 6],
      ask: 'For the offense in 223(h)(2)(A), how many of clauses (i)–(iv) must be true?',
      opts: [
        { t: 'All four', ok: true, why: 'The "and" at the end of (iii), the second-to-last clause, makes the list conjunctive.', at: [3, 4, 5, 6] },
        { t: 'Any one', why: 'That would need "or" at the end of (iii).' },
        { t: 'Only (i) and (iv)', why: 'The "and" governs the whole list, not selected items.', at: [3, 6] },
        { t: 'At least three', why: 'Statutes do not use majority tests unless they say so.' },
      ],
    },
    {
      id: 'm2.d8', tier: 4, concept: 'connectors', p: 'tid-offense', hl: [6, 7, 8],
      ask: 'Clause (iv) requires that publication:',
      opts: [
        { t: 'Was intended to cause harm, or caused harm. Either is enough', ok: true, why: 'The "or" at the end of (I) makes the subclauses alternatives.', at: [7, 8] },
        { t: 'Was intended to cause harm and caused harm', why: 'The connector is "or", not "and".' },
        { t: 'Caused psychological, financial, and reputational harm', why: '"Including" gives examples; any type of harm counts.' },
        { t: 'Caused harm only to a minor', why: 'This subparagraph is about individuals who are not minors.' },
      ],
    },
    {
      id: 'm2.d9', tier: 5, concept: 'connectors', p: 'tid-notice', hl: [6, 7, 8],
      ask: 'Line 7 ends "; and". What does that "and" join?',
      opts: [
        { t: 'Clauses (i) and (ii)', ok: true, why: 'Line 7 is the last line of clause (i), the second-to-last clause. So it is the clause-level connector.', at: [5, 8] },
        { t: 'Subclauses (I) and (II)', why: 'The subclause connector is the "and" at the end of line 6.', at: [6, 7] },
        { t: 'Subparagraph (A) and paragraph (3)', why: 'Connectors join units of the same level in the same list.', at: [4, 9] },
        { t: 'Nothing; it is a typo', why: 'It is correct drafting. Each list has its own connector.' },
      ],
    },
    {
      id: 'm2.d10', tier: 3, concept: 'flush',
      ask: 'A list ends with a comma, followed by a line at the outer margin starting "if the Secretary determines…". What does the "if" clause condition?',
      opts: [
        { t: 'The whole list at the margin it returns to', ok: true, why: 'Flush text applies to everything at its level.' },
        { t: 'Only the last item', why: 'Flush text returns to an outer margin precisely to reach all the items.' },
        { t: 'Only the first item', why: 'Position at the end does not attach it to the first item.' },
        { t: 'Nothing; it starts a new subsection', why: 'New subsections have their own enumerator.' },
      ],
    },
    {
      id: 'm2.d11', tier: 4, concept: 'flush', p: 'pr-outline', hl: [11, 12],
      ask: 'Why does paragraph (3) end with a comma rather than a period?',
      opts: [
        { t: 'Flush text follows that applies to all of (a)', ok: true, why: 'A comma at the end of a list is your cue to look for flush text.', at: [2, 12] },
        { t: 'Because paragraph (3) continues in subsection (b)', why: 'Subsection (b) is a separate sentence.', at: [11, 13] },
        { t: 'Because recommendations are optional', why: 'Punctuation does not signal optionality.' },
        { t: 'It is a drafting error the Code editors would fix', why: 'It is deliberate.' },
      ],
    },
    {
      id: 'm2.d12', tier: 3, concept: 'cite', p: 'pr-outline', hl: [6],
      ask: 'Inside paragraph (2), a drafter wants to refer to line 6. What is the shortest correct reference?',
      opts: [
        { t: '"subparagraph (B)"', ok: true, why: 'Within the same paragraph, a subparagraph is named alone.', at: [4, 6] },
        { t: '"paragraph (B)"', why: '(B) is a subparagraph. Name it by its level.' },
        { t: '"clause (B)"', why: 'Clauses are lowercase roman numerals.' },
        { t: '"section (B)"', why: 'Sections are numbered, and this is several levels down.' },
      ],
    },
    {
      id: 'm2.d13', tier: 3, concept: 'above', p: 'pr-ndaa',
      ask: 'In a bill with divisions and titles, how is section 231 cited?',
      opts: [
        { t: '"section 231"', ok: true, why: 'Sections are numbered through the Act. Division and title are not needed.', at: [4] },
        { t: '"division A, title II, section 231"', why: 'Not wrong as a location, but drafters cite just the section.' },
        { t: '"title II(231)"', why: 'That is not a citation form.' },
        { t: '"subtitle C, section 1"', why: 'Sections are not renumbered within subtitles.' },
      ],
    },
    {
      id: 'm2.d14', tier: 4, concept: 'above', p: 'pr-ndaa', hl: [11],
      ask: 'Section 5102 defines "agency" for "this division". Does that definition apply in section 231?',
      opts: [
        { t: 'No; the definition reaches only Division E', ok: true, why: 'Scope words limit definitions. Check which division you are in.', at: [7, 11] },
        { t: 'Yes. Definitions apply to the whole Act', why: 'Only if scoped "In this Act".' },
        { t: 'Yes, if Division A has no definition of its own', why: 'A missing definition leaves the ordinary meaning. It does not import one from another division.' },
        { t: 'Only within the same title number', why: 'Scope follows the text: "this division".' },
      ],
    },
    {
      id: 'm2.d15', tier: 5, concept: 'above', p: 'tid-sec4', hl: [7, 8],
      ask: 'Line 7 shows {(ii)(I)} together. How do you read clause (ii)?',
      opts: [
        { t: 'Clause (ii) is just subclauses (I) or (II)', ok: true, why: 'Real drafting edge case. The combined enumerator means clause (ii) opens directly into its sublist.', at: [7, 8] },
        { t: '(ii)(I) is one unit; (II) on line 8 is a separate clause', why: '(II) is a subclause of (ii), the sibling of (I).' },
        { t: 'It is a typo for (ii) followed by (iii)', why: 'It is in the enacted text and is cited as (A)(ii)(II) elsewhere in the Act.' },
        { t: 'Subclause (I) applies to both clauses (i) and (ii)', why: 'It belongs only to clause (ii).', at: [6, 7] },
      ],
    },
    {
      id: 'm2.d16', tier: 4, concept: 'connectors', p: 'tid-sec4', hl: [5, 6, 7, 8],
      ask: 'A website serves the public and its regular business includes hosting nonconsensual intimate images, but it is not primarily a user-content forum. Is it a "covered platform" under (A)?',
      opts: [
        { t: 'Yes. It meets clause (i) and subclause (ii)(II)', ok: true, why: '(i) "and" (ii); within (ii), (I) "or" (II). Meeting (II) is enough for (ii).', at: [6, 8] },
        { t: 'No. It must be primarily a user-content forum', why: 'That is (ii)(I), and the "or" makes it one of two routes.', at: [7] },
        { t: 'No. Clause (i) and both subclauses must be met', why: 'Subclauses (I) and (II) are joined by "or".', at: [6, 7, 8] },
        { t: 'Yes, under clause (i) alone', why: 'Clause (i) is joined to (ii) by "and"; both must be met.', at: [6] },
      ],
    },

    {
      id: "m2.d17", tier: 3, concept: "levels", p: "initiative-defs-act", hl: [4, 8, 9],
      ask: "What is the full Act-level citation for the provision about perceiving real and virtual environments?",
      opts: [
        { t: "Section 5002(3)(A)", ok: true, why: "The provision appears as (A) inside definition (3) under section 5002.", at: [8, 9] },
        { t: "Section 5002(a)(3)(A)", why: "The definitions start directly with numbered paragraphs. There is no intervening subsection (a)." },
        { t: "Section 5002(3)(B)", why: "Subparagraph (B) concerns abstraction into models.", at: [10] },
        { t: "Section 5001(3)(A)", why: "Section 5001 supplies the short title, while section 5002 supplies the definitions." },
      ],
    },
    {
      id: 'm2.d18', tier: 3, concept: 'cite', p: 'chips-nist-authorization', hl: [4, 6],
      ask: "How do you cite the construction allocation in the displayed Act?",
      opts: [
        { t: "Section 10211(a)(2)(B)", ok: true, why: "The allocation is subparagraph (B) of paragraph (2) in subsection (a).", at: [2, 4, 6] },
        { t: "Section 10211(a)(1)(B)", why: "Paragraph (1) contains the general authorization.", at: [3] },
        { t: "Section 10211(a)(2)(A)", why: "Subparagraph (A) allocates laboratory funds.", at: [5] },
        { t: "Section 10211(b)(2)(B)", why: "The displayed year appears in subsection (a)." },
      ],
    },
    {
      id: 'm2.d19', tier: 4, concept: 'xref', p: 'ndaa-asean-override', hl: [3, 4],
      ask: "What does subsection (b) in the functions lead-in point to?",
      opts: [
        { t: "The partnership authority in § 6705(b)", ok: true, why: "The subsection reference stays within the same section.", at: [3] },
        { t: "The definition of ASEAN in § 6705(a)", why: "The definition is the preceding subsection but not (b).", at: [2] },
        { t: "The grants function in § 6705(c)(1)", why: "The grant provision follows the lead-in as a paragraph in (c).", at: [5] },
        { t: "Subsection (b) of the preceding section", why: "No other section is identified." },
      ],
    },
    {
      id: 'm2.d20', tier: 4, concept: 'connectors', p: 'initiative-task-force', hl: [4, 5, 6],
      ask: "Which units does the and after Resource join?",
      opts: [
        { t: "Clauses (i) and (ii)", ok: true, why: "Both are the stated purposes beneath subparagraph (A).", at: [5, 6] },
        { t: "Subparagraphs (A) and (B)", why: "Subparagraph (B) starts a separate designation provision.", at: [4, 7] },
        { t: "Paragraphs (1) and (2)", why: "The connector appears inside paragraph (1)." },
        { t: "Subsection (a) and the following subsection", why: "The connector is several levels below the subsection." },
      ],
    },
    {
      id: 'm2.d21', tier: 4, concept: 'flush', p: 'pr-body', hl: [14, 15, 16, 17],
      ask: "What does the unnumbered In this Act lead-in govern?",
      opts: [
        { t: "Both numbered definitions under section 5", ok: true, why: "The lead-in is the chapeau for the full list of definitions.", at: [16, 17] },
        { t: "Only the covered-system definition that follows", why: "The scope language precedes and introduces both definitions.", at: [16] },
        { t: "The Director definition only", why: "The Director definition is a sibling of the covered-system definition.", at: [17] },
        { t: "The last paragraph of section 4 above it", why: "The section 5 heading separates the lead-in from section 4.", at: [13] },
      ],
    },
    {
      id: 'm2.d22', tier: 4, concept: 'above', p: 'ndaa-data-council', hl: [1],
      ask: "Which designation identifies the section’s parent Act division and title?",
      opts: [
        { t: "Division A, title XV", ok: true, why: "Subtitle C is within title XV, which is within Division A." },
        { t: "Division C, title XV", why: "C labels the subtitle in this hierarchy." },
        { t: "Division A, title C", why: "C labels the subtitle rather than the title." },
        { t: "Division XV, title A", why: "That swaps the Act’s division and title designations." },
      ],
    },
    {
      id: 'm2.d23', tier: 4, concept: 'cite', p: 'ndaa-data-council', hl: [3, 4, 5],
      ask: "In the amended 2019 NDAA, where does the quoted establishment provision belong?",
      opts: [
        { t: "Section 238(d)(3)(A)", ok: true, why: "The instruction replaces paragraph (3) of subsection (d), and the establishment text is new subparagraph (A).", at: [4, 5] },
        { t: "Section 1521(b)(3)(A)", why: "Section 1521(b) is the instruction’s location in the amending Act." },
        { t: "Section 238(d)(2)(A)", why: "The replacement instruction identifies paragraph (3)." },
        { t: "Section 238(a)(3)(A)", why: "The instruction identifies subsection (d)." },
      ],
    },
    {
      id: 'm2.d24', tier: 4, concept: 'levels', p: 'tid-sec4', hl: [3, 11],
      ask: "Why are the commission definition and electronic-mail exclusion different levels even though neither is labeled with a letter?",
      opts: [
        { t: "Paragraph (1) is under the section; clause (ii) sits within subparagraph (B)", ok: true, why: "Their position and numeral styles identify the levels.", at: [3, 11] },
        { t: "Both are clauses because the section has no subsections", why: "A definitions section may go straight to paragraphs." },
        { t: "Both are paragraphs because their contents are separate", why: "The exclusion is nested under the covered-platform definition." },
        { t: "Paragraph (1) is really a subsection, while clause (ii) is only a subparagraph", why: "Neither unit uses the letter form for the proposed level." },
      ],
    },

    // Gauntlet
    {
      id: 'm2.g1', tier: 3, concept: 'levels',
      ask: 'In {section 102(b)(3)(C)(iv)}, what is the unit called?',
      opts: [
        { t: 'A clause', ok: true, why: 'The lowest level is (iv), a lowercase roman numeral: a clause.' },
        { t: 'A subparagraph', why: '(C) is the subparagraph; the unit goes one level further.' },
        { t: 'A subclause', why: 'Subclauses use capital roman.' },
        { t: 'A paragraph', why: '(3) is the paragraph.' },
      ],
    },
    {
      id: 'm2.g2', tier: 4, concept: 'xref',
      ask: 'Inside section 5(c)(2)(B), the text says "as described in paragraph (4)". Where do you look?',
      opts: [
        { t: 'Section 5(c)(4)', ok: true, why: '"Paragraph" resolves within the current subsection, (c).' },
        { t: 'Section 5(c)(2)(4)', why: 'Paragraphs are not nested inside paragraphs.' },
        { t: 'Section 4', why: 'A paragraph reference does not leave the subsection.' },
        { t: 'Section 5(4)', why: 'There is a subsection level between section and paragraph.' },
      ],
    },
    {
      id: 'm2.g3', tier: 5, concept: 'connectors', p: 'pr-outline',
      ask: 'An AI model produced chemical weapon instructions but evaded no safeguard. Must the report describe that incident under paragraph (2)(B)?',
      opts: [
        { t: 'Yes. (i) and (ii) are joined by "or", so (i) alone is enough', ok: true, why: 'The "or" at the end of clause (i) makes them alternatives.', at: [7, 8] },
        { t: 'No. Both clauses (i) and (ii) must be met for (B) to apply', why: 'That would need "and" at the end of (i).' },
        { t: 'No. The "and" on line 10 requires clause (ii) as well', why: 'That "and" joins paragraphs (1)–(3), not the clauses.', at: [10] },
        { t: 'Only if a content filter or other safeguard was also evaded', why: '(I) and (II) only matter if you are relying on clause (ii).', at: [9] },
      ],
    },
    {
      id: 'm2.g4', tier: 4, concept: 'cite', p: 'tid-sec4', hl: [10],
      ask: 'Cite the broadband exclusion within the TAKE IT DOWN Act.',
      opts: [
        { t: 'Section 4(3)(B)(i)', ok: true, why: 'Section 4, paragraph (3), subparagraph (B), clause (i). Note: section 4 has no subsections; its first level is paragraphs.', at: [4, 9, 10] },
        { t: 'Section 4(a)(3)(B)(i)', why: 'Section 4 goes straight from "In this Act:" to paragraphs. There is no (a).' },
        { t: 'Section 4(B)(i)', why: 'Skips paragraph (3).' },
        { t: 'Section 4(3)(i)', why: 'Skips subparagraph (B).' },
      ],
    },
    {
      id: 'm2.g5', tier: 5, concept: 'levels', p: 'tid-sec4', hl: [2, 3],
      ask: 'Section 4 starts its list at {(1)} with no {(a)}. Why is that legitimate?',
      opts: [
        { t: 'A section may start at the paragraph level', ok: true, why: "The lead-in “In this Act” introduces the numbered definitions directly under section 4. Paragraph (1) therefore sits under the section itself, with no subsection (a) in its citation.", at: [2, 3] },
        { t: 'It is an error that the Code editors corrected', why: 'It is standard drafting.' },
        { t: 'Definitions sections are always subsections', why: 'They can be either.' },
        { t: 'Because (1) here means subsection (1)', why: 'Numbers are paragraphs. Subsections are always letters.' },
      ],
    },
    {
      id: 'm2.g6', tier: 4, concept: 'flush',
      ask: 'Which signals flush (cut-in) text that applies to a whole list?',
      opts: [
        { t: 'An unnumbered line back at an outer margin', ok: true, why: 'No enumerator plus an outer margin means it belongs to the parent unit.' },
        { t: 'A new line with a lowercase letter enumerator', why: 'An enumerator starts a new unit.' },
        { t: 'A sentence printed in italics after the list', why: 'Bill text does not use italics for this.' },
        { t: 'Any text that follows the word "and" in a list', why: 'Connectors end items; they do not create flush text.' },
      ],
    },
    {
      id: "m2.g7", tier: 3, concept: "above", p: "ndaa-personnel",
      ask: "A brief cites “the lateral entry program” and places it in Division F’s information-security title. Which citation corrects the title while retaining the right division and section?",
      opts: [
        { t: "Division F, title LXII, § 6204", ok: true, why: "The table of contents puts the lateral entry program in the Personnel Matters title.", at: [1, 2, 4] },
        { t: "Division F, title LXIII, § 6204", why: "The information-security title follows the personnel title. Its later placement does not make it the parent of § 6204.", at: [5] },
        { t: "Division F, title LXII, § 6203", why: "This gets the division and title right but cites the preceding personnel provision.", at: [3] },
        { t: "Division F, title LXIII, § 6301", why: "This identifies the opening section of the neighboring title rather than the lateral entry program.", at: [5, 6] },
      ],
    },
    {
      id: 'm2.g8', tier: 5, concept: 'xref', p: 'tid-sec4',
      ask: 'An exclusion in 4(3)(B) begins "Except as provided in subparagraph (A)(ii)(II)…". Which text is it pointing to?',
      opts: [
        { t: '4(3)(A)(ii)(II)', ok: true, why: 'From inside paragraph (3), "subparagraph (A)" is 4(3)(A). Then clause (ii), subclause (II).', at: [8] },
        { t: '4(3)(A)(ii)(I)', why: 'That is (I). The reference is to (II).', at: [7] },
        { t: '4(A)(ii)(II)', why: 'There is no subparagraph directly under section 4; paragraph (3) is needed.' },
        { t: 'Section 3(a)(1)(A)(ii)(II)', why: 'A subparagraph reference stays within the current paragraph.' },
      ],
    },
    {
      id: 'm2.g9', tier: 4, concept: 'connectors',
      ask: 'A list: "(1) …; (2) …; or (3) …". Which statement is right?',
      opts: [
        { t: 'Any one of the three items is sufficient', ok: true, why: 'The connector on the second-to-last item governs the whole list.' },
        { t: '(1) and (2) are both required, and (3) is an alternative', why: 'There is only one connector, so the whole list is "or".' },
        { t: 'Only (2) and (3) are alternatives', why: 'The connector governs every item in its list.' },
        { t: 'All three are required', why: 'That would need "and".' },
      ],
    },
    {
      id: 'm2.g10', tier: 5, concept: 'connectors', p: 'tid-notice', hl: [9, 10, 11],
      ask: 'After a valid request, what must the platform do within 48 hours?',
      opts: [
        { t: 'Remove it and try to remove known identical copies', ok: true, why: '(A) and (B), joined by "and", both apply within the 48-hour limit.', at: [10, 11] },
        { t: 'Either remove the depiction or remove the copies', why: 'The connector is "and".' },
        { t: 'Remove the depiction; copies have no deadline', why: 'The deadline in the lead-in governs both (A) and (B).' },
        { t: 'Notify the FTC and the individual of the removal', why: 'Nothing in paragraph (3) requires notice to the FTC.' },
      ],
    },
  ],
}
