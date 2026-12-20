import type { Module } from '../types'

export const m16: Module = {
  id: "m16",
  num: 16,
  title: "The documents around a bill",
  blurb: "Know what each surrounding document is for and how much it weighs, from the enacted text down to the sponsor’s talking points.",
  objectives: ["Check a summary against the text", "Read a committee report for what it is", "Read a CBO cost estimate", "Read a Statement of Administration Policy", "Read a Federal Register rulemaking notice", "Read a U.S. Code section and its notes"],
  concepts: [
    {
      id: "summaries", title: "Check a summary against the text", p: "doc-compare", hl: [2, 6, 11, 12, 13, 14],
      body: [
        "Only the enacted text is law. Sponsor one-pagers, press releases, and section-by-sections are advocacy. Check each claim against the words of the bill.",
        "The common distortions: a narrow term described as everyone, a summary described as full results, a delayed date described as immediate, and an authorization described as money.",
      ],
      notes: [
        { at: 2, t: "Covered developers; summaries; one year" },
        { at: 6, t: "Federal-only models excluded" },
        { at: 9, t: "An authorization, not money" },
        { at: 11, t: "Overstates who and what" },
        { at: 12, t: "Wrong: one year after enactment" },
        { at: 13, t: "Authorized, not given" },
        { at: 14, t: "Backwards on the exception" },
      ],
      check: "m16.c1",
    },
    {
      id: "report", title: "Read a committee report for what it is", p: "doc-report", hl: [4, 6, 10],
      body: [
        "A committee report explains a reported bill: purpose, the markup vote, a section-by-section, the CBO estimate, and the changes it makes in existing law. Courts and agencies may consult it, but it is not law.",
        "{The Committee expects} signals what the committee wants. It binds no one unless the enacted text adopts it.",
      ],
      notes: [
        { at: 2, t: "The committee’s own summary" },
        { at: 4, t: "Reported as amended, 30–22" },
        { at: 6, t: "Expects: a wish, not a rule" },
        { at: 8, t: "Adopts CBO’s estimate" },
        { at: 10, t: "No existing law changed" },
      ],
      check: "m16.c2",
    },
    {
      id: "cbo", title: "Read a CBO cost estimate", p: "doc-cbo", hl: [3, 4, 5],
      body: [
        "CBO separates discretionary costs, which depend on future appropriations, from direct spending and revenues, which the bill itself changes. Pay-as-you-go rules care about the second kind.",
        "Estimates count outlays, the money actually spent, so a five-year window can show less than the amount authorized. CBO also reports mandates on states and the private sector under UMRA.",
      ],
      notes: [
        { at: 3, t: "Discretionary: depends on appropriations", b: "Part of the spending lands after the window." },
        { at: 4, t: "No direct spending; no PAYGO" },
        { at: 5, t: "Private-sector mandate, below threshold" },
        { at: 6, t: "None on states" },
      ],
      check: "m16.c3",
    },
    {
      id: "sap", title: "Read a Statement of Administration Policy", p: "doc-sap", hl: [3, 4, 5, 6],
      body: [
        "A SAP states the White House position on a bill before a floor vote. Read past the opening praise to what the Administration opposes and what it threatens.",
        "{Senior advisors would recommend that the President veto it} is the standard veto threat. {The President would veto} is stronger.",
      ],
      notes: [
        { at: 3, t: "Supports the goal" },
        { at: 4, t: "Opposes the deadline" },
        { at: 5, t: "Strongly opposes a possible amendment" },
        { at: 6, t: "The veto threat" },
      ],
      check: "m16.c4",
    },
    {
      id: "fr", title: "Read a Federal Register rulemaking notice", p: "doc-fr", hl: [4, 5, 6, 9],
      body: [
        "A notice of proposed rulemaking proposes; it binds no one yet. The preamble explains the agency’s reasoning. The regulatory text, once final, is what binds.",
        "Read the action line, the dates, and where the agency stretches or narrows the statute. Here the agency reads {categories of risk} to include cybersecurity.",
      ],
      notes: [
        { at: 2, t: "Where the rule will sit in the CFR" },
        { at: 4, t: "Proposed, not final" },
        { at: 5, t: "Comment deadline" },
        { at: 6, t: "Preamble: the agency’s reading" },
        { at: 9, t: "Proposed regulatory text" },
      ],
      check: "m16.c5",
    },
    {
      id: "code", title: "Read a U.S. Code section and its notes", p: "doc-usc", hl: [2, 6, 7, 9, 10],
      body: [
        "The Code restates enacted law. Editors swap {the date of enactment of this Act} for the actual date and flag errors with {So in original}. The source credit lists every law that enacted or amended the section.",
        "In a title not enacted as positive law, the Code is only evidence of the law. If it differs from the Statutes at Large, the Statutes control.",
      ],
      notes: [
        { at: 2, t: "The actual date substituted in" },
        { at: 5, t: "Two paragraph (1)s" },
        { at: 6, t: "The editors flag the error" },
        { at: 7, t: "Source credit: enacted, then amended" },
        { at: 9, t: "Not part of the FTC Act" },
        { at: 10, t: "What the amendment changed" },
      ],
      check: "m16.c6",
    },
  ],
  pretest: ["m16.d1", "m16.d4", "m16.d7", "m16.d10", "m16.d14"],
  drill: ["m16.d1", "m16.d2", "m16.d3", "m16.d4", "m16.d5", "m16.d6", "m16.d7", "m16.d8", "m16.d9", "m16.d10", "m16.d11", "m16.d12", "m16.d13", "m16.d14", "m16.d15", "m16.d16", "m16.d17", "m16.d18"],
  gauntlet: ["m16.g1", "m16.g2", "m16.g3", "m16.g4", "m16.g5", "m16.g6", "m16.g7", "m16.g8", "m16.g9", "m16.g10"],
  questions: [
    {
      id: "m16.c1", tier: 3, concept: "summaries", p: "doc-compare", hl: [6, 14],
      ask: "The one-pager says the bill covers models sold to the military and other agencies. What does the text say?",
      opts: [
        { t: "Government-only models are excluded", ok: true, why: "Subsection (c) exempts models made available only to the Federal Government.", at: [6] },
        { t: "The one-pager is right", why: "Subsection (c) says the opposite.", at: [6] },
        { t: "Only military models are excluded", why: "The exception covers the whole Federal Government." },
        { t: "The text is silent on Government models", why: "Subsection (c) addresses them directly." },
      ],
    },
    {
      id: "m16.c2", tier: 3, concept: "report", p: "doc-report", hl: [6],
      ask: "Must the Commission treat model weights as trade secrets because of the report?",
      opts: [
        { t: "No; report language is not law", ok: true, why: "The committee expects it, but the bill text does not require it.", at: [6] },
        { t: "Yes; committee reports bind agencies", why: "Reports are legislative history, not law." },
        { t: "Yes, because the vote was recorded", why: "A recorded vote on reporting does not enact the report.", at: [4] },
        { t: "Only if CBO scores it", why: "CBO has no role in that." },
      ],
    },
    {
      id: "m16.c3", tier: 3, concept: "cbo", p: "doc-cbo", hl: [4],
      ask: "Why do pay-as-you-go procedures not apply to this bill?",
      opts: [
        { t: "It changes no direct spending or revenues", ok: true, why: "PAYGO covers direct spending and revenues only.", at: [4] },
        { t: "Its cost is below $25 million", why: "PAYGO has no such threshold." },
        { t: "Its mandate is below the UMRA threshold", why: "UMRA is a separate law.", at: [5] },
        { t: "It was reported by a recorded vote", why: "Committee votes have nothing to do with PAYGO." },
      ],
    },
    {
      id: "m16.c4", tier: 3, concept: "sap", p: "doc-sap", hl: [6],
      ask: "What is the Administration’s bottom line on the bill as written?",
      opts: [
        { t: "Advisors would recommend a veto", ok: true, why: "The last line is the standard veto threat.", at: [6] },
        { t: "It supports the bill", why: "It supports the goal, not the bill.", at: [3] },
        { t: "The President will certainly veto it", why: "The SAP threatens a veto recommendation, a step short.", at: [6] },
        { t: "It takes no position", why: "It opposes the deadline and threatens a veto." },
      ],
    },
    {
      id: "m16.c5", tier: 3, concept: "fr", p: "doc-fr", hl: [4, 9],
      ask: "On May 1, 2027, must covered developers follow proposed § 990.3?",
      opts: [
        { t: "No; it is only proposed", ok: true, why: "The action line says notice of proposed rulemaking.", at: [4] },
        { t: "Yes; Federal Register text is binding", why: "Proposed rules bind no one." },
        { t: "Yes, once comments close", why: "The agency must still issue a final rule.", at: [5] },
        { t: "Only the preamble binds them", why: "A preamble never binds; final regulatory text does." },
      ],
    },
    {
      id: "m16.c6", tier: 3, concept: "code", p: "doc-usc", hl: [5, 6],
      ask: "What does footnote 1 tell you about the second paragraph (1)?",
      opts: [
        { t: "The error is in the law itself", ok: true, why: "So in original means the enacted text reads that way.", at: [6] },
        { t: "The Code editors made the error", why: "So in original means the error is in the law." },
        { t: "The paragraph was repealed", why: "Nothing says it was repealed." },
        { t: "It is a new paragraph added later", why: "The note is about numbering, not timing." },
      ],
    },
    {
      id: "m16.d1", tier: 2, concept: "summaries", p: "doc-compare", hl: [2, 11],
      ask: "The one-pager says “every AI company” must publish. Whom does the text cover?",
      opts: [
        { t: "Covered developers only", ok: true, why: "Subsection (a) applies to a covered developer.", at: [2] },
        { t: "Every AI company", why: "That overstates the defined term.", at: [11] },
        { t: "Only Federal contractors", why: "Nothing limits it to contractors." },
        { t: "The Commission", why: "The Commission is funded, not covered.", at: [9] },
      ],
    },
    {
      id: "m16.d2", tier: 3, concept: "summaries", p: "doc-compare", hl: [2, 3, 11],
      ask: "Must developers publish full safety test results?",
      opts: [
        { t: "No; only a summary", ok: true, why: "Subsections (a) and (b) require a summary.", at: [2, 3] },
        { t: "Yes, as the one-pager says", why: "The text says summary.", at: [11] },
        { t: "Yes, except trade secrets", why: "Even apart from trade secrets, only a summary is required." },
        { t: "No; only mitigation steps", why: "Categories of risk are also required.", at: [4] },
      ],
    },
    {
      id: "m16.d3", tier: 3, concept: "summaries", p: "doc-compare", hl: [9, 13],
      ask: "Does the bill give the FTC $24 million?",
      opts: [
        { t: "No; it authorizes $8M a year", ok: true, why: "Section 4 authorizes appropriations; it provides no money.", at: [9] },
        { t: "Yes, in one lump sum", why: "It authorizes, and in annual amounts.", at: [9] },
        { t: "Yes, from fees", why: "Nothing provides fees." },
        { t: "No; it gives $8 million once", why: "The amount is for each of three years.", at: [9] },
      ],
    },
    {
      id: "m16.d4", tier: 3, concept: "summaries", p: "doc-compare", hl: [7, 15],
      ask: "Which one-pager bullet matches the text?",
      opts: [
        { t: "Protects companies’ trade secrets", ok: true, why: "Subsection (d) says the section does not require disclosing trade secrets.", at: [7, 15] },
        { t: "Takes effect the day the President signs it", why: "The duty starts one year after enactment.", at: [2] },
        { t: "Covers models sold to the military", why: "Federal-only models are excluded.", at: [6] },
        { t: "Gives the FTC $24 million", why: "It only authorizes appropriations.", at: [9] },
      ],
    },
    {
      id: "m16.d5", tier: 3, concept: "report", p: "doc-report", hl: [4],
      ask: "What did the committee vote on at markup?",
      opts: [
        { t: "Reporting it, as amended", ok: true, why: "The vote was to report the bill favorably as amended.", at: [4] },
        { t: "Passing the bill", why: "Committees report; the House passes." },
        { t: "Adopting the CBO estimate", why: "That is a separate statement.", at: [8] },
        { t: "Enacting the bill", why: "Enactment needs both Houses and the President." },
      ],
    },
    {
      id: "m16.d6", tier: 3, concept: "report", p: "doc-report", hl: [10],
      ask: "Why does the changes-in-existing-law section show nothing?",
      opts: [
        { t: "The bill amends no existing statute", ok: true, why: "A freestanding bill makes no changes to show.", at: [10] },
        { t: "The committee skipped the requirement", why: "It addresses the requirement by stating there are none." },
        { t: "CBO handles that section", why: "CBO estimates costs, not text changes." },
        { t: "Changes appear in the one-pager", why: "One-pagers are not part of the report." },
      ],
    },
    {
      id: "m16.d7", tier: 4, concept: "report", p: "tid-history", hl: [6],
      ask: "Per the legislative history note, which committee report accompanied the TAKE IT DOWN Act’s House companion?",
      opts: [
        { t: "H. Rept. 119–82, Energy and Commerce", ok: true, why: "The note lists House Report No. 119–82 on H.R. 633.", at: [6] },
        { t: "A Senate Commerce report on S. 146", why: "The note lists no Senate report." },
        { t: "A Judiciary Committee report", why: "Energy and Commerce filed it.", at: [6] },
        { t: "None; the bill had no report", why: "The note lists one.", at: [6] },
      ],
    },
    {
      id: "m16.d8", tier: 3, concept: "cbo", p: "doc-cbo", hl: [3],
      ask: "CBO estimates $21 million over 2027–2031 though $24 million is authorized. Why the gap?",
      opts: [
        { t: "$3 million would be spent after 2031", ok: true, why: "Outlays lag; CBO puts $3 million after the window.", at: [3] },
        { t: "CBO assumes appropriators cut $3 million", why: "CBO assumes the authorized amounts are appropriated.", at: [3] },
        { t: "The mandate costs $3 million", why: "Mandate costs fall on the private sector.", at: [5] },
        { t: "Fees offset $3 million", why: "The bill has no fees." },
      ],
    },
    {
      id: "m16.d9", tier: 3, concept: "cbo", p: "doc-cbo", hl: [5],
      ask: "On whom does CBO say the bill imposes a mandate?",
      opts: [
        { t: "Covered developers", ok: true, why: "The publication duty is a private-sector mandate.", at: [5] },
        { t: "State governments only", why: "CBO finds no intergovernmental mandate.", at: [6] },
        { t: "The Commission", why: "Duties on Federal agencies are not UMRA mandates." },
        { t: "No one", why: "CBO identifies a private-sector mandate.", at: [5] },
      ],
    },
    {
      id: "m16.d10", tier: 4, concept: "cbo", p: "doc-cbo", hl: [3],
      ask: "Appropriators provide nothing for the Act. What does CBO’s estimate imply about actual costs?",
      opts: [
        { t: "They would not occur", ok: true, why: "The estimate assumed appropriation of the authorized amounts.", at: [3] },
        { t: "They still total $21 million", why: "Discretionary costs depend on appropriations." },
        { t: "They shift to direct spending", why: "Nothing converts them to direct spending.", at: [4] },
        { t: "They fall on the States", why: "The bill has no intergovernmental mandates.", at: [6] },
      ],
    },
    {
      id: "m16.d11", tier: 3, concept: "sap", p: "doc-sap", hl: [4],
      ask: "Which provision does the Administration oppose in the bill as written?",
      opts: [
        { t: "The 1-year deadline in section 3(a)", ok: true, why: "It says the deadline leaves too little time.", at: [4] },
        { t: "The exception in section 3(c)", why: "It wants the exception kept.", at: [5] },
        { t: "The authorization in section 4", why: "The SAP does not mention it." },
        { t: "The goal of transparency", why: "It supports the goal.", at: [3] },
      ],
    },
    {
      id: "m16.d12", tier: 4, concept: "sap", p: "doc-sap", hl: [5],
      ask: "An amendment on the floor would strike section 3(c). How would the Administration likely react?",
      opts: [
        { t: "Strongly oppose it", ok: true, why: "The SAP strongly opposes removing the exception.", at: [5] },
        { t: "Support it as more transparent", why: "It wants to keep the exception." },
        { t: "Take no position", why: "It states a position." },
        { t: "Withdraw the veto threat", why: "Removing (c) is what it opposes most strongly." },
      ],
    },
    {
      id: "m16.d13", tier: 3, concept: "fr", p: "doc-fr", hl: [5],
      ask: "By when must public comments reach the Commission?",
      opts: [
        { t: "June 1, 2027", ok: true, why: "The DATES line sets that deadline.", at: [5] },
        { t: "One year after enactment", why: "That is the statutory deadline for developers." },
        { t: "When the final rule issues", why: "Comments come before the final rule." },
        { t: "No deadline is set", why: "The DATES line sets one.", at: [5] },
      ],
    },
    {
      id: "m16.d14", tier: 4, concept: "fr", p: "doc-fr", hl: [6, 9],
      ask: "Where does the Commission go beyond the words of section 3(b)(1)?",
      opts: [
        { t: "Adding cybersecurity to risk", ok: true, why: "The preamble and proposed text add cybersecurity to categories of risk.", at: [6, 9] },
        { t: "Setting a comment deadline date", why: "Every proposed rule sets one.", at: [5] },
        { t: "Placing the rule in title 16 CFR", why: "Placement is routine.", at: [2] },
        { t: "Naming itself as the agency", why: "That is a standard heading.", at: [3] },
      ],
    },
    {
      id: "m16.d15", tier: 3, concept: "code", p: "doc-usc", hl: [2],
      ask: "Why does the Code say “after December 2, 2026” instead of “after the date of enactment of this Act”?",
      opts: [
        { t: "Editors put in the actual date", ok: true, why: "The Code replaces relative dates with actual ones.", at: [2, 7] },
        { t: "Congress amended the date later", why: "The later amendment changed the period, not the date.", at: [10] },
        { t: "The bill used that date", why: "The bill said date of enactment." },
        { t: "It is the date the rule took effect", why: "It is the enactment date in the source credit.", at: [7] },
      ],
    },
    {
      id: "m16.d16", tier: 3, concept: "code", p: "doc-usc", hl: [7],
      ask: "How many laws does the source credit list for this section?",
      opts: [
        { t: "Two", ok: true, why: "It lists Pub. L. 119–999 and Pub. L. 120–5.", at: [7] },
        { t: "One", why: "A second law amended it.", at: [7] },
        { t: "Three", why: "Only two laws are listed." },
        { t: "None", why: "The parenthetical lists them.", at: [7] },
      ],
    },
    {
      id: "m16.d17", tier: 4, concept: "code", p: "doc-usc", hl: [9],
      ask: "Section 9901 uses “this Act.” Which Act does that mean?",
      opts: [
        { t: "The Model Evaluation Transparency Act", ok: true, why: "The codification note says it was enacted as part of that Act.", at: [9] },
        { t: "The Federal Trade Commission Act", why: "The note says it is not part of that Act.", at: [9] },
        { t: "Title 15 as a whole", why: "A Code title is not an Act." },
        { t: "Pub. L. 120–5", why: "That law only amended the section.", at: [10] },
      ],
    },
    {
      id: "m16.d18", tier: 3, concept: "code", p: "doc-usc", hl: [10],
      ask: "What did Pub. L. 120–5 change?",
      opts: [
        { t: "The deadline: 1 year to 18 months", ok: true, why: "The amendment note says so.", at: [10, 2] },
        { t: "The numbering of paragraph (1)", why: "The numbering error is still there.", at: [5] },
        { t: "The enactment date", why: "Enactment dates do not change." },
        { t: "The contents list", why: "The note mentions only subsection (a).", at: [10] },
      ],
    },
    {
      id: "m16.g1", tier: 5, concept: "summaries", p: "doc-compare", hl: [2, 12],
      ask: "A reporter quotes the one-pager: the bill “takes effect the day the President signs it.” How wrong is that for developers?",
      opts: [
        { t: "Their duty starts one year after enactment", ok: true, why: "Subsection (a) gives developers a year.", at: [2] },
        { t: "It is right; bills take effect on signing", why: "A bill can set a later start, and this one does." },
        { t: "Their duty starts when rules issue", why: "The text ties it to enactment, not rules." },
        { t: "Their duty starts after funds arrive", why: "The duty does not depend on funding." },
      ],
    },
    {
      id: "m16.g2", tier: 5, concept: "summaries", p: "doc-compare", hl: [11, 12, 13, 14, 15],
      ask: "How many of the five one-pager bullets accurately describe the bill?",
      opts: [
        { t: "One", ok: true, why: "Only the trade secret bullet matches.", at: [15] },
        { t: "Two", why: "Check the effective date and the money bullets: both are wrong." },
        { t: "Three", why: "Four bullets misstate the text." },
        { t: "All five", why: "Four bullets misstate the text." },
      ],
    },
    {
      id: "m16.g3", tier: 4, concept: "report", p: "doc-report", hl: [6, 8],
      ask: "Which line in the report would a court most likely treat as legislative history and not as law?",
      opts: [
        { t: "The 3(d) expectation", ok: true, why: "Expectation language explains intent; only the text is law.", at: [6] },
        { t: "The CBO adoption statement", why: "That is about cost, not meaning.", at: [8] },
        { t: "The vote tally", why: "The tally is a fact, not interpretation.", at: [4] },
        { t: "The changes-in-law statement", why: "That describes the bill’s effect on statutes.", at: [10] },
      ],
    },
    {
      id: "m16.g4", tier: 5, concept: "cbo", p: "doc-cbo", hl: [3, 4],
      ask: "A member says the bill “adds $24 million to the deficit automatically.” What does CBO’s estimate show?",
      opts: [
        { t: "Costs need appropriations first", ok: true, why: "The spending is discretionary and subject to appropriation.", at: [3, 4] },
        { t: "The member is right", why: "No direct spending occurs without appropriations.", at: [4] },
        { t: "The bill saves money", why: "CBO estimates costs, not savings." },
        { t: "The mandate adds $24 million", why: "The mandate falls below the threshold.", at: [5] },
      ],
    },
    {
      id: "m16.g5", tier: 4, concept: "sap", p: "doc-sap", hl: [4, 6],
      ask: "The House amends section 3(a) to give developers 3 years. What might change in the Administration’s position?",
      opts: [
        { t: "Its main objection could be met", ok: true, why: "The deadline was its stated objection, though the SAP promises nothing.", at: [4] },
        { t: "Nothing; it opposes the whole bill", why: "It supports the goal and objects to specifics.", at: [3] },
        { t: "It would now strongly oppose the bill", why: "The change answers its objection." },
        { t: "The veto threat would become certain", why: "The change addresses its concern." },
      ],
    },
    {
      id: "m16.g6", tier: 5, concept: "fr", p: "doc-fr", hl: [6, 9],
      ask: "A final rule adopts § 990.3(a) as proposed. Which statement is accurate?",
      opts: [
        { t: "Only the rule text binds", ok: true, why: "Final regulatory text binds; the preamble gives reasons.", at: [6, 9] },
        { t: "The preamble now binds too", why: "Preambles explain; they do not bind." },
        { t: "The rule amends section 3(b)(1)", why: "A rule cannot amend the statute." },
        { t: "Only comments filed by June 1 bind", why: "Comments do not bind anyone.", at: [5] },
      ],
    },
    {
      id: "m16.g7", tier: 5, concept: "code", p: "doc-usc", hl: [2, 7],
      ask: "Title 15 is not positive law. The Code text and the Statutes at Large differ. Which controls?",
      opts: [
        { t: "The Statutes at Large", ok: true, why: "For non-positive-law titles, the Code is only evidence of the law.", at: [7] },
        { t: "The Code", why: "That holds only for titles enacted as positive law." },
        { t: "Whichever is newer", why: "Age does not decide it." },
        { t: "The agency’s regulation", why: "A regulation cannot settle the text of a statute." },
      ],
    },
    {
      id: "m16.g8", tier: 4, concept: "code", p: "doc-usc", hl: [9],
      ask: "Why does the codification note matter when reading “this chapter” and “this Act”?",
      opts: [
        { t: "They point to different laws", ok: true, why: "The chapter is the FTC Act; the section came from a different Act.", at: [9] },
        { t: "They mean the same thing", why: "The note shows the section is not part of the chapter’s Act." },
        { t: "The section was repealed", why: "Nothing says it was repealed." },
        { t: "It changes the enactment date", why: "The note is about origin, not dates." },
      ],
    },
    {
      id: "m16.g9", tier: 5, concept: "report", p: "doc-report", hl: [4],
      ask: "A lobbyist says the bill “passed committee unanimously.” What does the report show?",
      opts: [
        { t: "It was reported 30–22", ok: true, why: "The record vote was 30 yeas and 22 nays.", at: [4] },
        { t: "It passed by voice vote", why: "The report records a record vote.", at: [4] },
        { t: "It passed the full House", why: "The report covers committee action only." },
        { t: "The lobbyist is right", why: "Twenty-two members voted no.", at: [4] },
      ],
    },
    {
      id: "m16.g10", tier: 4, concept: "fr", p: "doc-fr", hl: [4, 5],
      ask: "Which document would you check to see whether § 990.3 became binding?",
      opts: [
        { t: "A later final rule", ok: true, why: "A final rule publishes binding text and an effective date.", at: [4] },
        { t: "The committee report on the bill", why: "Reports predate the rule." },
        { t: "The White House SAP", why: "SAPs address bills, not rules." },
        { t: "The CBO cost estimate", why: "CBO estimates bills, not rules." },
      ],
    },
  ],
}
