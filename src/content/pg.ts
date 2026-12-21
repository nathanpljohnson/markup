import type { Module } from '../types'

export const pg: Module = {
  id: 'pg',
  num: 3,
  title: 'Hearings and markup',
  blurb: 'Know the notice and witness rules for hearings, read a markup, and know what it takes to report a bill and file the report.',
  objectives: ["Read the House notice rules", "Know the House witness rules", "Compare the Senate’s committee rules", "Read a markup summary", "Know the quorum to report", "Know when the report gets filed"],
  reads: [
    { t: 'Hearings in the House of Representatives: A Guide for Preparation and Procedure', by: 'CRS RL30539', url: 'https://www.congress.gov/crs-product/RL30539' },
    { t: 'Senate Committee Hearings: Preparation', by: 'CRS 98-489', url: 'https://www.congress.gov/crs-product/98-489' },
    { t: 'The Committee Markup Process in the House of Representatives', by: 'CRS RL30244', url: 'https://www.congress.gov/crs-product/RL30244' },
    { t: 'The Committee Markup Process in the Senate', by: 'CRS R48298', url: 'https://www.congress.gov/crs-product/R48298' },
    { t: 'Rules of the House of Representatives, 119th Congress (Rules XI and XIII)', by: 'Clerk of the House', url: 'https://clerk.house.gov/legislative/house-rules.pdf' },
    { t: 'Standing Rules of the Senate (Rule XXVI)', by: 'S. Doc. 113–18', url: 'https://www.govinfo.gov/content/pkg/CDOC-113sdoc18/pdf/CDOC-113sdoc18.pdf' },
  ],
  concepts: [
    {
      id: 'notice',
      title: 'Read the House notice rules',
      p: 'hrule-xi-hear',
      look: 'How much warning does the House have to give? It depends on the event.',
      stops: [
        {
          at: [2, 2], t: 'The chair announces it',
          says: 'Date, place, and subject.',
        },
        {
          at: [3, 3], t: 'A hearing: one week',
          says: 'Nobody can hold one sooner than that.',
        },
        {
          at: [4, 4], t: 'A meeting: the third day',
          says: 'Weekends and holidays don’t count unless the House is in session. A markup is a meeting.',
        },
        {
          at: [5, 5], t: 'Markup text: 24 hours',
          says: 'The text has to be public before the committee works on it.',
          more: 'The chair and ranking member together, or a majority of the committee, can shorten the notice for good cause.',
        },
      ],
      check: 'pg.c1',
    },
    {
      id: 'witnesses',
      title: 'Know the House witness rules',
      p: 'hrule-xi-hear',
      look: 'What does a witness owe the committee, and what does the minority get?',
      stops: [
        {
          at: [6, 6], t: 'Written testimony first',
          says: 'At the table, a witness only summarizes it. A hearing gathers information. It doesn’t change a bill.',
        },
        {
          at: [7, 7], t: 'Show who pays you',
          says: 'This is for witnesses from outside the government: a résumé, Federal grants and contracts, and foreign government payments from the past 36 months.',
        },
        {
          at: [12, 12], t: 'A day for the minority',
          says: 'If a majority of them ask before the hearing ends, they can call their own witnesses.',
        },
        {
          at: [13, 13], t: 'Five minutes each',
          says: 'Until every member who wants a turn has had one.',
        },
      ],
      check: 'pg.c2',
    },
    {
      id: 'senate',
      title: 'Compare the Senate’s committee rules',
      p: 'srule-xxvi',
      look: 'Compare these with the House rules you just read.',
      stops: [
        {
          at: [2, 2], t: 'One week’s notice',
          says: 'The same as the House. Good cause can shorten it.',
        },
        {
          at: [3, 3], t: 'Testimony a day ahead',
          says: 'Filed with the committee’s clerk.',
        },
        {
          at: [4, 4], t: 'The two-hour rule',
          says: 'While the Senate is in session, committees have to stop two hours after it opens, and by 2 p.m. at the latest, unless both leaders agree.',
          more: 'Most of a Senate markup runs on unanimous consent, and many committees want amendments filed in advance.',
        },
        {
          at: [8, 8], t: 'Three days for other views',
          says: 'A member who wants to add minority views gets three calendar days.',
        },
      ],
      check: 'pg.c3',
    },
    {
      id: 'markup',
      title: 'Read a markup summary',
      p: 'markup-summary',
      look: 'Follow one bill through a markup. Ask what is final and what isn’t.',
      stops: [
        {
          at: [3, 3], t: 'A new base text',
          says: 'The committee swaps in the chair’s substitute first. Amendments then go to that version.',
        },
        {
          at: [4, 4], t: 'An amendment fails',
          says: 'The 72-hour deadline stays out, 22 to 30.',
        },
        {
          at: [5, 5], t: 'Ordered reported',
          says: 'This is the vote to send it to the House. The bill is **reported** only when the committee files its report.',
        },
        {
          at: [7, 7], t: 'A subcommittee can only forward',
          says: 'It can’t report to the House. The full committee has to act again.',
        },
      ],
      check: 'pg.c4',
    },
    {
      id: 'quorum',
      title: 'Know the quorum to report',
      p: 'hrule-xi-hear',
      look: 'How many members have to be in the room? Find the two numbers.',
      stops: [
        {
          at: [9, 9], t: 'Most of them, to report a bill',
          says: '{actually present} means in person. Both chambers require it.',
          more: 'The House has banned proxy votes in committee since 1995. Senate committees may allow them, but proxies can’t make up the quorum to report.',
        },
        {
          at: [10, 10], t: 'Two, to hear testimony',
          says: 'Committees can set a higher number. In the Senate, other business needs at least a third of the committee.',
        },
      ],
      check: 'pg.c5',
    },
    {
      id: 'report',
      title: 'Know when the report gets filed',
      p: 'hrule-report',
      look: 'The committee said yes, but the chair is slow. Find the way around it.',
      stops: [
        {
          at: [2, 2], t: 'The chair has to report it',
          says: '{promptly}, and take the steps needed to get a vote.',
        },
        {
          at: [3, 3], t: 'A majority can force it',
          says: 'They sign a request, and the report is due in seven days. Days when the House isn’t in session don’t count.',
        },
        {
          at: [6, 6], t: 'Time to disagree in writing',
          says: 'A member who speaks up at approval gets at least two more days in the House. In the Senate it’s three.',
        },
      ],
      check: 'pg.c6',
    },
  ],
  drill: ["pg.d1", "pg.d2", "pg.d3", "pg.d4", "pg.d5", "pg.d6", "pg.d7", "pg.d8", "pg.d9", "pg.d10", "pg.d11", "pg.d12", "pg.d13", "pg.d14", "pg.d15", "pg.d16", "pg.d17", "pg.d18"],
  gauntlet: ["pg.g1", "pg.g2", "pg.g3", "pg.g4", "pg.g5", "pg.g6", "pg.g7", "pg.g8", "pg.g9", "pg.g10"],
  questions: [
    {
      id: "pg.c1", tier: 3, concept: "notice", p: "hrule-xi-hear", hl: [3],
      ask: "A House chair announces a hearing on Monday. When is the earliest it can start without a good-cause exception?",
      opts: [
        { t: "The next Monday", ok: true, why: "One week after the notice.", at: [2, 3] },
        { t: "Thursday", why: "Three days is the meeting rule.", at: [2, 4] },
        { t: "Tuesday", why: "24 hours is for markup text.", at: [5] },
        { t: "Two weeks later", why: "The rule says one week.", at: [2, 3] },
      ],
    },
    {
      id: "pg.c2", tier: 3, concept: "witnesses", p: "hrule-xi-hear", hl: [12],
      ask: "Minority members want their own witnesses on a bill. What does Rule XI give them?",
      opts: [
        { t: "At least one day of hearing", ok: true, why: "On a majority-of-the-minority request before the hearing ends.", at: [12] },
        { t: "Equal witnesses at every hearing", why: "The right is one day, not parity.", at: [12] },
        { t: "A veto over majority witnesses", why: "No such right." },
        { t: "Nothing unless the chair agrees", why: "The rule entitles them.", at: [12] },
      ],
    },
    {
      id: "pg.c3", tier: 3, concept: "senate", p: "srule-xxvi", hl: [4],
      ask: "The Senate convened at 10 a.m. Can a Senate committee keep marking up at 2:30 p.m. while the Senate sits?",
      opts: [
        { t: "Only with both leaders’ consent", ok: true, why: "Paragraph 5(a), the two-hour rule.", at: [4] },
        { t: "Yes, any time", why: "The two-hour rule limits it.", at: [4] },
        { t: "Only with the chair’s consent", why: "Both leaders must consent.", at: [4] },
        { t: "Only if no votes are taken", why: "The rule bars meeting at all.", at: [4] },
      ],
    },
    {
      id: "pg.c4", tier: 3, concept: "markup", p: "markup-summary", hl: [5],
      ask: "After this markup, has H.R. 2100 been reported to the House?",
      opts: [
        { t: "Not until the report is filed", ok: true, why: "Ordered reported is a vote; filing makes it reported.", at: [5] },
        { t: "Yes, by the 30–22 vote", why: "That vote ordered it reported.", at: [5] },
        { t: "Yes, by the substitute vote", why: "That adopted the base text.", at: [3] },
        { t: "No; the amendment failed", why: "A failed amendment doesn’t stop reporting.", at: [4] },
      ],
    },
    {
      id: "pg.c5", tier: 3, concept: "quorum", p: "hrule-xi-hear", hl: [9],
      ask: "A 52-member House committee has 24 members present. Can it order a bill reported?",
      opts: [
        { t: "No", ok: true, why: "A majority, 27, must actually be present.", at: [9] },
        { t: "Yes, by majority of those present", why: "A majority of the committee must be present first.", at: [9] },
        { t: "Yes, with proxies", why: "The House bans proxy voting in committee." },
        { t: "Yes, if a third are present", why: "One-third is for other business.", at: [9] },
      ],
    },
    {
      id: "pg.c6", tier: 3, concept: "report", p: "hrule-report", hl: [3],
      ask: "A House chair won’t file the report on a bill the committee approved. What can members do?",
      opts: [
        { t: "A majority signs a filing request", ok: true, why: "Then the report is due within seven session days.", at: [3] },
        { t: "The ranking member files it", why: "The rule uses a majority request.", at: [3] },
        { t: "Appeal to the Rules Committee", why: "The rule gives the committee majority the tool." },
        { t: "Nothing; it is the chair’s call", why: "Clause 2(b)(2) gives the majority a remedy.", at: [3] },
      ],
    },
    {
      id: "pg.d1", tier: 2, concept: "notice", p: "hrule-xi-hear", hl: [5],
      ask: "How far ahead must House markup text be public?",
      opts: [
        { t: "24 hours", ok: true, why: "Clause 2(g)(4).", at: [5] },
        { t: "One week", why: "That is hearing notice.", at: [3] },
        { t: "Three days", why: "That is meeting notice.", at: [4] },
        { t: "48 hours", why: "The rule says 24.", at: [5] },
      ],
    },
    {
      id: "pg.d2", tier: 3, concept: "notice", p: "hrule-xi-hear", hl: [4],
      ask: "Which counts toward House meeting notice?",
      opts: [
        { t: "A Saturday in session", ok: true, why: "Weekends count when the House sits.", at: [4] },
        { t: "Any Sunday", why: "Excluded unless the House sits.", at: [4] },
        { t: "A legal holiday in recess", why: "Excluded.", at: [4] },
        { t: "A Saturday in recess", why: "Excluded.", at: [4] },
      ],
    },
    {
      id: "pg.d3", tier: 4, concept: "notice", p: "hrule-xi-hear", hl: [2, 3],
      ask: "Who can shorten House hearing notice for good cause?",
      opts: [
        { t: "Chair plus ranking member", ok: true, why: "Or a committee majority vote, per clause 2(g)(3)(B)." },
        { t: "The chair acting alone", why: "The ranking member must concur." },
        { t: "The Speaker of the House", why: "The committee decides." },
        { t: "No one; notice is fixed", why: "Good cause allows it." },
      ],
    },
    {
      id: "pg.d4", tier: 3, concept: "witnesses", p: "hrule-xi-hear", hl: [7],
      ask: "Which witness must disclose foreign-government payments?",
      opts: [
        { t: "A private-sector witness", ok: true, why: "Non-governmental witnesses disclose.", at: [7] },
        { t: "An agency official", why: "The rule covers non-governmental witnesses.", at: [7] },
        { t: "A Member of Congress", why: "Not covered." },
        { t: "Every witness", why: "Only non-governmental ones.", at: [7] },
      ],
    },
    {
      id: "pg.d5", tier: 3, concept: "witnesses", p: "hrule-xi-hear", hl: [7],
      ask: "How far back does the grant and contract disclosure reach?",
      opts: [
        { t: "36 months", ok: true, why: "Paragraph (5)(B)(ii).", at: [7] },
        { t: "12 months", why: "The rule says 36.", at: [7] },
        { t: "Five years", why: "The rule says 36 months.", at: [7] },
        { t: "The current Congress", why: "The rule uses months.", at: [7] },
      ],
    },
    {
      id: "pg.d6", tier: 3, concept: "witnesses", p: "hrule-xi-hear", hl: [13],
      ask: "How long does each member get to question a witness by default?",
      opts: [
        { t: "Five minutes", ok: true, why: "The five-minute rule.", at: [13] },
        { t: "Ten minutes", why: "The default is five.", at: [13] },
        { t: "One hour", why: "That caps extended questioning in total." },
        { t: "No limit", why: "The rule sets five.", at: [13] },
      ],
    },
    {
      id: "pg.d7", tier: 3, concept: "senate", p: "srule-xxvi", hl: [3],
      ask: "When must a Senate witness file written testimony?",
      opts: [
        { t: "At least a day before", ok: true, why: "Paragraph 4(b), unless good cause.", at: [3] },
        { t: "A week before", why: "That is hearing notice.", at: [2] },
        { t: "At the hearing", why: "One day before.", at: [3] },
        { t: "Within a day after", why: "Before, not after.", at: [3] },
      ],
    },
    {
      id: "pg.d8", tier: 3, concept: "senate", p: "srule-xxvi", hl: [4],
      ask: "Which committees are exempt from the two-hour rule?",
      opts: [
        { t: "Appropriations and Budget", ok: true, why: "Named in paragraph 5(a)." },
        { t: "Finance and Judiciary", why: "Not exempt." },
        { t: "Armed Services and Intelligence", why: "Not exempt." },
        { t: "All committees on recess days", why: "The rule applies when the Senate sits." },
      ],
    },
    {
      id: "pg.d9", tier: 3, concept: "senate", p: "srule-xxvi", hl: [8],
      ask: "How long does a Senator get to file minority views after giving notice?",
      opts: [
        { t: "Three calendar days", ok: true, why: "Paragraph 10(c).", at: [8] },
        { t: "Two calendar days only", why: "That is the House.", at: [8] },
        { t: "Seven days", why: "The rule says three.", at: [8] },
        { t: "24 hours", why: "The rule says three days.", at: [8] },
      ],
    },
    {
      id: "pg.d10", tier: 2, concept: "markup", p: "markup-summary", hl: [3],
      ask: "What became the base text for H.R. 2100?",
      opts: [
        { t: "The Chair’s substitute", ok: true, why: "Adopted by voice vote.", at: [3] },
        { t: "The introduced bill", why: "The substitute replaced it.", at: [3] },
        { t: "The Ranking Member’s text", why: "That amendment failed.", at: [4] },
        { t: "The subcommittee print", why: "Not mentioned for H.R. 2100." },
      ],
    },
    {
      id: "pg.d11", tier: 3, concept: "markup", p: "markup-summary", hl: [4],
      ask: "What happened to the 72-hour deadline amendment?",
      opts: [
        { t: "Rejected, 22 to 30", ok: true, why: "Not agreed to by recorded vote.", at: [4] },
        { t: "Adopted by voice vote", why: "That was the substitute.", at: [3] },
        { t: "Withdrawn", why: "It got a recorded vote.", at: [4] },
        { t: "Adopted, 30 to 22", why: "That was the vote to report.", at: [5] },
      ],
    },
    {
      id: "pg.d12", tier: 3, concept: "markup", p: "markup-summary", hl: [7],
      ask: "Where does H.R. 2099 stand?",
      opts: [
        { t: "Held at full committee", ok: true, why: "Forwarded by the subcommittee and held.", at: [7] },
        { t: "Reported to the House", why: "Subcommittees cannot report to the House.", at: [7] },
        { t: "Ordered reported", why: "The full committee has not acted.", at: [7] },
        { t: "Back in subcommittee", why: "It was forwarded up.", at: [7] },
      ],
    },
    {
      id: "pg.d13", tier: 2, concept: "quorum", p: "hrule-xi-hear", hl: [10],
      ask: "What is the smallest quorum a House committee may set for taking testimony?",
      opts: [
        { t: "Two members", ok: true, why: "Clause 2(h)(2).", at: [10] },
        { t: "One member", why: "Not less than two.", at: [10] },
        { t: "One-third", why: "That is for other business." },
        { t: "A majority", why: "That is for reporting.", at: [9] },
      ],
    },
    {
      id: "pg.d14", tier: 3, concept: "quorum",
      ask: "May a House committee member vote by proxy at markup?",
      opts: [
        { t: "No", ok: true, why: "The House banned committee proxy voting in 1995, per CRS RL30244." },
        { t: "Yes, with notice", why: "The ban has no notice exception." },
        { t: "Only on amendments", why: "The ban covers all votes." },
        { t: "Only to report", why: "The ban covers all votes." },
      ],
    },
    {
      id: "pg.d15", tier: 3, concept: "quorum", p: "srule-xxvi", hl: [6],
      ask: "What must be true for a Senate committee to report a bill?",
      opts: [
        { t: "A majority physically present", ok: true, why: "Paragraph 7(a)(1).", at: [6] },
        { t: "One-third present", why: "That is for other business.", at: [6] },
        { t: "All members present", why: "A majority." },
        { t: "A majority, counting proxies", why: "Physically present.", at: [6] },
      ],
    },
    {
      id: "pg.d16", tier: 3, concept: "report", p: "hrule-report", hl: [3],
      ask: "After a majority’s written request, how long does a House chair have to file the report?",
      opts: [
        { t: "Seven session days", ok: true, why: "Calendar days, not counting days out of session.", at: [3] },
        { t: "Seven calendar days, any", why: "Days out of session don’t count.", at: [3] },
        { t: "Three days", why: "The rule says seven.", at: [3] },
        { t: "Thirty days", why: "The rule says seven.", at: [3] },
      ],
    },
    {
      id: "pg.d17", tier: 3, concept: "report", p: "hrule-report", hl: [6],
      ask: "When must a House member give notice of dissenting views?",
      opts: [
        { t: "At the time of approval", ok: true, why: "Clause 2(l).", at: [6] },
        { t: "Before the markup", why: "At approval.", at: [6] },
        { t: "Within a week after", why: "At approval.", at: [6] },
        { t: "When the report is filed", why: "Too late.", at: [6] },
      ],
    },
    {
      id: "pg.d18", tier: 3, concept: "report", p: "hrule-report", hl: [6],
      ask: "Which committee’s reports are exempt from the House views rule?",
      opts: [
        { t: "Rules", ok: true, why: "Clause 2(l) excludes Rules.", at: [6] },
        { t: "Appropriations", why: "That is the Senate exemption." },
        { t: "Ethics", why: "Not excluded here." },
        { t: "Ways and Means", why: "Not excluded." },
      ],
    },
    {
      id: "pg.g1", tier: 5, concept: "notice", p: "hrule-xi-hear", hl: [4, 5],
      ask: "Notice of a Thursday markup goes out Monday, with text posted Wednesday at noon. Markup starts Thursday at 10 a.m. Is the text rule met?",
      opts: [
        { t: "No; only 22 hours", ok: true, why: "Text must be public 24 hours ahead.", at: [5] },
        { t: "Yes; three days’ notice", why: "Notice and text are separate rules.", at: [4, 5] },
        { t: "Yes; any time the day before", why: "The test is 24 hours.", at: [5] },
        { t: "Yes; text rules are advisory", why: "The rule says shall.", at: [5] },
      ],
    },
    {
      id: "pg.g2", tier: 5, concept: "witnesses", p: "hrule-xi-hear", hl: [12],
      ask: "The hearing ended yesterday. Now the minority asks for its own witness day. Is it entitled?",
      opts: [
        { t: "No; the request was late", ok: true, why: "It must come before the hearing ends.", at: [12] },
        { t: "Yes, any time", why: "The request has a deadline.", at: [12] },
        { t: "Yes, within a week", why: "No grace period.", at: [12] },
        { t: "Only if the chair agrees", why: "Timely requests need no consent.", at: [12] },
      ],
    },
    {
      id: "pg.g3", tier: 5, concept: "markup", p: "markup-summary", hl: [3, 4, 5],
      ask: "Which step changed H.R. 2100’s text?",
      opts: [
        { t: "Adopting the substitute", ok: true, why: "It replaced the text.", at: [3] },
        { t: "The 22–30 amendment vote", why: "It failed.", at: [4] },
        { t: "The 30–22 reporting vote", why: "That orders reporting.", at: [5] },
        { t: "The hearing before markup", why: "Hearings don’t change text." },
      ],
    },
    {
      id: "pg.g4", tier: 5, concept: "senate", p: "srule-xxvi", hl: [2],
      ask: "Senate Appropriations announces a hearing three days ahead. Has it broken paragraph 4(a)?",
      opts: [
        { t: "No; it is exempt", ok: true, why: "Appropriations and Budget are excepted.", at: [2] },
        { t: "Yes; a week is required", why: "Appropriations is excepted.", at: [2] },
        { t: "Only without good cause", why: "The exemption makes cause irrelevant.", at: [2] },
        { t: "Only if the minority objects", why: "No such test." },
      ],
    },
    {
      id: "pg.g5", tier: 5, concept: "quorum", p: "srule-xxvi", hl: [6],
      ask: "A 20-member Senate committee: 9 present, 6 proxies for yes. Can it report the bill?",
      opts: [
        { t: "No; a majority must be present", ok: true, why: "11 must be physically present.", at: [6] },
        { t: "Yes; 15 votes count", why: "Proxies don’t make a reporting quorum.", at: [6] },
        { t: "Yes; one-third is present", why: "One-third is for other business.", at: [6] },
        { t: "Yes, by unanimous consent", why: "Consent can’t cure a missing quorum here." },
      ],
    },
    {
      id: "pg.g6", tier: 5, concept: "report", p: "hrule-report", hl: [6],
      ask: "Notice of views comes at a Thursday approval. The House is out Friday through Monday, with no holidays. Which days count as the two?",
      opts: [
        { t: "Friday and Monday", ok: true, why: "Only weekends and holidays are skipped when the House is out.", at: [6] },
        { t: "Monday and Tuesday", why: "Friday is a weekday, so it counts.", at: [6] },
        { t: "Friday and Saturday", why: "Saturday is skipped unless the House sits.", at: [6] },
        { t: "None; recess pauses it", why: "Only weekends and holidays are excluded.", at: [6] },
      ],
    },
    {
      id: "pg.g7", tier: 5, concept: "witnesses", p: "hrule-xi-hear", hl: [6, 7],
      ask: "A university AI lab director testifies. What must the statement include beyond testimony?",
      opts: [
        { t: "CV and funding disclosures", ok: true, why: "Non-governmental witnesses disclose all three.", at: [7] },
        { t: "Nothing more is needed", why: "Paragraph (5)(B) requires disclosures.", at: [7] },
        { t: "Only a short CV and bio", why: "Grants and fiduciary roles too.", at: [7] },
        { t: "A sworn affidavit", why: "Not required by this clause." },
      ],
    },
    {
      id: "pg.g8", tier: 5, concept: "markup", p: "markup-summary", hl: [7],
      ask: "Your boss says H.R. 2099 “cleared committee.” Correct them.",
      opts: [
        { t: "Only the subcommittee acted", ok: true, why: "The full committee holds it.", at: [7] },
        { t: "It was reported last week", why: "Not reported.", at: [7] },
        { t: "It failed in subcommittee", why: "It was forwarded.", at: [7] },
        { t: "Nothing; it cleared", why: "Full committee has not acted.", at: [7] },
      ],
    },
    {
      id: "pg.g9", tier: 4, concept: "notice", p: "hrule-xi-hear", hl: [2, 3, 4],
      ask: "Which needs more notice in the House: a hearing or a markup?",
      opts: [
        { t: "A hearing", ok: true, why: "One week versus the third day.", at: [3, 4] },
        { t: "A markup", why: "A markup needs about three days.", at: [4] },
        { t: "The same", why: "One week versus three days.", at: [3, 4] },
        { t: "Neither needs notice", why: "Both do.", at: [2] },
      ],
    },
    {
      id: "pg.g10", tier: 5, concept: "senate", p: "srule-xxvi", hl: [4],
      ask: "The Senate is in recess all day. Can a committee mark up at 3 p.m.?",
      opts: [
        { t: "Yes", ok: true, why: "The two-hour rule applies only when the Senate is in session.", at: [4] },
        { t: "No; never after 2 p.m.", why: "Only while the Senate sits.", at: [4] },
        { t: "Only with both leaders’ consent", why: "Not needed in recess.", at: [4] },
        { t: "Only Appropriations", why: "Any committee may.", at: [4] },
      ],
    },
  ],
}
