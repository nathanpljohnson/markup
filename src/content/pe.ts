import type { Module } from '../types'

export const pe: Module = {
  id: 'pe',
  num: 4,
  title: 'Oversight and the executive branch',
  blurb: 'Read an oversight letter, the Congressional Review Act, a proposed rule and a veto threat, and know which tool reaches which part of the executive branch.',
  objectives: ["Read an oversight request", "Know what GAO and IGs do", "Read the CRA’s submission rule", "Read the CRA’s disapproval path", "Read a proposed rule", "Read a Statement of Administration Policy"],
  concepts: [
    {
      id: "letter", title: "Read an oversight request", p: "oversight-letter", hl: [3, 4, 5],
      body: [
        "A committee letter asks an agency for documents, briefings, or testimony by a deadline. It rests on the committee’s jurisdiction under House Rules X and XI.",
        "A letter is a request. A subpoena compels, and refusing one can lead to contempt. Many committees let the chair issue subpoenas.",
      ],
      notes: [
        { at: 3, t: "Authority and deadline" },
        { at: 4, t: "Documents since 2026" },
        { at: 5, t: "A staff briefing" },
        { at: 7, t: "Signed by the chair" },
      ],
      check: 'pe.c1',
    },
    {
      id: "gaoig", title: "Know what GAO and IGs do",
      body: [
        "GAO is a legislative branch agency, led by the Comptroller General. It audits and evaluates programs at the request of committees and Members, or as a statute directs.",
        "Inspectors General sit inside agencies and report to both the agency head and Congress, including in semiannual reports. They investigate waste, fraud, and abuse.",
      ],
      check: 'pe.c2',
    },
    {
      id: "submit", title: "Read the CRA’s submission rule", p: "cra-801", hl: [2, 4, 7, 8],
      body: [
        "Before any rule can take effect, the agency must send a report to both Houses and to the Comptroller General.",
        "A major rule cannot take effect until 60 days after the later of Congress receiving the report or the rule’s publication.",
      ],
      notes: [
        { at: 2, t: "Report before effect" },
        { at: 4, t: "Says whether it is major" },
        { at: 7, t: "Major rules: the latest date" },
        { at: 8, t: "60 days from the later event" },
        { at: 11, t: "Or the rule’s own date" },
      ],
      check: 'pe.c3',
    },
    {
      id: "disapprove", title: "Read the CRA’s disapproval path", p: "cra-802", hl: [2, 4, 6],
      body: [
        "A disapproval resolution is a joint resolution, so it needs the President’s signature or a veto override. In the Senate it can be discharged by 30 Senators and debated for no more than 10 hours, so a majority can pass it.",
        "Once disapproved, the rule cannot be reissued in substantially the same form without a new law.",
      ],
      notes: [
        { at: 2, t: "60-day window to introduce" },
        { at: 4, t: "30 Senators can discharge" },
        { at: 6, t: "10 hours, no amendments" },
      ],
      check: 'pe.c4',
    },
    {
      id: "rulemaking", title: "Read a proposed rule", p: "doc-fr", hl: [4, 5, 6, 9],
      body: [
        "Agencies usually issue a notice of proposed rulemaking, take public comment, then publish a final rule. The proposed rule shows how the agency reads the statute.",
        "Under Executive Order 12866, OIRA in the Office of Management and Budget reviews significant rules before they are published.",
      ],
      notes: [
        { at: 4, t: "Proposed, not final" },
        { at: 5, t: "Comment deadline" },
        { at: 6, t: "The agency’s reading of the statute" },
        { at: 9, t: "Proposed rule text" },
      ],
      check: 'pe.c5',
    },
    {
      id: "sap", title: "Read a Statement of Administration Policy", p: "doc-sap", hl: [3, 4, 5, 6],
      body: [
        "OMB issues a SAP before floor action on major bills. It states the Administration’s position and often names the provisions it opposes.",
        "Watch the strength of the language. “Senior advisors would recommend” a veto is weaker than “the President would veto.”",
      ],
      notes: [
        { at: 3, t: "Supports the goal" },
        { at: 4, t: "Opposes the deadline" },
        { at: 5, t: "Strongly opposes an amendment" },
        { at: 6, t: "Advisors would recommend a veto" },
      ],
      check: 'pe.c6',
    },
  ],
  pretest: ["pe.d1", "pe.d4", "pe.d7", "pe.d10", "pe.d13"],
  drill: ["pe.d1", "pe.d2", "pe.d3", "pe.d4", "pe.d5", "pe.d6", "pe.d7", "pe.d8", "pe.d9", "pe.d10", "pe.d11", "pe.d12", "pe.d13", "pe.d14", "pe.d15", "pe.d16", "pe.d17", "pe.d18"],
  gauntlet: ["pe.g1", "pe.g2", "pe.g3", "pe.g4", "pe.g5", "pe.g6", "pe.g7", "pe.g8", "pe.g9", "pe.g10"],
  questions: [
    {
      id: "pe.c1", tier: 3, concept: "letter", p: "oversight-letter", hl: [3],
      ask: "NIST misses the letter’s deadline. Is it in contempt of Congress?",
      opts: [
        { t: "No; a letter is a request", ok: true, why: "Contempt follows a subpoena, not a letter.", at: [3] },
        { t: "Yes, automatically", why: "A letter compels nothing." },
        { t: "Yes, after 30 days", why: "No such rule." },
        { t: "Only if the chair signed it", why: "The chair signed it; it is still a request.", at: [7] },
      ],
    },
    {
      id: "pe.c2", tier: 3, concept: "gaoig",
      ask: "In which branch is GAO?",
      opts: [
        { t: "Legislative", ok: true, why: "GAO works for Congress." },
        { t: "Executive", why: "Inspectors General are in agencies." },
        { t: "Judicial", why: "GAO is not a court." },
        { t: "Independent of all three", why: "It is a legislative agency." },
      ],
    },
    {
      id: "pe.c3", tier: 3, concept: "submit", p: "cra-801", hl: [8, 9, 10],
      ask: "Congress gets a major rule’s report March 1; it is published March 10. When is the earliest it can take effect?",
      opts: [
        { t: "60 days after March 10", ok: true, why: "The later of the two dates, plus 60 days.", at: [8, 9, 10] },
        { t: "60 days after March 1", why: "The later date controls." },
        { t: "March 10", why: "Major rules wait 60 days." },
        { t: "30 days after March 10", why: "The wait is 60 days." },
      ],
    },
    {
      id: "pe.c4", tier: 3, concept: "disapprove", p: "cra-802", hl: [6],
      ask: "Can a Senator filibuster a CRA disapproval resolution?",
      opts: [
        { t: "No; debate is capped at 10 hours", ok: true, why: "Limited debate means a majority can pass it.", at: [6] },
        { t: "Yes; cloture is needed", why: "Debate is capped by statute." },
        { t: "Yes, after 10 hours", why: "Debate ends at 10 hours." },
        { t: "Only on the motion to proceed", why: "The motion is not debatable this way." },
      ],
    },
    {
      id: "pe.c5", tier: 3, concept: "rulemaking", p: "doc-fr", hl: [4, 9],
      ask: "Does § 990.3 bind developers today?",
      opts: [
        { t: "No; it is only proposed", ok: true, why: "A notice of proposed rulemaking is not final.", at: [4] },
        { t: "Yes; it says shall", why: "Shall in a proposed rule binds no one yet.", at: [9] },
        { t: "Yes, after comments close", why: "It needs a final rule first.", at: [5] },
        { t: "Only for Federal agencies", why: "It is not in force for anyone." },
      ],
    },
    {
      id: "pe.c6", tier: 3, concept: "sap", p: "doc-sap", hl: [6],
      ask: "How strong is the veto threat in this SAP?",
      opts: [
        { t: "Advisors would recommend one", ok: true, why: "Weaker than the President would veto.", at: [6] },
        { t: "The President will veto", why: "That is stronger language.", at: [6] },
        { t: "No veto threat", why: "One is stated.", at: [6] },
        { t: "A pocket veto", why: "A pocket veto is not a threat in a SAP." },
      ],
    },
    {
      id: "pe.d1", tier: 2, concept: "letter", p: "oversight-letter", hl: [3],
      ask: "When is NIST’s response due?",
      opts: [
        { t: "5:00 p.m., January 15, 2027", ok: true, why: "The letter sets it.", at: [3] },
        { t: "January 1, 2026", why: "That is the start of the documents period.", at: [4] },
        { t: "30 days after receipt", why: "A date is given." },
        { t: "No deadline", why: "One is given.", at: [3] },
      ],
    },
    {
      id: "pe.d2", tier: 3, concept: "letter", p: "oversight-letter", hl: [3],
      ask: "What authority does the letter cite?",
      opts: [
        { t: "House Rules X and XI", ok: true, why: "Jurisdiction and committee procedure.", at: [3] },
        { t: "The CRA", why: "Not cited." },
        { t: "The Inspector General Act", why: "Not cited." },
        { t: "An executive order", why: "Committees rest on House rules." },
      ],
    },
    {
      id: "pe.d3", tier: 3, concept: "letter",
      ask: "What can a committee use to compel documents?",
      opts: [
        { t: "A subpoena", ok: true, why: "Subpoenas compel." },
        { t: "A letter", why: "Letters request." },
        { t: "A hearing notice", why: "A notice compels nothing." },
        { t: "A SAP", why: "That is the Administration’s." },
      ],
    },
    {
      id: "pe.d4", tier: 3, concept: "gaoig",
      ask: "Who leads GAO?",
      opts: [
        { t: "The Comptroller General", ok: true, why: "The head of GAO." },
        { t: "The OMB Director", why: "OMB is executive." },
        { t: "The Speaker", why: "The Speaker leads the House." },
        { t: "An Inspector General", why: "IGs are in agencies." },
      ],
    },
    {
      id: "pe.d5", tier: 3, concept: "gaoig",
      ask: "To whom does an agency Inspector General report?",
      opts: [
        { t: "The agency head and Congress", ok: true, why: "IGs report to both." },
        { t: "Only the agency head", why: "Congress also receives reports." },
        { t: "Only GAO", why: "GAO is separate." },
        { t: "The courts", why: "Not the courts." },
      ],
    },
    {
      id: "pe.d6", tier: 4, concept: "gaoig",
      ask: "Your boss wants an outside audit of a Federal AI program. Whom do you ask?",
      opts: [
        { t: "GAO", ok: true, why: "GAO audits programs for Congress." },
        { t: "CBO", why: "CBO estimates costs." },
        { t: "CRS", why: "CRS gives research and analysis, not audits." },
        { t: "OIRA", why: "OIRA reviews rules." },
      ],
    },
    {
      id: "pe.d7", tier: 3, concept: "submit", p: "cra-801", hl: [2],
      ask: "To whom must an agency send its CRA report?",
      opts: [
        { t: "Both Houses and GAO", ok: true, why: "Each House and the Comptroller General.", at: [2] },
        { t: "Only the Senate", why: "Both Houses get it." },
        { t: "Only OIRA", why: "OIRA is not named." },
        { t: "The Federal Register", why: "Publication is separate." },
      ],
    },
    {
      id: "pe.d8", tier: 3, concept: "submit", p: "cra-801", hl: [4],
      ask: "Who first says whether a rule is major?",
      opts: [
        { t: "The agency, in its report", ok: true, why: "The report states whether it is a major rule.", at: [4] },
        { t: "The Comptroller General", why: "The agency states it." },
        { t: "The Senate", why: "The agency states it." },
        { t: "A court", why: "The agency states it." },
      ],
    },
    {
      id: "pe.d9", tier: 4, concept: "submit", p: "cra-801", hl: [7, 11],
      ask: "A major rule sets its own effective date 90 days after publication. When does it take effect?",
      opts: [
        { t: "On day 90", ok: true, why: "The latest of the dates controls.", at: [7, 11] },
        { t: "On day 60", why: "The rule’s own later date controls." },
        { t: "On publication", why: "Major rules wait." },
        { t: "When Congress votes", why: "No vote is needed." },
      ],
    },
    {
      id: "pe.d10", tier: 3, concept: "disapprove", p: "cra-802", hl: [2],
      ask: "What kind of measure disapproves a rule under the CRA?",
      opts: [
        { t: "A joint resolution", ok: true, why: "Section 802(a).", at: [2] },
        { t: "A simple resolution", why: "Those act for one chamber." },
        { t: "A concurrent resolution", why: "Those are not presented." },
        { t: "A letter", why: "Letters have no legal effect." },
      ],
    },
    {
      id: "pe.d11", tier: 3, concept: "disapprove", p: "cra-802", hl: [4],
      ask: "How many Senators can discharge a CRA resolution from committee?",
      opts: [
        { t: "30", ok: true, why: "A written petition of 30 Members.", at: [4] },
        { t: "60", why: "That is cloture." },
        { t: "51", why: "The statute says 30." },
        { t: "218", why: "That is the House discharge number." },
      ],
    },
    {
      id: "pe.d12", tier: 4, concept: "disapprove", p: "cra-802", hl: [6],
      ask: "May a Senator amend a CRA resolution on the floor?",
      opts: [
        { t: "No", ok: true, why: "An amendment is not in order.", at: [6] },
        { t: "Yes, if germane", why: "No amendments." },
        { t: "Yes, by consent", why: "The statute bars them." },
        { t: "Only to change the date", why: "No amendments." },
      ],
    },
    {
      id: "pe.d13", tier: 3, concept: "rulemaking", p: "doc-fr", hl: [5],
      ask: "When do comments close?",
      opts: [
        { t: "June 1, 2027", ok: true, why: "The DATES line.", at: [5] },
        { t: "When the rule is final", why: "Comments close first." },
        { t: "There is no deadline", why: "One is given.", at: [5] },
        { t: "60 days after publication", why: "A date is given." },
      ],
    },
    {
      id: "pe.d14", tier: 3, concept: "rulemaking",
      ask: "Which office reviews significant rules before publication?",
      opts: [
        { t: "OIRA", ok: true, why: "Under Executive Order 12866." },
        { t: "GAO", why: "GAO receives CRA reports." },
        { t: "CBO", why: "CBO scores bills." },
        { t: "The Parliamentarian", why: "Legislative only." },
      ],
    },
    {
      id: "pe.d15", tier: 4, concept: "rulemaking", p: "doc-fr", hl: [6],
      ask: "Why should a staffer read the supplementary information?",
      opts: [
        { t: "It shows how the agency reads the law", ok: true, why: "Here, “categories of risk.”", at: [6] },
        { t: "It is binding text", why: "The rule text is separate.", at: [9] },
        { t: "It sets the comment date", why: "That is the DATES line.", at: [5] },
        { t: "It names the agency head", why: "Not its purpose." },
      ],
    },
    {
      id: "pe.d16", tier: 3, concept: "sap",
      ask: "Who issues Statements of Administration Policy?",
      opts: [
        { t: "OMB", ok: true, why: "OMB issues them." },
        { t: "The Rules Committee", why: "Rules issues special rules." },
        { t: "GAO", why: "GAO is legislative." },
        { t: "CRS", why: "CRS is legislative." },
      ],
    },
    {
      id: "pe.d17", tier: 3, concept: "sap", p: "doc-sap", hl: [5],
      ask: "Which item draws the strongest objection?",
      opts: [
        { t: "Removing the 3(c) exception", ok: true, why: "It strongly opposes that amendment.", at: [5] },
        { t: "The 1-year deadline", why: "That is opposed, not strongly.", at: [4] },
        { t: "The transparency goal", why: "That is supported.", at: [3] },
        { t: "The short title", why: "Not addressed." },
      ],
    },
    {
      id: "pe.d18", tier: 3, concept: "sap", p: "doc-sap", hl: [3],
      ask: "Does the Administration oppose the bill’s goal?",
      opts: [
        { t: "No; it supports it", ok: true, why: "It supports greater transparency.", at: [3] },
        { t: "Yes, entirely", why: "It supports the goal." },
        { t: "It takes no position", why: "It states one." },
        { t: "Only in the Senate", why: "No chamber distinction." },
      ],
    },
    {
      id: "pe.g1", tier: 5, concept: "letter", p: "oversight-letter", hl: [3, 4],
      ask: "NIST ignores the letter. What is the committee’s next step to compel the documents?",
      opts: [
        { t: "Issue a subpoena", ok: true, why: "A subpoena compels; a letter does not." },
        { t: "Pass a CRA resolution", why: "That disapproves rules." },
        { t: "Ask OIRA", why: "OIRA reviews rules." },
        { t: "Cut NIST’s 302(b)", why: "Allocations are for subcommittees." },
      ],
    },
    {
      id: "pe.g2", tier: 5, concept: "disapprove", p: "cra-802", hl: [2, 4, 6],
      ask: "Why do CRA resolutions usually succeed only early in a new Administration?",
      opts: [
        { t: "The President must sign them", ok: true, why: "A joint resolution faces a veto from the President who issued the rule." },
        { t: "They need 60 Senate votes", why: "Debate is capped; a majority passes it." },
        { t: "Committees refuse them", why: "Thirty Senators can discharge." },
        { t: "They need a conference", why: "Not required." },
      ],
    },
    {
      id: "pe.g3", tier: 5, concept: "disapprove", p: "cra-801", hl: [13, 14],
      ask: "A rule is disapproved. Can the agency issue a nearly identical rule next year?",
      opts: [
        { t: "Not without a new law", ok: true, why: "Substantially the same rule needs specific authorization.", at: [14] },
        { t: "Yes, after a year", why: "No time limit cures it." },
        { t: "Yes, with OIRA approval", why: "OIRA cannot authorize it." },
        { t: "Yes, under a new name", why: "Substance controls." },
      ],
    },
    {
      id: "pe.g4", tier: 5, concept: "submit", p: "cra-801", hl: [2],
      ask: "An agency never sends its CRA report for a rule. What does section 801 say?",
      opts: [
        { t: "Report comes before effect", ok: true, why: "Before a rule can take effect, the agency shall submit it.", at: [2] },
        { t: "Nothing; the report is optional", why: "It is required." },
        { t: "GAO files it instead", why: "The agency must." },
        { t: "Only major rules need one", why: "All rules need one." },
      ],
    },
    {
      id: "pe.g5", tier: 5, concept: "rulemaking", p: "doc-fr", hl: [6, 9],
      ask: "Your boss disagrees with the FTC’s reading of “categories of risk.” What is the best near-term step?",
      opts: [
        { t: "File a comment by June 1", ok: true, why: "The notice invites comment on that reading.", at: [5, 6] },
        { t: "Pass a CRA resolution now", why: "The rule is not final." },
        { t: "Ask GAO to veto it", why: "GAO cannot veto rules." },
        { t: "Wait for the SAP", why: "SAPs concern bills." },
      ],
    },
    {
      id: "pe.g6", tier: 4, concept: "gaoig",
      ask: "Your boss suspects fraud in an agency AI contract. Which office investigates inside the agency?",
      opts: [
        { t: "The Inspector General", ok: true, why: "IGs investigate waste, fraud, and abuse." },
        { t: "OIRA", why: "OIRA reviews rules." },
        { t: "CBO", why: "CBO estimates costs." },
        { t: "The Parliamentarian", why: "Legislative procedure only." },
      ],
    },
    {
      id: "pe.g7", tier: 5, concept: "sap", p: "doc-sap", hl: [4, 5, 6],
      ask: "Brief your boss on the SAP in one line.",
      opts: [
        { t: "Likes goal; fix deadline; keep 3(c)", ok: true, why: "Supports goal, opposes deadline, strongly opposes removing 3(c).", at: [3, 4, 5] },
        { t: "Opposes everything", why: "It supports the goal." },
        { t: "Supports it without changes", why: "It opposes the deadline." },
        { t: "Takes no position", why: "It takes several." },
      ],
    },
    {
      id: "pe.g8", tier: 4, concept: "disapprove", p: "cra-802", hl: [2],
      ask: "When must a CRA resolution be introduced to get fast-track treatment?",
      opts: [
        { t: "Within the 60-day window", ok: true, why: "Excluding long adjournments.", at: [2] },
        { t: "Any time in the Congress", why: "Only within the window." },
        { t: "Within 10 days", why: "The window is 60 days." },
        { t: "After the rule takes effect", why: "The window starts with the report." },
      ],
    },
    {
      id: "pe.g9", tier: 5, concept: "letter", p: "oversight-letter", hl: [4],
      ask: "NIST sends only documents from 2026 to 2027 that mention contractors by name. Is that complete?",
      opts: [
        { t: "Likely not", ok: true, why: "The request covers all documents relating to selection.", at: [4] },
        { t: "Yes, exactly what was asked", why: "Referring or relating to is broader." },
        { t: "Yes; names are required", why: "No such limit." },
        { t: "Only if a subpoena issued", why: "Scope is the issue." },
      ],
    },
    {
      id: "pe.g10", tier: 5, concept: "submit", p: "cra-801", hl: [7, 8, 11],
      ask: "Why does a major rule sometimes take effect later than 60 days after publication?",
      opts: [
        { t: "Its own date may be later", ok: true, why: "The latest of the dates controls.", at: [7, 11] },
        { t: "GAO must approve it", why: "GAO reports; it does not approve." },
        { t: "The Senate must vote", why: "No vote is required." },
        { t: "OIRA delays it", why: "Not under section 801." },
      ],
    },
  ],
}
