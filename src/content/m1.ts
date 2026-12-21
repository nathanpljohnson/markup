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
      look: 'Read it from top to bottom. Each line tells you something about where the bill has been.',
      stops: [
        {
          at: [1, 3], head: true, t: 'Congress, session, bill number',
          says: 'These three lines identify the bill. Numbers start over with each new Congress.',
        },
        {
          at: [4, 4], head: true, t: 'The long title',
          says: 'It describes the bill and does nothing by itself. {and for other purposes} warns you the bill may do more than the title says.',
        },
        {
          at: [5, 6], head: true, t: 'Where and when it was introduced',
          says: 'In the Senate, on January 16, 2025.',
        },
        {
          at: [7, 7], head: true, t: 'Sponsor, cosponsors, referral',
          says: 'The name outside the parentheses is the **sponsor**. The others are **original cosponsors**. Anyone who signs on later isn’t listed here. Senate bills are formally {read twice} before going to a committee, and the committee named got the bill at introduction.',
        },
        {
          at: [1, 1], t: 'The header ends here',
          says: 'The enacting clause starts the bill itself. Everything above it is a label, not law.',
        },
      ],
      check: 'm1.c1',
    },
    {
      id: 'referral',
      title: 'Multiple referral',
      p: 'pr-head',
      look: 'Read the long sentence in the header. How many committees got this bill?',
      stops: [
        {
          at: [7, 7], head: true, t: 'One primary committee, then the rest',
          says: 'The first one named, Science, is the **primary** committee. {in addition to} brings in Oversight, which is limited to the parts within its jurisdiction.',
          why: '{for a period to be subsequently determined by the Speaker} means the second committee has no deadline yet. The Speaker can set one later, so it can’t hold the bill forever.',
        },
        {
          at: [5, 5], head: true, t: 'This is a House habit',
          says: 'The Senate almost always sends a bill to one committee, the one with jurisdiction over its main subject.',
        },
      ],
      check: 'm1.c2',
    },
    {
      id: 'enacting',
      title: 'Enacting clause, short title, table of contents',
      p: 'pr-body',
      look: 'The first lines name the bill and map it. Check what they do and don’t do.',
      stops: [
        {
          at: [2, 2], t: 'Short title',
          says: 'The name you cite the Act by. Just before it, every bill has an **enacting clause**: “Be it enacted by the Senate and House of Representatives of the United States of America in Congress assembled”. The law requires those words (1 U.S.C. 101). If the House agrees to strike them, the bill is dead.',
          change: 'A joint resolution says “Resolved by the Senate and House of Representatives” instead. A simple resolution starts “Resolved, That”.',
        },
        {
          at: [3, 4], t: 'Table of contents',
          says: 'A map for longer bills. It doesn’t change what the sections mean.',
        },
      ],
      check: 'm1.c3',
    },
    {
      id: 'findings',
      title: 'Findings and sense of Congress do not bind',
      p: 'pr-body',
      look: 'Compare the verbs in sections 2 and 3 with {shall} in section 4.',
      stops: [
        {
          at: [5, 6], t: 'Findings say why',
          says: 'Congress explains why it’s acting. {should} creates no duty.',
        },
        {
          at: [7, 8], t: 'Sense of Congress says what it hopes',
          says: 'An opinion. It has no binding effect, even in an enacted law. Tell your boss “the bill requires NIST to publish results” because of this line, and you’ve made a real mistake.',
          change: '“The Director shall publish” would make it a duty. The verb is the whole difference.',
        },
      ],
      check: 'm1.c4',
    },
    {
      id: 'operative',
      title: 'Inside an operative section',
      p: 'pr-body',
      look: 'Read the whole section before you say what it does. Later lines change the first one.',
      stops: [
        {
          at: [9, 10], t: 'The general rule',
          says: 'It usually comes first, under a heading like ^In General^. Headings help you find your way, but they can’t override the text under them.',
        },
        {
          at: [11, 11], t: 'Exception',
          says: '{shall not apply to} takes cases out of the rule. National security systems are out.',
        },
        {
          at: [12, 12], t: 'Special rule',
          says: '{In the case of an agency with fewer than 500 employees} changes how the rule works for one group. Small agencies still get tested. The Director may do it jointly.',
        },
        {
          at: [13, 13], t: 'Termination',
          says: 'The program ends on this date. You’ll also hear this called a **sunset**.',
        },
      ],
      check: 'm1.c5',
    },
    {
      id: 'tail',
      title: 'Definitions, money, and the end matter',
      p: 'pr-body',
      look: 'The end of a bill holds the parts people skip. Start with how far the definitions reach.',
      stops: [
        {
          at: [14, 15], t: 'Check the reach',
          says: '{In this Act:} covers every section. “In this section” or “In this subsection” would cover only that unit.',
        },
        {
          at: [17, 17], t: '“Director” is defined',
          says: 'It means only the NIST Director, even in section 4, which never mentions NIST.',
        },
        {
          at: [18, 19], t: 'This permits money. It doesn’t provide any.',
          says: '{There is authorized to be appropriated} is an **authorization**. The money itself takes a separate appropriation. Other end matter to expect: severability, effective dates, and rules of construction (“Nothing in this Act shall be construed…”).',
        },
      ],
      check: 'm1.c6',
    },
  ],
  drill: [
    'm1.d1', 'm1.d2', 'm1.d3', 'm1.d4', 'm1.d5', 'm1.d6', 'm1.d7', 'm1.d8',
    'm1.d9', 'm1.d10', 'm1.d11', 'm1.d12', 'm1.d13', 'm1.d14', 'm1.d15', 'm1.d16',
    'm1.d17', 'm1.d18', 'm1.d19', 'm1.d20', 'm1.d21', 'm1.d22', 'm1.d23', 'm1.d24',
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
        { t: 'The enacting clause', ok: true, why: 'Required by 1 U.S.C. 101. Without it, nothing is enacted.', at: [1] },
        { t: 'The long title', why: 'The long title begins "To …" and sits in the header.' },
        { t: 'The resolving clause', why: 'Resolving clauses begin "Resolved" and appear in resolutions.' },
        { t: 'A finding', why: 'Findings begin "Congress finds" and appear in a section of their own.' },
      ],
    },
    {
      id: 'm1.c4', tier: 3, concept: 'findings', p: 'pr-body', hl: [7, 8],
      ask: 'Does section 3 require the Director to publish pilot results?',
      opts: [
        { t: 'No; it is a nonbinding sense of Congress', ok: true, why: 'Sense-of-Congress sections express opinion only.', at: [8] },
        { t: 'Yes, once the bill is enacted', why: 'Enactment does not make an opinion binding. The verb is still "should".' },
        { t: 'Yes, because it refers to section 4', why: 'Referring to an operative section does not borrow its force.' },
        { t: 'Only if the Director agrees', why: 'There is no duty to agree or disagree with. It is simply nonbinding.' },
      ],
    },
    {
      id: 'm1.c5', tier: 3, concept: 'operative', p: 'pr-body', hl: [10, 11],
      ask: 'An agency uses a covered AI system solely for national security purposes. Must the Director test it under the pilot?',
      opts: [
        { t: 'No. Subsection (b) excepts it from subsection (a)', ok: true, why: 'The exception removes these systems from the general rule.', at: [11] },
        { t: 'Yes. Subsection (a) covers every covered AI system', why: 'Subsection (a) alone would, but (b) carves this case out. Read the whole section.', at: [10] },
        { t: 'Yes, but it may be done jointly with another agency', why: 'Joint testing is the special rule for small agencies in (c), a different provision.', at: [12] },
        { t: 'Only until September 30, 2030', why: 'That is when the whole program ends. It does not affect the exception.', at: [13] },
      ],
    },
    {
      id: 'm1.c6', tier: 3, concept: 'tail', p: 'pr-body', hl: [18, 19],
      ask: 'If this bill is enacted, does NIST receive $10,000,000 for fiscal year 2027?',
      opts: [
        { t: 'No. It only authorizes appropriations', ok: true, why: 'Authorizations permit funding; appropriations provide it.', at: [19] },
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
        { t: 'It was introduced in the first year of the 119th Congress', ok: true, why: 'Each Congress has two sessions, roughly one per year. S. 146 came in January 2025.' },
        { t: 'It was the first bill introduced in that session of Congress', why: 'That is not what "session" means. Its number, 146, shows other bills came first.' },
        { t: 'It will get one round of floor debate in each chamber', why: 'Session has nothing to do with debate rounds.' },
        { t: 'Its sponsor is serving a first term in the Senate', why: 'The header says nothing about the sponsor\'s seniority.' },
      ],
    },
    {
      id: 'm1.d2', tier: 3, concept: 'header', p: 'tid-is-head',
      ask: 'A senator cosponsored S. 146 in March 2025. Where do they appear in this header?',
      opts: [
        { t: 'Nowhere. The introduced print lists only original cosponsors', ok: true, why: 'Later cosponsors are tracked on Congress.gov, not added to the introduced text.' },
        { t: 'At the end of the parenthetical list, after the original cosponsors', why: 'The introduced print is not reprinted when cosponsors are added.' },
        { t: 'In a separate "additional cosponsors" line after the names', why: 'Introduced prints have no such line.' },
        { t: 'In the long title, after the statement of purpose', why: 'The long title describes the bill, not its supporters.' },
      ],
    },
    {
      id: "m1.d3", tier: 3, concept: "header", p: "tid-is-head",
      ask: "The long title describes platform removals. What could a reader reasonably report from that title before consulting the bill’s operative sections?",
      opts: [
        { t: "Platform removals are the subject. The body determines which actions the bill requires.", ok: true, why: "The title describes the measure’s subject and leaves the actual requirements to the bill text." },
        { t: "The title establishes the required takedown steps. The body supplies their timing.", why: "The title cannot establish which actions the bill actually requires." },
        { t: "The title establishes every covered provider. The body supplies the available remedies.", why: "The title describes platforms generally. The operative text supplies coverage and remedies." },
        { t: "The title confines the bill to platform duties. The body supplies exceptions within that limit.", why: "The title’s closing phrase leaves room for other provisions. Scope comes from reading the bill." },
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
        { t: 'A bill goes to every committee whose jurisdiction any of its provisions touches', why: 'That describes House practice, which uses "and in addition to" referrals.' },
        { t: 'The Majority Leader decides alone, with no reference to committee jurisdiction', why: 'The Parliamentarian advises on referral based on Senate Rule XXV jurisdiction.' },
        { t: 'Senate bills skip committee', why: 'Bills can be placed directly on the calendar, but referral is the norm.' },
      ],
    },
    {
      id: 'm1.d6', tier: 3, concept: 'enacting',
      ask: 'In the House, what does agreeing to a recommendation to strike the enacting clause do?',
      opts: [
        { t: 'Kill the bill', ok: true, why: 'House rules treat agreement to the recommendation as rejection of the bill.' },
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
      id: "m1.d8", tier: 4, concept: "enacting", p: "pr-body", hl: [9, 10, 11, 12],
      ask: "A summary reads the heading “Pilot program” to cover every system that meets the Act’s definition. Which clause limits that claim for a system used solely for national security?",
      opts: [
        { t: "Section 4(b), the sole national-security use exception", ok: true, why: "The exception expressly disapplies the testing provision in subsection (a) in this case.", at: [11] },
        { t: "Section 4(a), the timing rule for testing before deployment", why: "The general rule says when testing occurs for covered systems. The exception determines whether it applies here.", at: [10] },
        { t: "Section 4(c), the special rule for small agencies", why: "That rule permits joint testing for small agencies. It does not exclude a system based on its purpose.", at: [12] },
        { t: "Section 4(d), the termination provision", why: "This sets the end of the program. The use-based limit is in subsection (b).", at: [13] },
      ],
    },
    {
      id: 'm1.d9', tier: 3, concept: 'findings', p: 'pr-body', hl: [5, 6],
      ask: 'Section 2 says agencies "should test" AI systems. A reporter asks if the bill requires testing. Best answer?',
      opts: [
        { t: 'Section 2 does not; section 4 requires a NIST pilot', ok: true, why: 'Point to the operative section. Findings never create duties.', at: [6, 10] },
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
        { t: 'Conduct that agency\'s required testing jointly with another agency', ok: true, why: 'A special rule changes how the requirement applies; it does not remove it.', at: [12] },
        { t: 'Skip the required testing for that agency during the pilot', why: 'That would be an exception. Testing is still required; only the method changes.' },
        { t: 'Require that agency to test its own systems without the Director', why: 'The duty stays with the Director.' },
        { t: 'Nothing; small agencies like this one are outside the pilot program', why: 'Nothing excludes them. (c) assumes they are in.' },
      ],
    },
    {
      id: 'm1.d12', tier: 3, concept: 'operative', p: 'pr-body', hl: [13],
      ask: 'What happens to the pilot program on October 1, 2030?',
      opts: [
        { t: 'It no longer exists; it terminated September 30, 2030', ok: true, why: 'Termination dates end the program. Continuing it would require new law.', at: [13] },
        { t: 'It continues until its remaining funds run out', why: 'The termination date controls, whatever money is left.' },
        { t: 'It becomes permanent once the end date passes', why: 'Nothing says that. Termination means it ends.' },
        { t: 'It is renewed for one year automatically, through 2031', why: 'There is no renewal clause.' },
      ],
    },
    {
      id: 'm1.d13', tier: 5, concept: 'tail', p: 'pr-body', hl: [10, 17],
      ask: 'Section 4(a) says "The Director". Who must carry out the pilot?',
      opts: [
        { t: 'The Director of NIST, as defined in section 5(2)', ok: true, why: 'Definitions scoped "In this Act" apply everywhere. Always trace a capitalized actor to its definition.', at: [17] },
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
        { t: 'It remains in effect', ok: true, why: 'A severability clause says the rest of the Act survives if one provision fails.', at: [13] },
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

    {
      id: 'm1.d17', tier: 3, concept: 'header', p: 'ndaa-data-council', hl: [1],
      ask: "In the displayed excerpt, which heading identifies the immediate grouping containing section 1521?",
      opts: [
        { t: "Subtitle C", ok: true, why: "It follows Division A and Title XV and immediately precedes the section." },
        { t: "Title XV", why: "This is the title containing Subtitle C." },
        { t: "Division A", why: "The division is a higher grouping." },
        { t: "The Act’s short title", why: "The section sits under the displayed subtitle rather than an Act-wide short title." },
      ],
    },
    {
      id: 'm1.d18', tier: 3, concept: 'referral', p: 'tid-is-head',
      ask: "Which statement could a staffer verify from this introduction line alone?",
      opts: [
        { t: "The original referral was to Commerce, Science, and Transportation", ok: true, why: "That is the committee named after the referral language." },
        { t: "The committee later ordered the bill reported", why: "An introduced print does not record later committee action." },
        { t: "The House sent it to the committee with the same subject matter", why: "The header records a Senate referral." },
        { t: "The committee received authority over only one section", why: "The line contains no provision-specific limit." },
      ],
    },
    {
      id: 'm1.d19', tier: 3, concept: 'enacting', p: 'initiative-defs-act', hl: [1, 2, 3],
      ask: "What does the sentence under § 5001 accomplish?",
      opts: [
        { t: "It provides a citation name for Division E", ok: true, why: "This division fixes the scope of the short title.", at: [3] },
        { t: "It enacts Division E independently", why: "A short title does not function as an enacting clause." },
        { t: "It supplies the long title of the entire NDAA", why: "The sentence names the division only." },
        { t: "It creates the Initiative Office", why: "That institution is addressed in another provision." },
      ],
    },
    {
      id: 'm1.d20', tier: 4, concept: 'findings', p: 'ndaa-asean-override', hl: [3, 4, 5],
      ask: "Which phrase grants the Center authority rather than describing the purpose of the partnership?",
      opts: [
        { t: "The Center may provide grants", ok: true, why: "The modal in (c) governs paragraph (1).", at: [4, 5] },
        { t: "To support United States economic and cultural engagement", why: "This explains the purpose of establishing the Center under (b).", at: [3] },
        { t: "To establish a US-ASEAN Center", why: "This describes the aim of the partnership.", at: [3] },
        { t: "Importance of the US-ASEAN partnership", why: "This identifies what the research is intended to support." },
      ],
    },
    {
      id: 'm1.d21', tier: 4, concept: 'operative', p: 'chips-nist-report', hl: [2, 3, 4],
      ask: "Which part gives a content requirement separate from the reporting deadline and recipient list?",
      opts: [
        { t: "The minimum contents in paragraphs (1) and (2)", ok: true, why: "Both paragraphs follow the shall include lead-in.", at: [3, 4] },
        { t: "The six-month deadline for submitting the report", why: "This specifies when the report must be submitted.", at: [2] },
        { t: "The names of the Senate committees", why: "These identify recipients." },
        { t: "The reference to the date of enactment", why: "This supplies the deadline’s anchor." },
      ],
    },
    {
      id: 'm1.d22', tier: 4, concept: 'tail', p: 'nist-construction-appropriation', hl: [2, 3, 4],
      ask: "Why does this account text actually supply funds, unlike a bare authorization of appropriations?",
      opts: [
        { t: "It states an amount appropriated and how long it is available", ok: true, why: "The account paragraph makes money available and the first proviso allocates part of it.", at: [2, 3] },
        { t: "It cross-references the statute authorizing NIST facilities", why: "A cross-reference to authority does not itself supply budget authority." },
        { t: "It names construction and repair as the purposes", why: "A purpose statement alone does not supply funds." },
        { t: "It authorizes the Director to prepare a spending plan", why: "The later plan requirement governs part of the amount already appropriated.", at: [5] },
      ],
    },
    {
      id: 'm1.d23', tier: 4, concept: 'operative', p: 'chips-disclosure-rule', hl: [1, 2],
      ask: "An analyst says this section creates a disclosure exemption. Which description matches the operative sentence?",
      opts: [
        { t: "It limits reading the title to compel disclosure of already exempt records", ok: true, why: "The exemption comes from the law cited in the sentence.", at: [2] },
        { t: "It supplies a new exemption for all title IV records", why: "The sentence applies to records already exempt under the cited provision." },
        { t: "It requires agencies to disclose everything outside the exemption it cites", why: "The displayed rule places a limit on interpretation rather than supplying that mandate." },
        { t: "It abolishes other disclosure mandates outside the title", why: "The rule of construction is confined to this title." },
      ],
    },
    {
      id: 'm1.d24', tier: 4, concept: 'tail', p: 'initiative-task-force', hl: [4, 7],
      ask: "Which phrase makes Task Force the local name used for the body created here?",
      opts: [
        { t: "In this section referred to as the Task Force", ok: true, why: "The parenthetical defines the short reference at section scope.", at: [7] },
        { t: "To investigate the feasibility and advisability", why: "This describes the body’s role, without defining its label.", at: [5] },
        { t: "In coordination with the Office of Science and Technology Policy", why: "This describes the relationship in establishment.", at: [4] },
        { t: "Shall establish a task force", why: "This creates the body but does not state how the capitalized term will be used.", at: [4] },
      ],
    },

    // Gauntlet
    {
      id: 'm1.g1', tier: 3, concept: 'header', p: 'tid-is-head',
      ask: 'How many original cosponsors did S. 146 have?',
      opts: [
        { t: '18', ok: true, why: 'Count Ms. Klobuchar through Mr. Peters. The reference to Mr. Cruz himself adds no cosponsor.' },
        { t: '19', why: 'That counts Mr. Cruz, who is the sponsor.' },
        { t: '1', why: 'There are many names in the parentheses.' },
        { t: 'Cannot be told from the header', why: 'Original cosponsors are listed right there.' },
      ],
    },
    {
      id: "m1.g2", tier: 4, concept: "referral", p: "pr-head",
      ask: "Which committee’s review period does the referral leave open, and who determines it?",
      opts: [
        { t: "Oversight and Government Reform, with the period set by the Speaker", ok: true, why: "The time phrase follows the additional referral to that committee and expressly names the Speaker." },
        { t: "Science, Space, and Technology, with the period set by the Speaker", why: "That is the primary referral. The time phrase follows the additional referral." },
        { t: "Oversight and Government Reform, with the period set by its chair", why: "The additional committee is correct, but the referral text assigns the decision to the Speaker." },
        { t: "Both committees, with the period set by their chairs", why: "Both reviews are limited by jurisdiction, but the stated period applies to the additional referral and is set by the Speaker." },
      ],
    },
    {
      id: "m1.g3", tier: 4, concept: "findings", p: "pr-body", hl: [7, 8, 9, 10, 11],
      ask: "An agency deploys a covered benefits system with no national-security use. Which duty does this bill impose on the Director if enacted?",
      opts: [
        { t: "Conduct pilot testing before deployment. Publication remains a recommendation.", ok: true, why: "Section 4(a) directs pilot testing, and the exception does not apply. Section 3 expresses a preference about publication.", at: [10] },
        { t: "Conduct pilot testing before deployment and publish the results.", why: "The testing duty is operative, while the publication language expresses the sense of Congress.", at: [8] },
        { t: "Publish the results, with pilot testing left to the agency.", why: "Section 3 does not impose a publication duty, and section 4 assigns the pilot duty to the Director.", at: [8] },
        { t: "Conduct pilot testing after deployment. Publication remains a recommendation.", why: "The publication distinction is right, but the testing duty applies before deployment." },
      ],
    },
    {
      id: 'm1.g4', tier: 5, concept: 'operative', p: 'pr-body', hl: [10, 11, 12],
      ask: 'A small agency (200 employees) uses a covered AI system solely for national security purposes. What does section 4 require?',
      opts: [
        { t: 'Nothing for this system', ok: true, why: 'The special rule only changes how required testing happens. No testing is required here.', at: [11, 12] },
        { t: 'Joint testing with another agency under (c)', why: '(c) applies only to testing "required under subsection (a)", and (b) removes this system from (a).', at: [12] },
        { t: 'Testing by the Director under (a)', why: 'The exception applies.', at: [10] },
        { t: 'Testing, but only before September 30, 2030', why: 'The termination date does not revive the excepted system.', at: [13] },
      ],
    },
    {
      id: 'm1.g5', tier: 3, concept: 'tail', p: 'pr-body', hl: [16],
      ask: 'An agency uses an AI chatbot to answer general questions about office hours. Is it a "covered AI system"?',
      opts: [
        { t: 'No; it plays no role in benefit eligibility', ok: true, why: 'Defined terms are narrower than their ordinary meaning.', at: [16] },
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
        { t: 'Findings', why: 'Optional; many bills have none.' },
        { t: 'A table of contents', why: 'Only longer bills include one.' },
      ],
    },
    {
      id: 'm1.g8', tier: 5, concept: 'tail', p: 'tid-enforce', hl: [5],
      ask: '"Nothing in this Act shall be construed to limit the authority of the Federal Trade Commission under any other provision of law." What kind of provision is this?',
      opts: [
        { t: 'A rule of construction', ok: true, why: 'It preserves existing FTC authority so no one argues the Act narrowed it.', at: [5] },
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
        { t: 'Section 4', ok: true, why: '"The Director shall carry out" is a duty.', at: [10] },
        { t: 'Section 2', why: 'A finding using "should".', at: [6] },
        { t: 'Section 3', why: 'Sense of Congress using "should".', at: [8] },
        { t: 'Section 6', why: 'An authorization of appropriations permits funding. It obligates no one.', at: [19] },
      ],
    },
  ],
}
