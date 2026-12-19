import type { Module } from '../types'

export const m1: Module = {
  id: 'm1',
  num: 1,
  title: 'Anatomy of a bill',
  blurb:
    'Every bill has the same skeleton: a header that tells you its history, an enacting clause, a short title, sometimes findings, then the operative sections, definitions, and money. Learn to find each part quickly and to tell which parts actually do something.',
  objectives: [
    'Read a bill header: Congress, session, sponsor, cosponsors, referral',
    'Tell a primary referral from an additional one',
    'Tell the enacting clause, short title, and table of contents apart, and know what each does',
    'Separate binding provisions from findings and sense-of-Congress language',
    'Find the general rule, exceptions, special rules, definitions, and authorizations in a section',
  ],
  concepts: [
    {
      id: 'header',
      title: 'The header is a history in miniature',
      p: 'tid-is-head',
      body: [
        'Top to bottom: Congress and session, bill number, long title, chamber, date of introduction, then one sentence naming the sponsor, the original cosponsors in parentheses, and the referral.',
        '{Mr. Cruz (for himself, Ms. Klobuchar, …) introduced the following bill}: the name outside the parentheses is the **sponsor**. Everyone inside is an **original cosponsor**. Cosponsors who sign on later are not listed here.',
        '{read twice and referred to the Committee on Commerce, Science, and Transportation}: Senate bills are formally "read twice" before referral. The committee named is where the bill now sits.',
        'The long title ("To require covered platforms…, and for other purposes") describes the bill. It is not operative, and "for other purposes" warns that the bill may do more than the title says.',
      ],
      check: 'm1.c1',
    },
    {
      id: 'referral',
      title: 'Multiple referral',
      p: 'pr-head',
      body: [
        'The House can send one bill to several committees. The first committee named is the **primary** committee. Others follow "and in addition to", and each is limited to the provisions within its jurisdiction.',
        '{for a period to be subsequently determined by the Speaker} means the additional committees have no fixed deadline yet. The Speaker can set one later.',
        'The Senate almost always refers a bill to a single committee, the one with jurisdiction over its predominant subject.',
      ],
      check: 'm1.c2',
    },
    {
      id: 'enacting',
      title: 'Enacting clause, short title, table of contents',
      p: 'pr-body',
      hl: [1, 2, 3, 4],
      body: [
        '{Be it enacted by the Senate and House of Representatives of the United States of America in Congress assembled} is the **enacting clause**, required by law (1 U.S.C. 101). Striking it kills the bill, which is why a motion to "strike the enacting clause" exists in the House.',
        'Joint resolutions use a resolving clause instead: "Resolved by the Senate and House of Representatives…". Simple resolutions begin "Resolved, That".',
        'Section 1 usually gives the **short title**: the name you cite the Act by. A **table of contents** follows in longer bills. It is a map and does not change what the sections mean.',
      ],
      check: 'm1.c3',
    },
    {
      id: 'findings',
      title: 'Findings and sense of Congress do not bind',
      p: 'pr-body',
      hl: [5, 6, 7, 8],
      focus: ['v'],
      body: [
        '**Findings** state why Congress is acting. **Sense of Congress** (or "Sense of the Senate") sections state an opinion. Neither creates a duty, and the verb usually gives it away: {should}, not {shall}.',
        'They matter because they show intent and signal politics. Do not read them as requirements. A staffer who reports "the bill requires NIST to publish results" when the only text is a sense-of-Congress section has made a real error.',
        'A sense-of-Congress section in an enacted law still has no binding effect.',
      ],
      check: 'm1.c4',
    },
    {
      id: 'operative',
      title: 'Inside an operative section',
      p: 'pr-body',
      hl: [9, 10, 11, 12, 13],
      body: [
        'Operative sections follow a predictable order: the general rule (often headed ^In General^), then exceptions, special rules, and limits. Read the whole section before deciding what it does. The exception in (b) changes the rule in (a).',
        '- An **exception** removes cases from the rule ({shall not apply to}).',
        '- A **special rule** changes how the rule applies to a group ({In the case of an agency with fewer than 500 employees}).',
        '- A **termination** or **sunset** date ends the program.',
        'Headings help you navigate but cannot override the text under them.',
      ],
      check: 'm1.c5',
    },
    {
      id: 'tail',
      title: 'Definitions, money, and the end matter',
      p: 'pr-body',
      hl: [14, 15, 16, 17, 18, 19],
      body: [
        'Definitions often sit in their own section near the end, scoped by a lead-in: {In this Act:} applies everywhere in the Act; "In this section" or "In this subsection" applies only there. Always check the scope.',
        'A defined term means what the definition says. "Director" here means only the NIST Director, even in a section that never names NIST.',
        'An **authorization of appropriations** ({There is authorized to be appropriated}) permits funding; it provides no money by itself. Only a later appropriations Act does that.',
        'Other end matter: severability ("If any provision… is held invalid…"), effective dates, and rules of construction ("Nothing in this Act shall be construed…").',
      ],
      check: 'm1.c6',
    },
  ],
  pretest: ['m1.d1', 'm1.d5', 'm1.d8', 'm1.d11', 'm1.d14'],
  drill: [
    'm1.d1', 'm1.d2', 'm1.d3', 'm1.d4', 'm1.d5', 'm1.d6', 'm1.d7', 'm1.d8',
    'm1.d9', 'm1.d10', 'm1.d11', 'm1.d12', 'm1.d13', 'm1.d14', 'm1.d15', 'm1.d16',
  ],
  gauntlet: ['m1.g1', 'm1.g2', 'm1.g3', 'm1.g4', 'm1.g5', 'm1.g6', 'm1.g7', 'm1.g8', 'm1.g9', 'm1.g10'],
  questions: [
    // Concept checks
    {
      id: 'm1.c1', tier: 2, concept: 'header', p: 'tid-is-head',
      ask: 'Who is the sponsor of S. 146?',
      opts: [
        { t: 'Mr. Cruz', ok: true, why: 'The name before "(for himself, …)" is the sponsor.' },
        { t: 'Ms. Klobuchar', why: 'First name inside the parentheses: an original cosponsor, not the sponsor.' },
        { t: 'Mr. Peters', why: 'Last listed cosponsor. Order inside the parentheses does not make anyone the sponsor.' },
        { t: 'The Committee on Commerce, Science, and Transportation', why: 'The committee received the bill by referral. Committees can report bills but did not sponsor this one.' },
      ],
    },
    {
      id: 'm1.c2', tier: 3, concept: 'referral', p: 'pr-head',
      ask: 'Under this referral, which committee is primary?',
      opts: [
        { t: 'Science, Space, and Technology', ok: true, why: 'The committee named first is primary. Others follow "and in addition to".' },
        { t: 'Oversight and Government Reform', why: 'Named after "and in addition to", so it is an additional committee, limited to provisions in its jurisdiction.' },
        { t: 'Both equally', why: 'Multiple referral still names one primary committee.' },
        { t: 'Whichever reports first', why: 'Primary status comes from the referral itself, not reporting order.' },
      ],
    },
    {
      id: 'm1.c3', tier: 2, concept: 'enacting', p: 'pr-head', hl: [1],
      ask: 'What is line 1?',
      opts: [
        { t: 'The enacting clause', ok: true, why: 'Required by 1 U.S.C. 101. Without it, nothing is enacted.' },
        { t: 'The long title', why: 'The long title begins "To …" and sits in the header.' },
        { t: 'The resolving clause', why: 'Resolving clauses begin "Resolved" and appear in resolutions.' },
        { t: 'A finding', why: 'Findings begin "Congress finds" and appear in a section of their own.' },
      ],
    },
    {
      id: 'm1.c4', tier: 3, concept: 'findings', p: 'pr-body', hl: [7, 8],
      ask: 'Does section 3 require the Director to publish pilot results?',
      opts: [
        { t: 'No; it is a nonbinding sense of Congress', ok: true, why: 'Sense-of-Congress sections express opinion only.' },
        { t: 'Yes, once the bill is enacted', why: 'Enactment does not make an opinion binding. The verb is still "should".' },
        { t: 'Yes, because it refers to section 4', why: 'Referring to an operative section does not borrow its force.' },
        { t: 'Only if the Director agrees', why: 'There is no duty to agree or disagree with. It is simply nonbinding.' },
      ],
    },
    {
      id: 'm1.c5', tier: 3, concept: 'operative', p: 'pr-body', hl: [10, 11],
      ask: 'An agency uses a covered AI system solely for national security purposes. Must the Director test it under the pilot?',
      opts: [
        { t: 'No. Subsection (b) excepts it from subsection (a)', ok: true, why: 'The exception removes these systems from the general rule.' },
        { t: 'Yes. Subsection (a) covers every covered AI system', why: 'Subsection (a) alone would, but (b) carves this case out. Read the whole section.' },
        { t: 'Yes, but it may be done jointly with another agency', why: 'Joint testing is the special rule for small agencies in (c), a different provision.' },
        { t: 'Only until September 30, 2030', why: 'That is when the whole program ends. It does not affect the exception.' },
      ],
    },
    {
      id: 'm1.c6', tier: 3, concept: 'tail', p: 'pr-body', hl: [18, 19],
      ask: 'If this bill is enacted, does NIST receive $10,000,000 for fiscal year 2027?',
      opts: [
        { t: 'No. It only authorizes appropriations', ok: true, why: 'Authorizations permit funding; appropriations provide it.' },
        { t: 'Yes, automatically each year', why: 'That would be mandatory spending, which requires language like "there is appropriated" or "out of any money in the Treasury not otherwise appropriated".' },
        { t: 'Yes, if OMB approves', why: 'OMB cannot turn an authorization into an appropriation.' },
        { t: 'No, because the amount is a ceiling for 2027–2030 combined', why: '"For each of fiscal years" makes it per year. But the main issue is that no money is provided at all.' },
      ],
    },

    // Drill
    {
      id: 'm1.d1', tier: 2, concept: 'header', p: 'tid-is-head',
      ask: 'What does "1st Session" in the header tell you?',
      opts: [
        { t: 'It was introduced during the first year of the 119th Congress', ok: true, why: 'Each Congress has two sessions, roughly one per year. S. 146 came in January 2025.' },
        { t: 'It was the first bill introduced that session', why: 'That is not what "session" means. Its number, 146, shows other bills came first.' },
        { t: 'It will get one round of floor debate', why: 'Session has nothing to do with debate rounds.' },
        { t: 'Its sponsor is in their first term', why: 'The header says nothing about the sponsor\'s seniority.' },
      ],
    },
    {
      id: 'm1.d2', tier: 3, concept: 'header', p: 'tid-is-head',
      ask: 'A senator cosponsored S. 146 in March 2025. Where do they appear in this header?',
      opts: [
        { t: 'Nowhere. The introduced print lists only original cosponsors', ok: true, why: 'Later cosponsors are tracked on Congress.gov, not added to the introduced text.' },
        { t: 'At the end of the parenthetical list', why: 'The introduced print is not reprinted when cosponsors are added.' },
        { t: 'In a separate "additional cosponsors" line', why: 'Introduced prints have no such line.' },
        { t: 'In the long title', why: 'The long title describes the bill, not its supporters.' },
      ],
    },
    {
      id: 'm1.d3', tier: 3, concept: 'header', p: 'tid-is-head',
      ask: 'The long title ends "and for other purposes." What should that tell you as a reader?',
      opts: [
        { t: 'The bill may contain provisions the title does not describe, so read the body', ok: true, why: 'It is a catch-all. Never summarize a bill from its title alone.' },
        { t: 'The bill delegates unspecified purposes to an agency', why: 'It says nothing about delegation.' },
        { t: 'The title is legally binding on how the bill is read', why: 'Titles may help resolve ambiguity, but cannot override clear text.' },
        { t: 'The bill is an omnibus', why: 'Very short bills use the phrase too. It signals nothing about size.' },
      ],
    },
    {
      id: 'm1.d4', tier: 4, concept: 'referral', p: 'pr-head',
      ask: 'The Oversight Committee wants to amend section 6 (funding for the NIST pilot). Under this referral, can it?',
      opts: [
        { t: 'Only if section 6 is within Oversight\'s jurisdiction', ok: true, why: 'Additional committees are limited to their own jurisdiction.' },
        { t: 'Yes. Any committee the bill is referred to may amend any part of it', why: 'The referral language specifically limits each committee.' },
        { t: 'No. Only the primary committee can ever amend a bill', why: 'Additional committees can mark up and report provisions in their jurisdiction.' },
        { t: 'Yes, once the Speaker sets a deadline', why: 'A deadline sets timing, not scope.' },
      ],
    },
    {
      id: 'm1.d5', tier: 2, concept: 'referral',
      ask: 'Which is typical of Senate referral practice?',
      opts: [
        { t: 'A bill goes to the one committee with jurisdiction over its predominant subject', ok: true, why: 'The Senate rarely uses multiple referral.' },
        { t: 'A bill goes to every committee whose jurisdiction it touches', why: 'That describes House practice, which uses "and in addition to" referrals.' },
        { t: 'The Majority Leader decides with no reference to jurisdiction', why: 'The Parliamentarian advises on referral based on Senate Rule XXV jurisdiction.' },
        { t: 'Senate bills skip committee', why: 'Bills can be placed directly on the calendar, but referral is the norm.' },
      ],
    },
    {
      id: 'm1.d6', tier: 3, concept: 'enacting',
      ask: 'In House floor action, a successful motion to strike the enacting clause would:',
      opts: [
        { t: 'Kill the bill', ok: true, why: 'Without an enacting clause the bill enacts nothing.' },
        { t: 'Strike section 1, the short title', why: 'The enacting clause precedes section 1 and is a separate element.' },
        { t: 'Convert the bill into a resolution', why: 'Changing the measure type is not how it works.' },
        { t: 'Delay the vote until the clause is redrafted', why: 'It is a killing motion, not a delay.' },
      ],
    },
    {
      id: 'm1.d7', tier: 3, concept: 'enacting',
      ask: 'A measure begins "Resolved by the Senate and House of Representatives of the United States of America in Congress assembled". It is most likely:',
      opts: [
        { t: 'A joint resolution', ok: true, why: 'Joint resolutions use this resolving clause.' },
        { t: 'A bill', why: 'Bills begin "Be it enacted".' },
        { t: 'A simple resolution', why: 'Simple resolutions begin "Resolved, That" and name only one chamber.' },
        { t: 'A committee report', why: 'Reports do not have enacting or resolving clauses.' },
      ],
    },
    {
      id: 'm1.d8', tier: 4, concept: 'enacting', p: 'pr-body', hl: [3, 4],
      ask: 'The table of contents lists section 4 as "Pilot program", but section 4 also contains a termination date. Does the table limit section 4 to the pilot\'s creation?',
      opts: [
        { t: 'No. The table is a navigation aid and does not change what a section says', ok: true, why: 'Tables of contents and headings do not override operative text.' },
        { t: 'Yes. The table controls the scope of each section', why: 'It does not. Read the section itself.' },
        { t: 'Yes, but only for enacted bills', why: 'Enactment does not change the table\'s role.' },
        { t: 'Only if the termination conflicts with the title', why: 'There is no conflict to resolve, and the table would not win if there were.' },
      ],
    },
    {
      id: 'm1.d9', tier: 3, concept: 'findings', p: 'pr-body', hl: [5, 6],
      ask: 'Section 2 says agencies "should test" AI systems. A reporter asks if the bill requires testing. Best answer?',
      opts: [
        { t: 'Section 2 does not; section 4 requires a NIST pilot', ok: true, why: 'Point to the operative section. Findings never create duties.' },
        { t: 'Yes, section 2 requires all agencies to test', why: 'That treats a finding as a mandate.' },
        { t: 'No, nothing in the bill requires any testing', why: 'Section 4 does impose a duty, on the Director.' },
        { t: 'Yes, but only after enactment and only for benefits systems', why: 'Even after enactment section 2 creates no duty.' },
      ],
    },
    {
      id: 'm1.d10', tier: 4, concept: 'findings',
      ask: 'Why might an office still care about a findings section that binds no one?',
      opts: [
        { t: 'It shows purpose and signals the politics', ok: true, why: 'Findings carry evidentiary and political weight even though they are not operative.' },
        { t: 'Courts must follow findings when interpreting the operative text', why: 'Courts may consider them, but are not bound by them.' },
        { t: 'Findings set the effective date for the operative sections', why: 'Effective dates are operative provisions, usually near the end.' },
        { t: 'Agencies must report on each finding', why: 'Only an operative provision could require reports.' },
      ],
    },
    {
      id: 'm1.d11', tier: 4, concept: 'operative', p: 'pr-body', hl: [12],
      ask: 'An agency has 300 employees. What does subsection (c) let the Director do?',
      opts: [
        { t: 'Conduct that agency\'s required testing jointly with another agency', ok: true, why: 'A special rule changes how the requirement applies; it does not remove it.' },
        { t: 'Skip testing for that agency', why: 'That would be an exception. Testing is still required; only the method changes.' },
        { t: 'Require that agency to test its own systems', why: 'The duty stays with the Director.' },
        { t: 'Nothing; small agencies are outside the pilot', why: 'Nothing excludes them. (c) assumes they are in.' },
      ],
    },
    {
      id: 'm1.d12', tier: 3, concept: 'operative', p: 'pr-body', hl: [13],
      ask: 'What happens to the pilot program on October 1, 2030?',
      opts: [
        { t: 'It no longer exists; it terminated on September 30, 2030', ok: true, why: 'Termination dates end the program. Continuing it would require new law.' },
        { t: 'It continues until funds run out', why: 'The termination date controls, whatever money is left.' },
        { t: 'It becomes permanent', why: 'Nothing says that. Termination means it ends.' },
        { t: 'It is renewed for one year automatically', why: 'There is no renewal clause.' },
      ],
    },
    {
      id: 'm1.d13', tier: 5, concept: 'tail', p: 'pr-body', hl: [10, 17],
      ask: 'Section 4(a) says "The Director". Who must carry out the pilot?',
      opts: [
        { t: 'The Director of NIST, as defined in section 5(2)', ok: true, why: 'Definitions scoped "In this Act" apply everywhere. Always trace a capitalized actor to its definition.' },
        { t: 'The Director of OMB, who oversees agency technology', why: 'Plausible in the real world, but the definition controls.' },
        { t: 'Each agency\'s director', why: '"The Director" is a defined, singular actor.' },
        { t: 'Unclear; the bill never says', why: 'Section 5(2) says exactly who.' },
      ],
    },
    {
      id: 'm1.d14', tier: 3, concept: 'tail',
      ask: 'A definition begins "In this section:". It appears in section 7. Does it apply in section 9?',
      opts: [
        { t: 'No. Its scope is limited to section 7', ok: true, why: 'Check the lead-in every time. The same word can be defined differently in different sections.' },
        { t: 'Yes. Definitions apply throughout an Act', why: 'Only if scoped "In this Act". This one is narrower.' },
        { t: 'Yes, if section 9 uses the same term', why: 'Using the term does not import a definition limited to another section.' },
        { t: 'Only if section 9 comes after section 7', why: 'Order does not matter; scope does.' },
      ],
    },
    {
      id: 'm1.d15', tier: 4, concept: 'tail', p: 'tid-sec4', hl: [12, 13],
      ask: 'A court strikes down section 3 of the TAKE IT DOWN Act. Under section 5, what happens to section 2?',
      opts: [
        { t: 'It remains in effect', ok: true, why: 'A severability clause says the rest of the Act survives if one provision fails.' },
        { t: 'It falls too, because the Act is a single package', why: 'That is what an inseverability clause would say. This is the opposite.' },
        { t: 'It is suspended until Congress reenacts section 3', why: 'Nothing in section 5 suspends anything.' },
        { t: 'It survives only if the FTC certifies it', why: 'The FTC has no role in severability.' },
      ],
    },
    {
      id: 'm1.d16', tier: 5, concept: 'operative',
      ask: 'A section is headed "Prohibition on sale of data", but its text only requires notice before a sale. What does it do?',
      opts: [
        { t: 'Requires notice. Headings cannot override the text', ok: true, why: 'Headings and titles help with ambiguity but cannot change clear text.' },
        { t: 'Prohibits the sale. The heading states the purpose', why: 'The heading misdescribes the text, and the text wins.' },
        { t: 'Both: the heading prohibits and the text adds notice', why: 'Headings do not create obligations.' },
        { t: 'Nothing, because heading and text conflict', why: 'There is no void-for-conflict rule here. The text operates.' },
      ],
    },

    // Gauntlet
    {
      id: 'm1.g1', tier: 3, concept: 'header', p: 'tid-is-head',
      ask: 'How many original cosponsors did S. 146 have?',
      opts: [
        { t: '19', ok: true, why: 'Count the names inside the parentheses; the sponsor is not a cosponsor.' },
        { t: '20', why: 'That counts Mr. Cruz, who is the sponsor.' },
        { t: '1', why: 'There are many names in the parentheses.' },
        { t: 'Cannot be told from the header', why: 'Original cosponsors are listed right there.' },
      ],
    },
    {
      id: 'm1.g2', tier: 4, concept: 'referral', p: 'pr-head',
      ask: 'What does "for a period to be subsequently determined by the Speaker" govern?',
      opts: [
        { t: 'How long the additional committee has to consider its provisions', ok: true, why: 'The Speaker can later set a time limit for additional committees.' },
        { t: 'When the bill must reach the floor', why: 'Floor scheduling is a separate matter, usually through a special rule.' },
        { t: 'How long the primary committee has to report', why: 'The phrase attaches to the additional referral.' },
        { t: 'When the bill takes effect', why: 'Effective dates are in the text, not the referral.' },
      ],
    },
    {
      id: 'm1.g3', tier: 4, concept: 'findings',
      ask: 'An enacted appropriations law contains "It is the sense of Congress that the Department should prioritize AI workforce training." Is the Department bound?',
      opts: [
        { t: 'No. Sense-of-Congress language is nonbinding, even in enacted law', ok: true, why: 'Being in a public law does not change the provision\'s nature.' },
        { t: 'Yes, because it was enacted', why: 'Enactment does not turn an opinion into a duty.' },
        { t: 'Yes, because appropriations laws bind agencies', why: 'Appropriations laws bind through their operative terms, not sense language.' },
        { t: 'Yes, but only for that fiscal year', why: 'It is not binding in any year.' },
      ],
    },
    {
      id: 'm1.g4', tier: 5, concept: 'operative', p: 'pr-body', hl: [10, 11, 12],
      ask: 'A small agency (200 employees) uses a covered AI system solely for national security purposes. What does section 4 require?',
      opts: [
        { t: 'Nothing for this system', ok: true, why: 'The special rule only changes how required testing happens. No testing is required here.' },
        { t: 'Joint testing with another agency under (c)', why: '(c) applies only to testing "required under subsection (a)", and (b) removes this system from (a).' },
        { t: 'Testing by the Director under (a)', why: 'The exception applies.' },
        { t: 'Testing, but only before September 30, 2030', why: 'The termination date does not revive the excepted system.' },
      ],
    },
    {
      id: 'm1.g5', tier: 3, concept: 'tail', p: 'pr-body', hl: [16],
      ask: 'An agency uses an AI chatbot to answer general questions about office hours. Is it a "covered AI system"?',
      opts: [
        { t: 'No; it plays no role in benefit eligibility', ok: true, why: 'Defined terms are narrower than their ordinary meaning.' },
        { t: 'Yes. It is an AI system used by an agency', why: 'That is the ordinary meaning; the definition is narrower.' },
        { t: 'Yes, if it uses machine learning', why: 'The definition turns on use, not technique.' },
        { t: 'Only if NIST designates it for the pilot', why: 'The statute defines it; NIST cannot expand it.' },
      ],
    },
    {
      id: 'm1.g6', tier: 4, concept: 'tail',
      ask: '"There is authorized to be appropriated such sums as may be necessary to carry out this section." What does that do?',
      opts: [
        { t: 'It permits funding at any level but provides none', ok: true, why: 'Open-ended authorization still leaves funding to an appropriations Act.' },
        { t: 'Gives the agency whatever it certifies as necessary', why: 'No money is provided.' },
        { t: 'Caps funding at the prior year\'s level', why: 'It sets no cap at all.' },
        { t: 'Makes the program mandatory spending', why: 'Mandatory spending needs language that actually appropriates.' },
      ],
    },
    {
      id: 'm1.g7', tier: 3, concept: 'enacting',
      ask: 'Which element does a bill legally require?',
      opts: [
        { t: 'An enacting clause', ok: true, why: 'Required by 1 U.S.C. 101.' },
        { t: 'A short title', why: 'Common, but many bills have none.' },
        { t: 'Findings', why: 'Optional and increasingly discouraged.' },
        { t: 'A table of contents', why: 'Only longer bills include one.' },
      ],
    },
    {
      id: 'm1.g8', tier: 5, concept: 'tail', p: 'tid-enforce', hl: [5],
      ask: '"Nothing in this Act shall be construed to limit the authority of the Federal Trade Commission under any other provision of law." What kind of provision is this?',
      opts: [
        { t: 'A rule of construction', ok: true, why: 'It preserves existing FTC authority so no one argues the Act narrowed it.' },
        { t: 'A grant of new authority to the FTC', why: 'It grants nothing. It preserves what exists.' },
        { t: 'A limit on the FTC', why: 'It says the opposite.' },
        { t: 'A sense-of-Congress statement', why: 'It is binding interpretive direction, not opinion.' },
      ],
    },
    {
      id: 'm1.g9', tier: 4, concept: 'header',
      ask: 'You see "Reported with an amendment" and a later date in a Senate bill\'s header. Which version are you holding?',
      opts: [
        { t: 'The reported version (RS)', ok: true, why: 'The header grows as the bill moves: introduced, then reported.' },
        { t: 'The introduced version', why: 'Introduced prints have no reported line.' },
        { t: 'The engrossed version, as passed by the Senate', why: 'Engrossed texts are headed "An Act".' },
        { t: 'The enrolled version', why: 'The enrolled text has no committee reporting line.' },
      ],
    },
    {
      id: 'm1.g10', tier: 5, concept: 'findings', p: 'pr-body',
      ask: 'Which section of this practice bill imposes a legal duty on someone?',
      opts: [
        { t: 'Section 4', ok: true, why: '"The Director shall carry out" is a duty.' },
        { t: 'Section 2', why: 'A finding using "should".' },
        { t: 'Section 3', why: 'Sense of Congress using "should".' },
        { t: 'Section 6', why: 'An authorization of appropriations permits funding. It obligates no one.' },
      ],
    },
  ],
}
