import type { Module } from '../types'

export const pj: Module = {
  id: 'pj',
  num: 9,
  title: 'Rulemaking and the Congressional Review Act',
  blurb: 'Read the APA’s notice-and-comment rule and a proposed rule, then the CRA’s major-rule test, submission rule, disapproval path and lookback.',
  objectives: ["Read the APA’s rulemaking steps", "Read a proposed rule", "Know what makes a rule major", "Read the CRA’s submission rule", "Read the CRA’s disapproval path", "Read the CRA lookback"],
  reads: [
    { t: 'The Congressional Review Act (CRA): A Brief Overview', by: 'CRS IF10023', url: 'https://www.congress.gov/crs-product/IF10023' },
    { t: 'An Overview of Federal Regulations and the Rulemaking Process', by: 'CRS IF10003', url: 'https://www.congress.gov/crs-product/IF10003' },
    { t: 'Administrative Procedure Act, 5 U.S.C. 553', by: 'U.S. Code', url: 'https://www.govinfo.gov/link/uscode/5/553?link-type=html' },
    { t: 'Congressional Review Act, 5 U.S.C. 801–808', by: 'U.S. Code', url: 'https://www.govinfo.gov/link/uscode/5/801?link-type=html' },
  ],
  concepts: [
    {
      id: "apa", title: "Read the APA’s rulemaking steps", p: "apa-553", hl: [2, 6, 9, 10],
      body: [
        "Section 553 is the default: publish a notice of proposed rulemaking in the Federal Register, let interested persons comment, then publish the final rule with a concise statement of its basis and purpose. A substantive rule takes effect no sooner than 30 days after publication.",
        "Interpretive rules, policy statements, and rules where the agency finds good cause can skip notice and comment. Agencies typically allow at least 30 days for comment, mostly on Regulations.gov (CRS IF10003).",
      ],
      notes: [
        { at: 2, t: "Notice in the Federal Register" },
        { at: 6, t: "Exceptions" },
        { at: 8, t: "Good cause" },
        { at: 9, t: "Comment, then basis and purpose" },
        { at: 10, t: "30 days before effect" },
      ],
      check: 'pj.c1',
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
      check: 'pj.c2',
    },
    {
      id: "major", title: "Know what makes a rule major", p: "cra-804", hl: [2, 3, 7],
      body: [
        "The agency’s report says whether a rule is major, but the definition turns on OIRA’s finding: an annual effect on the economy of $100 million or more, a major increase in costs or prices, or significant harm to competition, jobs, or innovation. Major rules wait at least 60 days to take effect.",
        "The CRA covers final rules, including interim final rules, and may reach guidance documents. It does not reach orders or presidential actions (CRS IF10023).",
      ],
      notes: [
        { at: 2, t: "OIRA makes the finding" },
        { at: 3, t: "$100 million a year" },
        { at: 7, t: "What counts as a rule" },
      ],
      check: 'pj.c3',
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
      check: 'pj.c4',
    },
    {
      id: "disapprove", title: "Read the CRA’s disapproval path", p: "cra-802", hl: [2, 4, 6],
      body: [
        "A disapproval resolution is a joint resolution, so it needs the President’s signature or a veto override. In the Senate it can be discharged by 30 Senators and debated for no more than 10 hours, so a majority can pass it.",
        "Once disapproved, the rule cannot be reissued in substantially the same form without a new law. The House has no fast track and uses special rules. Congress has overturned 43 rules this way, 23 of them in the 119th Congress, per CRS IF10023.",
      ],
      notes: [
        { at: 2, t: "60-day window to introduce" },
        { at: 4, t: "30 Senators can discharge" },
        { at: 6, t: "10 hours, no amendments" },
      ],
      check: 'pj.c5',
    },
    {
      id: "lookback", title: "Read the CRA lookback", p: "cra-801d", hl: [3, 4, 8, 9],
      body: [
        "A rule submitted within 60 Senate session days or 60 House legislative days before a session adjourns gets a fresh review in the next session. It is treated as if published and submitted on the 15th session or legislative day.",
        "Lookback matters most when the presidency changes hands: a new Congress can disapprove late rules, and the new President may sign (CRS IF10023). A disapproved rule is treated as though it never took effect.",
      ],
      notes: [
        { at: 3, t: "60 Senate session days" },
        { at: 4, t: "60 House legislative days" },
        { at: 8, t: "Restart on the 15th day" },
        { at: 13, t: "As if it never took effect" },
      ],
      check: 'pj.c6',
    },
  ],
  pretest: ["pj.d1", "pj.d4", "pj.d7", "pj.d10", "pj.d13"],
  drill: ["pj.d1", "pj.d2", "pj.d3", "pj.d4", "pj.d5", "pj.d6", "pj.d7", "pj.d8", "pj.d9", "pj.d10", "pj.d11", "pj.d12", "pj.d13", "pj.d14", "pj.d15", "pj.d16", "pj.d17", "pj.d18"],
  gauntlet: ["pj.g1", "pj.g2", "pj.g3", "pj.g4", "pj.g5", "pj.g6", "pj.g7", "pj.g8", "pj.g9", "pj.g10"],
  questions: [
    {
      id: "pj.c1", tier: 3, concept: "apa", p: "apa-553", hl: [10],
      ask: "A substantive final rule is published May 1 and claims no exception. When is the earliest it can take effect?",
      opts: [
        { t: "May 31", ok: true, why: "Not less than 30 days after publication.", at: [10] },
        { t: "May 1", why: "It must wait 30 days.", at: [10] },
        { t: "June 30", why: "The APA minimum is 30 days.", at: [10] },
        { t: "After comments close", why: "Comments come before the final rule." },
      ],
    },
    {
      id: "pj.c2", tier: 3, concept: "rulemaking", p: "doc-fr", hl: [4, 9],
      ask: "Does § 990.3 bind developers today?",
      opts: [
        { t: "No; it is only proposed", ok: true, why: "A notice of proposed rulemaking is not final.", at: [4] },
        { t: "Yes; it says shall", why: "Shall in a proposed rule binds no one yet.", at: [9] },
        { t: "Yes, after comments close", why: "It needs a final rule first.", at: [5] },
        { t: "Only for Federal agencies", why: "It is not in force for anyone." },
      ],
    },
    {
      id: "pj.c3", tier: 3, concept: "major", p: "cra-804", hl: [2, 3],
      ask: "An AI rule’s annual effect on the economy is $120 million. Is it major?",
      opts: [
        { t: "Yes, if OIRA so finds", ok: true, why: "$100 million or more, as OIRA finds.", at: [2, 3] },
        { t: "No; the line is $1 billion", why: "It is $100 million.", at: [3] },
        { t: "Only if Congress votes", why: "OIRA makes the finding.", at: [2] },
        { t: "Only if it raises prices", why: "Any one of the three tests is enough.", at: [3, 4] },
      ],
    },
    {
      id: "pj.c4", tier: 3, concept: "submit", p: "cra-801", hl: [8, 9, 10],
      ask: "Congress gets a major rule’s report March 1; it is published March 10. When is the earliest it can take effect?",
      opts: [
        { t: "60 days after March 10", ok: true, why: "The later of the two dates, plus 60 days.", at: [8, 9, 10] },
        { t: "60 days after March 1", why: "The later date controls." },
        { t: "March 10", why: "Major rules wait 60 days." },
        { t: "30 days after March 10", why: "The wait is 60 days." },
      ],
    },
    {
      id: "pj.c5", tier: 3, concept: "disapprove", p: "cra-802", hl: [6],
      ask: "Can a Senator filibuster a CRA disapproval resolution?",
      opts: [
        { t: "No; debate is capped at 10 hours", ok: true, why: "Limited debate means a majority can pass it.", at: [6] },
        { t: "Yes; cloture is needed", why: "Debate is capped by statute." },
        { t: "Yes, after 10 hours", why: "Debate ends at 10 hours." },
        { t: "Only on the motion to proceed", why: "The motion is not debatable this way." },
      ],
    },
    {
      id: "pj.c6", tier: 3, concept: "lookback", p: "cra-801d", hl: [5],
      ask: "A rule arrives within the last 60 Senate session days before the session adjourns. What happens?",
      opts: [
        { t: "The CRA applies again next session", ok: true, why: "Section 801(d)(1).", at: [5] },
        { t: "It can no longer be disapproved", why: "Lookback restores the review.", at: [5] },
        { t: "It takes effect only after a vote", why: "No vote is needed." },
        { t: "The agency must resubmit it", why: "It is treated as submitted.", at: [11] },
      ],
    },
    {
      id: "pj.d1", tier: 2, concept: "apa", p: "apa-553", hl: [2],
      ask: "Where must general notice of proposed rulemaking be published?",
      opts: [
        { t: "The Federal Register", ok: true, why: "Section 553(b).", at: [2] },
        { t: "The Congressional Record", why: "That records Congress." },
        { t: "The agency’s website only", why: "The statute names the Federal Register.", at: [2] },
        { t: "The U.S. Code", why: "The Code holds statutes." },
      ],
    },
    {
      id: "pj.d2", tier: 3, concept: "apa", p: "apa-553", hl: [7],
      ask: "Which kind of rule may skip notice and comment?",
      opts: [
        { t: "An interpretive rule", ok: true, why: "Section 553(b)(A).", at: [7] },
        { t: "A major rule", why: "Major status does not exempt it." },
        { t: "Any rule over $100 million", why: "Cost does not exempt it." },
        { t: "A rule with many comments", why: "No such exception." },
      ],
    },
    {
      id: "pj.d3", tier: 3, concept: "apa", p: "apa-553", hl: [8],
      ask: "An agency finds notice and comment “impracticable” and issues a final rule directly. What allows that?",
      opts: [
        { t: "Good cause", ok: true, why: "It must publish the finding and its reasons.", at: [8] },
        { t: "OIRA approval", why: "OIRA review is not an exception." },
        { t: "A CRA waiver", why: "The CRA has no such waiver." },
        { t: "An emergency vote", why: "No vote is needed." },
      ],
    },
    {
      id: "pj.d4", tier: 3, concept: "rulemaking", p: "doc-fr", hl: [5],
      ask: "When do comments close?",
      opts: [
        { t: "June 1, 2027", ok: true, why: "The DATES line.", at: [5] },
        { t: "When the rule is final", why: "Comments close first." },
        { t: "There is no deadline", why: "One is given.", at: [5] },
        { t: "60 days after publication", why: "A date is given." },
      ],
    },
    {
      id: "pj.d5", tier: 3, concept: "rulemaking",
      ask: "Which office reviews significant rules before publication?",
      opts: [
        { t: "OIRA", ok: true, why: "Under Executive Order 12866." },
        { t: "GAO", why: "GAO receives CRA reports." },
        { t: "CBO", why: "CBO scores bills." },
        { t: "The Parliamentarian", why: "Legislative only." },
      ],
    },
    {
      id: "pj.d6", tier: 4, concept: "rulemaking", p: "doc-fr", hl: [6],
      ask: "Why should a staffer read the supplementary information?",
      opts: [
        { t: "It shows the agency’s reading", ok: true, why: "Here, “categories of risk.”", at: [6] },
        { t: "It is binding text", why: "The rule text is separate.", at: [9] },
        { t: "It sets the comment deadline", why: "That is the DATES line.", at: [5] },
        { t: "It names the agency head", why: "Not its purpose." },
      ],
    },
    {
      id: "pj.d7", tier: 2, concept: "major", p: "cra-804", hl: [3],
      ask: "What annual effect on the economy makes a rule major?",
      opts: [
        { t: "$100 million or more", ok: true, why: "Section 804(2)(A).", at: [3] },
        { t: "$1 billion or more", why: "Too high.", at: [3] },
        { t: "$10 million or more", why: "Too low.", at: [3] },
        { t: "$50 million or more", why: "Too low.", at: [3] },
      ],
    },
    {
      id: "pj.d8", tier: 3, concept: "major", p: "cra-804", hl: [2],
      ask: "Whose finding makes a rule major under the CRA?",
      opts: [
        { t: "The OIRA Administrator", ok: true, why: "Section 804(2).", at: [2] },
        { t: "The Comptroller General", why: "GAO receives the reports." },
        { t: "The agency head", why: "The agency’s report states it, but OIRA finds it.", at: [2] },
        { t: "The Senate", why: "Not named." },
      ],
    },
    {
      id: "pj.d9", tier: 4, concept: "major", p: "cra-804", hl: [9],
      ask: "Which agency action is not a “rule” under the CRA?",
      opts: [
        { t: "An agency personnel rule", ok: true, why: "Section 804(3)(B).", at: [9] },
        { t: "An interim final rule", why: "The CRA covers it, per CRS IF10023." },
        { t: "A major rule", why: "Covered." },
        { t: "A final rule on AI testing", why: "Covered." },
      ],
    },
    {
      id: "pj.d10", tier: 3, concept: "submit", p: "cra-801", hl: [2],
      ask: "To whom must an agency send its CRA report?",
      opts: [
        { t: "Both Houses and GAO", ok: true, why: "Each House and the Comptroller General.", at: [2] },
        { t: "Only the Senate", why: "Both Houses get it." },
        { t: "Only OIRA", why: "OIRA is not named." },
        { t: "The Federal Register", why: "Publication is separate." },
      ],
    },
    {
      id: "pj.d11", tier: 3, concept: "submit", p: "cra-801", hl: [4],
      ask: "Who first says whether a rule is major?",
      opts: [
        { t: "The agency, in its report", ok: true, why: "The report states whether it is a major rule.", at: [4] },
        { t: "The Comptroller General", why: "The agency states it." },
        { t: "The Senate", why: "The agency states it." },
        { t: "A court", why: "The agency states it." },
      ],
    },
    {
      id: "pj.d12", tier: 4, concept: "submit", p: "cra-801", hl: [7, 11],
      ask: "A major rule sets its own effective date 90 days after publication. When does it take effect?",
      opts: [
        { t: "On day 90", ok: true, why: "The latest of the dates controls.", at: [7, 11] },
        { t: "On day 60", why: "The rule’s own later date controls." },
        { t: "On publication", why: "Major rules wait." },
        { t: "When Congress votes", why: "No vote is needed." },
      ],
    },
    {
      id: "pj.d13", tier: 3, concept: "disapprove", p: "cra-802", hl: [2],
      ask: "What kind of measure disapproves a rule under the CRA?",
      opts: [
        { t: "A joint resolution", ok: true, why: "Section 802(a).", at: [2] },
        { t: "A simple resolution", why: "Those act for one chamber." },
        { t: "A concurrent resolution", why: "Those are not presented." },
        { t: "A letter", why: "Letters have no legal effect." },
      ],
    },
    {
      id: "pj.d14", tier: 3, concept: "disapprove", p: "cra-802", hl: [4],
      ask: "How many Senators can discharge a CRA resolution from committee?",
      opts: [
        { t: "30", ok: true, why: "A written petition of 30 Members.", at: [4] },
        { t: "60", why: "That is cloture." },
        { t: "51", why: "The statute says 30." },
        { t: "218", why: "That is the House discharge number." },
      ],
    },
    {
      id: "pj.d15", tier: 4, concept: "disapprove", p: "cra-802", hl: [6],
      ask: "May a Senator amend a CRA resolution on the floor?",
      opts: [
        { t: "No", ok: true, why: "An amendment is not in order.", at: [6] },
        { t: "Yes, if germane", why: "No amendments." },
        { t: "Yes, by consent", why: "The statute bars them." },
        { t: "Only to change the date", why: "No amendments." },
      ],
    },
    {
      id: "pj.d16", tier: 2, concept: "lookback", p: "cra-801d", hl: [3],
      ask: "How is the Senate’s lookback window measured?",
      opts: [
        { t: "In session days", ok: true, why: "Section 801(d)(1)(A).", at: [3] },
        { t: "In calendar days", why: "Session days in the Senate.", at: [3] },
        { t: "In legislative days", why: "That is the House measure.", at: [4] },
        { t: "In business days", why: "Not used." },
      ],
    },
    {
      id: "pj.d17", tier: 3, concept: "lookback", p: "cra-801d", hl: [8],
      ask: "In the next session, when does a lookback rule count as published for the Senate?",
      opts: [
        { t: "The 15th session day", ok: true, why: "Section 801(d)(2)(A)(i)(I).", at: [8] },
        { t: "The first day", why: "The 15th.", at: [8] },
        { t: "The 60th session day", why: "The window is 60; the restart is the 15th.", at: [8] },
        { t: "When the agency resubmits", why: "It is treated as submitted.", at: [11] },
      ],
    },
    {
      id: "pj.d18", tier: 3, concept: "lookback", p: "cra-801d", hl: [13],
      ask: "A disapproved rule had already taken effect. How is it treated?",
      opts: [
        { t: "As though it never took effect", ok: true, why: "Section 801(f).", at: [13] },
        { t: "Valid until the disapproval", why: "Subsection (f) is retroactive.", at: [13] },
        { t: "Valid until a court rules", why: "No court is needed." },
        { t: "Valid for 60 more days", why: "No grace period." },
      ],
    },
    {
      id: "pj.g1", tier: 5, concept: "disapprove", p: "cra-802", hl: [2, 4, 6],
      ask: "Why do CRA resolutions usually succeed only early in a new Administration?",
      opts: [
        { t: "The President must sign them", ok: true, why: "A joint resolution faces a veto from the President who issued the rule." },
        { t: "They need 60 Senate votes", why: "Debate is capped; a majority passes it." },
        { t: "Committees refuse them", why: "Thirty Senators can discharge." },
        { t: "They need a conference", why: "Not required." },
      ],
    },
    {
      id: "pj.g2", tier: 5, concept: "apa", p: "apa-553", hl: [9],
      ask: "Besides the rule text, what must the agency include in the final rule under section 553(c)?",
      opts: [
        { t: "A statement of basis and purpose", ok: true, why: "And, in practice, responses to comments, per CRS IF10003.", at: [9] },
        { t: "A cost estimate from CBO", why: "CBO scores bills." },
        { t: "A reply letter to each commenter", why: "Not required." },
        { t: "The OIRA review memo", why: "Not required by section 553." },
      ],
    },
    {
      id: "pj.g3", tier: 5, concept: "disapprove", p: "cra-801", hl: [13, 14],
      ask: "A rule is disapproved. Can the agency issue a nearly identical rule next year?",
      opts: [
        { t: "Not without a new law", ok: true, why: "Substantially the same rule needs specific authorization.", at: [14] },
        { t: "Yes, after a year", why: "No time limit cures it." },
        { t: "Yes, with OIRA approval", why: "OIRA cannot authorize it." },
        { t: "Yes, under a new name", why: "Substance controls." },
      ],
    },
    {
      id: "pj.g4", tier: 5, concept: "submit", p: "cra-801", hl: [2],
      ask: "An agency never sends its CRA report for a rule. What does section 801 say?",
      opts: [
        { t: "Report comes before effect", ok: true, why: "Before a rule can take effect, the agency shall submit it.", at: [2] },
        { t: "Nothing; the report is optional", why: "It is required." },
        { t: "GAO files it instead", why: "The agency must." },
        { t: "Only major rules need one", why: "All rules need one." },
      ],
    },
    {
      id: "pj.g5", tier: 5, concept: "rulemaking", p: "doc-fr", hl: [6, 9],
      ask: "Your boss disagrees with the FTC’s reading of “categories of risk.” What is the best near-term step?",
      opts: [
        { t: "File a comment by June 1", ok: true, why: "The notice invites comment on that reading.", at: [5, 6] },
        { t: "Pass a CRA resolution now", why: "The rule is not final." },
        { t: "Ask GAO to veto it", why: "GAO cannot veto rules." },
        { t: "Wait for the SAP", why: "SAPs concern bills." },
      ],
    },
    {
      id: "pj.g6", tier: 5, concept: "major",
      ask: "An agency issues AI guidance without notice and comment and never sends it to Congress. Can the CRA still reach it?",
      opts: [
        { t: "Possibly; GAO can find it a rule", ok: true, why: "The Senate treats a GAO opinion as the trigger, per CRS IF10023." },
        { t: "No; guidance is never a rule", why: "The definition may include guidance." },
        { t: "No; it was never submitted", why: "GAO opinions have triggered review." },
        { t: "Only after a court rules", why: "Courts are not the trigger." },
      ],
    },
    {
      id: "pj.g7", tier: 5, concept: "lookback", p: "cra-801d", hl: [2, 3, 4, 5],
      ask: "A rule is submitted in late November of a year the presidency changes hands, weeks before Congress adjourns. Why might the new Congress still act?",
      opts: [
        { t: "Lookback restarts the clock", ok: true, why: "Late rules get a new period next session.", at: [2, 3, 4, 5] },
        { t: "The CRA has no deadline", why: "The windows apply." },
        { t: "Rules expire at inauguration", why: "They do not." },
        { t: "Any rule can be disapproved", why: "Only within the CRA periods." },
      ],
    },
    {
      id: "pj.g8", tier: 4, concept: "disapprove", p: "cra-802", hl: [2],
      ask: "When must a CRA resolution be introduced to get fast-track treatment?",
      opts: [
        { t: "Within the 60-day window", ok: true, why: "Excluding long adjournments.", at: [2] },
        { t: "Any time in the Congress", why: "Only within the window." },
        { t: "Within 10 days", why: "The window is 60 days." },
        { t: "After the rule takes effect", why: "The window starts with the report." },
      ],
    },
    {
      id: "pj.g9", tier: 4, concept: "lookback", p: "cra-801d", hl: [3, 4],
      ask: "Why can the House and Senate lookback windows end on different dates?",
      opts: [
        { t: "Days are counted differently", ok: true, why: "Senate session days, House legislative days.", at: [3, 4] },
        { t: "The House has no window", why: "Both chambers have one.", at: [4] },
        { t: "Only the Senate counts", why: "Both count." },
        { t: "The President sets each one", why: "The statute does." },
      ],
    },
    {
      id: "pj.g10", tier: 5, concept: "submit", p: "cra-801", hl: [7, 8, 11],
      ask: "Why does a major rule sometimes take effect later than 60 days after publication?",
      opts: [
        { t: "Its own date may be later", ok: true, why: "The latest of the dates controls.", at: [7, 11] },
        { t: "GAO must approve it", why: "GAO reports; it does not approve." },
        { t: "The Senate must vote on it first", why: "No vote is required." },
        { t: "OIRA delays it", why: "Not under section 801." },
      ],
    },
  ],
}
