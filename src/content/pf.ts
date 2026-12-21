import type { Module } from '../types'

export const pf: Module = {
  id: 'pf',
  num: 1,
  title: 'Members and staff',
  blurb: 'Know what a Member’s job includes, who does what in a congressional office, and the rules on staff, casework, and official mail.',
  objectives: ["Name a Member’s roles", "Match staff titles to duties", "Read the House staff limit", "Know why casework needs consent", "Read the limits on official mail", "Tell personal, committee, and leadership staff apart"],
  reads: [
    { t: 'Roles and Duties of a Member of Congress: Brief Overview', by: 'CRS RL33686', url: 'https://www.congress.gov/crs-product/RL33686' },
    { t: 'Congressional Staff: Duties and Qualifications Identified by Members of Congress for Selected Positions', by: 'CRS R46262', url: 'https://www.congress.gov/crs-product/R46262' },
    { t: 'Rules of the House of Representatives, 119th Congress (Rule XXIV)', by: 'Clerk of the House', url: 'https://clerk.house.gov/legislative/house-rules.pdf' },
    { t: '2 U.S.C. 5321, Employees of Members of House of Representatives', by: 'U.S. Code', url: 'https://www.govinfo.gov/link/uscode/2/5321?link-type=html' },
  ],
  concepts: [
    {
      id: 'roles',
      title: 'Name a Member’s roles',
      p: 'crs-roles',
      look: 'The Constitution says who can serve, but not what the job is.',
      stops: [
        {
          at: [2, 2], t: 'The job isn’t written down',
          says: 'Chamber rules ask Members to show up and vote. That’s about it.',
        },
        {
          at: [3, 3], t: 'Eight roles',
          says: 'Only Senators have {advice and consent}. Each Member decides how much weight to give the rest.',
        },
        {
          at: [5, 5], t: 'Three goals',
          says: 'Reelection, influence, and good policy. They help explain the choices Members make.',
        },
        {
          at: [6, 6], t: 'To serve in the House',
          says: '25 years old, and a citizen for seven years.',
        },
        {
          at: [7, 7], t: 'To serve in the Senate',
          says: '30 years old, and a citizen for nine years.',
        },
      ],
      check: 'pf.c1',
    },
    {
      id: 'staff',
      title: 'Match staff titles to duties',
      p: 'crs-staff',
      look: 'You need to reach the right person in an office. Match the title to the work.',
      stops: [
        {
          at: [2, 2], t: 'Chief of staff',
          says: 'Runs the office and advises the Member.',
        },
        {
          at: [3, 3], t: 'Legislative director',
          says: 'Leads the legislative team.',
        },
        {
          at: [4, 4], t: 'Legislative assistant',
          says: 'Owns a set of issues and drafts bills. On policy, start here.',
        },
        {
          at: [5, 5], t: 'Legislative correspondent',
          says: 'Answers constituent mail.',
        },
        {
          at: [6, 6], t: 'Caseworker',
          says: 'Helps constituents with Federal agencies.',
          more: 'Every Member hires and organizes their own office, so titles vary from one to the next.',
        },
      ],
      check: 'pf.c2',
    },
    {
      id: 'limits',
      title: 'Read the House staff limit',
      p: 'usc-5321',
      look: 'Count how many people a House Member can hire.',
      stops: [
        {
          at: [2, 2], t: '18, plus 4',
          says: 'Permanent staff are capped at 18. All of it comes out of the {Members’ Representational Allowance}.',
        },
        {
          at: [3, 7], t: 'The extra four',
          says: 'They have to fit one of these five kinds, such as interns or part-time staff.',
          change: 'Without {in the following categories}, the cap would just be 22 of anyone.',
        },
        {
          at: [9, 9], t: 'What counts as an intern',
          says: 'No more than 120 days in a 12-month period, and mostly for the intern’s own education.',
        },
      ],
      check: 'pf.c3',
    },
    {
      id: 'casework',
      title: 'Know why casework needs consent',
      p: 'privacy-552a',
      look: 'A constituent asks for help with an agency. Find out why you need their signature.',
      stops: [
        {
          at: [2, 2], t: 'Agencies can’t share records',
          says: 'Not without the person’s {written request} or {prior written consent}, unless an exception fits.',
        },
        {
          at: [5, 5], t: 'Congress is an exception. One Member isn’t.',
          says: 'It covers a chamber, or a committee working within its jurisdiction. An office helping one constituent is neither, so caseworkers get a signed privacy release.',
          change: '“To any Member of Congress” would make the form unnecessary.',
        },
      ],
      check: 'pf.c4',
    },
    {
      id: 'frank',
      title: 'Read the limits on official mail',
      p: 'hrule-xxiv',
      look: 'Members can mail for free. These are the limits.',
      stops: [
        {
          at: [2, 2], t: 'No side accounts',
          says: 'Official work can’t be paid for from an unofficial fund.',
        },
        {
          at: [4, 4], t: 'Ask before a mass mailing',
          says: 'The Commission gives an opinion before it goes out.',
        },
        {
          at: [6, 6], t: 'Only your own district',
          says: 'A mass mailing can’t go outside it.',
        },
        {
          at: [7, 7], t: 'Not right before an election',
          says: 'The law it cites blocks free mass mail for the 60 days before an election the Member is running in.',
        },
        {
          at: [8, 8], t: 'What a mass mailing is',
          says: 'More than 500 nearly identical pieces in a session.',
        },
        {
          at: [9, 9], t: 'Answering mail doesn’t count',
          says: 'A reply to someone who wrote in isn’t a mass mailing.',
        },
      ],
      check: 'pf.c5',
    },
    {
      id: 'offices',
      title: 'Tell personal, committee, and leadership staff apart',
      p: 'crs-roles',
      look: 'The same person could work in three very different places. Find them.',
      stops: [
        {
          at: [4, 4], t: 'Personal, committee, leadership',
          says: 'Committee staff work for the committee, usually split between majority and minority. They don’t serve one Member’s district.',
          more: 'Senate offices have no legal limit on headcount like the House’s. Senators pay staff from an account whose size depends partly on their state’s population.',
        },
      ],
      check: 'pf.c6',
    },
  ],
  drill: ["pf.d1", "pf.d2", "pf.d3", "pf.d4", "pf.d5", "pf.d6", "pf.d7", "pf.d8", "pf.d9", "pf.d10", "pf.d11", "pf.d12", "pf.d13", "pf.d14", "pf.d15", "pf.d16", "pf.d17", "pf.d18"],
  gauntlet: ["pf.g1", "pf.g2", "pf.g3", "pf.g4", "pf.g5", "pf.g6", "pf.g7", "pf.g8", "pf.g9", "pf.g10"],
  questions: [
    {
      id: "pf.c1", tier: 3, concept: "roles", p: "crs-roles", hl: [3],
      ask: "Which role belongs to Senators but not Representatives?",
      opts: [
        { t: "Advice and consent", ok: true, why: "The Senate confirms nominations and treaties.", at: [3] },
        { t: "Oversight and investigation", why: "Both chambers do oversight.", at: [3] },
        { t: "Constituency service", why: "Both chambers serve constituents.", at: [3] },
        { t: "Legislation", why: "Both chambers legislate.", at: [3] },
      ],
    },
    {
      id: "pf.c2", tier: 3, concept: "staff", p: "crs-staff", hl: [4],
      ask: "Your boss wants a bill drafted on AI in hiring. Who usually starts it?",
      opts: [
        { t: "The legislative assistant", ok: true, why: "LAs draft bills and amendments in their issue areas.", at: [4] },
        { t: "The caseworker", why: "Caseworkers handle agency problems.", at: [6] },
        { t: "The scheduler", why: "Schedulers handle the calendar.", at: [7] },
        { t: "The legislative correspondent", why: "LCs answer mail.", at: [5] },
      ],
    },
    {
      id: "pf.c3", tier: 3, concept: "limits", p: "usc-5321", hl: [2],
      ask: "A House office already has 18 permanent staff. Can it hire a 19th permanent employee?",
      opts: [
        { t: "No", ok: true, why: "Not more than 18 permanent employees.", at: [2] },
        { t: "Yes, as one of the 4 extras", why: "The extras must be in listed categories.", at: [3, 7] },
        { t: "Yes, if the allowance covers it", why: "The headcount cap applies regardless." },
        { t: "Yes, with Ethics approval", why: "The statute has no such exception." },
      ],
    },
    {
      id: "pf.c4", tier: 3, concept: "casework", p: "privacy-552a", hl: [2, 5],
      ask: "A caseworker asks the VA about a constituent’s claim. What does the VA usually need first?",
      opts: [
        { t: "Written consent from the person", ok: true, why: "One Member’s office is not a House or committee.", at: [2] },
        { t: "Nothing; Congress is exempt", why: "The exception covers a House or committee.", at: [5] },
        { t: "A subpoena from the Member", why: "Consent is the normal route." },
        { t: "A committee vote", why: "Casework does not go through committees." },
      ],
    },
    {
      id: "pf.c5", tier: 3, concept: "frank", p: "hrule-xxiv", hl: [8, 9],
      ask: "The office replies to 2,000 constituents who wrote about the same bill. Is that a mass mailing?",
      opts: [
        { t: "No; they are direct responses", ok: true, why: "Replies to people who wrote in are excluded.", at: [9] },
        { t: "Yes; it is over 500 pieces", why: "The direct-response exception applies.", at: [8] },
        { t: "Only if sent by email", why: "The exception does not depend on format." },
        { t: "Only in an election year", why: "The definition has no such limit." },
      ],
    },
    {
      id: "pf.c6", tier: 3, concept: "offices", p: "crs-roles", hl: [4],
      ask: "Whom does a committee staffer serve?",
      opts: [
        { t: "The committee", ok: true, why: "Committee staff work for the committee, usually by party side.", at: [4] },
        { t: "One Member’s district", why: "That is personal staff." },
        { t: "The Speaker alone", why: "That is leadership staff." },
        { t: "The executive branch", why: "Committee staff are legislative employees." },
      ],
    },
    {
      id: "pf.d1", tier: 2, concept: "roles", p: "crs-roles", hl: [6],
      ask: "How old must a Representative be?",
      opts: [
        { t: "At least 25", ok: true, why: "Article I, Section 2.", at: [6] },
        { t: "At least 30", why: "That is a Senator.", at: [7] },
        { t: "At least 35", why: "That is the President." },
        { t: "At least 21", why: "The Constitution says 25." },
      ],
    },
    {
      id: "pf.d2", tier: 3, concept: "roles", p: "crs-roles", hl: [2],
      ask: "What duty do chamber rules impose on every Member?",
      opts: [
        { t: "Be present and vote", ok: true, why: "House and Senate rules require it.", at: [2] },
        { t: "Hold town halls", why: "No rule requires that." },
        { t: "Sponsor a bill each year", why: "No rule requires that." },
        { t: "Answer every letter", why: "No rule requires that." },
      ],
    },
    {
      id: "pf.d3", tier: 3, concept: "roles", p: "crs-roles", hl: [5],
      ask: "Which is not one of the three goals CRS cites?",
      opts: [
        { t: "Raising the most money", ok: true, why: "The three are reelection, influence, and good policy.", at: [5] },
        { t: "Gaining reelection", why: "That is one of the three.", at: [5] },
        { t: "Securing influence in Congress", why: "That is one of the three.", at: [5] },
        { t: "Making good public policy", why: "That is one of the three.", at: [5] },
      ],
    },
    {
      id: "pf.d4", tier: 3, concept: "staff", p: "crs-staff", hl: [5],
      ask: "Who manages the constituent mail program?",
      opts: [
        { t: "The legislative correspondent", ok: true, why: "LCs draft and manage constituent mail.", at: [5] },
        { t: "The chief of staff", why: "The chief runs the whole office.", at: [2] },
        { t: "The district office caseworker", why: "Caseworkers handle agency cases.", at: [6] },
        { t: "The legislative director", why: "LDs lead the legislative team.", at: [3] },
      ],
    },
    {
      id: "pf.d5", tier: 3, concept: "staff", p: "crs-staff", hl: [6],
      ask: "A constituent’s passport is stuck. Who handles it?",
      opts: [
        { t: "A caseworker", ok: true, why: "Caseworkers resolve issues with agencies.", at: [6] },
        { t: "A legislative assistant", why: "LAs handle policy portfolios.", at: [4] },
        { t: "The scheduler", why: "Schedulers manage the calendar.", at: [7] },
        { t: "The press secretary", why: "Not a press matter." },
      ],
    },
    {
      id: "pf.d6", tier: 4, concept: "staff", p: "crs-staff", hl: [3],
      ask: "Who supervises the legislative assistants?",
      opts: [
        { t: "The legislative director", ok: true, why: "LDs supervise and mentor legislative staff.", at: [3] },
        { t: "The scheduler", why: "Not a supervisory legislative role.", at: [7] },
        { t: "The caseworker", why: "Caseworkers are constituent staff.", at: [6] },
        { t: "A clerk on the committee staff", why: "Committee staff are separate." },
      ],
    },
    {
      id: "pf.d7", tier: 3, concept: "limits", p: "usc-5321", hl: [3, 4, 5, 6, 7],
      ask: "Which hire can count toward the 4 additional employees?",
      opts: [
        { t: "A part-time employee", ok: true, why: "Part-time employees are a listed category.", at: [4] },
        { t: "A full-time permanent LA", why: "That counts toward the 18." },
        { t: "A volunteer", why: "Volunteers are not employees." },
        { t: "A committee staffer", why: "Committee staff are paid separately." },
      ],
    },
    {
      id: "pf.d8", tier: 3, concept: "limits", p: "usc-5321", hl: [9],
      ask: "Under the statute, how long may an intern serve?",
      opts: [
        { t: "120 days per 12 months", ok: true, why: "Section 5321(c)(2).", at: [9] },
        { t: "One academic semester", why: "The test is 120 days." },
        { t: "Up to one full year", why: "The test is 120 days." },
        { t: "No limit in the statute", why: "The definition sets one.", at: [9] },
      ],
    },
    {
      id: "pf.d9", tier: 3, concept: "limits", p: "usc-5321", hl: [2],
      ask: "What account pays House Members’ staff?",
      opts: [
        { t: "The Representational Allowance", ok: true, why: "Named in subsection (a).", at: [2] },
        { t: "The Member’s campaign committee", why: "Official staff are paid with official funds." },
        { t: "The committee budget", why: "That pays committee staff." },
        { t: "Leadership office funds", why: "That pays leadership staff." },
      ],
    },
    {
      id: "pf.d10", tier: 3, concept: "casework", p: "privacy-552a", hl: [2],
      ask: "What does the Privacy Act generally bar?",
      opts: [
        { t: "Disclosure without consent", ok: true, why: "Unless an exception applies.", at: [2] },
        { t: "Collecting any records", why: "It governs disclosure." },
        { t: "Congressional hearings", why: "Unrelated." },
        { t: "All agency email", why: "Unrelated." },
      ],
    },
    {
      id: "pf.d11", tier: 4, concept: "casework", p: "privacy-552a", hl: [5],
      ask: "Which request falls in the paragraph (9) exception?",
      opts: [
        { t: "A committee, in its jurisdiction", ok: true, why: "Paragraph (9) names committees acting in jurisdiction.", at: [5] },
        { t: "One Member, for a constituent", why: "A single Member is not a House or committee." },
        { t: "A Member’s campaign", why: "Campaigns are not covered." },
        { t: "A news outlet", why: "Not covered." },
      ],
    },
    {
      id: "pf.d12", tier: 3, concept: "casework", p: "privacy-552a", hl: [2],
      ask: "Who must sign a privacy release for casework?",
      opts: [
        { t: "The record’s subject", ok: true, why: "Consent of the individual to whom the record pertains.", at: [2] },
        { t: "The Member of Congress", why: "The individual consents." },
        { t: "The agency head", why: "The agency receives the consent." },
        { t: "The office caseworker", why: "The individual consents." },
      ],
    },
    {
      id: "pf.d13", tier: 3, concept: "frank", p: "hrule-xxiv", hl: [8],
      ask: "How many identical pieces make a House mass mailing?",
      opts: [
        { t: "Over 500 a session", ok: true, why: "Clause 9.", at: [8] },
        { t: "100 or more pieces", why: "The threshold is over 500." },
        { t: "Any newsletter", why: "The count matters." },
        { t: "More than 5,000", why: "The threshold is over 500." },
      ],
    },
    {
      id: "pf.d14", tier: 3, concept: "frank", p: "hrule-xxiv", hl: [6],
      ask: "Can a Representative mass-mail a neighboring district?",
      opts: [
        { t: "No", ok: true, why: "Not outside the district from which elected.", at: [6] },
        { t: "Yes, if franked", why: "Clause 7 bars it." },
        { t: "Yes, after an advisory opinion", why: "Clause 7 bars it." },
        { t: "Only by email", why: "Clause 7 has no email exception." },
      ],
    },
    {
      id: "pf.d15", tier: 3, concept: "frank", p: "hrule-xxiv", hl: [4],
      ask: "Whom must a Member consult before a mass mailing?",
      opts: [
        { t: "The Standards Commission", ok: true, why: "For an advisory opinion.", at: [4] },
        { t: "The Committee on Ethics", why: "Clause 5 names the Commission." },
        { t: "The Postmaster General", why: "Clause 5 names the Commission." },
        { t: "The Speaker", why: "Clause 5 names the Commission." },
      ],
    },
    {
      id: "pf.d16", tier: 3, concept: "offices",
      ask: "Does the Senate cap each Senator’s staff headcount by statute, as the House does?",
      opts: [
        { t: "No", ok: true, why: "Senators pay staff from an office account sized partly by population." },
        { t: "Yes, at 18", why: "That is the House cap." },
        { t: "Yes, at 22", why: "The House allows 18 plus 4." },
        { t: "Yes, at 50", why: "No statutory cap." },
      ],
    },
    {
      id: "pf.d17", tier: 3, concept: "offices", p: "crs-roles", hl: [4],
      ask: "Where else can staff tied to a Member work, besides the personal office?",
      opts: [
        { t: "Committees and leadership", ok: true, why: "Line 4 lists both.", at: [4] },
        { t: "Agencies", why: "Agency staff are executive." },
        { t: "Campaigns, on official pay", why: "Official pay is for official work." },
        { t: "The White House staff", why: "Not congressional staff." },
      ],
    },
    {
      id: "pf.d18", tier: 4, concept: "offices",
      ask: "How is committee staff usually divided?",
      opts: [
        { t: "By majority/minority", ok: true, why: "Each side has its own staff." },
        { t: "By state", why: "Not by state." },
        { t: "By seniority", why: "Not the main division." },
        { t: "It is not divided at all", why: "Committees usually split by party." },
      ],
    },
    {
      id: "pf.g1", tier: 5, concept: "casework", p: "privacy-552a", hl: [2, 5],
      ask: "A chair asks an agency for records about many people, within the committee’s jurisdiction. Is written consent needed?",
      opts: [
        { t: "No; paragraph (9) covers it", ok: true, why: "Committees within jurisdiction are covered.", at: [5] },
        { t: "Yes, from each person named", why: "Paragraph (9) applies to committees." },
        { t: "Yes, from the chair", why: "The chair is not the record subject." },
        { t: "Only for tax records", why: "Not the test." },
      ],
    },
    {
      id: "pf.g2", tier: 5, concept: "frank", p: "hrule-xxiv", hl: [7],
      ask: "A Member faces a primary on June 2. Can the office frank a newsletter to 30,000 homes on May 15?",
      opts: [
        { t: "No; it is in the blackout", ok: true, why: "Fewer than 60 days before an election in which the Member runs.", at: [7] },
        { t: "Yes; primaries don’t count", why: "Primary elections count." },
        { t: "Yes, after an advisory opinion", why: "The opinion does not lift the blackout." },
        { t: "Yes, inside the district", why: "The blackout still applies." },
      ],
    },
    {
      id: "pf.g3", tier: 5, concept: "staff", p: "crs-staff", hl: [3, 4, 5],
      ask: "Brief your new intern: who does what on a legislative team?",
      opts: [
        { t: "LD leads; LAs own issues; LCs write", ok: true, why: "Lines 3 to 5.", at: [3, 4, 5] },
        { t: "LCs lead; LDs answer constituent mail", why: "Reversed." },
        { t: "Caseworkers draft the bills", why: "LAs draft bills." },
        { t: "The scheduler sets the policy", why: "Schedulers manage time." },
      ],
    },
    {
      id: "pf.g4", tier: 5, concept: "limits", p: "usc-5321", hl: [2, 3, 9],
      ask: "An office has 18 permanent staff and 4 part-time employees. Can it hire a paid intern too?",
      opts: [
        { t: "No; the 4 extras are full", ok: true, why: "Interns and part-time staff share the 4 additional slots.", at: [2, 3, 4] },
        { t: "Yes; interns never count", why: "Interns are a listed category." },
        { t: "Yes, if part-time", why: "Part-time staff already fill the slots.", at: [4] },
        { t: "Yes, for 120 days", why: "The 120 days defines an intern; it adds no slot.", at: [9] },
      ],
    },
    {
      id: "pf.g5", tier: 4, concept: "roles", p: "crs-roles", hl: [7],
      ask: "A 29-year-old wins a Senate seat. Can they take office?",
      opts: [
        { t: "Not until age 30", ok: true, why: "Article I, Section 3 sets 30.", at: [7] },
        { t: "Yes; 25 is enough", why: "25 is for the House." },
        { t: "Yes, with Senate consent", why: "The Senate cannot waive it." },
        { t: "Yes, if a citizen nine years", why: "Age is a separate test." },
      ],
    },
    {
      id: "pf.g6", tier: 5, concept: "frank", p: "hrule-xxiv", hl: [2],
      ask: "Supporters offer to fund a private account for the office’s newsletter. What does Rule XXIV say?",
      opts: [
        { t: "Barred by clause 1(a)", ok: true, why: "Clause 1(a).", at: [2] },
        { t: "Allowed if disclosed", why: "Clause 1(a) bars them." },
        { t: "Allowed under $500", why: "No dollar exception." },
        { t: "Allowed, but for newsletters only", why: "Newsletter funds are included in the ban." },
      ],
    },
    {
      id: "pf.g7", tier: 5, concept: "offices", p: "crs-roles", hl: [4],
      ask: "A committee staffer is asked to draft a press release for one Member’s reelection. What is wrong?",
      opts: [
        { t: "No campaign work on official time", ok: true, why: "Committee staff serve the committee, on official funds." },
        { t: "Nothing; staff may help", why: "Official resources are for official work." },
        { t: "Only the release’s format", why: "The purpose is the problem." },
        { t: "Only if it is done in the office", why: "The work itself is the problem." },
      ],
    },
    {
      id: "pf.g8", tier: 5, concept: "roles", p: "crs-roles", hl: [2, 3],
      ask: "Your boss asks where the Constitution lists a Member’s duties. What do you say?",
      opts: [
        { t: "It sets only qualifications", ok: true, why: "It is silent on duties.", at: [2] },
        { t: "Article I, Section 8, clause 18", why: "That lists Congress’s powers." },
        { t: "Article II, Section 1", why: "That is the President." },
        { t: "The 17th Amendment", why: "That concerns Senate elections." },
      ],
    },
    {
      id: "pf.g9", tier: 4, concept: "staff", p: "crs-staff", hl: [7],
      ask: "Who would book your boss’s flights home for a district event?",
      opts: [
        { t: "The scheduler", ok: true, why: "Schedulers coordinate travel.", at: [7] },
        { t: "The legislative director", why: "Policy role.", at: [3] },
        { t: "The caseworker", why: "Agency cases.", at: [6] },
        { t: "The LC", why: "Mail.", at: [5] },
      ],
    },
    {
      id: "pf.g10", tier: 5, concept: "casework", p: "privacy-552a", hl: [2],
      ask: "A constituent calls about a relative’s IRS problem. The relative hasn’t signed anything. What do you do?",
      opts: [
        { t: "Get the relative’s signed release", ok: true, why: "Consent comes from the record’s subject.", at: [2] },
        { t: "Ask the IRS directly", why: "The IRS needs the subject’s consent." },
        { t: "Have the caller sign", why: "The caller is not the subject." },
        { t: "Ask a committee to request it", why: "Casework is not committee business." },
      ],
    },
  ],
}
