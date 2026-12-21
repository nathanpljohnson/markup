import type { Module } from '../types'
import { capstoneRetest } from './m18-retest'

export const m18: Module = {
  id: "m18",
  num: 18,
  title: "Capstone gauntlets: longer real bills",
  blurb: "Put every skill together on longer enacted text: a super intelligence initiative, an office created in a State Department bill, an omnibus frame, appropriations accounts, and a full notice-and-removal regime.",
  objectives: ["Brief who, what, and when in a super intelligence law", "Read an office created by amendment", "Navigate an omnibus’s frame", "Read appropriations accounts side by side", "Brief a platform’s duties", "Brief the enforcement scheme"],
  concepts: [
    {
      id: 'initiative',
      title: 'Brief who, what, and when in a super intelligence law',
      p: 'naiia-5101',
      look: 'Brief this in four parts: who must act, through whom, on what, and until when.',
      stops: [
        {
          at: [2, 2], t: 'The President must set it up',
          says: '{shall establish and implement} is a duty, and it names one person.',
        },
        {
          at: [6, 6], t: 'Civilian, defense, and intelligence',
          says: 'This purpose ties all three together.',
        },
        {
          at: [7, 7], t: 'Who does the work',
          says: '{acting through} names the Initiative Office, the Interagency Committee, and agency heads. {include the following} requires what comes next without limiting the Initiative to it.',
        },
        {
          at: [11, 11], t: 'One thing it can’t touch',
          says: 'Intelligence {sources and methods}. The Director of National Intelligence decides what counts.',
        },
        {
          at: [12, 13], t: 'How not to read it',
          says: '{Nothing in this division} reaches past this section. Nobody can use the Initiative to change how intelligence is classified.',
        },
        {
          at: [14, 14], t: 'It ends after 10 years',
          says: 'You need the enactment date to work it out. That was January 1, 2021, so it ends January 1, 2031.',
        },
      ],
      check: 'm18.c1',
    },
    {
      id: 'office',
      title: 'Read an office created by amendment',
      p: 'state-caio',
      look: '“Shall”, “may”, “should”, and “will” all appear here. Weigh each one.',
      stops: [
        {
          at: [2, 2], t: 'It goes into a 1956 law',
          says: 'New subsection (n) joins the State Department’s basic authorities.',
        },
        {
          at: [4, 4], t: 'The office must exist',
          says: '{There shall be} creates it. {may be dual-hatted} lets one person also be the Chief Data Officer.',
        },
        {
          at: [5, 7], t: 'The job',
          says: '{shall be} fixes two principal duties: overseeing how the Department uses AI, and advising the Secretary on ethical use.',
        },
        {
          at: [8, 8], t: 'The résumé is advice',
          says: '{should} describes a good candidate. Nobody is disqualified by it.',
          change: '“Shall be an individual with” would make it a requirement.',
        },
        {
          at: [11, 11], t: 'What does “will” do here?',
          says: 'It says the CIO will consult the new officer. Drafters normally use “shall” for a duty, so this word is weaker and worth flagging.',
        },
        {
          at: [12, 12], t: 'A borrowed definition',
          says: '“Artificial intelligence” comes from a 2019 defense law, not from title 15. Use the one the bill cites.',
        },
      ],
      check: 'm18.c2',
    },
    {
      id: 'omnibus',
      title: 'Navigate an omnibus’s frame',
      p: 'omnibus-frame',
      look: 'These opening sections control thousands of pages. Read them before you read any division.',
      stops: [
        {
          at: [2, 2], t: '“This Act” shrinks',
          says: 'Inside a division, {this Act} means only that division.',
        },
        {
          at: [4, 4], t: 'The explanatory statement counts',
          says: 'For allocating funds, it has the same effect as a conference committee’s joint statement.',
        },
        {
          at: [6, 6], t: 'One line funds the whole law',
          says: 'It covers the fiscal year ending September 30, 2024.',
        },
        {
          at: [8, 8], t: 'Emergency money needs two yeses',
          says: 'Congress designates it, and then the President has to as well. Without the second, the money isn’t available.',
        },
        {
          at: [10, 10], t: 'Division C’s section 501',
          says: '{this Act} here means division C.',
        },
        {
          at: [12, 12], t: 'Division D’s section 501',
          says: 'Same number, different rule, and it covers only division D’s money. Always cite the division.',
        },
      ],
      check: 'm18.c3',
    },
    {
      id: 'account',
      title: 'Read appropriations accounts side by side',
      p: 'nasa-accounts',
      look: 'Two accounts, almost the same words. Find what sets them apart.',
      stops: [
        {
          at: [2, 2], t: 'The heading is the account’s name',
          says: 'This money is for Science.',
        },
        {
          at: [3, 3], t: '$7.33 billion for two years',
          says: '{not otherwise provided for} keeps this account from paying for what another account funds.',
        },
        {
          at: [4, 4], t: 'A new heading, a new account',
          says: 'Nothing above carries over.',
        },
        {
          at: [5, 5], t: '$935 million, also for two years',
          says: 'Both accounts last through September 30, 2025.',
        },
      ],
      check: 'm18.c4',
    },
    {
      id: 'takedown',
      title: 'Brief a platform’s duties',
      p: 'tid-notice',
      look: 'Find who owes what, to whom, and by when.',
      stops: [
        {
          at: [4, 4], t: 'First duty: build a way to report',
          says: 'A {covered platform} has one year from enactment.',
        },
        {
          at: [5, 7], t: 'What a report covers',
          says: 'An image that shows the person, posted without consent.',
        },
        {
          at: [8, 8], t: 'And a request to remove it',
          says: 'Reporting and asking for removal are joined by {and}.',
        },
        {
          at: [9, 10], t: 'Second duty: take it down in 48 hours',
          says: 'The clock starts only when a {valid removal request} comes through the process above.',
        },
        {
          at: [11, 11], t: 'And look for copies',
          says: '{reasonable efforts} is an effort duty, and it covers only {known identical copies}.',
        },
      ],
      check: 'm18.c5',
    },
    {
      id: 'enforcement',
      title: 'Brief the enforcement scheme',
      p: 'tid-enforce',
      look: 'The agency, the standard, and the reach. Find all three.',
      stops: [
        {
          at: [2, 2], t: 'The standard',
          says: '{a failure to reasonably comply}. A platform that makes a reasonable effort and still misses something hasn’t automatically broken the law. It’s treated as breaking an FTC rule.',
        },
        {
          at: [4, 4], t: 'The FTC’s full powers',
          says: 'It uses the same powers and procedures it has under its own Act.',
        },
        {
          at: [5, 5], t: 'Nothing taken away',
          says: 'The FTC keeps its other authority.',
        },
        {
          at: [6, 6], t: 'Nonprofits are in',
          says: 'The FTC Act normally leaves them out. This line reaches them, for this section.',
        },
      ],
      check: 'm18.c6',
    },
  ],
  drill: ["m18.d1", "m18.d2", "m18.d3", "m18.d4", "m18.d5", "m18.d6", "m18.d7", "m18.d8", "m18.d9", "m18.d10", "m18.d11", "m18.d12", "m18.d13", "m18.d14", "m18.d15", "m18.d16", "m18.d17", "m18.d18"],
  gauntlet: ["m18.g1", "m18.g2", "m18.g3", "m18.g4", "m18.g5", "m18.g6", "m18.g7", "m18.g8", "m18.g9", "m18.g10"],
  retest: capstoneRetest.map((question) => question.id),
  questions: [
    ...capstoneRetest,
    {
      id: "m18.c1", tier: 3, concept: "initiative", p: "naiia-5101", hl: [14],
      ask: "Pub. L. 116–283 was enacted January 1, 2021. When does the Initiative end?",
      opts: [
        { t: "January 1, 2031", ok: true, why: "Ten years after the date of enactment.", at: [14] },
        { t: "September 30, 2031", why: "The sunset runs from enactment, not a fiscal year." },
        { t: "January 1, 2026", why: "That is five years." },
        { t: "It never ends", why: "Subsection (e) sets a sunset.", at: [14] },
      ],
    },
    {
      id: "m18.c2", tier: 3, concept: "office", p: "state-caio", hl: [8],
      ask: "The Secretary appoints a CAIO with no data analytics background. Has the law been broken?",
      opts: [
        { t: "Not clearly; qualifications are should", ok: true, why: "Should expresses a preference, not a requirement.", at: [8] },
        { t: "Yes; qualifications are mandatory", why: "The text says should, not shall." },
        { t: "Yes, unless the CAIO is also CDO", why: "Dual-hatting is separate.", at: [4] },
        { t: "No; there are no qualifications", why: "Paragraph (3) lists preferred ones.", at: [8] },
      ],
    },
    {
      id: "m18.c3", tier: 3, concept: "omnibus", p: "omnibus-frame", hl: [2, 10, 12],
      ask: "Division D’s section 501 bars lobbying with funds “appropriated by this Act.” Does it reach division C money?",
      opts: [
        { t: "No; this Act means division D", ok: true, why: "Section 3 limits this Act to the division it appears in.", at: [2, 12] },
        { t: "Yes; this Act means the whole law", why: "Section 3 says otherwise.", at: [2] },
        { t: "Yes, since division C has its own 501", why: "Division C’s 501 covers publicity, not lobbying.", at: [10] },
        { t: "Only for emergency amounts", why: "Section 6 is about availability, not riders.", at: [8] },
      ],
    },
    {
      id: "m18.c4", tier: 3, concept: "account", p: "nasa-accounts", hl: [3, 5],
      ask: "Through when can NASA newly obligate Science and Aeronautics money from this Act?",
      opts: [
        { t: "September 30, 2025, for both", ok: true, why: "Both paragraphs extend availability to that date.", at: [3, 5] },
        { t: "September 30, 2024, for both", why: "Both are expressly two-year money." },
        { t: "Until expended", why: "Each paragraph sets a date." },
        { t: "2025 for Science; 2024 for Aeronautics", why: "Both carry the same date.", at: [5] },
      ],
    },
    {
      id: "m18.c5", tier: 3, concept: "takedown", p: "tid-notice", hl: [9],
      ask: "A valid removal request arrives Monday at 9 a.m. By when must the platform remove the depiction?",
      opts: [
        { t: "Wednesday, 9 a.m.", ok: true, why: "As soon as possible, but not later than 48 hours.", at: [9] },
        { t: "Within one year", why: "One year is for building the process.", at: [4] },
        { t: "Friday, 9 a.m.", why: "That is four days." },
        { t: "Whenever it can", why: "48 hours is the outer limit.", at: [9] },
      ],
    },
    {
      id: "m18.c6", tier: 3, concept: "enforcement", p: "tid-enforce", hl: [6],
      ask: "Can the FTC enforce section 3 against a nonprofit platform?",
      opts: [
        { t: "Yes; (D) reaches nonprofits", ok: true, why: "It covers organizations not organized for profit.", at: [6] },
        { t: "No; the FTC Act excludes nonprofits", why: "Subparagraph (D) overrides that limit here.", at: [6] },
        { t: "Only if the nonprofit sells ads", why: "Subparagraph (D) has no such condition." },
        { t: "Only through state attorneys general", why: "The Commission enforces." },
      ],
    },
    {
      id: "m18.d1", tier: 2, concept: "initiative", p: "naiia-5101", hl: [2],
      ask: "Who must establish the Initiative?",
      opts: [
        { t: "The President", ok: true, why: "The President shall establish and implement it.", at: [2] },
        { t: "The Initiative Office", why: "The Office helps carry it out.", at: [7] },
        { t: "The Director of National Intelligence", why: "The DNI has a limitation role.", at: [11] },
        { t: "Congress", why: "Congress directed it; the President establishes it." },
      ],
    },
    {
      id: "m18.d2", tier: 3, concept: "initiative", p: "naiia-5101", hl: [7],
      ask: "May the Initiative carry out activities beyond those listed in subsection (b)?",
      opts: [
        { t: "Yes; the list is open", ok: true, why: "Activities that include the following sets a floor, not a ceiling.", at: [7] },
        { t: "No; the list is closed", why: "Include does not close a list." },
        { t: "Only with DNI approval", why: "The DNI role concerns sources and methods.", at: [11] },
        { t: "Only after the sunset", why: "Nothing happens after the sunset." },
      ],
    },
    {
      id: "m18.d3", tier: 3, concept: "initiative", p: "naiia-5101", hl: [11],
      ask: "Who decides whether an Initiative activity impacts sources and methods?",
      opts: [
        { t: "The DNI", ok: true, why: "As determined by the Director of National Intelligence.", at: [11] },
        { t: "The President", why: "The text names the DNI.", at: [11] },
        { t: "The Interagency Committee", why: "The Committee is not named in (c)." },
        { t: "A court", why: "The text assigns the call to the DNI." },
      ],
    },
    {
      id: "m18.d4", tier: 3, concept: "initiative", p: "naiia-5101", hl: [12, 13],
      ask: "What scope does the rule of construction in subsection (d) cover?",
      opts: [
        { t: "The whole division", ok: true, why: "Nothing in this division shall be construed …", at: [12] },
        { t: "Only section 5101", why: "It says this division." },
        { t: "The whole NDAA", why: "It is limited to the division." },
        { t: "Only subsection (b)", why: "It is not limited to (b)." },
      ],
    },
    {
      id: "m18.d5", tier: 3, concept: "office", p: "state-caio", hl: [4],
      ask: "Must the CAIO also serve as the Chief Data Officer?",
      opts: [
        { t: "No; dual-hatting is allowed, not required", ok: true, why: "Which may be dual-hatted.", at: [4] },
        { t: "Yes; the roles are merged", why: "May permits; it does not require." },
        { t: "No; dual-hatting is barred", why: "It is expressly allowed." },
        { t: "Only if in the Senior Executive Service", why: "SES membership is separate.", at: [4] },
      ],
    },
    {
      id: "m18.d6", tier: 3, concept: "office", p: "state-caio", hl: [12],
      ask: "Where does subsection (n) get its definition of artificial intelligence?",
      opts: [
        { t: "Section 238(g) of the FY2019 NDAA", ok: true, why: "Paragraph (5) borrows that definition.", at: [12] },
        { t: "15 U.S.C. 9401(3)", why: "That is a different definition." },
        { t: "The State Department Act itself", why: "It points outside that Act." },
        { t: "Nowhere; the term is undefined", why: "Paragraph (5) defines it.", at: [12] },
      ],
    },
    {
      id: "m18.d7", tier: 4, concept: "office", p: "state-caio", hl: [11],
      ask: "Who owes the consultation in paragraph (4), and to whom?",
      opts: [
        { t: "The CIO consults the CAIO", ok: true, why: "The Chief Information Officer will consult with the CAIO.", at: [11] },
        { t: "The CAIO consults the CIO", why: "The direction runs from the CIO." },
        { t: "The Secretary consults both", why: "The Secretary is not named in (4)." },
        { t: "No one; will is not a duty", why: "The text still assigns the consultation to the CIO." },
      ],
    },
    {
      id: "m18.d8", tier: 3, concept: "omnibus", p: "omnibus-frame", hl: [4],
      ask: "What weight does section 4 give the explanatory statement?",
      opts: [
        { t: "That of a conference statement", ok: true, why: "Same effect as a joint explanatory statement of a conference committee.", at: [4] },
        { t: "The force of statute", why: "It gets conference-report weight, not statutory force." },
        { t: "None; it is just a floor speech", why: "Section 4 gives it weight." },
        { t: "Weight only for division G", why: "It covers divisions A through F.", at: [4] },
      ],
    },
    {
      id: "m18.d9", tier: 4, concept: "omnibus", p: "omnibus-frame", hl: [8],
      ask: "Congress designates $50,000,000 as emergency. What else must happen before it can be spent?",
      opts: [
        { t: "The President must designate it", ok: true, why: "Section 6 requires a later Presidential designation.", at: [8] },
        { t: "Nothing more", why: "Section 6 adds a condition." },
        { t: "The committees must approve", why: "The condition is the President’s designation." },
        { t: "CBO must score it", why: "CBO has no role here." },
      ],
    },
    {
      id: "m18.d10", tier: 3, concept: "omnibus", p: "omnibus-frame", hl: [6],
      ask: "For which fiscal year does section 5 appropriate?",
      opts: [
        { t: "Fiscal year 2024", ok: true, why: "The fiscal year ending September 30, 2024.", at: [6] },
        { t: "Fiscal year 2025", why: "That year ends in 2025." },
        { t: "Calendar year 2024", why: "Appropriations use fiscal years." },
        { t: "Fiscal year 2023", why: "That year ended September 30, 2023." },
      ],
    },
    {
      id: "m18.d11", tier: 3, concept: "account", p: "nasa-accounts", hl: [3, 5],
      ask: "How much do the two NASA accounts provide together?",
      opts: [
        { t: "$8,269,200,000", ok: true, why: "$7,334,200,000 plus $935,000,000.", at: [3, 5] },
        { t: "$7,334,200,000", why: "That is Science alone.", at: [3] },
        { t: "$8,269,200", why: "That drops three zeros." },
        { t: "$935,000,000", why: "That is Aeronautics alone.", at: [5] },
      ],
    },
    {
      id: "m18.d12", tier: 4, concept: "account", p: "nasa-accounts", hl: [3],
      ask: "Why does each paragraph say “not otherwise provided for”?",
      opts: [
        { t: "To avoid paying for other accounts’ items", ok: true, why: "The phrase keeps accounts from overlapping.", at: [3] },
        { t: "So NASA may spend on anything at all", why: "It narrows, not widens." },
        { t: "To make the money no-year", why: "Availability is set separately.", at: [3] },
        { t: "To allow transfers", why: "It grants no transfer authority." },
      ],
    },
    {
      id: "m18.d13", tier: 3, concept: "takedown", p: "tid-notice", hl: [4],
      ask: "When must a covered platform have its notice and removal process in place?",
      opts: [
        { t: "Within 1 year of enactment", ok: true, why: "Not later than 1 year after the date of enactment.", at: [4] },
        { t: "Within 48 hours of enactment", why: "48 hours is the removal clock.", at: [9] },
        { t: "Immediately upon enactment", why: "The text gives a year." },
        { t: "When the FTC issues rules", why: "No rulemaking trigger appears." },
      ],
    },
    {
      id: "m18.d14", tier: 3, concept: "takedown", p: "tid-notice", hl: [4],
      ask: "Who besides the depicted person may use the process?",
      opts: [
        { t: "Their authorized agent", ok: true, why: "Or an authorized person acting on behalf of such individual.", at: [4] },
        { t: "Any member of the public", why: "Only the individual or an authorized person." },
        { t: "The FTC", why: "The FTC enforces; it does not file notices." },
        { t: "The platform itself", why: "The platform receives notices." },
      ],
    },
    {
      id: "m18.d15", tier: 4, concept: "takedown", p: "tid-notice", hl: [11],
      ask: "Beyond the reported depiction, what else must the platform do?",
      opts: [
        { t: "Remove known identical copies", ok: true, why: "Reasonable efforts to identify and remove known identical copies.", at: [11] },
        { t: "Remove all similar images", why: "Only known identical copies." },
        { t: "Ban the uploader", why: "No ban is required." },
        { t: "Notify law enforcement", why: "No such duty appears." },
      ],
    },
    {
      id: "m18.d16", tier: 3, concept: "enforcement", p: "tid-enforce", hl: [2],
      ask: "What standard triggers FTC enforcement?",
      opts: [
        { t: "A failure to reasonably comply", ok: true, why: "The text uses reasonable compliance.", at: [2] },
        { t: "Any single missed takedown", why: "The standard is reasonableness." },
        { t: "A knowing violation", why: "No knowledge element appears." },
        { t: "A court order", why: "The FTC enforces directly." },
      ],
    },
    {
      id: "m18.d17", tier: 3, concept: "enforcement", p: "tid-enforce", hl: [5],
      ask: "Does section 3 limit the FTC’s powers under other laws?",
      opts: [
        { t: "No; (C) preserves them", ok: true, why: "Nothing in this Act limits the Commission’s other authority.", at: [5] },
        { t: "Yes; section 3 is exclusive", why: "Subparagraph (C) says otherwise." },
        { t: "Yes, for nonprofits", why: "Subparagraph (D) expands, not limits." },
        { t: "Only for platforms", why: "Subparagraph (C) has no such limit." },
      ],
    },
    {
      id: "m18.d18", tier: 4, concept: "enforcement", p: "tid-enforce", hl: [4, 6],
      ask: "Which FTC Act sections does subparagraph (D) override?",
      opts: [
        { t: "Sections 4, 5(a)(2), 6", ok: true, why: "Notwithstanding sections 4, 5(a)(2), or 6.", at: [6] },
        { t: "Section 18(a)(1)(B) only", why: "That is the rule provision used, not overridden.", at: [2] },
        { t: "The whole FTC Act", why: "Only named sections and jurisdictional limits." },
        { t: "None", why: "Subparagraph (D) names three.", at: [6] },
      ],
    },
    {
      id: "m18.g1", tier: 5, concept: "initiative", p: "naiia-5101", hl: [2, 7, 11, 14],
      ask: "Brief your boss in one line: who, what, limit, and end date?",
      opts: [
        { t: "President runs it; spares intel methods; ends 2031", ok: true, why: "Subsections (a), (c), and (e).", at: [2, 11, 14] },
        { t: "DNI runs it; no limits; ends 2031", why: "The President runs it; the DNI checks sources and methods." },
        { t: "President runs it; spares intel methods; never ends", why: "Subsection (e) ends it." },
        { t: "Congress runs it; no limits; ends 2026", why: "Wrong actor, limit, and date." },
      ],
    },
    {
      id: "m18.g2", tier: 5, concept: "office", p: "state-caio", hl: [4, 5, 8, 11],
      ask: "Rank by force: the CAIO’s duties, the dual-hat option, the qualifications.",
      opts: [
        { t: "Duties (shall), dual-hat (may), quals (should)", ok: true, why: "Shall requires; may permits; should recommends.", at: [5, 4, 8] },
        { t: "Quals (should), duties (shall), dual-hat (may)", why: "Should is weaker than shall." },
        { t: "All three are equally binding", why: "The verbs differ in force." },
        { t: "Dual-hat (may), duties (shall), quals (should)", why: "May is a permission, not the strongest." },
      ],
    },
    {
      id: "m18.g3", tier: 5, concept: "omnibus", p: "omnibus-frame", hl: [2, 10, 12],
      ask: "A colleague cites “section 501 of the 2024 appropriations Act.” What do you ask?",
      opts: [
        { t: "Which division?", ok: true, why: "Divisions repeat section numbers; C’s 501 and D’s 501 differ.", at: [10, 12] },
        { t: "Which title?", why: "The division is the key level here." },
        { t: "Which fiscal year?", why: "Both are fiscal year 2024." },
        { t: "Which Congress?", why: "Both are the 118th Congress." },
      ],
    },
    {
      id: "m18.g4", tier: 4, concept: "omnibus", p: "omnibus-frame", hl: [10, 12],
      ask: "Division C funds pay for an agency ad urging Congress to pass a bill. Which provisions bear on it?",
      opts: [
        { t: "Division C’s section 501 only", ok: true, why: "Division D’s rider reaches only division D funds.", at: [10, 2] },
        { t: "Division D’s section 501 only", why: "Its this Act means division D.", at: [12] },
        { t: "Both sections 501", why: "Each reaches only its own division." },
        { t: "Neither", why: "Division C’s rider bars unauthorized publicity." },
      ],
    },
    {
      id: "m18.g5", tier: 4, concept: "account", p: "nasa-accounts", hl: [3, 5],
      ask: "A science mission’s aircraft lease is billed to Aeronautics. Why is that a problem?",
      opts: [
        { t: "Science funds science aircraft", ok: true, why: "Not otherwise provided for keeps each account to what others do not fund.", at: [3] },
        { t: "Aeronautics cannot lease aircraft", why: "Both accounts allow aircraft leases.", at: [5] },
        { t: "Aircraft need no-year money", why: "Availability does not decide which account pays." },
        { t: "There is no problem", why: "The Science account provides for its aircraft." },
      ],
    },
    {
      id: "m18.g6", tier: 5, concept: "takedown", p: "tid-notice", hl: [9, 8],
      ask: "A user emails a platform’s support address, outside its takedown process. Does the 48-hour clock start?",
      opts: [
        { t: "No; the request must use the process", ok: true, why: "Removal duty follows a valid request using the process in (1)(A)(ii).", at: [9] },
        { t: "Yes; any notice starts it", why: "The text ties the clock to the process." },
        { t: "Yes, if the email is clearly written", why: "Tone is irrelevant." },
        { t: "No; email can never count", why: "The process could accept email; it must be the process." },
      ],
    },
    {
      id: "m18.g7", tier: 5, concept: "enforcement", p: "tid-enforce", hl: [2],
      ask: "A platform misses one deadline after a server outage but otherwise complies. Is it clearly liable?",
      opts: [
        { t: "Not clearly; it is a reasonableness test", ok: true, why: "A failure to reasonably comply is the trigger.", at: [2] },
        { t: "Yes; any miss is a violation", why: "The standard is reasonableness." },
        { t: "No; outages are expressly excused", why: "No outage exception appears." },
        { t: "Yes, and it faces criminal penalties", why: "Section 3 enforcement is civil, by the FTC." },
      ],
    },
    {
      id: "m18.g8", tier: 4, concept: "initiative", p: "naiia-5101", hl: [6], evidence: 6,
      ask: "Which purpose ties civilian, defense, and intelligence work together?",
      opts: [
        { t: "Purpose (4)", ok: true, why: "It coordinates activities among all three.", at: [6] },
        { t: "Purpose (1)", why: "That is about leadership.", at: [3] },
        { t: "Purpose (2)", why: "That is about trustworthy systems.", at: [4] },
        { t: "Purpose (3)", why: "That is about the workforce.", at: [5] },
      ],
    },
    {
      id: "m18.g9", tier: 5, concept: "office", p: "state-caio", hl: [2, 3],
      ask: "Where will the CAIO provision be found after enactment?",
      opts: [
        { t: "22 U.S.C. 2651a(n)", ok: true, why: "It adds subsection (n) to section 1, codified at 22 U.S.C. 2651a.", at: [2, 3] },
        { t: "Section 6303 of title 22", why: "6303 is the NDAA section number." },
        { t: "10 U.S.C. 4001 note", why: "That is where the borrowed definition sits.", at: [12] },
        { t: "Nowhere; it is a freestanding NDAA section", why: "It amends an existing Act." },
      ],
    },
    {
      id: "m18.g10", tier: 5, concept: "enforcement", p: "tid-enforce", hl: [2, 4, 6],
      ask: "Brief the enforcement scheme in one line.",
      opts: [
        { t: "FTC rule-violation powers, nonprofits included", ok: true, why: "Subsections (b)(1), (2)(A), and (2)(D).", at: [2, 4, 6] },
        { t: "Private suits, damages, nonprofits excluded", why: "No private suits; nonprofits are included." },
        { t: "State AG suits only", why: "The FTC enforces." },
        { t: "Criminal fines for platforms", why: "Platform duties are enforced civilly." },
      ],
    },
  ],
}
