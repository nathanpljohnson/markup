import type { Module } from '../types'

export const ph: Module = {
  id: 'ph',
  num: 5,
  title: 'The Senate floor and final agreement',
  blurb: 'Read the Senate’s debate and cloture rules, follow a consent agreement, and know how the chambers reach identical text.',
  objectives: ["Read the Senate’s debate rule", "Read the cloture rule", "Know what cloture changes", "Read a consent agreement", "Know the amendment exchange", "Read the conference rules"],
  reads: [
    { t: 'The Legislative Process on the Senate Floor: An Introduction', by: 'CRS 96-548', url: 'https://www.congress.gov/crs-product/96-548' },
    { t: 'Amendments Between the Houses: Procedural Options and Effects', by: 'CRS R41003', url: 'https://www.congress.gov/crs-product/R41003' },
    { t: 'Standing Rules of the Senate (Rules XIX, XXII, XXVIII)', by: 'S. Doc. 113–18', url: 'https://www.govinfo.gov/content/pkg/CDOC-113sdoc18/pdf/CDOC-113sdoc18.pdf' },
  ],
  concepts: [
    {
      id: 'debate',
      title: 'Read the Senate’s debate rule',
      p: 'srule-xix',
      look: 'Look for a limit on how long a Senator can talk.',
      stops: [
        {
          at: [2, 2], t: 'Two speeches, any length',
          says: 'First to ask is first recognized. There’s a limit on how many times you speak, but not on how long.',
          more: 'No rule lets a simple majority end debate on most questions. That gap is what makes a filibuster possible.',
        },
        {
          at: [3, 3], t: 'Stick to the subject, for three hours',
          says: 'After that, debate doesn’t have to be about the bill.',
          more: 'By practice, the majority leader is recognized first and moves to take up a bill. That motion can usually be debated too, so a bill can be filibustered before the Senate even starts on it.',
        },
      ],
      check: 'ph.c1',
    },
    {
      id: 'cloture',
      title: 'Read the cloture rule',
      p: 'srule-xxii',
      look: 'This is how the Senate ends a filibuster. Find the signatures, the wait, and the vote.',
      stops: [
        {
          at: [2, 2], t: '16 signatures',
          says: 'That starts it.',
        },
        {
          at: [3, 3], t: 'A two-day wait',
          says: '{the following calendar day but one} skips a day. File on Monday, vote on Wednesday, an hour after the Senate meets.',
        },
        {
          at: [4, 4], t: 'Three-fifths of all Senators',
          says: '{duly chosen and sworn} counts everyone in office, so it’s 60 with no vacancies. Changing the rules takes two-thirds of those voting.',
          more: 'The text doesn’t tell you everything. Under precedents from 2013 and 2017, a simple majority can end debate on any nomination.',
        },
      ],
      check: 'ph.c2',
    },
    {
      id: 'postcloture',
      title: 'Know what cloture changes',
      p: 'srule-xxii',
      look: 'Cloture passed. The Senate still isn’t done.',
      stops: [
        {
          at: [5, 5], t: 'One hour each',
          says: 'For the whole time that’s left.',
        },
        {
          at: [6, 6], t: 'Amendments had to be in already',
          says: 'First-degree amendments by 1 p.m. the day after cloture was filed. Second-degree ones an hour before the vote.',
        },
        {
          at: [7, 7], t: 'And on the subject',
          says: 'Only {germane} amendments, and no stalling motions.',
        },
        {
          at: [8, 8], t: '30 hours, then a vote',
          says: 'At most.',
          more: 'A single bill can need several cloture votes: one to take it up, one on a substitute, and one on the bill.',
        },
      ],
      check: 'ph.c3',
    },
    {
      id: 'consent',
      title: 'Read a consent agreement',
      p: 'senate-floor',
      look: 'The Senate runs on deals that everyone accepts. Read the terms of this one.',
      stops: [
        {
          at: [2, 2], t: 'A cloture motion, for starters',
          says: 'It’s only on the motion to {proceed}. The bill isn’t up yet.',
        },
        {
          at: [5, 5], t: 'One agreement sets the whole path',
          says: 'Two amendments, 60 votes for each, two hours of debate, then the final vote.',
          more: 'It takes everyone. One objection kills it, which is why a **hold**, a notice that a Senator plans to object, matters. With no agreement, amendments don’t usually have to be about the bill, and the majority leader can block them by **filling the tree**, taking every open slot.',
        },
      ],
      check: 'ph.c4',
    },
    {
      id: 'exchange',
      title: 'Know the amendment exchange',
      p: 'ver-pingpong',
      look: 'The bill bounces between the chambers. Track who has to act next.',
      stops: [
        {
          at: [2, 2], t: 'The Senate changes the House’s bill',
          says: 'Now it’s the House’s turn.',
        },
        {
          at: [7, 7], t: 'The House changes it back, a little',
          says: 'Now it’s the Senate’s turn. This goes on until both agree on every word.',
          more: 'Each chamber has a shortcut. In the Senate, a House amendment is privileged, so there’s no debate about whether to take it up. In the House, it usually comes up under a rule or suspension, and the minority gets no motion to recommit.',
        },
      ],
      check: 'ph.c5',
    },
    {
      id: 'conference',
      title: 'Read the conference rules',
      p: 'srule-xxviii',
      look: 'A committee from both chambers writes one final text. Find what it can’t do.',
      stops: [
        {
          at: [2, 2], t: 'Taking it up is quick',
          says: 'No debate on whether to proceed. The report itself can still be filibustered.',
        },
        {
          at: [3, 3], t: 'Three steps in one motion',
          says: 'Disagree, ask for a conference, and name the conferees.',
        },
        {
          at: [5, 5], t: 'They can’t add or drop',
          says: 'Nothing new that neither chamber passed, and nothing cut that both agreed to.',
          more: 'Nobody can amend a conference report. Each chamber takes it or leaves it.',
        },
      ],
      check: 'ph.c6',
    },
  ],
  drill: ["ph.d1", "ph.d2", "ph.d3", "ph.d4", "ph.d5", "ph.d6", "ph.d7", "ph.d8", "ph.d9", "ph.d10", "ph.d11", "ph.d12", "ph.d13", "ph.d14", "ph.d15", "ph.d16", "ph.d17", "ph.d18"],
  gauntlet: ["ph.g1", "ph.g2", "ph.g3", "ph.g4", "ph.g5", "ph.g6", "ph.g7", "ph.g8", "ph.g9", "ph.g10"],
  questions: [
    {
      id: "ph.c1", tier: 3, concept: "debate", p: "srule-xix", hl: [2],
      ask: "Whom must the presiding officer recognize when several Senators seek the floor?",
      opts: [
        { t: "The first to address the chair", ok: true, why: "Rule XIX, paragraph 1(a); by practice the majority leader gets priority.", at: [2] },
        { t: "The most senior Senator", why: "The rule does not use seniority.", at: [2] },
        { t: "The bill’s manager", why: "The rule says first to address.", at: [2] },
        { t: "Whomever the chair prefers", why: "Unlike the Speaker, the chair has no discretion.", at: [2] },
      ],
    },
    {
      id: "ph.c2", tier: 3, concept: "cloture", p: "srule-xxii", hl: [3],
      ask: "Cloture is filed on Monday. When is the vote, absent consent?",
      opts: [
        { t: "Wednesday", ok: true, why: "One hour after the Senate meets on the following calendar day but one.", at: [3] },
        { t: "Tuesday", why: "That is the following day; the rule skips one.", at: [3] },
        { t: "Immediately after filing", why: "The motion must ripen.", at: [3] },
        { t: "The next Monday", why: "Two days, not a week.", at: [3] },
      ],
    },
    {
      id: "ph.c3", tier: 3, concept: "postcloture", p: "srule-xxii", hl: [7],
      ask: "Cloture is invoked on S. 880. A Senator offers an amendment on farm subsidies. Is it in order?",
      opts: [
        { t: "No; it is not germane", ok: true, why: "Post-cloture amendments must be germane.", at: [7] },
        { t: "Yes; the Senate has no germaneness rule", why: "Cloture imposes one.", at: [7] },
        { t: "Yes, if filed by 1 p.m.", why: "Filing doesn’t cure non-germaneness.", at: [6, 7] },
        { t: "Yes, with 60 votes", why: "It is out of order.", at: [7] },
      ],
    },
    {
      id: "ph.c4", tier: 3, concept: "consent", p: "senate-floor", hl: [2],
      ask: "What does the cloture motion seek to end?",
      opts: [
        { t: "Debate on the motion to proceed", ok: true, why: "It targets the motion to proceed, not the bill.", at: [2] },
        { t: "Debate on the bill itself", why: "The bill is not yet pending.", at: [2] },
        { t: "A committee’s hold on the bill", why: "S. 880 is already on the calendar.", at: [2] },
        { t: "Amendments to the bill", why: "Cloture ends debate.", at: [2] },
      ],
    },
    {
      id: "ph.c5", tier: 3, concept: "exchange",
      ask: "The House amends a Senate bill and sends it back. The Senate agrees to the House amendment. What next?",
      opts: [
        { t: "It goes to the President", ok: true, why: "Both chambers have agreed to the same text." },
        { t: "It goes to conference", why: "No differences remain." },
        { t: "The House votes again", why: "The House already passed this text." },
        { t: "It goes back to committee", why: "Nothing remains to resolve." },
      ],
    },
    {
      id: "ph.c6", tier: 3, concept: "conference", p: "srule-xxviii", hl: [5],
      ask: "Conferees add an AI provision neither chamber passed. What can a Senator do?",
      opts: [
        { t: "Raise a point of order", ok: true, why: "Paragraph 3 bars matter not committed to conferees.", at: [5] },
        { t: "Amend the report to strike it", why: "Conference reports can’t be amended." },
        { t: "Nothing; conferees have free rein", why: "Paragraph 3 limits them.", at: [5] },
        { t: "Send it to the House", why: "That does not strike the matter." },
      ],
    },
    {
      id: "ph.d1", tier: 2, concept: "cloture", p: "srule-xxii", hl: [2],
      ask: "How many Senators must sign a cloture motion?",
      opts: [
        { t: "16", ok: true, why: "Paragraph 2.", at: [2] },
        { t: "60", why: "That is the vote to invoke.", at: [4] },
        { t: "51", why: "That is a majority." },
        { t: "One", why: "The rule requires 16.", at: [2] },
      ],
    },
    {
      id: "ph.d2", tier: 3, concept: "cloture", p: "srule-xxii", hl: [4],
      ask: "How many votes does cloture on most legislation take, with two vacancies?",
      opts: [
        { t: "59", ok: true, why: "Three-fifths of 98 sworn Senators rounds up to 59.", at: [4] },
        { t: "60", why: "Vacancies lower the number.", at: [4] },
        { t: "50", why: "That is about half." },
        { t: "66", why: "That is two-thirds of 98.", at: [4] },
      ],
    },
    {
      id: "ph.d3", tier: 3, concept: "cloture", p: "srule-xxii", hl: [4],
      ask: "What does cloture on a change to the Senate rules take?",
      opts: [
        { t: "Two-thirds of those voting", ok: true, why: "The exception in paragraph 2.", at: [4] },
        { t: "Three-fifths of those sworn", why: "That is for other measures.", at: [4] },
        { t: "A simple majority", why: "The rule says two-thirds.", at: [4] },
        { t: "Unanimous consent", why: "It takes a vote.", at: [4] },
      ],
    },
    {
      id: "ph.d4", tier: 3, concept: "cloture",
      ask: "What vote does cloture on a nomination take today?",
      opts: [
        { t: "A simple majority", ok: true, why: "Precedents set in 2013 and 2017, per CRS 96-548." },
        { t: "60", why: "That is for legislation." },
        { t: "Two-thirds", why: "That is for rules changes." },
        { t: "None; no filibusters", why: "Cloture is still filed." },
      ],
    },
    {
      id: "ph.d5", tier: 3, concept: "debate", p: "srule-xix", hl: [2],
      ask: "How many times may a Senator speak on one question in a legislative day?",
      opts: [
        { t: "Twice", ok: true, why: "Without leave of the Senate.", at: [2] },
        { t: "Once", why: "The rule says twice.", at: [2] },
        { t: "Any number", why: "The rule caps it at two.", at: [2] },
        { t: "Once per hour", why: "No such rule.", at: [2] },
      ],
    },
    {
      id: "ph.d6", tier: 4, concept: "debate",
      ask: "Why can a bill be filibustered before it is even pending?",
      opts: [
        { t: "Its motion to proceed is debatable", ok: true, why: "Usually, per CRS 96-548." },
        { t: "Its committee referral is debatable", why: "Referral is not the step." },
        { t: "The hotline is debatable", why: "The hotline is informal." },
        { t: "Holds stop all motions", why: "Holds signal objections only." },
      ],
    },
    {
      id: "ph.d7", tier: 3, concept: "postcloture", p: "srule-xxii", hl: [8],
      ask: "How long may consideration run after cloture?",
      opts: [
        { t: "30 hours", ok: true, why: "Then a vote on final disposition.", at: [8] },
        { t: "Two hours, as agreed", why: "That is in the consent agreement.", at: [8] },
        { t: "Unlimited", why: "The rule caps it.", at: [8] },
        { t: "One hour", why: "That is each Senator’s cap.", at: [5] },
      ],
    },
    {
      id: "ph.d8", tier: 3, concept: "postcloture", p: "srule-xxii", hl: [5],
      ask: "After cloture, how long may each Senator speak in total?",
      opts: [
        { t: "One hour", ok: true, why: "Paragraph 2.", at: [5] },
        { t: "30 hours", why: "That is the total for the Senate.", at: [8] },
        { t: "Two speeches, any length", why: "That is Rule XIX before cloture." },
        { t: "Five minutes", why: "That is the House." },
      ],
    },
    {
      id: "ph.d9", tier: 4, concept: "postcloture", p: "srule-xxii", hl: [6],
      ask: "Cloture is filed Monday. When must a first-degree amendment be filed to stay in order?",
      opts: [
        { t: "By 1 p.m. Tuesday", ok: true, why: "1 p.m. the day after filing.", at: [6] },
        { t: "By 1 p.m. Wednesday", why: "The day after filing is Tuesday.", at: [6] },
        { t: "An hour before the vote", why: "That is second-degree.", at: [6] },
        { t: "Any time", why: "Deadlines apply.", at: [6] },
      ],
    },
    {
      id: "ph.d10", tier: 2, concept: "consent", p: "senate-floor", hl: [5],
      ask: "Under the consent agreement, what does the Peters amendment need to be adopted?",
      opts: [
        { t: "60 yeas", ok: true, why: "A 60-affirmative-vote threshold.", at: [5] },
        { t: "A simple majority", why: "The agreement sets 60.", at: [5] },
        { t: "Two-thirds", why: "The agreement sets 60.", at: [5] },
        { t: "Unanimous consent", why: "It gets a vote.", at: [5] },
      ],
    },
    {
      id: "ph.d11", tier: 3, concept: "consent",
      ask: "A Senator places a hold on S. 880. What does that signal?",
      opts: [
        { t: "An intent to object to consent", ok: true, why: "A hold warns that a Senator will object." },
        { t: "A formal vote against it", why: "Holds are not votes." },
        { t: "A referral back to committee", why: "Holds do not refer bills." },
        { t: "A ban on cloture", why: "Cloture can still be filed." },
      ],
    },
    {
      id: "ph.d12", tier: 4, concept: "consent",
      ask: "What is “filling the tree”?",
      opts: [
        { t: "Taking every amendment slot", ok: true, why: "The leader offers amendments to block others, per CRS 96-548." },
        { t: "Adding cosponsors", why: "Unrelated." },
        { t: "Filing cloture on each amendment", why: "Not the term." },
        { t: "A House en bloc package", why: "That is the House." },
      ],
    },
    {
      id: "ph.d13", tier: 2, concept: "exchange",
      ask: "What must both chambers pass before a bill goes to the President?",
      opts: [
        { t: "The same text", ok: true, why: "Identical text is required." },
        { t: "Similar bills", why: "Similar is not enough." },
        { t: "Bills with the same title", why: "Titles do not matter." },
        { t: "Any version by majority", why: "The versions must match." },
      ],
    },
    {
      id: "ph.d14", tier: 3, concept: "exchange",
      ask: "Why is a House amendment easier to take up in the Senate than a new bill?",
      opts: [
        { t: "It is privileged", ok: true, why: "No debatable motion to proceed, per CRS R41003." },
        { t: "It needs no vote", why: "The Senate still votes." },
        { t: "It skips cloture on passage", why: "Concurring can still face a filibuster." },
        { t: "The House sets its terms", why: "Each chamber sets its own." },
      ],
    },
    {
      id: "ph.d15", tier: 3, concept: "exchange",
      ask: "What is “ping-pong”?",
      opts: [
        { t: "Trading amendments", ok: true, why: "Each chamber amends the other’s version until they agree." },
        { t: "A conference committee", why: "That is the other route." },
        { t: "A veto override", why: "Unrelated." },
        { t: "Back-to-back cloture votes", why: "Unrelated." },
      ],
    },
    {
      id: "ph.d16", tier: 3, concept: "conference", p: "srule-xxviii", hl: [3],
      ask: "How does the Senate go to conference under Rule XXVIII?",
      opts: [
        { t: "One bundled motion", ok: true, why: "Disagree, request, and appoint in a single motion.", at: [3] },
        { t: "Three separate motions", why: "Paragraph 2 bundles them.", at: [3] },
        { t: "A House resolution", why: "Each chamber acts itself." },
        { t: "The leaders’ joint letter", why: "It takes a motion.", at: [3] },
      ],
    },
    {
      id: "ph.d17", tier: 3, concept: "conference",
      ask: "May a Senator amend a conference report on the floor?",
      opts: [
        { t: "No; it is up or down", ok: true, why: "Conference reports are not amendable." },
        { t: "Yes, by majority vote", why: "Amendments are not in order." },
        { t: "Yes, after cloture", why: "Cloture does not make it amendable." },
        { t: "Only germane amendments", why: "No amendments are in order." },
      ],
    },
    {
      id: "ph.d18", tier: 3, concept: "conference", p: "srule-xxviii", hl: [2],
      ask: "Is the motion to proceed to a conference report debatable?",
      opts: [
        { t: "No", ok: true, why: "Determined without debate.", at: [2] },
        { t: "Yes, without limit", why: "Paragraph 1 bars debate.", at: [2] },
        { t: "Yes, for two hours", why: "That is the bundled motion after cloture.", at: [4] },
        { t: "Only in the House", why: "This is the Senate rule.", at: [2] },
      ],
    },
    {
      id: "ph.g1", tier: 5, concept: "consent", p: "senate-floor", hl: [2, 5],
      ask: "Why might leadership file cloture and seek a consent agreement on the same bill?",
      opts: [
        { t: "Consent is faster if unopposed", ok: true, why: "Cloture is the fallback; consent skips its waiting periods.", at: [2, 5] },
        { t: "Rule XXII requires both", why: "Only one is needed." },
        { t: "Consent needs 60 votes first", why: "Consent needs no objection." },
        { t: "Cloture sets the amendments", why: "The agreement sets them.", at: [5] },
      ],
    },
    {
      id: "ph.g2", tier: 5, concept: "consent", p: "senate-floor", hl: [5],
      ask: "Under the consent agreement, can another Senator offer a third amendment?",
      opts: [
        { t: "No; only two are in order", ok: true, why: "The agreement lists the only amendments in order.", at: [5] },
        { t: "Yes, if germane", why: "The agreement closes the list.", at: [5] },
        { t: "Yes, by majority vote", why: "Changing the agreement takes consent." },
        { t: "Only after passage", why: "After passage nothing is pending." },
      ],
    },
    {
      id: "ph.g3", tier: 5, concept: "postcloture", p: "srule-xxii", hl: [8],
      ask: "Cloture is invoked on the motion to proceed to S. 880. How long can the Senate keep considering that motion before voting on it?",
      opts: [
        { t: "Up to 30 more hours", ok: true, why: "Post-cloture time runs on the motion itself.", at: [8] },
        { t: "None; it votes at once", why: "Up to 30 hours may follow.", at: [8] },
        { t: "Up to one hour", why: "That is each Senator’s cap.", at: [5] },
        { t: "Until a second cloture vote", why: "That comes once the bill is pending." },
      ],
    },
    {
      id: "ph.g4", tier: 5, concept: "cloture", p: "srule-xxii", hl: [4],
      ask: "On a cloture vote on a bill, 60 Senators vote yes and 35 no; 5 don’t vote. No vacancies. Is cloture invoked?",
      opts: [
        { t: "Yes", ok: true, why: "Three-fifths of 100 sworn is 60, regardless of absences.", at: [4] },
        { t: "No; it needs 60 of those voting", why: "The base is Senators sworn.", at: [4] },
        { t: "No; it needs two-thirds", why: "That is for rules changes.", at: [4] },
        { t: "Only if the VP votes", why: "The VP votes only to break ties." },
      ],
    },
    {
      id: "ph.g5", tier: 5, concept: "cloture", p: "srule-xxii", hl: [4],
      ask: "Same tally, 60 to 35, but on a resolution changing the Senate rules. Is cloture invoked?",
      opts: [
        { t: "No; it needs two-thirds", ok: true, why: "Two-thirds of 95 voting is 64.", at: [4] },
        { t: "Yes; 60 is three-fifths", why: "Rules changes take two-thirds.", at: [4] },
        { t: "Yes; a majority voted", why: "Rules changes take two-thirds.", at: [4] },
        { t: "Only if 67 vote yes", why: "Two-thirds of those voting, not of 100.", at: [4] },
      ],
    },
    {
      id: "ph.g6", tier: 5, concept: "exchange",
      ask: "The House and Senate pass different AI bills. Leadership wants to avoid a conference. What do they use?",
      opts: [
        { t: "An amendment exchange", ok: true, why: "Ping-pong resolves differences without conference." },
        { t: "A discharge petition", why: "That pulls bills out of committee." },
        { t: "A Senate special rule", why: "Special rules are House tools." },
        { t: "Senate suspension", why: "Suspension is a House procedure." },
      ],
    },
    {
      id: "ph.g7", tier: 5, concept: "conference",
      ask: "The House adopts a conference report. The Senate rejects it. What happens?",
      opts: [
        { t: "The bill has not cleared", ok: true, why: "Both chambers must agree; negotiations would start again." },
        { t: "The House text becomes law", why: "Both must agree." },
        { t: "The Senate amends the report", why: "Reports are not amendable." },
        { t: "The VP breaks the tie", why: "Only on tied votes." },
      ],
    },
    {
      id: "ph.g8", tier: 5, concept: "debate",
      ask: "Must Senate floor amendments generally be germane?",
      opts: [
        { t: "No, with exceptions", ok: true, why: "Germaneness applies post-cloture, on general appropriations, and on budget measures." },
        { t: "Yes, always", why: "The Senate has no general germaneness rule." },
        { t: "Yes, once pending", why: "Not generally." },
        { t: "Only on tax bills", why: "Not the rule." },
      ],
    },
    {
      id: "ph.g9", tier: 5, concept: "debate", p: "srule-xix", hl: [3],
      ask: "The bill was laid down an hour ago. A Senator starts a speech on an unrelated nominee. Is that in order?",
      opts: [
        { t: "No; debate must be germane", ok: true, why: "For three hours after business is laid down.", at: [3] },
        { t: "Yes; no germaneness rule", why: "Paragraph 1(b) requires it here.", at: [3] },
        { t: "Yes, with leave", why: "Consent can waive it, not leave to speak.", at: [3] },
        { t: "Only in morning business", why: "The test is three hours.", at: [3] },
      ],
    },
    {
      id: "ph.g10", tier: 5, concept: "consent",
      ask: "The majority leader fills the tree on S. 880. What can another Senator do to get an amendment vote?",
      opts: [
        { t: "Negotiate a consent agreement", ok: true, why: "Amendments come only by consent while the tree is full." },
        { t: "Offer it anyway", why: "No slot is open." },
        { t: "Raise a germaneness point", why: "That does not open a slot." },
        { t: "File a discharge petition", why: "That is the House." },
      ],
    },
  ],
}
