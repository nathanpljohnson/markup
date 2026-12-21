import type { Module } from '../types'

export const m14: Module = {
  id: "m14",
  num: 14,
  title: "Provisions that direct the executive branch",
  blurb: "Read the tools Congress uses to steer agencies: regulations, reports and briefings, outside studies, waivers, policies, and enforcement.",
  objectives: ["Read a rulemaking or regulation mandate", "Read report and briefing requirements", "Read outside study arrangements", "Read waivers, certifications, and delegation limits", "Read a mandate to set policy", "Read enforcement provisions"],
  concepts: [
    {
      id: 'rules',
      title: 'Read a rulemaking or regulation mandate',
      p: 'coi-cert',
      look: 'Find four things: which agency, which rule, by when, and what the rule must say.',
      stops: [
        {
          at: [3, 3], t: 'Amend the defense buying rules',
          says: 'The Secretary has 180 days to change the regulation. The new rule must make consulting firms certify something before they get a covered contract.',
        },
        {
          at: [4, 4], t: 'Way one: no contracts with them',
          says: 'The firm and its affiliates hold no consulting contracts with covered foreign entities.',
        },
        {
          at: [5, 5], t: 'Way two: a plan',
          says: '{or} means either is enough. The firm can have a conflict plan that can be audited.',
        },
        {
          at: [6, 6], t: 'The law’s own ban',
          says: 'This doesn’t wait for the wording of the rule. The Secretary {may not enter into} a covered contract with a firm that can’t certify.',
        },
      ],
      check: 'm14.c1',
    },
    {
      id: 'reports',
      title: 'Read report and briefing requirements',
      p: 'ndaa-ai-study',
      look: 'One study, three due dates. Match each to who owes it and who gets it.',
      stops: [
        {
          at: [2, 2], t: 'The study',
          says: 'The Secretary finishes it within a year.',
        },
        {
          at: [3, 6], t: 'What it must cover',
          says: '{shall include} sets the required contents.',
        },
        {
          at: [7, 7], t: 'A briefing at 180 days',
          says: 'From the Chief Digital and AI Officer, to the congressional defense committees. A briefing is given in person. A report is written.',
        },
        {
          at: [8, 9], t: 'The final report',
          says: 'From the Secretary, within a year, to the same committees.',
        },
        {
          at: [10, 10], t: 'Public, with a secret part allowed',
          says: 'The report must be unclassified. Only an annex can be classified.',
        },
      ],
      check: 'm14.c2',
    },
    {
      id: 'reviews',
      title: 'Read outside study arrangements',
      p: 'nas-talent',
      look: 'Congress wants an answer from outside the government. See how it asks.',
      stops: [
        {
          at: [3, 3], t: '“Shall seek to”',
          says: 'The Secretary has to try. The National Academies aren’t bound to say yes.',
          change: '“Shall enter into an agreement” would order something the Secretary can’t control.',
        },
        {
          at: [4, 4], t: 'Sixty days to try',
          says: 'The deadline is on the effort, not on the study.',
        },
        {
          at: [6, 6], t: 'Who does the work',
          says: 'The Academies compare the two countries’ efforts and recommend steps to the Secretary and other agencies. Congress also uses GAO and inspectors general for questions like this.',
        },
        {
          at: [7, 9], t: 'What it must include',
          says: 'Lists of the programs, then who each one targets.',
        },
      ],
      check: 'm14.c3',
    },
    {
      id: 'waivers',
      title: 'Read waivers, certifications, and delegation limits',
      p: 'coi-waiver',
      look: 'Two ways out of a rule. One needs notice before, the other after.',
      stops: [
        {
          at: [2, 2], t: 'The rule',
          says: 'At least 24 aircraft get upgraded, {Except as provided in subsection (b)}.',
        },
        {
          at: [3, 3], t: 'Certify first',
          says: 'The Secretary can go below 24 by certifying to Congress that it’s in the interest of national security.',
        },
        {
          at: [7, 7], t: 'Waive case by case',
          says: 'A different law and a different way out. The Secretary can’t hand this decision to anyone who isn’t {Presidentially appointed and confirmed by the Senate}.',
          why: 'Limits on delegation keep the decision with people Congress can hold to account.',
        },
        {
          at: [8, 8], t: 'Tell Congress after',
          says: 'Written notice within 30 days of the waiver.',
        },
        {
          at: [9, 13], t: 'What the notice says',
          says: 'Why, who, how many bidders, and how much.',
        },
      ],
      check: 'm14.c4',
    },
    {
      id: 'policies',
      title: 'Read a mandate to set policy',
      p: 'dni-ai-policies',
      look: 'Find who writes the policy, who they talk to first, and when the clock starts.',
      stops: [
        {
          at: [2, 4], t: 'Making room in an older law',
          says: 'The bill edits a 2023 intelligence law and moves old (b) to (c).',
        },
        {
          at: [7, 7], t: 'The DNI decides',
          says: 'The Director consults intelligence agencies, OMB, and others. Consulting is a step in the process. None of them can veto the policy.',
          change: '“With the concurrence of the Director of the Office of Management and Budget” would give OMB a veto.',
        },
        {
          at: [8, 9], t: 'What the policies must do',
          says: 'The list starts with shared vocabulary.',
        },
        {
          at: [10, 11], t: 'Examples, not limits',
          says: '{such as by} shows some ways to do it. The deadline back in (1) runs from the enactment of the intelligence law for 2024, which is named there.',
        },
      ],
      check: 'm14.c5',
    },
    {
      id: 'enforce',
      title: 'Read enforcement provisions',
      p: 'enforce-practice',
      look: 'Who can go to court over a violation?',
      stops: [
        {
          at: [3, 3], t: 'The FTC, with penalties',
          says: 'Treating a violation as breaking an FTC rule brings the FTC’s remedies for rule violations, including civil penalties the first time.',
        },
        {
          at: [4, 4], t: 'The full toolkit',
          says: 'All of the FTC Act’s powers and procedures come along.',
        },
        {
          at: [5, 5], t: 'State attorneys general',
          says: 'They can sue in federal court for their residents.',
        },
        {
          at: [6, 6], t: 'Rules within a year',
          says: '{section 553 of title 5} means public notice and comment.',
        },
        {
          at: [7, 7], t: 'Not you',
          says: 'No private lawsuits.',
          why: 'Private parties can sue only if a law lets them. Many bills say this outright so no court has to guess.',
        },
      ],
      check: 'm14.c6',
    },
  ],
  drill: ["m14.d1", "m14.d2", "m14.d3", "m14.d4", "m14.d5", "m14.d6", "m14.d7", "m14.d8", "m14.d9", "m14.d10", "m14.d11", "m14.d12", "m14.d13", "m14.d14", "m14.d15", "m14.d16", "m14.d17", "m14.d18"],
  gauntlet: ["m14.g1", "m14.g2", "m14.g3", "m14.g4", "m14.g5", "m14.g6", "m14.g7", "m14.g8", "m14.g9", "m14.g10"],
  questions: [
    {
      id: "m14.c1", tier: 3, concept: "rules", p: "coi-cert", hl: [3, 6],
      ask: "A consulting firm holds a contract with a covered foreign entity and has no mitigation plan. What follows?",
      opts: [
        { t: "It cannot certify, so it gets no covered contract", ok: true, why: "It meets neither (A) nor (B), and paragraph (2) bars the contract.", at: [4, 5, 6] },
        { t: "It may certify under (A) if the contract is small", why: "Subparagraph (A) has no size exception.", at: [4] },
        { t: "It may still receive the contract with a notice", why: "Paragraph (2) is a flat bar for firms that cannot certify.", at: [6] },
        { t: "Nothing until the firm’s next contract renewal", why: "The bar applies before entering into a covered contract.", at: [3] },
      ],
    },
    {
      id: "m14.c2", tier: 3, concept: "reports", p: "ndaa-ai-study", hl: [7, 9],
      ask: "Who must brief the committees at 180 days, and who submits the final report?",
      opts: [
        { t: "The CDAO briefs; the Secretary reports", ok: true, why: "Subsection (c) names the CDAO, and (d)(1) names the Secretary.", at: [7, 9] },
        { t: "The Secretary does both", why: "The briefing belongs to the CDAO.", at: [7] },
        { t: "The CDAO does both", why: "The final report belongs to the Secretary.", at: [9] },
        { t: "The committees brief the Secretary", why: "The duties run to the committees, not from them." },
      ],
    },
    {
      id: "m14.c3", tier: 3, concept: "reviews", p: "nas-talent", hl: [3, 4],
      ask: "The National Academies decline to take on the analysis. Has the Secretary violated subsection (a)?",
      opts: [
        { t: "Not if the Secretary tried in time", ok: true, why: "Shall seek to imposes a duty to try, within 60 days, not to succeed.", at: [3, 4] },
        { t: "Yes; the agreement is mandatory", why: "The text says shall seek to, not shall enter into.", at: [3] },
        { t: "Yes, unless GAO does the study", why: "Section 283 makes no provision for GAO." },
        { t: "No, because subsection (a) is advisory", why: "It is a duty to try, not advice.", at: [3] },
      ],
    },
    {
      id: "m14.c4", tier: 3, concept: "waivers", p: "coi-waiver", hl: [3],
      ask: "The Secretary decides to upgrade 20 V-22 aircraft instead of 24. What must happen first?",
      opts: [
        { t: "A certification to the defense committees", ok: true, why: "Subsection (b) allows the reduction if the Secretary certifies it serves national security.", at: [3] },
        { t: "A notice within 30 days after the decision", why: "That notice belongs to the section 812 waiver.", at: [8] },
        { t: "Approval by the defense committees", why: "Section 125 requires a certification, not approval." },
        { t: "Nothing, since 24 is only a target", why: "Shall upgrade not fewer than 24 is a mandate.", at: [2] },
      ],
    },
    {
      id: "m14.c5", tier: 3, concept: "policies", p: "dni-ai-policies", hl: [7],
      ask: "The DNI consults OMB, which objects to a policy. May the DNI still establish it?",
      opts: [
        { t: "Yes; consulting is not a veto", ok: true, why: "In consultation with requires consulting, not agreement.", at: [7] },
        { t: "No; OMB must agree to each policy", why: "Consultation is not concurrence." },
        { t: "No; only the President may decide", why: "The text gives the duty to the DNI.", at: [7] },
        { t: "Only after the deadline passes", why: "Nothing makes the objection a delay." },
      ],
    },
    {
      id: "m14.c6", tier: 3, concept: "enforce", p: "enforce-practice", hl: [7],
      ask: "A consumer harmed by a section 4 violation sues the company under this Act. What result?",
      opts: [
        { t: "It fails; there is no private right", ok: true, why: "Subsection (d) says nothing in the Act creates a private right of action.", at: [7] },
        { t: "The suit proceeds under subsection (b)", why: "Subsection (b) is for state attorneys general.", at: [5] },
        { t: "The suit proceeds through the FTC", why: "The FTC enforces; it does not carry private suits.", at: [3, 4] },
        { t: "The suit proceeds once rules issue", why: "Rules do not create a private right the Act denies." },
      ],
    },
    {
      id: "m14.d1", tier: 2, concept: "rules", p: "coi-cert", hl: [3],
      ask: "What instrument must the Secretary change under paragraph (1)?",
      opts: [
        { t: "The defense supplement to the FAR", ok: true, why: "The text names the Department of Defense Supplement to the Federal Acquisition Regulation.", at: [3] },
        { t: "Title 10 of the United States Code", why: "The statute is not amending title 10 here." },
        { t: "Each covered contract’s terms", why: "The duty is to amend the regulation." },
        { t: "The industry classification codes", why: "The codes only define who is covered.", at: [3] },
      ],
    },
    {
      id: "m14.d2", tier: 3, concept: "rules", p: "coi-cert", hl: [4, 5],
      ask: "Must a firm satisfy both (A) and (B) to certify?",
      opts: [
        { t: "No; either one is enough", ok: true, why: "The two are joined by or.", at: [4, 5] },
        { t: "Yes; the two are joined by and", why: "The connector at the end of (A) is or.", at: [4] },
        { t: "Only (B) for firms with foreign clients", why: "A firm with covered foreign clients must use (B), but the test is still either-or." },
        { t: "Only (A); (B) is guidance", why: "Subparagraph (B) is an alternative way to certify." },
      ],
    },
    {
      id: "m14.d3", tier: 3, concept: "rules", p: "coi-cert", hl: [3],
      ask: "When does the certification requirement first apply to firms?",
      opts: [
        { t: "After the regulation amendment takes effect", ok: true, why: "Firms certify after the effective date of such amendment.", at: [3] },
        { t: "On the date of enactment", why: "The requirement runs through the amended regulation." },
        { t: "180 days after enactment, automatically", why: "180 days is the Secretary’s deadline to amend, not the start for firms.", at: [3] },
        { t: "At each contract’s renewal date", why: "The trigger is before entering into a covered contract." },
      ],
    },
    {
      id: "m14.d4", tier: 3, concept: "rules", p: "coi-cert", hl: [3],
      ask: "Whom does the 180-day deadline in paragraph (1) bind?",
      opts: [
        { t: "The Secretary, to amend the regulation", ok: true, why: "The Secretary shall amend the supplement within 180 days.", at: [3] },
        { t: "Consulting firms, to certify", why: "Firms certify later, under the amended rule.", at: [3] },
        { t: "Contracting officers, to award", why: "Contracting officers are not named in paragraph (1)." },
        { t: "Foreign entities, to disclose clients", why: "Covered foreign entities have no duty here." },
      ],
    },
    {
      id: "m14.d5", tier: 2, concept: "reports", p: "ndaa-ai-study", hl: [10],
      ask: "May the whole final report be classified?",
      opts: [
        { t: "No; only an annex may be classified", ok: true, why: "The report must be unclassified, but may include a classified annex.", at: [10] },
        { t: "Yes, if the Secretary so decides", why: "The form rule requires an unclassified report." },
        { t: "Yes, since it concerns military systems", why: "The text sets the form regardless of subject." },
        { t: "No; nothing in it may be classified", why: "The annex may be classified.", at: [10] },
      ],
    },
    {
      id: "m14.d6", tier: 3, concept: "reports", p: "ndaa-ai-study", hl: [2, 9],
      ask: "How do the deadlines for completing the study and submitting the final report compare?",
      opts: [
        { t: "Both fall one year after enactment", ok: true, why: "Subsections (a) and (d)(1) both use one year after enactment.", at: [2, 9] },
        { t: "The report is due 180 days after the study", why: "180 days is the interim briefing deadline.", at: [7] },
        { t: "The study is due in 180 days, the report in a year", why: "The study is due in one year.", at: [2] },
        { t: "The report has no deadline", why: "Subsection (d)(1) sets one year.", at: [9] },
      ],
    },
    {
      id: "m14.d7", tier: 3, concept: "reports", p: "ndaa-ai-study", hl: [3, 4, 6],
      ask: "The final report covers explainability research but omits research gaps. What does subsection (b) say?",
      opts: [
        { t: "It falls short; gaps are required", ok: true, why: "The study shall include the listed elements, including paragraph (5).", at: [3, 6] },
        { t: "It is complete; elements are examples", why: "Shall include the following makes them required." },
        { t: "It is complete if the annex covers gaps", why: "The annex is about classification, not missing content." },
        { t: "It needs only the CDAO’s approval", why: "Approval is not part of the text." },
      ],
    },
    {
      id: "m14.d8", tier: 3, concept: "reports", p: "ndaa-ai-study", hl: [11],
      ask: "Where does the definition in subsection (e) apply?",
      opts: [
        { t: "In section 1545 only", ok: true, why: "In this section limits the definition to section 1545.", at: [11] },
        { t: "Throughout the NDAA", why: "In this section is narrower than this Act." },
        { t: "Throughout title 10", why: "Section 1545 does not amend title 10." },
        { t: "In the final report only", why: "It applies to the whole section." },
      ],
    },
    {
      id: "m14.d9", tier: 3, concept: "reviews", p: "nas-talent", hl: [6],
      ask: "Who receives the National Academies’ recommendations?",
      opts: [
        { t: "The Secretary and other agency heads", ok: true, why: "Recommendations go to the Secretary and the heads of other Federal agencies as appropriate.", at: [6] },
        { t: "Only the congressional defense committees", why: "The excerpt names executive officials." },
        { t: "Only the President", why: "The President is not named." },
        { t: "The Government Accountability Office", why: "GAO is not involved in section 283." },
      ],
    },
    {
      id: "m14.d10", tier: 3, concept: "reviews", p: "nas-talent", hl: [8],
      ask: "What must the analysis list for China, and what for the United States?",
      opts: [
        { t: "Talent programs; incentive programs", ok: true, why: "Subparagraph (A) asks for both lists.", at: [8] },
        { t: "Only China’s talent programs, not U.S. ones", why: "It also asks for the U.S. incentive programs.", at: [8] },
        { t: "Researchers recruited by name", why: "It asks for programs, not individuals." },
        { t: "The budget of each program", why: "Budgets are not among the listed elements shown." },
      ],
    },
    {
      id: "m14.d11", tier: 4, concept: "waivers", p: "coi-waiver", hl: [7],
      ask: "May the Secretary delegate the waiver power to a Deputy Assistant Secretary who is not Senate-confirmed?",
      opts: [
        { t: "No; it must stay Senate-confirmed", ok: true, why: "Delegation is barred to anyone not Presidentially appointed and Senate-confirmed.", at: [7] },
        { t: "Yes; any delegation is allowed", why: "The second sentence limits delegation.", at: [7] },
        { t: "Yes, if the committees are told of it", why: "Notice does not cure a barred delegation." },
        { t: "No; it may not be delegated at all", why: "Delegation to a Senate-confirmed official is allowed.", at: [7] },
      ],
    },
    {
      id: "m14.d12", tier: 3, concept: "waivers", p: "coi-waiver", hl: [8],
      ask: "When must the waiver notice reach the committees?",
      opts: [
        { t: "Within 30 days after issuing the waiver", ok: true, why: "The notice comes after the fact.", at: [8] },
        { t: "30 days before issuing the waiver", why: "Nothing requires notice in advance." },
        { t: "Only when the committees request it", why: "Notice is required for each waiver." },
        { t: "Within 180 days, with the annual report", why: "The deadline is 30 days.", at: [8] },
      ],
    },
    {
      id: "m14.d13", tier: 3, concept: "waivers", p: "coi-waiver", hl: [7],
      ask: "May the Secretary issue one waiver covering all future contracts with a consulting firm?",
      opts: [
        { t: "No; waivers are case by case, per contract", ok: true, why: "On a case-by-case basis for the award of a covered contract.", at: [7] },
        { t: "Yes, for national security reasons", why: "The case-by-case limit still applies." },
        { t: "Yes, after committee approval", why: "The section provides no blanket waiver." },
        { t: "No; the firm must reapply each year", why: "The text ties waivers to contracts, not years." },
      ],
    },
    {
      id: "m14.d14", tier: 4, concept: "policies", p: "dni-ai-policies", hl: [7],
      ask: "From which enactment does the DNI’s one-year deadline run?",
      opts: [
        { t: "The Intelligence Authorization Act for 2024", ok: true, why: "The text names that Act as the anchor.", at: [7] },
        { t: "The Intelligence Authorization Act for 2023", why: "That Act is the one being amended.", at: [2] },
        { t: "The date the DNI takes office", why: "The deadline runs from an enactment." },
        { t: "The date the policies are drafted", why: "The deadline runs from an enactment." },
      ],
    },
    {
      id: "m14.d15", tier: 3, concept: "policies", p: "dni-ai-policies", hl: [10, 11],
      ask: "Must the performance guidelines use only the methods listed in clauses (i) through (iv)?",
      opts: [
        { t: "No; such as by gives examples", ok: true, why: "Such as by signals illustrations, not a closed list.", at: [10] },
        { t: "Yes; the list is exhaustive", why: "Such as by does not close the list." },
        { t: "Yes, unless OMB consents otherwise", why: "OMB has a consultation role only." },
        { t: "No; the clauses are optional", why: "They are examples, not optional duties." },
      ],
    },
    {
      id: "m14.d16", tier: 3, concept: "enforce", p: "enforce-practice", hl: [6],
      ask: "What procedure must the FTC follow for the regulations in subsection (c)?",
      opts: [
        { t: "Notice and comment (section 553)", ok: true, why: "The text names 5 U.S.C. 553.", at: [6] },
        { t: "The longer section 18 process", why: "Subsection (c) names section 553 instead." },
        { t: "None; the rules issue at once on enactment", why: "Section 553 requires notice and comment." },
        { t: "Approval by Congress", why: "No congressional approval is required." },
      ],
    },
    {
      id: "m14.d17", tier: 4, concept: "enforce", p: "enforce-practice", hl: [3],
      ask: "Why does the bill treat a violation as breaking a rule under section 18(a)(1)(B)?",
      opts: [
        { t: "Penalties for a first violation", ok: true, why: "Rule violations carry civil penalties without a prior order.", at: [3] },
        { t: "Consumer suits for damages", why: "Subsection (d) bars private suits.", at: [7] },
        { t: "Court-only enforcement", why: "The FTC enforces with its usual powers.", at: [4] },
        { t: "Criminal prosecution", why: "Nothing makes violations criminal." },
      ],
    },
    {
      id: "m14.d18", tier: 3, concept: "enforce", p: "enforce-practice", hl: [5],
      ask: "Where may a state attorney general bring a civil action under subsection (b)?",
      opts: [
        { t: "In a United States district court", ok: true, why: "The text names an appropriate district court of the United States.", at: [5] },
        { t: "In the State’s own courts", why: "The text names Federal court." },
        { t: "Before the FTC", why: "The FTC is not a court." },
        { t: "In the Court of Federal Claims", why: "That court is not named." },
      ],
    },
    {
      id: "m14.g1", tier: 5, concept: "rules", p: "coi-cert", hl: [3, 4, 5, 6],
      ask: "A firm with a 5416 code holds no contract with a covered foreign entity and has no mitigation plan. Can it receive a covered contract?",
      opts: [
        { t: "Yes; it can certify under (A)", ok: true, why: "Subparagraph (A) is satisfied, so no plan is needed.", at: [4] },
        { t: "No; it also needs a mitigation plan", why: "The alternatives are joined by or.", at: [4, 5] },
        { t: "No; 5416 firms are barred outright", why: "The code triggers the certification, not a bar.", at: [3] },
        { t: "Only with a waiver from the Secretary", why: "A waiver is needed only when a firm cannot certify." },
      ],
    },
    {
      id: "m14.g2", tier: 5, concept: "reports", p: "ndaa-ai-study", hl: [7, 9, 10],
      ask: "A staffer says the Secretary must provide an unclassified briefing at 180 days and a report at one year. What is wrong?",
      opts: [
        { t: "The CDAO gives the briefing", ok: true, why: "Subsection (c) names the CDAO. The form rule applies to the report.", at: [7, 10] },
        { t: "The report is due at 180 days", why: "The report is due at one year.", at: [9] },
        { t: "The briefing must be classified instead", why: "Nothing sets the briefing’s classification." },
        { t: "There is no interim briefing at all", why: "Subsection (c) requires one.", at: [7] },
      ],
    },
    {
      id: "m14.g3", tier: 4, concept: "reviews", p: "nas-talent", hl: [3, 6],
      ask: "If the Academies decline, what does section 283(a)–(b) let the Secretary do instead?",
      opts: [
        { t: "Nothing; it names no substitute", ok: true, why: "The excerpt names no substitute, so the duty is to seek the agreement.", at: [3, 6] },
        { t: "Hire a private contractor instead", why: "Nothing shown authorizes a substitute." },
        { t: "Ask GAO to perform the analysis", why: "GAO is not mentioned." },
        { t: "Do the study within the Department", why: "Nothing shown says so." },
      ],
    },
    {
      id: "m14.g4", tier: 5, concept: "waivers", p: "coi-waiver", hl: [9, 10, 11, 12, 13],
      ask: "A waiver notice gives the justification, the foreign entity, and the contract value. What is missing?",
      opts: [
        { t: "Both bidder counts", ok: true, why: "Subparagraphs (C) and (D) require bidder numbers.", at: [11, 12] },
        { t: "Nothing; it is complete", why: "Two required elements are missing." },
        { t: "Only the number of bidders granted the waiver", why: "Bidders who did not request one are also required.", at: [12] },
        { t: "A certification of national security", why: "That belongs to section 125, not the waiver notice.", at: [3] },
      ],
    },
    {
      id: "m14.g5", tier: 5, concept: "waivers", p: "coi-waiver", hl: [2, 3, 7, 8],
      ask: "How do the two sections differ in when Congress hears from the Secretary?",
      opts: [
        { t: "Section 125 before; section 812 after", ok: true, why: "The reduction needs a prior certification; the waiver needs notice within 30 days after.", at: [3, 8] },
        { t: "Both require notice after the fact", why: "Section 125 requires certification before reducing.", at: [3] },
        { t: "Both require approval before", why: "Neither requires approval." },
        { t: "Section 812 before; section 125 after", why: "That reverses them." },
      ],
    },
    {
      id: "m14.g6", tier: 4, concept: "policies", p: "dni-ai-policies", hl: [3, 4, 5, 6],
      ask: "After section 7513, which letter does the old subsection (b) of section 6702 carry?",
      opts: [
        { t: "(c)", ok: true, why: "Paragraph (2) redesignates (b) as (c).", at: [4] },
        { t: "(b)", why: "A new (b) is inserted in its place.", at: [5, 6] },
        { t: "(d)", why: "It moves one letter, to (c)." },
        { t: "It is repealed", why: "It is redesignated, not repealed." },
      ],
    },
    {
      id: "m14.g7", tier: 5, concept: "policies", p: "dni-ai-policies", hl: [3],
      ask: "Why does paragraph (1) change a reference from “subsection (b)” to “subsection (c)”?",
      opts: [
        { t: "To follow the old (b), now (c)", ok: true, why: "The cross-reference follows the moved text.", at: [3, 4] },
        { t: "To point to the new policies", why: "The new policies are at (b).", at: [6] },
        { t: "To repeal the old subsection (b) outright", why: "Striking a reference repeals nothing." },
        { t: "To add a new deadline", why: "No deadline changes in paragraph (1)." },
      ],
    },
    {
      id: "m14.g8", tier: 5, concept: "enforce", p: "enforce-practice", hl: [3, 5, 7],
      ask: "Who may sue a company for violating section 4?",
      opts: [
        { t: "The FTC and state attorneys general", ok: true, why: "Subsections (a) and (b) give them the power; (d) excludes private parties.", at: [3, 5, 7] },
        { t: "The FTC only", why: "State attorneys general may also sue.", at: [5] },
        { t: "Anyone harmed by the violation", why: "Subsection (d) bars private suits.", at: [7] },
        { t: "State attorneys general only", why: "The FTC enforces too.", at: [3] },
      ],
    },
    {
      id: "m14.g9", tier: 4, concept: "enforce", p: "enforce-practice", hl: [4],
      ask: "What powers does the FTC have under paragraph (a)(2)?",
      opts: [
        { t: "Its FTC Act powers, as if incorporated", ok: true, why: "The Commission enforces as though the FTC Act were part of this Act.", at: [4] },
        { t: "Only those listed in section 6", why: "The paragraph incorporates the whole FTC Act." },
        { t: "Criminal powers", why: "Nothing grants criminal powers." },
        { t: "Powers over state attorneys general", why: "Nothing gives it authority over states." },
      ],
    },
    {
      id: "m14.g10", tier: 5, concept: "rules", p: "coi-cert", hl: [5],
      ask: "A firm certifies under (B), but no oversight entity can audit its plan. Is the certification valid?",
      opts: [
        { t: "No; the plan must be auditable", ok: true, why: "Subparagraph (B) requires a plan auditable by a contract oversight entity.", at: [5] },
        { t: "Yes; having a plan is enough", why: "The plan must also be auditable." },
        { t: "Yes, if the firm has no foreign clients", why: "Then it would certify under (A) instead.", at: [4] },
        { t: "Yes, with a waiver notice", why: "A waiver is a different route." },
      ],
    },
  ],
}
