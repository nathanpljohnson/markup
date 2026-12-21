import type { Module } from '../types'

export const pd: Module = {
  id: 'pd',
  num: 6,
  title: 'The budget process',
  blurb: 'Read the budget timetable and allocations, follow reconciliation from instructions to the floor, and know what the Byrd rule strikes.',
  objectives: ["Read the budget timetable", "Know what the budget resolution does", "Read 302(a) and 302(b) allocations", "Read the reconciliation instructions", "Read the Byrd rule", "Spot budget points of order"],
  reads: [
    { t: 'Introduction to the Federal Budget Process', by: 'CRS R46240', url: 'https://www.congress.gov/crs-product/R46240' },
    { t: 'The Congressional Budget Process Timeline', by: 'CRS R47235', url: 'https://www.congress.gov/crs-product/R47235' },
    { t: 'The Congressional Budget Resolution: Frequently Asked Questions', by: 'CRS R48284', url: 'https://www.congress.gov/crs-product/R48284' },
    { t: 'The Reconciliation Process: Frequently Asked Questions', by: 'CRS R48444', url: 'https://www.congress.gov/crs-product/R48444' },
    { t: 'The Senate’s Byrd Rule: Frequently Asked Questions', by: 'CRS R48640', url: 'https://www.congress.gov/crs-product/R48640' },
    { t: 'Congressional Budget Act, 2 U.S.C. 621 et seq.', by: 'U.S. Code', url: 'https://www.govinfo.gov/link/uscode/2/621?link-type=html' },
  ],
  concepts: [
    {
      id: 'timeline',
      title: 'Read the budget timetable',
      p: 'budget-timetable',
      look: 'A year of budget deadlines in one table. Nothing happens if Congress misses them.',
      stops: [
        {
          at: [2, 2], t: 'The President goes first',
          says: 'The budget is due the first Monday in February.',
        },
        {
          at: [4, 4], t: 'Committees weigh in',
          says: 'Within six weeks, they tell the Budget Committees what they expect.',
        },
        {
          at: [6, 6], t: 'Budget resolution by April 15',
          says: 'In practice, Congress often adopts it late or not at all.',
          more: 'These are targets. The law sets no penalty for missing one.',
        },
        {
          at: [7, 7], t: 'The House can start on spending bills',
          says: 'From May 15.',
        },
        {
          at: [11, 11], t: 'The fiscal year begins',
          says: 'October 1, ready or not.',
        },
      ],
      check: 'pd.c1',
    },
    {
      id: 'resolution',
      title: 'Know what the budget resolution does',
      p: 'budget-632',
      look: 'This is what the law says a budget resolution must contain. Look for how general it is.',
      stops: [
        {
          at: [2, 2], t: 'A concurrent resolution, by April 15',
          says: 'It never goes to the President and isn’t law. It still sets totals for spending and revenue that Congress can enforce on itself.',
        },
        {
          at: [3, 5], t: 'The big totals',
          says: 'Spending, revenue, and the gap between them.',
        },
        {
          at: [6, 6], t: 'By category, not by program',
          says: '{each major functional category} is broad. How much each committee gets is in the joint explanatory statement, not here.',
        },
        {
          at: [9, 10], t: 'It can start reconciliation',
          says: '{may} makes it optional. A budget resolution is the only way to start one.',
          more: 'Debate on a budget resolution is limited in the Senate, so nobody can filibuster it.',
        },
      ],
      check: 'pd.c2',
    },
    {
      id: 'alloc',
      title: 'Read 302(a) and 302(b) allocations',
      p: 'alloc-practice',
      look: 'One total at the top, split up below it. Find which number caps which bill.',
      stops: [
        {
          at: [2, 2], t: 'The 302(a) total',
          says: 'The budget resolution gives the Appropriations Committee one number for discretionary spending.',
        },
        {
          at: [3, 3], t: 'Defense gets more than last year',
          says: 'Compare the two columns. This is a 302(b), a slice of the total.',
        },
        {
          at: [4, 4], t: 'CJS gets less',
          says: 'This subcommittee funds NIST, NSF, and NASA, so $66 billion is the cap on the bill that pays for them.',
        },
        {
          at: [6, 6], t: 'The other nine',
          says: 'There are 12 subcommittees in all, and each one’s number caps its annual bill.',
        },
      ],
      check: 'pd.c3',
    },
    {
      id: 'reconciliation',
      title: 'Read the reconciliation instructions',
      p: 'recon-641',
      look: 'Congress tells its own committees to find money. See what they can be told to change.',
      stops: [
        {
          at: [2, 2], t: 'It starts in a budget resolution',
          says: 'No budget resolution, no reconciliation.',
        },
        {
          at: [3, 3], t: 'Spending',
          says: 'A total, and an order to a committee to find it.',
        },
        {
          at: [4, 4], t: 'Revenue',
          says: 'The same, for the tax laws.',
        },
        {
          at: [5, 5], t: 'The debt limit',
          says: 'At most one bill can answer each of the three kinds of instruction.',
        },
        {
          at: [7, 7], t: 'The Budget Committee packages it',
          says: 'When several committees are told to act, Budget combines their work {without any substantive revision}.',
        },
        {
          at: [9, 9], t: '20 hours in the Senate',
          says: 'With debate capped, a simple majority can pass it.',
        },
      ],
      check: 'pd.c4',
    },
    {
      id: 'byrd',
      title: 'Read the Byrd rule',
      p: 'byrd-644',
      look: 'A test for what can stay in a reconciliation bill. Each letter is a way to fail.',
      stops: [
        {
          at: [2, 2], t: 'Somebody has to object',
          says: 'A Senator raises a point of order, and the Chair rules with the Parliamentarian’s advice. Only the bad part is {stricken}. The rest of the bill lives.',
          more: 'Keeping the text takes a waiver: three-fifths of the Senators “duly chosen and sworn”.',
        },
        {
          at: [4, 4], t: 'No effect on the budget',
          says: 'Policy with no dollar change is out.',
        },
        {
          at: [6, 6], t: 'Wrong committee',
          says: 'It has to be in the jurisdiction of the committee that wrote the title.',
        },
        {
          at: [7, 7], t: 'Money is an afterthought',
          says: '{merely incidental} is the hard one to judge. The budget effect is there, but it isn’t the point.',
        },
        {
          at: [8, 8], t: 'It costs money later',
          says: 'Adding to deficits after the years the bill covers.',
        },
        {
          at: [9, 9], t: 'Social Security',
          says: 'The law it points to bars changing the program this way.',
        },
      ],
      check: 'pd.c5',
    },
    {
      id: 'points',
      title: 'Spot budget points of order',
      p: 'alloc-practice',
      look: 'A number in this table can stop a bill, but only if someone speaks up.',
      stops: [
        {
          at: [4, 4], t: 'The CJS cap is $66 billion',
          says: 'A bill that spends more is open to a point of order under section 302(f) of the Budget Act.',
          more: 'Points of order don’t enforce themselves. A Member has to raise one, and the chamber can waive it. In the House, the special rule often does.',
        },
      ],
      check: 'pd.c6',
    },
  ],
  drill: ["pd.d1", "pd.d2", "pd.d3", "pd.d4", "pd.d5", "pd.d6", "pd.d7", "pd.d8", "pd.d9", "pd.d10", "pd.d11", "pd.d12", "pd.d13", "pd.d14", "pd.d15", "pd.d16", "pd.d17", "pd.d18"],
  gauntlet: ["pd.g1", "pd.g2", "pd.g3", "pd.g4", "pd.g5", "pd.g6", "pd.g7", "pd.g8", "pd.g9", "pd.g10"],
  questions: [
    {
      id: "pd.c1", tier: 3, concept: "timeline", p: "budget-timetable", hl: [6],
      ask: "Under the Budget Act timetable, when should Congress finish the budget resolution?",
      opts: [
        { t: "April 15", ok: true, why: "The target in section 300.", at: [6] },
        { t: "April 1", why: "That is the Senate Budget Committee’s reporting date.", at: [5] },
        { t: "First Monday in February", why: "That is the President’s budget.", at: [2] },
        { t: "October 1", why: "That is the start of the fiscal year.", at: [11] },
      ],
    },
    {
      id: "pd.c2", tier: 3, concept: "resolution",
      ask: "Why doesn’t the budget resolution need the President’s signature?",
      opts: [
        { t: "It is a concurrent resolution", ok: true, why: "It binds Congress only and is not law, per CRS R48284." },
        { t: "It is a joint resolution", why: "Joint resolutions go to the President." },
        { t: "The President proposed it", why: "The President’s budget is separate." },
        { t: "It passes by two-thirds", why: "No such rule." },
      ],
    },
    {
      id: "pd.c3", tier: 3, concept: "alloc", p: "alloc-practice", hl: [4],
      ask: "How does the CJS suballocation change from FY2026 to FY2027?",
      opts: [
        { t: "Down $2 billion", ok: true, why: "From 68,000 to 66,000 million.", at: [4] },
        { t: "Up $2 billion", why: "It falls.", at: [4] },
        { t: "Up $21 billion", why: "That is Defense.", at: [3] },
        { t: "Unchanged", why: "It changes.", at: [4] },
      ],
    },
    {
      id: "pd.c4", tier: 3, concept: "reconciliation",
      ask: "Why is reconciliation attractive to a Senate majority?",
      opts: [
        { t: "It cannot be filibustered", ok: true, why: "Debate is limited, so a simple majority passes it." },
        { t: "It needs no House vote", why: "Both chambers must pass it." },
        { t: "It needs no signature", why: "It goes to the President." },
        { t: "It can carry any policy", why: "The Byrd rule limits contents." },
      ],
    },
    {
      id: "pd.c5", tier: 3, concept: "byrd", p: "byrd-644", hl: [7],
      ask: "A reconciliation provision sets AI safety standards; its budget effect is a small fee. What is the Byrd rule problem?",
      opts: [
        { t: "Its effect is incidental", ok: true, why: "Paragraph (b)(1)(D).", at: [3, 7] },
        { t: "It reduces revenue", why: "A fee raises money.", at: [3, 4] },
        { t: "It is outside the window", why: "No out-year effect is described.", at: [3, 8] },
        { t: "It changes Social Security", why: "It does not.", at: [3, 9] },
      ],
    },
    {
      id: "pd.c6", tier: 3, concept: "points", p: "alloc-practice", hl: [4],
      ask: "The House CJS bill provides $67 billion against this suballocation. What can a Member raise?",
      opts: [
        { t: "A 302(f) point of order", ok: true, why: "It exceeds the CJS suballocation.", at: [4] },
        { t: "A Byrd rule objection", why: "That is for Senate reconciliation." },
        { t: "A cloture motion", why: "Cloture is a Senate tool." },
        { t: "Nothing; caps are advisory", why: "The cap is enforced by point of order." },
      ],
    },
    {
      id: "pd.d1", tier: 2, concept: "timeline", p: "budget-timetable", hl: [2],
      ask: "When is the President’s budget due?",
      opts: [
        { t: "Early February", ok: true, why: "Section 300 and 31 U.S.C. 1105(a).", at: [2] },
        { t: "Mid-February", why: "February 15 is CBO’s report.", at: [3] },
        { t: "April 15", why: "That is the budget resolution.", at: [6] },
        { t: "October 1", why: "That is the fiscal year.", at: [11] },
      ],
    },
    {
      id: "pd.d2", tier: 3, concept: "timeline", p: "budget-timetable", hl: [7],
      ask: "After what date may the House consider appropriations bills under the timetable?",
      opts: [
        { t: "May 15", ok: true, why: "Annual appropriation bills may be considered in the House.", at: [7] },
        { t: "April 15", why: "That is the budget resolution target.", at: [6] },
        { t: "June 10", why: "That is the last House committee report.", at: [8] },
        { t: "June 30", why: "That is House completion.", at: [10] },
      ],
    },
    {
      id: "pd.d3", tier: 3, concept: "timeline", p: "budget-timetable", hl: [4],
      ask: "When are committees’ views and estimates due to the Budget Committees?",
      opts: [
        { t: "Six weeks later", ok: true, why: "Not later than 6 weeks after the President submits.", at: [4] },
        { t: "February 15", why: "That is CBO.", at: [3] },
        { t: "April 1", why: "That is Senate Budget reporting.", at: [5] },
        { t: "With the President’s budget", why: "They are due six weeks after it.", at: [4] },
      ],
    },
    {
      id: "pd.d4", tier: 2, concept: "resolution",
      ask: "Does the budget resolution go to the President?",
      opts: [
        { t: "No", ok: true, why: "It is a concurrent resolution." },
        { t: "Yes", why: "Concurrent resolutions are not presented." },
        { t: "Only if it raises spending", why: "It never goes." },
        { t: "Only if the Senate amends it", why: "It never goes." },
      ],
    },
    {
      id: "pd.d5", tier: 3, concept: "resolution",
      ask: "Where do committee allocations of the budget resolution appear?",
      opts: [
        { t: "The explanatory statement", ok: true, why: "Section 302(a)(1) puts them in the statement accompanying the conference report." },
        { t: "In the resolution’s text", why: "The text uses functional categories." },
        { t: "In the President’s budget", why: "Congress sets allocations." },
        { t: "In each appropriations act", why: "Appropriations come later." },
      ],
    },
    {
      id: "pd.d6", tier: 3, concept: "resolution", p: "recon-641", hl: [2],
      ask: "What is the only way to start reconciliation?",
      opts: [
        { t: "A budget resolution", ok: true, why: "Section 310(a).", at: [2, 3] },
        { t: "A motion in the Senate", why: "Reconciliation needs instructions.", at: [2] },
        { t: "A presidential request", why: "The resolution directs committees.", at: [2] },
        { t: "A House special rule", why: "The resolution directs committees.", at: [2] },
      ],
    },
    {
      id: "pd.d7", tier: 3, concept: "alloc", p: "alloc-practice", hl: [2],
      ask: "Where does the 302(a) total come from?",
      opts: [
        { t: "The budget resolution", ok: true, why: "It allocates totals to committees.", at: [2] },
        { t: "The President’s budget", why: "That is a request." },
        { t: "The prior year’s act", why: "That is a CR’s baseline." },
        { t: "The subcommittees", why: "They receive 302(b)s." },
      ],
    },
    {
      id: "pd.d8", tier: 3, concept: "alloc", p: "alloc-practice", hl: [6],
      ask: "How many appropriations subcommittees does each chamber have?",
      opts: [
        { t: "12", ok: true, why: "Three named plus nine more.", at: [6] },
        { t: "9", why: "That is the remainder.", at: [6] },
        { t: "3", why: "Only three are named." },
        { t: "20", why: "Each chamber has 12." },
      ],
    },
    {
      id: "pd.d9", tier: 4, concept: "alloc",
      ask: "A House committee gets no allocation in the budget resolution. What is its allocation?",
      opts: [
        { t: "Zero", ok: true, why: "Section 302(a)(4) deems it zero." },
        { t: "Last year’s level", why: "No carryover rule." },
        { t: "Unlimited", why: "It is deemed zero." },
        { t: "Whatever the Speaker sets", why: "The statute deems it zero." },
      ],
    },
    {
      id: "pd.d10", tier: 3, concept: "reconciliation",
      ask: "How long is debate on a reconciliation bill in the Senate?",
      opts: [
        { t: "20 hours", ok: true, why: "Section 310(e) of the Budget Act." },
        { t: "30 hours", why: "That is post-cloture time." },
        { t: "40 minutes", why: "That is House suspension." },
        { t: "Unlimited", why: "Debate is limited." },
      ],
    },
    {
      id: "pd.d11", tier: 3, concept: "reconciliation", p: "recon-641", hl: [5],
      ask: "Which change can reconciliation instructions direct?",
      opts: [
        { t: "The public debt limit", ok: true, why: "Paragraph (a)(3).", at: [5] },
        { t: "Discretionary appropriations", why: "Instructions target direct spending, revenue, and debt.", at: [3, 4, 5] },
        { t: "Senate rules", why: "Not a budget matter." },
        { t: "Committee jurisdiction", why: "Instructions go to committees with jurisdiction.", at: [3] },
      ],
    },
    {
      id: "pd.d12", tier: 4, concept: "reconciliation", p: "recon-641", hl: [7],
      ask: "Three committees are instructed. Who reports the reconciliation bill?",
      opts: [
        { t: "The Budget Committee", ok: true, why: "It packages them without substantive revision.", at: [7] },
        { t: "Each committee separately", why: "They submit to Budget.", at: [7] },
        { t: "The Rules Committee", why: "Section 310(b)(2) names Budget.", at: [7] },
        { t: "The leadership", why: "Section 310(b)(2) names Budget.", at: [7] },
      ],
    },
    {
      id: "pd.d13", tier: 4, concept: "byrd",
      ask: "A reconciliation bill includes a provision renaming an agency, with no budget effect. What happens in the Senate?",
      opts: [
        { t: "The Byrd rule applies", ok: true, why: "No budgetary effect makes it extraneous." },
        { t: "Nothing; anything goes", why: "The Byrd rule limits contents." },
        { t: "The whole bill fails", why: "The provision is struck." },
        { t: "It needs a House waiver", why: "The Byrd rule is a Senate rule." },
      ],
    },
    {
      id: "pd.d14", tier: 3, concept: "byrd",
      ask: "How many votes does it take to waive the Byrd rule?",
      opts: [
        { t: "60", ok: true, why: "Three-fifths of Senators duly chosen and sworn." },
        { t: "51", why: "A majority is not enough." },
        { t: "67", why: "Not two-thirds." },
        { t: "It cannot be waived", why: "It can." },
      ],
    },
    {
      id: "pd.d15", tier: 3, concept: "byrd", p: "byrd-644", hl: [8],
      ask: "A Senate provision cuts taxes in years after the bill’s window, with no offset. Which test does it fail?",
      opts: [
        { t: "(b)(1)(E)", ok: true, why: "Out-year deficit increases are extraneous.", at: [3, 8] },
        { t: "(b)(1)(C)", why: "That is jurisdiction.", at: [3, 6] },
        { t: "(b)(1)(A)", why: "It does change revenue.", at: [3, 4] },
        { t: "(b)(1)(F)", why: "That is Social Security.", at: [3, 9] },
      ],
    },
    {
      id: "pd.d16", tier: 3, concept: "points",
      ask: "Is a point of order enforced automatically?",
      opts: [
        { t: "No; a Member must raise it", ok: true, why: "Points of order are not self-enforcing." },
        { t: "Yes; the Parliamentarian enforces it", why: "The Parliamentarian advises." },
        { t: "Yes; the bill is void", why: "Nothing voids it automatically." },
        { t: "Only in the Senate", why: "Neither chamber is automatic." },
      ],
    },
    {
      id: "pd.d17", tier: 3, concept: "points",
      ask: "How are budget points of order often avoided in the House?",
      opts: [
        { t: "Waived in the special rule", ok: true, why: "Rules often waive them." },
        { t: "Ignored by the Speaker", why: "The Speaker rules on them." },
        { t: "Raised in the Senate", why: "Each chamber has its own." },
        { t: "By cloture", why: "That is the Senate." },
      ],
    },
    {
      id: "pd.d18", tier: 4, concept: "points", p: "alloc-practice", hl: [3],
      ask: "A Defense bill provides $850 billion. Does it trigger a 302(f) point of order?",
      opts: [
        { t: "No; it is under the cap", ok: true, why: "The cap is 852,000 million.", at: [3] },
        { t: "Yes; it exceeds the cap", why: "It is $2 billion under." },
        { t: "Yes; any change from last year", why: "Change is not the test." },
        { t: "Only in the Senate", why: "The test is the same." },
      ],
    },
    {
      id: "pd.g1", tier: 5, concept: "alloc", p: "alloc-practice", hl: [2, 3, 4, 5, 6],
      ask: "Brief your boss: what does this table tell you about NIST’s prospects?",
      opts: [
        { t: "CJS has less room than last year", ok: true, why: "CJS falls by $2 billion, so NIST competes for less.", at: [4] },
        { t: "NIST gets $66 billion", why: "That is all of CJS." },
        { t: "NIST is in Energy and Water", why: "NIST is in CJS." },
        { t: "Nothing; NIST is mandatory", why: "NIST is discretionary." },
      ],
    },
    {
      id: "pd.g2", tier: 5, concept: "timeline", p: "budget-timetable", hl: [6],
      ask: "It is June 1 and Congress has no budget resolution. Has it broken the law?",
      opts: [
        { t: "No; the dates are targets", ok: true, why: "The timetable has no penalty, per CRS R47235.", at: [6] },
        { t: "Yes; April 15 is binding", why: "It is a target.", at: [6] },
        { t: "Yes; the President can impound", why: "No such remedy." },
        { t: "Only the Senate has", why: "The target applies to Congress.", at: [6] },
      ],
    },
    {
      id: "pd.g3", tier: 5, concept: "resolution",
      ask: "Your boss wants the budget resolution to fund a new NIST AI lab. What can it actually do?",
      opts: [
        { t: "Set totals only", ok: true, why: "It sets levels; appropriations provide money." },
        { t: "Appropriate the money", why: "A concurrent resolution is not law." },
        { t: "Authorize the lab", why: "It does not create programs." },
        { t: "Direct NIST by law", why: "It binds only Congress." },
      ],
    },
    {
      id: "pd.g4", tier: 5, concept: "reconciliation", p: "recon-641", hl: [3, 4, 5],
      ask: "The budget resolution has spending, revenue, and debt instructions. How many reconciliation bills can follow?",
      opts: [
        { t: "Up to three", ok: true, why: "One bill per type of instruction, per CRS R48444.", at: [3, 4, 5] },
        { t: "Only one bill", why: "One per type, up to three.", at: [6] },
        { t: "Unlimited", why: "One per type." },
        { t: "Two", why: "One per type, up to three.", at: [3, 4, 5] },
      ],
    },
    {
      id: "pd.g5", tier: 5, concept: "byrd",
      ask: "Your boss wants an AI regulatory framework in reconciliation. What is the main risk?",
      opts: [
        { t: "Struck under the Byrd rule", ok: true, why: "Regulatory policy is often merely incidental to the budget." },
        { t: "A filibuster", why: "Reconciliation cannot be filibustered." },
        { t: "A veto override", why: "Not the main risk." },
        { t: "A 302(f) point of order", why: "That is for appropriations." },
      ],
    },
    {
      id: "pd.g6", tier: 4, concept: "points", p: "alloc-practice", hl: [4],
      ask: "The House CJS bill exceeds its 302(b) and the rule waives all points of order. Can a Member stop it with 302(f)?",
      opts: [
        { t: "No; the rule waived it", ok: true, why: "Adopting the rule waives the point of order." },
        { t: "Yes; 302(f) cannot be waived", why: "It can be waived." },
        { t: "Yes, by raising it in the Senate", why: "Each chamber’s points apply to itself." },
        { t: "Only after passage", why: "Points of order come before." },
      ],
    },
    {
      id: "pd.g7", tier: 5, concept: "reconciliation", p: "recon-641", hl: [9],
      ask: "A Senate reconciliation bill is pending. Can opponents filibuster it?",
      opts: [
        { t: "No; debate is capped at 20 hours", ok: true, why: "Section 310(e)(2), so no cloture is needed.", at: [9] },
        { t: "Yes, unless 60 invoke cloture", why: "Debate is limited by law.", at: [9] },
        { t: "Only on amendments", why: "Debate on amendments counts in the 20 hours.", at: [9] },
        { t: "Yes, on the motion to proceed", why: "The budget law limits debate, per CRS R48444." },
      ],
    },
    {
      id: "pd.g8", tier: 5, concept: "byrd", p: "byrd-644", hl: [2],
      ask: "The Chair sustains a Byrd point of order against one section. What happens to the bill?",
      opts: [
        { t: "Only that section is stricken", ok: true, why: "The rule is applied surgically.", at: [2] },
        { t: "The whole bill falls", why: "Only the extraneous part is struck.", at: [2] },
        { t: "It goes back to committee", why: "It stays before the Senate." },
        { t: "It needs 60 votes to pass", why: "Waivers need 60; passage does not." },
      ],
    },
    {
      id: "pd.g9", tier: 4, concept: "resolution",
      ask: "Congress never adopts a budget resolution. Can appropriations still move?",
      opts: [
        { t: "Yes, under a deeming resolution", ok: true, why: "Chambers can deem allocations without a resolution." },
        { t: "No; agencies shut down", why: "Bills can still move." },
        { t: "Only through reconciliation", why: "Reconciliation needs a resolution." },
        { t: "Only with 67 Senate votes", why: "Not required." },
      ],
    },
    {
      id: "pd.g10", tier: 5, concept: "alloc",
      ask: "The House gives Energy and Commerce an amount already allocated to Ways and Means. What does the statute say?",
      opts: [
        { t: "It is barred", ok: true, why: "Section 302(a)(2)." },
        { t: "It is fine if both agree", why: "The statute bars it." },
        { t: "Only the Senate bars it", why: "The bar is for the House." },
        { t: "The Speaker decides", why: "The statute decides." },
      ],
    },
  ],
}
