import type { Module } from '../types'

export const m9: Module = {
  id: "m9",
  num: 9,
  title: "Cross-references and citations",
  blurb: "Find the right document and provision, then resolve short references from the words and statutory level around them.",
  objectives: ["Read a Code locator beside an Act citation", "Decode notes, ranges, and publication numbers", "Resolve such and local references", "Choose the external publication", "Track the quoted law boundary", "Resolve redesignation and version"],
  concepts: [
    {
      id: 'locator',
      title: 'Read a Code locator beside an Act citation',
      p: 'tid-top',
      look: 'Line 5 gives two addresses for one place.',
      stops: [
        {
          at: [5, 5], t: 'The Act, then the Code',
          says: 'Section 223 of the Communications Act and 47 U.S.C. 223 are the same provision, printed in two places. Keep the two laws apart: this Act gives the instructions, and the Communications Act gets changed.',
          why: 'Here the section numbers match. Often they don’t, which is why the bill gives both.',
        },
        {
          at: [6, 6], t: 'Old (h) moves to (i)',
          says: 'This makes room for the new text.',
        },
        {
          at: [7, 7], t: 'New (h) goes in after (g)',
          says: 'The text that follows in quotation marks lands there.',
        },
      ],
      check: 'm9.c1',
    },
    {
      id: 'variants',
      title: 'Decode notes, ranges, and publication numbers',
      p: 'tid-history',
      look: 'Three citations end in the word “note”. Work out what that tells you.',
      stops: [
        {
          at: [1, 1], t: '“47 USC 609 note”',
          says: 'The text is printed as a note under section 609, not as section 609.',
        },
        {
          at: [2, 2], t: '“223a note”',
          says: 'Section 3 of this Act is filed under 223a. To cite it, include the word “note”.',
          change: 'Leave out “note”, and you’d cite section 223a itself, a different provision.',
        },
        {
          at: [3, 3], t: '“223 note”',
          says: 'The severability clause. Other shorthand: “et seq.” means “and the sections that follow”. “Public Law” numbers go by Congress and order of enactment, and Stat. numbers go by volume and page.',
        },
      ],
      check: 'm9.c2',
    },
    {
      id: 'chain',
      title: 'Resolve such and local references',
      p: 'citation-chain',
      look: 'Start at the pointing word and read backward until you find what it means.',
      stops: [
        {
          at: [4, 4], t: '“Such report”',
          says: 'The one in the sentence just before. The Director may redact personal records from it.',
        },
        {
          at: [6, 6], t: '“Under section 5”',
          says: 'Back in this bill, section 5’s list of participating agencies.',
        },
        {
          at: [7, 7], t: '“Such agencies”',
          says: 'The agencies in (b), the ones listed under section 5. So the other duties reach only them.',
        },
      ],
      check: 'm9.c3',
    },
    {
      id: 'external',
      title: 'Choose the external publication',
      p: 'tid-sec4',
      look: 'One line points outside the statutes altogether.',
      stops: [
        {
          at: [9, 9], t: 'The list of exclusions',
          says: 'These services aren’t covered platforms.',
        },
        {
          at: [10, 10], t: 'A regulation, not a law',
          says: '“C.F.R.” is the Code of Federal Regulations, where agency rules are collected. “Fed. Reg.” would mean the daily Federal Register. A “Treaty Document” is a treaty as sent to the Senate.',
          change: 'Without {or successor regulation}, this exclusion could break if the FCC renumbered or replaced its rule.',
        },
      ],
      check: 'm9.c4',
    },
    {
      id: 'quotes',
      title: 'Track the quoted law boundary',
      p: 'citation-chain',
      look: 'Find where the quotation marks open and close. Meanings change at that line.',
      stops: [
        {
          at: [2, 2], t: 'Outside the quotes: this bill talks',
          says: 'Section 7(a) gives an instruction. Section 9 of the Public Records Study Act is about to grow.',
        },
        {
          at: [3, 3], t: 'Inside: the other law talks',
          says: '{this Act} now means the Public Records Study Act, because these words will live there. So {section 5 of this Act} is that Act’s section 5, not line 1 of this bill.',
        },
        {
          at: [6, 6], t: 'Outside again',
          says: '{section 5} here is this bill’s own section 5.',
        },
      ],
      check: 'm9.c5',
    },
    {
      id: 'history',
      title: 'Resolve redesignation and version',
      p: 'tid-amend2',
      look: 'One of these edits aims at a subsection that has just moved.',
      stops: [
        {
          at: [1, 1], t: '(h) joins the defenses',
          says: 'The new crime in 223(h) gets the same defenses as (d).',
        },
        {
          at: [2, 2], t: '“As so redesignated”',
          says: 'Subsection (i) is the old (h). Section 2(a) of this Act renamed it moments earlier, so this line uses the new label. When you cite older text, check which version you have and what changed since.',
          change: 'Say “subsection (h)” here, and the edit would hit the brand-new crime instead.',
        },
      ],
      check: 'm9.c6',
    },
  ],
  drill: ["m9.d1", "m9.d2", "m9.d3", "m9.d4", "m9.d5", "m9.d6", "m9.d7", "m9.d8", "m9.d9", "m9.d10", "m9.d11", "m9.d12", "m9.d13", "m9.d14", "m9.d15", "m9.d16", "m9.d17", "m9.d18"],
  gauntlet: ["m9.g1", "m9.g2", "m9.g3", "m9.g4", "m9.g5", "m9.g6", "m9.g7", "m9.g8", "m9.g9", "m9.g10"],
  questions: [
    {
      id: "m9.c1", tier: 3, concept: "locator", p: "tid-top", hl: [5],
      ask: "Which Act-level reference does the text pair with 47 U.S.C. § 223?",
      opts: [
        { t: "Section 223 of the Communications Act of 1934", ok: true, why: "The amendment names the underlying Act provision and puts its Code locator in parentheses.", at: [5] },
        { t: "Section 230 of the Communications Act of 1934", why: "This is a nearby section of the same Act, but it is not the target named in the passage." },
        { t: "Section 2 of the TAKE IT DOWN Act", why: "This is the amending section, rather than the underlying provision identified by the locator." },
        { t: "Section 3 of the TAKE IT DOWN Act", why: "This is an adjacent section of the amending law and does not supply the underlying citation." },
      ],
    },
    {
      id: "m9.c2", tier: 3, concept: "variants", p: "tid-history", hl: [2],
      ask: "Where would you look for the text of section 3 using its margin note?",
      opts: [
        { t: "Notes associated with 47 U.S.C. 223a", ok: true, why: "The locator explicitly says note.", at: [2] },
        { t: "Numbered § 223a alone", why: "The note label identifies a different location." },
        { t: "Title 47, appendix 223a", why: "The locator does not use App. or appendix." },
        { t: "Page 223a of volume 47 of the Statutes at Large", why: "The U.S.C. abbreviation identifies the Code." },
      ],
    },
    {
      id: "m9.c3", tier: 3, concept: "chain", p: "citation-chain", hl: [4],
      ask: "What is such report in paragraph (e)?",
      opts: [
        { t: "The report the Director shall publish", ok: true, why: "It is the report introduced in the previous sentence.", at: [4] },
        { t: "The list in section 5 of the bill", why: "That is a separate, unquoted instruction.", at: [1] },
        { t: "Any report sent to participating agencies", why: "The latter instruction points back to the published report." },
        { t: "The supporting records in (f)", why: "Those records are a different object.", at: [5] },
      ],
    },
    {
      id: "m9.c4", tier: 3, concept: "external", p: "tid-sec4", hl: [10],
      ask: "You need the text of the cited broadband regulation as it stood on a specific past day. Which record is the best direct starting point?",
      opts: [
        { t: "The point-in-time text of title 47 of the C.F.R. for that day", ok: true, why: "It supplies the regulatory text in effect for the date sought, rather than assuming the current text matches.", at: [10] },
        { t: "The latest online text of title 47 of the C.F.R.", why: "The current version may reflect later changes." },
        { t: "The adopting Federal Register notice alone", why: "It shows the rule as published then, but it may omit later changes in force on the research date." },
        { t: "The historical version of title 47 of the U.S. Code", why: "The reference identifies a regulation under the C.F.R., rather than the statute alone." },
      ],
    },
    {
      id: "m9.c5", tier: 3, concept: "quotes", p: "citation-chain", hl: [2, 3],
      ask: "Which section 5 defines Director in the quoted subsection (d)?",
      opts: [
        { t: "Section 5 of the Public Records Study Act", ok: true, why: "The phrase this Act appears inside the inserted text.", at: [3] },
        { t: "Section 5 of the amending bill", why: "That external section provides the agency list.", at: [1] },
        { t: "Section 7 of the amending bill", why: "It is the amendment’s outer location.", at: [2] },
        { t: "Section 9 of the Public Records Study Act", why: "That is the target section, but the reference names section 5." },
      ],
    },
    {
      id: "m9.c6", tier: 3, concept: "history", p: "tid-amend2", hl: [2],
      ask: "What happened before the instruction refers to subsection (i) as so redesignated?",
      opts: [
        { t: "Subsection (a) moved former subsection (h) to (i)", ok: true, why: "The reference uses the new designation assigned by the earlier instruction.", at: [2] },
        { t: "Subsection (b) moved paragraph (1) to become (i)", why: "Subsection (b) changes words in a defense provision.", at: [1] },
        { t: "All existing text of (i) was deleted", why: "The clause follows a renumbering, not a strike instruction." },
        { t: "The Code editor supplied an editorial (i)", why: "The reference expressly points to subsection (a) of the Act." },
      ],
    },
    {
      id: "m9.d1", tier: 3, concept: "locator", p: "initiative-defs-act", hl: [1, 4],
      ask: "Which citation names the enacted definitions section rather than its Code classification?",
      opts: [
        { t: "Pub. L. 116–283, div. E, § 5002", ok: true, why: "This gives the law, division, and section as enacted.", at: [4] },
        { t: "15 U.S.C. § 9401", why: "This gives the Code location." },
        { t: "15 U.S.C. § 9401 note", why: "This points to associated material, not the numbered definition." },
        { t: "Pub. L. 116–283, div. E, § 5001", why: "That is the short-title section.", at: [2] },
      ],
    },
    {
      id: "m9.d2", tier: 3, concept: "variants", p: "tid-enforce", hl: [4],
      ask: "What does 15 U.S.C. 41 et seq. tell a researcher?",
      opts: [
        { t: "Start at 15 U.S.C. 41 and follow the provisions after it", ok: true, why: "Et seq. indicates following material rather than just the starting provision.", at: [4] },
        { t: "Read section 41 and its immediately preceding section", why: "The Latin abbreviation points forward." },
        { t: "Look for volume 15, page 41 of the Statutes at Large", why: "The citation identifies a Code title and section." },
        { t: "Read only the note associated with section 41", why: "The reference does not identify note placement." },
      ],
    },
    {
      id: "m9.d3", tier: 3, concept: "chain", p: "citation-chain", hl: [6, 7],
      ask: "Which agencies does such agencies refer to in subsection (c)?",
      opts: [
        { t: "The agencies listed under section 5", ok: true, why: "The immediately preceding unquoted provision identifies them.", at: [6, 7] },
        { t: "Every agency defined under another Act", why: "The nearby referent is the listed agencies." },
        { t: "Only an agency whose records were redacted", why: "The cited clause names agencies independently of redaction." },
        { t: "Agencies conducting the new § 9 review", why: "The report provision does not introduce that group." },
      ],
    },
    {
      id: "m9.d4", tier: 3, concept: "external",
      ask: "You want Executive Order 14110 as published on November 1, 2023. Which citation goes directly to that issue and opening page?",
      opts: [
        { t: "88 Fed. Reg. 75191", ok: true, why: "The citation identifies volume 88 and the opening page of the order in the November 1 issue." },
        { t: "88 C.F.R. § 75191", why: "This changes the publication and treats a Federal Register page as a regulatory section." },
        { t: "November 1, 2023, without a publication citation", why: "The date locates the issue, but it does not give a direct page locator for the order." },
        { t: "Executive Order 14110, signed October 30, 2023", why: "The number and signature date identify the order, but they do not give its location in the issue." },
      ],
    },
    {
      id: "m9.d5", tier: 3, concept: "quotes", p: "citation-chain", hl: [1, 2, 6],
      ask: "Which section 5 supplies the agency list named in subsection (b)?",
      opts: [
        { t: "Section 5 of the amending bill", ok: true, why: "The instruction is outside the inserted quotation.", at: [1, 6] },
        { t: "Section 5 of the Public Records Study Act", why: "The inner reference uses this Act, but this one is outside." },
        { t: "Section 9 of the Public Records Study Act", why: "That section receives the amendment." },
        { t: "Section 7(a) of the amending bill", why: "That is the amendatory instruction, not the list." },
      ],
    },
    {
      id: "m9.d6", tier: 3, concept: "history", p: "ndaa-redesignation", hl: [2, 4, 5, 6],
      ask: "Which new subsection label belongs to original subsection (k)?",
      opts: [
        { t: "(m)", ok: true, why: "The first pairing in the redesignation lists (k) and (m).", at: [4] },
        { t: "(k)", why: "A new subsection receives that old label later in the instruction." },
        { t: "(n)", why: "That is assigned to original subsection (l)." },
        { t: "(l)", why: "That is assigned to original subsection (m)." },
      ],
    },
    {
      id: "m9.d7", tier: 4, concept: "locator", p: "chips-disclosure-rule", hl: [2],
      ask: "How do you locate the statutory exemption referenced in this provision?",
      opts: [
        { t: "Read section 552 of title 5, United States Code", ok: true, why: "The construction clause sends the reader to that cited provision.", at: [2] },
        { t: "Read section 10407 of title 5", why: "That is the CHIPS Act section, not the Code section." },
        { t: "Read section 552 of title IV of the CHIPS Act", why: "The reference explicitly identifies the United States Code." },
        { t: "Read only the original CHIPS Act’s table of contents", why: "The exemption comes from the external statute." },
      ],
    },
    {
      id: "m9.d8", tier: 4, concept: "variants", p: "tid-history", hl: [3, 4],
      ask: "What does a reference to 139 Stat. 55 locate, as distinct from 47 U.S.C. 223 note?",
      opts: [
        { t: "The first page of the enacted law in volume 139", ok: true, why: "Stat. supplies the volume and page, while the Code locator specifies associated notes." },
        { t: "A Code note containing the entire Act", why: "Stat. is a separate publication." },
        { t: "A page of the legislative committee report", why: "The report has its own number in the history note." },
        { t: "A section of the United States Code", why: "Volume and page are the identifying units here." },
      ],
    },
    {
      id: "m9.d9", tier: 4, concept: "chain", p: "tid-notice", hl: [8, 9],
      ask: "Where does paragraph (1)(A)(ii) resolve in the removal rule?",
      opts: [
        { t: "Section 3(a)(1)(A)(ii)", ok: true, why: "The paragraph reference stays within subsection (a).", at: [8] },
        { t: "Section 3(a)(3)(A)(ii)", why: "Paragraph (3) contains the reference but (1) is the target.", at: [9] },
        { t: "Section 3(b)(1)(A)(ii)", why: "The possessive context does not shift to enforcement subsection (b)." },
        { t: "Section 2(a)(1)(A)(ii)", why: "The removal rule is in section 3." },
      ],
    },
    {
      id: "m9.d10", tier: 4, concept: "external",
      ask: "A historical brief cites an executive order using 88 Fed. Reg. 75191. Which check distinguishes original wording from present effect?",
      opts: [
        { t: "Read the published order and check later executive actions", ok: true, why: "Publication verifies the historical text, while later action may revoke it." },
        { t: "Assume publication means the order is still operative", why: "A published order can later be revoked." },
        { t: "Use only the current United States Code", why: "The order has a separate publication and history." },
        { t: "Read only the executive order number", why: "The number alone does not reveal status." },
      ],
    },
    {
      id: "m9.d11", tier: 4, concept: "quotes", p: "quote-scope",
      ask: "Which location supplies the deadline and which supplies the recipients?",
      opts: [
        { t: "Section 9 of the Records Access Act supplies the deadline. Section 4 of the amending bill supplies the recipients.", ok: true, why: "The inserted language lives inside the older Act. The transmission instruction remains outside the quote in the amending bill.", at: [2, 3] },
        { t: "Section 9 of the amending bill supplies the deadline. Section 4 of the Records Access Act supplies the recipients.", why: "This reverses the document context for both references." },
        { t: "The Records Access Act supplies both the deadline and the recipients.", why: "The older Act supplies the deadline, but the unquoted recipients clause points to the amending bill." },
        { t: "The amending bill supplies both the deadline and the recipients.", why: "The amending bill supplies the recipients. The inserted clause takes its reference from the older Act." },
      ],
    },
    {
      id: "m9.d12", tier: 4, concept: "history", p: "ndaa-redesignation", hl: [2, 4, 5, 6],
      ask: "Which section 1059(k) would you cite for text that existed in (k) before the displayed changes?",
      opts: [
        { t: "The historical (k), or current (m) after confirming the edit", ok: true, why: "The text is redesignated and a different (k) is inserted.", at: [4] },
        { t: "Current (k), because a designation never changes once enacted", why: "The old (k) moved." },
        { t: "Current (n), because it is the newest label in the section", why: "That is the destination of former (l)." },
        { t: "Section 632(k) of the amending Act", why: "The amending section’s numbering is separate." },
      ],
    },
    {
      id: "m9.d13", tier: 4, concept: "locator", p: "ndaa-data-council", hl: [2],
      ask: "Which source contains the definition borrowed for component?",
      opts: [
        { t: "Pub. L. 117–263, § 1513", ok: true, why: "The parenthetical gives the law and associated Code location.", at: [2] },
        { t: "Numbered text of 10 U.S.C. 4001 alone", why: "The locator specifies a note." },
        { t: "Section 1521 of the FY2024 NDAA itself", why: "It borrows the earlier definition." },
        { t: "Section 238(d)(3) of the FY2019 NDAA", why: "That is the separate council amendment target.", at: [3] },
      ],
    },
    {
      id: "m9.d14", tier: 4, concept: "variants",
      ask: "A historical citation ends in 5 U.S.C. App. What should you verify?",
      opts: [
        { t: "The title 5 appendix in that edition, and any later reclassification", ok: true, why: "An appendix location is edition-sensitive." },
        { t: "An appendix attached to the end of the citing bill", why: "U.S.C. identifies a Code appendix rather than the bill." },
        { t: "Only the next numbered section of title 5 after the cite", why: "App. is not et seq." },
        { t: "Only the Federal Register issue published on the citation date", why: "The citation names the Code." },
      ],
    },
    {
      id: "m9.d15", tier: 4, concept: "chain", p: "ndaa-data-council", hl: [2],
      ask: "What does consistent with such section refer to?",
      opts: [
        { t: "Section 1513 of the FY2023 NDAA", ok: true, why: "That is the specified section in the immediately preceding reference.", at: [2] },
        { t: "Section 1521 of the FY2024 NDAA", why: "The nearby antecedent is the earlier section expressly cited." },
        { t: "Section 4001 of title 10 as numbered text", why: "The Code locator points to a note rather than the referent’s section number." },
        { t: "Section 238 of the FY2019 NDAA", why: "That appears in the later council paragraph.", at: [3] },
      ],
    },
    {
      id: "m9.d16", tier: 4, concept: "external",
      ask: "A record is identified as a Treaty Document and a separate resolution of ratification exists. Which document first supplies the transmitted treaty terms?",
      opts: [
        { t: "The Treaty Document", ok: true, why: "It is the transmitted agreement text. The resolution records Senate consent and conditions." },
        { t: "The resolution of ratification alone", why: "That resolution is separate from the transmitted text." },
        { t: "The Code of Federal Regulations", why: "The treaty transmission is not a codified agency regulation." },
        { t: "The related committee hearing transcript", why: "It may discuss the terms but is a different document." },
      ],
    },
    {
      id: "m9.d17", tier: 4, concept: "quotes", p: "ndaa-data-council", hl: [3, 4, 5],
      ask: "What is the home of the new establishment clause after the amendment takes effect?",
      opts: [
        { t: "§ 238(d)(3)(A) of the FY2019 NDAA", ok: true, why: "The instruction replaces § 238(d)(3), which then includes (A).", at: [3, 5] },
        { t: "§ 1521(a)(3)(A) of the FY2024 NDAA", why: "The outer text authorizes data access separately." },
        { t: "§ 1513 of the FY2023 NDAA", why: "That is the component definition source." },
        { t: "§ 238(d)(A) of the FY2019 NDAA", why: "The replacement paragraph (3) remains part of the path." },
      ],
    },
    {
      id: "m9.d18", tier: 4, concept: "history", p: "tid-top", hl: [5, 6, 7],
      ask: "Where is former section 223(h) after the amendment?",
      opts: [
        { t: "Section 223(i)", ok: true, why: "The first instruction redesignates it before the insertion.", at: [6] },
        { t: "New section 223(h)", why: "The amendment fills that designation with new matter.", at: [7] },
        { t: "Section 223(g)", why: "It is the anchor for insertion, not the destination." },
        { t: "Section 2(i) of the new Act", why: "The edit changes the target Act’s section 223." },
      ],
    },
    {
      id: "m9.g1", tier: 5, concept: "locator", p: "ftc-classification",
      ask: "A memorandum cites § 18(a)(1)(B) of the Federal Trade Commission Act. Which Code passage from the source card would verify the cited rulemaking power?",
      opts: [
        { t: "15 U.S.C. § 57a(a)(1)(B), defining unfair or deceptive practices", ok: true, why: "The source’s classification maps Act § 18 to Code § 57a, and the rulemaking clause keeps the same subsection path.", at: [1, 3] },
        { t: "15 U.S.C. § 57a(a)(1)(A), issuing interpretive rules and policy statements", why: "The Code section is right, but subparagraph (A) concerns a different power.", at: [2] },
        { t: "15 U.S.C. § 57a(a)(1), without selecting a subparagraph", why: "The parent paragraph is less precise and covers two different powers. The memorandum cites one of them." },
        { t: "15 U.S.C. § 57a(a)(1)(B), issuing interpretive rules and policy statements", why: "The locator is right, but the description belongs to neighboring subparagraph (A).", at: [2] },
      ],
    },
    {
      id: "m9.g2", tier: 5, concept: "variants", p: "initiative-defs-act", hl: [2, 3, 4],
      ask: "Which pair correctly distinguishes the short-title placement from the numbered definition placement?",
      opts: [
        { t: "Short title in the § 9401 note. Definitions in numbered § 9401.", ok: true, why: "The enacted short-title provision appears with the statutory notes, while § 9401 codifies the definitions.", at: [2, 4] },
        { t: "Short title in numbered § 9401. Definitions in the § 9401 note.", why: "This reverses the two placements." },
        { t: "Both the short title and definitions in numbered § 9401.", why: "The short title is separate from the section’s numbered text." },
        { t: "Both the short title and definitions in the § 9401 note.", why: "The definitions appear in numbered § 9401." },
      ],
    },
    {
      id: "m9.g3", tier: 5, concept: "chain", p: "citation-chain", hl: [4, 5],
      ask: "Which sentence immediately precedes subsection (f)’s sentence inside the inserted § 9 text?",
      opts: [
        { t: "The Director may redact personal records from such report", ok: true, why: "The final sentence in the preceding subsection concerns redacting personal records. “Preceding sentence” identifies that sentence by adjacency rather than expressly incorporating subsection (e) as a whole.", at: [4] },
        { t: "The Director shall publish a report", why: "The redaction sentence intervenes." },
        { t: "The Director has the meaning given in section 5", why: "That is earlier still, inside (d).", at: [3] },
        { t: "The Director shall send each report to listed agencies", why: "That text follows the close of the quotation.", at: [6] },
      ],
    },
    {
      id: "m9.g4", tier: 5, concept: "external",
      ask: "The file lists “Nov. 1, 2023 — EO 14110 published at 88 Fed. Reg. 75191” and “Jan. 20, 2025 — EO 14148 revokes EO 14110.” How should a memo use those entries?",
      opts: [
        { t: "Use the 2023 publication for the original wording and the 2025 action for later status.", ok: true, why: "The earlier source supplies the historical text. The later action changes the order’s legal status." },
        { t: "Use the 2025 action for both the original wording and the later status.", why: "The later action establishes revocation rather than reproducing the original order." },
        { t: "Use the 2023 publication for both the original wording and the later status.", why: "It establishes the original wording but predates the subsequent revocation." },
        { t: "Use the 2025 action for the original wording and the 2023 publication for later status.", why: "This reverses the function of the two dated records." },
      ],
    },
    {
      id: "m9.g5", tier: 5, concept: "quotes", p: "citation-chain", hl: [1, 2, 3, 6],
      ask: "If title II of the amending bill also has a definition of Director, does it automatically replace the older definition referenced inside (d)?",
      opts: [
        { t: "No; the inserted clause expressly points to § 5 of the amended Act", ok: true, why: "The local reference survives unless another operative provision changes it.", at: [3] },
        { t: "Yes; all terms inside amendment text inherit definitions of the amending bill", why: "The inserted text belongs to the target Act." },
        { t: "Yes; whichever definition is printed last overrides all others", why: "Placement alone cannot override the express reference." },
        { t: "No; defined terms always keep the oldest meaning", why: "The answer follows the specific citation, not a fixed time rule." },
      ],
    },
    {
      id: "m9.g6", tier: 5, concept: "history", p: "ndaa-redesignation", hl: [2, 4, 5, 6],
      ask: "An unchanged historical report cites (k) by its old name. Which method avoids citing the wrong current text?",
      opts: [
        { t: "Track the redesignation and check whether the report means former (k)", ok: true, why: "The old text moved and a new provision reused the number.", at: [4] },
        { t: "Replace its citation with current (k), since the number still exists", why: "Current (k) contains newly inserted text." },
        { t: "Read only the new (l), where the text moved", why: "The first mapping takes former (k) to (m)." },
        { t: "Assume the report’s reference has no meaning after the change", why: "Historical citations can be read against the right version." },
      ],
    },
    {
      id: "m9.g7", tier: 4, concept: "locator", p: "initiative-defs-code", hl: [4, 6],
      ask: "To verify both definitions, where do “section 9414(a) of this title” and “section 105 of title 5” send you, respectively?",
      opts: [
        { t: "15 U.S.C. § 9414(a) and 5 U.S.C. § 105", ok: true, why: "The first stays within the title of the excerpt. The second expressly changes titles.", at: [4, 6] },
        { t: "5 U.S.C. § 9414(a) and 15 U.S.C. § 105", why: "This swaps the implicit and express titles." },
        { t: "15 U.S.C. § 9414(a) and 15 U.S.C. § 105", why: "The first is right. The second ignores the explicit reference to title 5." },
        { t: "5 U.S.C. § 9414(a) and 5 U.S.C. § 105", why: "The second is right. The first does not move out of title 15." },
      ],
    },
    {
      id: "m9.g8", tier: 5, concept: "variants", p: "ndaa-data-council", hl: [3],
      ask: "Your search returns the numbered text of 10 U.S.C. § 4061, a note before that section, and a note after it. Where should you verify the FY2019 NDAA language identified in subsection (b)?",
      opts: [
        { t: "The preceding note, checking for § 238(d)(3) of the named Act", ok: true, why: "The parenthetical specifies a note preceding § 4061. The Act and provision are the verification keys.", at: [3] },
        { t: "The following note, checking for § 238(d)(3) of the named Act", why: "The correct provision is named, but “prec.” points to the material before the section." },
        { t: "The numbered text, treating § 238(d)(3) as part of § 4061", why: "The Code locator expressly points to a note, rather than the numbered section." },
        { t: "The preceding note, checking for § 1521(b) of the FY2024 NDAA as the original provision", why: "The direction is correct, but § 1521(b) is the later amendment. The target is in the FY2019 Act." },
      ],
    },
    {
      id: "m9.g9", tier: 5, concept: "quotes", p: "ndaa-data-council", hl: [3, 4, 5],
      ask: "Where does in this paragraph referred to as the Council scope the definition?",
      opts: [
        { t: "The new § 238(d)(3) paragraph in the target Act", ok: true, why: "The words appear inside that replacement paragraph.", at: [4, 5] },
        { t: "The entire amending section 1521 of the NDAA", why: "The phrase says paragraph and is within the quoted replacement." },
        { t: "Only subparagraph (A) of the new paragraph", why: "The parenthetical expressly uses the broader paragraph level." },
        { t: "All of the FY2024 NDAA, wherever Council appears", why: "The new wording sets local scope." },
      ],
    },
    {
      id: "m9.g10", tier: 4, concept: "chain", p: "nist-construction-appropriation", hl: [4, 5],
      ask: "What is the preceding proviso referenced in the spending-plan clause?",
      opts: [
        { t: "The immediately preceding administrative-cost proviso", ok: true, why: "That clause permits use of up to one percent.", at: [4] },
        { t: "The first construction project set-aside proviso", why: "The one-percent proviso intervenes.", at: [3] },
        { t: "The account opening appropriation", why: "That is not the immediately preceding proviso.", at: [2] },
        { t: "The later budget-estimate proviso", why: "Preceding points backward.", at: [6] },
      ],
    },
  ],
}
