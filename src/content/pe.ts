import type { Module } from '../types'

export const pe: Module = {
  id: 'pe',
  num: 8,
  title: 'Oversight and investigations',
  blurb: 'Read the House oversight duty, a committee letter, the subpoena rule and the contempt statutes, and know what GAO, IGs and a SAP add.',
  objectives: ["Know where oversight power comes from", "Read an oversight request", "Read the subpoena rule", "Know how contempt works", "Know what GAO and IGs do", "Read a Statement of Administration Policy"],
  reads: [
    { t: 'Congressional Oversight and Investigations', by: 'CRS IF10015', url: 'https://www.congress.gov/crs-product/IF10015' },
    { t: 'Congressional Oversight Manual', by: 'CRS RL30240', url: 'https://www.congress.gov/crs-product/RL30240' },
    { t: 'Rules of the House of Representatives, 119th Congress (Rules X and XI)', by: 'Clerk of the House', url: 'https://clerk.house.gov/legislative/house-rules.pdf' },
    { t: 'Contempt of Congress, 2 U.S.C. 192–194', by: 'U.S. Code', url: 'https://www.govinfo.gov/link/uscode/2/192?link-type=html' },
  ],
  concepts: [
    {
      id: "authority", title: "Know where oversight power comes from", p: "hrule-x-oversight", hl: [2, 5, 7],
      body: [
        "No clause of the Constitution mentions oversight, but the Supreme Court treats the power to investigate as implied by Congress’s legislative power. Each House delegates it to committees, so an inquiry must fit the committee’s jurisdiction and serve a valid legislative purpose (CRS IF10015).",
        "House Rule X makes oversight a standing duty: committees review the laws and agencies in their jurisdiction on a continuing basis. By March 1 of the first session, each committee adopts an authorization and oversight plan in an open meeting.",
      ],
      notes: [
        { at: 2, t: "Continuing review" },
        { at: 5, t: "Over 20 members: oversight subcommittee" },
        { at: 7, t: "Plan due March 1, in public" },
      ],
      check: 'pe.c1',
    },
    {
      id: "letter", title: "Read an oversight request", p: "oversight-letter", hl: [3, 4, 5],
      body: [
        "A committee letter asks an agency for documents, briefings, or testimony by a deadline. It rests on the committee’s jurisdiction under House Rules X and XI.",
        "A letter is a request. A subpoena compels, and refusing one can lead to contempt. In the House almost every committee lets the chair issue subpoenas; most Senate committees need the ranking member’s consent first, per CRS IF10015.",
      ],
      notes: [
        { at: 3, t: "Authority and deadline" },
        { at: 4, t: "Documents since 2026" },
        { at: 5, t: "A staff briefing" },
        { at: 7, t: "Signed by the chair" },
      ],
      check: 'pe.c2',
    },
    {
      id: "subpoena", title: "Read the subpoena rule", p: "hrule-xi-subpoena", hl: [3, 5, 7],
      body: [
        "Rule XI lets a committee or subcommittee require testimony and documents by subpoena. The committee authorizes a subpoena with a majority present, or delegates that power to the chair, as almost every House committee now does.",
        "Compliance is enforced only as the House authorizes or directs. Ranking members and individual Members cannot issue subpoenas, though they can seek information voluntarily (CRS IF10015).",
      ],
      notes: [
        { at: 3, t: "Witnesses and papers" },
        { at: 4, t: "The chair can swear witnesses" },
        { at: 5, t: "A majority present, or the chair" },
        { at: 7, t: "The House decides enforcement" },
        { at: 8, t: "Reaches the White House" },
      ],
      check: 'pe.c3',
    },
    {
      id: "contempt", title: "Know how contempt works", p: "contempt-usc", hl: [2, 5],
      body: [
        "Under 2 U.S.C. 192, a summoned witness who willfully defaults, or refuses a pertinent question, commits a misdemeanor: a fine of $100 to $1,000 and one to twelve months in jail.",
        "Under section 194 the Speaker or President of the Senate certifies the failure to the U.S. attorney, who takes it to a grand jury. In practice the full House votes first, and prosecution is then up to the executive branch (CRS RL30240). Congress can instead ask a court to order compliance.",
      ],
      notes: [
        { at: 2, t: "Willful default is a misdemeanor" },
        { at: 5, t: "Certified to the U.S. attorney" },
      ],
      check: 'pe.c4',
    },
    {
      id: "gaoig", title: "Know what GAO and IGs do",
      body: [
        "GAO is a legislative branch agency, led by the Comptroller General. It audits and evaluates programs at the request of committees and Members, or as a statute directs.",
        "Inspectors General sit inside agencies and report to both the agency head and Congress, including in semiannual reports. They investigate waste, fraud, and abuse.",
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
      id: "pe.c1", tier: 3, concept: "authority",
      ask: "Where does the House’s power to investigate come from?",
      opts: [
        { t: "Implied by its legislative power", ok: true, why: "The Supreme Court treats it as essential to legislating, per CRS IF10015." },
        { t: "An express clause in Article I", why: "No clause states it." },
        { t: "The Speaker’s own authority", why: "Each House delegates it to committees." },
        { t: "Consent of the executive", why: "Congress does not need it." },
      ],
    },
    {
      id: "pe.c2", tier: 3, concept: "letter", p: "oversight-letter", hl: [3],
      ask: "NIST misses the letter’s deadline. Is it in contempt of Congress?",
      opts: [
        { t: "No; a letter is a request", ok: true, why: "Contempt follows a subpoena, not a letter.", at: [3] },
        { t: "Yes, automatically", why: "A letter compels nothing." },
        { t: "Yes, after 30 days", why: "No such rule." },
        { t: "Only if the chair signed it", why: "The chair signed it; it is still a request.", at: [7] },
      ],
    },
    {
      id: "pe.c3", tier: 3, concept: "subpoena", p: "hrule-xi-subpoena", hl: [5],
      ask: "Without a delegation to the chair, how does a House committee authorize a subpoena?",
      opts: [
        { t: "By vote, a majority present", ok: true, why: "Clause 2(m)(3)(A)(i).", at: [5] },
        { t: "The chair signs it alone", why: "Only if the committee delegates the power.", at: [5] },
        { t: "The Speaker approves it", why: "The committee authorizes it.", at: [5] },
        { t: "Any two members request it", why: "A majority must be present.", at: [5] },
      ],
    },
    {
      id: "pe.c4", tier: 3, concept: "contempt", p: "contempt-usc", hl: [2],
      ask: "What is the longest jail term under 2 U.S.C. 192?",
      opts: [
        { t: "Twelve months", ok: true, why: "Not less than one month nor more than twelve.", at: [2] },
        { t: "Five years", why: "It is a misdemeanor." },
        { t: "Thirty days", why: "One month is the minimum.", at: [2] },
        { t: "None; only a fine", why: "Fine and imprisonment.", at: [2] },
      ],
    },
    {
      id: "pe.c5", tier: 3, concept: "gaoig",
      ask: "In which branch is GAO?",
      opts: [
        { t: "Legislative", ok: true, why: "GAO works for Congress." },
        { t: "Executive", why: "Inspectors General are in agencies." },
        { t: "Judicial", why: "GAO is not a court." },
        { t: "Independent of all three", why: "It is a legislative agency." },
      ],
    },
    {
      id: "pe.c6", tier: 3, concept: "sap", p: "doc-sap", hl: [6],
      ask: "How strong is the veto threat in this SAP?",
      opts: [
        { t: "Advisors would recommend one", ok: true, why: "Weaker than the President would veto.", at: [6] },
        { t: "The President will surely veto", why: "That is stronger language.", at: [6] },
        { t: "No veto threat", why: "One is stated.", at: [6] },
        { t: "A pocket veto", why: "A pocket veto is not a threat in a SAP." },
      ],
    },
    {
      id: "pe.d1", tier: 2, concept: "authority", p: "hrule-x-oversight", hl: [7],
      ask: "By when must a House committee adopt its authorization and oversight plan?",
      opts: [
        { t: "March 1 of the first session", ok: true, why: "Clause 2(d)(1).", at: [7] },
        { t: "January 3", why: "That is when Congress convenes." },
        { t: "April 15", why: "That is the budget resolution target." },
        { t: "Thirty days after organizing", why: "The rule sets a date.", at: [7] },
      ],
    },
    {
      id: "pe.d2", tier: 3, concept: "authority", p: "hrule-x-oversight", hl: [7],
      ask: "Which committees need not adopt an oversight plan?",
      opts: [
        { t: "Appropriations, Ethics, Rules", ok: true, why: "Clause 2(d)(1) exempts them.", at: [7] },
        { t: "Oversight and Government Reform", why: "It receives the plans.", at: [7] },
        { t: "Every committee under 20 members", why: "Size triggers the subcommittee rule, not the plan.", at: [5] },
        { t: "None", why: "Three are exempt.", at: [7] },
      ],
    },
    {
      id: "pe.d3", tier: 4, concept: "authority", p: "hrule-x-oversight", hl: [5],
      ask: "A House committee has 25 members. What does clause 2(b)(2) require of it?",
      opts: [
        { t: "Oversight by a subcommittee", ok: true, why: "An oversight subcommittee, or oversight by each subcommittee.", at: [5] },
        { t: "A second ranking member", why: "No such rule." },
        { t: "Nothing extra", why: "More than 20 members triggers it.", at: [5] },
        { t: "A joint hearing each year", why: "No such rule." },
      ],
    },
    {
      id: "pe.d4", tier: 2, concept: "letter", p: "oversight-letter", hl: [3],
      ask: "When is NIST’s response due?",
      opts: [
        { t: "5:00 p.m., January 15, 2027", ok: true, why: "The letter sets it.", at: [3] },
        { t: "January 1, 2026", why: "That is the start of the documents period.", at: [4] },
        { t: "30 days after NIST receives it", why: "A date is given." },
        { t: "No deadline", why: "One is given.", at: [3] },
      ],
    },
    {
      id: "pe.d5", tier: 3, concept: "letter", p: "oversight-letter", hl: [3],
      ask: "What authority does the letter cite?",
      opts: [
        { t: "House Rules X and XI", ok: true, why: "Jurisdiction and committee procedure.", at: [3] },
        { t: "The CRA", why: "Not cited." },
        { t: "The Inspector General Act", why: "Not cited." },
        { t: "An executive order", why: "Committees rest on House rules." },
      ],
    },
    {
      id: "pe.d6", tier: 3, concept: "letter",
      ask: "What can a committee use to compel documents?",
      opts: [
        { t: "A subpoena", ok: true, why: "Subpoenas compel." },
        { t: "A letter", why: "Letters request." },
        { t: "A hearing notice", why: "A notice compels nothing." },
        { t: "A SAP", why: "That is the Administration’s." },
      ],
    },
    {
      id: "pe.d7", tier: 2, concept: "subpoena", p: "hrule-xi-subpoena", hl: [3],
      ask: "What can a House committee subpoena require?",
      opts: [
        { t: "Testimony and documents", ok: true, why: "Witnesses and papers both.", at: [3] },
        { t: "Only sworn testimony", why: "Papers and documents too.", at: [3] },
        { t: "Only agency documents", why: "Witnesses too.", at: [3] },
        { t: "A written legal opinion", why: "Subpoenas compel witnesses and papers." },
      ],
    },
    {
      id: "pe.d8", tier: 3, concept: "subpoena", p: "hrule-xi-subpoena", hl: [4],
      ask: "Who may administer oaths to committee witnesses?",
      opts: [
        { t: "The chair or a designee", ok: true, why: "Clause 2(m)(2).", at: [4] },
        { t: "Only the Parliamentarian", why: "Not named." },
        { t: "Any member present", why: "The chair or a member the chair designates.", at: [4] },
        { t: "A court officer", why: "Not required." },
      ],
    },
    {
      id: "pe.d9", tier: 3, concept: "subpoena", p: "hrule-xi-subpoena", hl: [7],
      ask: "Who decides how a House subpoena is enforced?",
      opts: [
        { t: "The House", ok: true, why: "Only as authorized or directed by the House.", at: [7] },
        { t: "The chair alone", why: "Enforcement needs the House.", at: [7] },
        { t: "The Justice Department", why: "It prosecutes only after certification." },
        { t: "The witness’s agency", why: "Agencies do not decide." },
      ],
    },
    {
      id: "pe.d10", tier: 2, concept: "contempt", p: "contempt-usc", hl: [2],
      ask: "Under section 192, defaulting on a subpoena is what kind of offense?",
      opts: [
        { t: "A misdemeanor", ok: true, why: "The statute says so.", at: [2] },
        { t: "A felony", why: "It is a misdemeanor.", at: [2] },
        { t: "A civil violation", why: "It is a crime.", at: [2] },
        { t: "An ethics violation", why: "It is a crime." },
      ],
    },
    {
      id: "pe.d11", tier: 3, concept: "contempt", p: "contempt-usc", hl: [5],
      ask: "Who certifies a House contempt to the U.S. attorney?",
      opts: [
        { t: "The Speaker", ok: true, why: "Section 194.", at: [5] },
        { t: "The committee chair", why: "The Speaker certifies.", at: [5] },
        { t: "The Clerk", why: "Not named." },
        { t: "The Attorney General", why: "The U.S. attorney receives it.", at: [5] },
      ],
    },
    {
      id: "pe.d12", tier: 3, concept: "contempt", p: "contempt-usc", hl: [5],
      ask: "After certification, what is the U.S. attorney’s duty under section 194?",
      opts: [
        { t: "Bring it to a grand jury", ok: true, why: "The statute says so.", at: [5] },
        { t: "Arrest the witness", why: "Not in the statute." },
        { t: "Return it to the House", why: "No such step." },
        { t: "Set the fine", why: "A court sentences." },
      ],
    },
    {
      id: "pe.d13", tier: 3, concept: "gaoig",
      ask: "Who leads GAO?",
      opts: [
        { t: "The Comptroller General", ok: true, why: "The head of GAO." },
        { t: "The OMB Director", why: "OMB is executive." },
        { t: "The Speaker", why: "The Speaker leads the House." },
        { t: "An Inspector General", why: "IGs are in agencies." },
      ],
    },
    {
      id: "pe.d14", tier: 3, concept: "gaoig",
      ask: "To whom does an agency Inspector General report?",
      opts: [
        { t: "The agency head and Congress", ok: true, why: "IGs report to both." },
        { t: "Only the head of the agency", why: "Congress also receives reports." },
        { t: "Only GAO", why: "GAO is separate." },
        { t: "The courts", why: "Not the courts." },
      ],
    },
    {
      id: "pe.d15", tier: 4, concept: "gaoig",
      ask: "Your boss wants an outside audit of a Federal AI program. Whom do you ask?",
      opts: [
        { t: "GAO", ok: true, why: "GAO audits programs for Congress." },
        { t: "CBO", why: "CBO estimates costs." },
        { t: "CRS", why: "CRS gives research and analysis, not audits." },
        { t: "OIRA", why: "OIRA reviews rules." },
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
        { t: "The bill’s transparency goal", why: "That is supported.", at: [3] },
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
      id: "pe.g2", tier: 5, concept: "authority",
      ask: "A chair opens an inquiry outside the committee’s jurisdiction. What is the problem?",
      opts: [
        { t: "Committees have only delegated power", ok: true, why: "Inquiries must fit the jurisdiction the House gave, per CRS IF10015." },
        { t: "Inquiries need the Speaker’s consent", why: "No such rule." },
        { t: "Oversight needs a floor vote", why: "Committees act under delegated authority." },
        { t: "The ranking member must agree", why: "Not a House requirement." },
      ],
    },
    {
      id: "pe.g3", tier: 5, concept: "subpoena", p: "hrule-xi-subpoena", hl: [5],
      ask: "The ranking member wants to subpoena NIST’s contractor. What can the ranking member do?",
      opts: [
        { t: "Ask for it voluntarily", ok: true, why: "Ranking members cannot issue subpoenas, per CRS IF10015." },
        { t: "Issue it with two cosponsors", why: "No such rule." },
        { t: "Issue it after 7 days", why: "No such rule." },
        { t: "File a discharge petition", why: "Discharge is for measures." },
      ],
    },
    {
      id: "pe.g4", tier: 5, concept: "contempt",
      ask: "The Justice Department declines to prosecute an official the House held in contempt. What else can the House try?",
      opts: [
        { t: "Ask a court to enforce it", ok: true, why: "Civil enforcement, per CRS IF10015." },
        { t: "Ask GAO to prosecute", why: "GAO cannot prosecute." },
        { t: "Pass a CRA resolution", why: "That disapproves rules." },
        { t: "Ask the IG to arrest", why: "IGs do not enforce subpoenas." },
      ],
    },
    {
      id: "pe.g5", tier: 5, concept: "authority", p: "hrule-x-oversight", hl: [2, 3],
      ask: "Science’s oversight plan skips a NIST program in its jurisdiction. Must the committee still oversee it?",
      opts: [
        { t: "Yes; review is continuing", ok: true, why: "Clause 2(b)(1) is a standing duty.", at: [2, 3] },
        { t: "No; the plan sets the limits", why: "The plan does not cap the duty." },
        { t: "Only if GAO asks", why: "The duty is the committee’s." },
        { t: "Only Appropriations must", why: "Appropriations is the one committee excluded from (b)(1).", at: [2] },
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
        { t: "Supports it with no changes at all", why: "It opposes the deadline." },
        { t: "Takes no position", why: "It takes several." },
      ],
    },
    {
      id: "pe.g8", tier: 4, concept: "subpoena", p: "hrule-xi-subpoena", hl: [5],
      ask: "Your committee’s rules delegate subpoena power to the chair. Must the chair hold a vote before each subpoena?",
      opts: [
        { t: "No; the chair may issue it", ok: true, why: "The committee may delegate the power.", at: [5] },
        { t: "Yes, with a majority present", why: "Delegation removes that step.", at: [5] },
        { t: "Only for executive agencies", why: "The rule draws no such line.", at: [8] },
        { t: "Only during a recess", why: "No such rule." },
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
      id: "pe.g10", tier: 5, concept: "contempt", p: "contempt-usc", hl: [2],
      ask: "A witness appears but refuses a question unrelated to the inquiry. Is that contempt under section 192?",
      opts: [
        { t: "Likely not; not pertinent", ok: true, why: "The question must be pertinent to the inquiry.", at: [2] },
        { t: "Yes; any refusal counts", why: "Only pertinent questions count.", at: [2] },
        { t: "Yes, if the chair says so", why: "The statute sets the test." },
        { t: "Only if under oath", why: "The statute does not turn on the oath." },
      ],
    },
  ],
}
