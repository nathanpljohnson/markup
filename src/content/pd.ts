import type { Module } from '../types'

export const pd: Module = {
  id: 'pd',
  num: 3,
  title: 'Budget, appropriations, funding fights',
  blurb: 'Follow the money from the budget resolution to the subcommittees, read a continuing resolution, and know what the Antideficiency Act and the Byrd rule forbid.',
  objectives: ["Read 302(a) and 302(b) allocations", "Tell authorizers from appropriators", "Read a continuing resolution", "Know what a lapse forbids", "Know what reconciliation allows", "Spot budget points of order"],
  concepts: [
    {
      id: "alloc", title: "Read 302(a) and 302(b) allocations", p: "alloc-practice", hl: [2, 3, 4],
      body: [
        "The budget resolution is a concurrent resolution. It never goes to the President and is not law, but it sets the 302(a) total for discretionary spending by the Appropriations Committees.",
        "Each Appropriations Committee divides its 302(a) among its 12 subcommittees. Those 302(b) suballocations cap each annual bill.",
      ],
      notes: [
        { at: 2, t: "The 302(a) total" },
        { at: 3, t: "Defense gets more" },
        { at: 4, t: "CJS gets less", b: "CJS funds NIST, NSF, and NASA." },
        { at: 6, t: "Nine more subcommittees" },
      ],
      check: 'pd.c1',
    },
    {
      id: "authapprop", title: "Tell authorizers from appropriators",
      body: [
        "Authorizing committees create programs and agencies and can set ceilings with “authorized to be appropriated.” That language provides no money.",
        "Appropriations Acts provide budget authority. An appropriation can be lower than the authorization, and can sometimes fund an unauthorized program.",
      ],
      check: 'pd.c2',
    },
    {
      id: "cr", title: "Read a continuing resolution", p: "cr-practice", hl: [1, 2, 3, 6, 7],
      body: [
        "A CR funds agencies at a rate tied to the prior year’s act. It usually bars new projects and ends on a set date or when a full-year bill is enacted, whichever comes first.",
        "An anomaly is a section that sets a different rate for one account. It starts with “notwithstanding” the general rate.",
      ],
      notes: [
        { at: 1, t: "Prior year’s rate" },
        { at: 2, t: "No new starts" },
        { at: 3, t: "Ends at the first of three events" },
        { at: 6, t: "The hard end date" },
        { at: 7, t: "An anomaly for NIST" },
      ],
      check: 'pd.c3',
    },
    {
      id: "ada", title: "Know what a lapse forbids", p: "ada", hl: [2, 3, 4, 9],
      body: [
        "The Antideficiency Act bars obligating more than an appropriation provides, or before it is made. When appropriations lapse, agencies must stop work that needs new obligations.",
        "Section 1342 bars voluntary services, except in emergencies involving the safety of human life or the protection of property. Those excepted employees keep working during a shutdown.",
      ],
      notes: [
        { at: 2, t: "Applies to officers and employees" },
        { at: 3, t: "Not more than available" },
        { at: 4, t: "Not before it is made" },
        { at: 9, t: "No volunteers, except emergencies", b: "Routine functions do not count as emergencies." },
      ],
      check: 'pd.c4',
    },
    {
      id: "reconciliation", title: "Know what reconciliation allows",
      body: [
        "Reconciliation starts with instructions in a budget resolution. In the Senate, a reconciliation bill has 20 hours of debate and cannot be filibustered, so a simple majority passes it.",
        "The Byrd rule strikes extraneous matter in the Senate, such as a provision with no budgetary effect or one whose effect is merely incidental. Waiving it takes three-fifths of Senators.",
      ],
      check: 'pd.c5',
    },
    {
      id: "points", title: "Spot budget points of order", p: "alloc-practice", hl: [4],
      body: [
        "A bill that would exceed a subcommittee’s 302(b) suballocation is subject to a point of order under section 302(f) of the Budget Act.",
        "Points of order are not self-enforcing. A Member must raise one, and the chamber can waive it. In the House, special rules often waive them.",
      ],
      notes: [
        { at: 4, t: "The CJS cap: $66 billion" },
      ],
      check: 'pd.c6',
    },
  ],
  pretest: ["pd.d1", "pd.d4", "pd.d7", "pd.d10", "pd.d13"],
  drill: ["pd.d1", "pd.d2", "pd.d3", "pd.d4", "pd.d5", "pd.d6", "pd.d7", "pd.d8", "pd.d9", "pd.d10", "pd.d11", "pd.d12", "pd.d13", "pd.d14", "pd.d15", "pd.d16", "pd.d17", "pd.d18"],
  gauntlet: ["pd.g1", "pd.g2", "pd.g3", "pd.g4", "pd.g5", "pd.g6", "pd.g7", "pd.g8", "pd.g9", "pd.g10"],
  questions: [
    {
      id: "pd.c1", tier: 3, concept: "alloc", p: "alloc-practice", hl: [4],
      ask: "How does the CJS suballocation change from FY2026 to FY2027?",
      opts: [
        { t: "Down $2 billion", ok: true, why: "From 68,000 to 66,000 million.", at: [4] },
        { t: "Up $2 billion", why: "It falls.", at: [4] },
        { t: "Up $21 billion", why: "That is Defense.", at: [3] },
        { t: "Unchanged", why: "It changes.", at: [4] },
      ],
    },
    {
      id: "pd.c2", tier: 3, concept: "authapprop",
      ask: "A law says “there is authorized to be appropriated $50,000,000” for an AI program. Can the agency spend it?",
      opts: [
        { t: "Not without an appropriation", ok: true, why: "Authorization provides no money." },
        { t: "Yes, immediately", why: "Authorization is not budget authority." },
        { t: "Yes, after a 30-day wait", why: "No waiting period makes it money." },
        { t: "Only half of it", why: "None is available without an appropriation." },
      ],
    },
    {
      id: "pd.c3", tier: 3, concept: "cr", p: "cr-practice", hl: [3, 4, 5, 6],
      ask: "The full-year CJS bill is enacted December 5. When does CR funding for NIST end?",
      opts: [
        { t: "December 5", ok: true, why: "Whichever of the events occurs first.", at: [3, 4] },
        { t: "December 18", why: "An earlier event came first.", at: [6] },
        { t: "September 30", why: "No event names that date." },
        { t: "It continues alongside", why: "Enactment ends the CR funding.", at: [4] },
      ],
    },
    {
      id: "pd.c4", tier: 3, concept: "ada", p: "ada", hl: [4],
      ask: "During a lapse, may an agency sign a new contract for AI services?",
      opts: [
        { t: "No, unless authorized by law", ok: true, why: "No obligations before an appropriation is made.", at: [4] },
        { t: "Yes, if the price is small", why: "No small-dollar exception." },
        { t: "Yes, if the agency repays later", why: "Repayment does not cure the violation." },
        { t: "Yes, with OMB approval", why: "OMB cannot override the Act." },
      ],
    },
    {
      id: "pd.c5", tier: 3, concept: "reconciliation",
      ask: "Why is reconciliation attractive to a Senate majority?",
      opts: [
        { t: "It cannot be filibustered", ok: true, why: "Debate is limited, so a simple majority passes it." },
        { t: "It needs no House vote", why: "Both chambers must pass it." },
        { t: "It needs no signature", why: "It goes to the President." },
        { t: "It can carry any policy", why: "The Byrd rule limits contents." },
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
      id: "pd.d1", tier: 2, concept: "alloc",
      ask: "Does the budget resolution go to the President?",
      opts: [
        { t: "No", ok: true, why: "It is a concurrent resolution." },
        { t: "Yes", why: "Concurrent resolutions are not presented." },
        { t: "Only if it raises spending", why: "It never goes." },
        { t: "Only if the Senate amends it", why: "It never goes." },
      ],
    },
    {
      id: "pd.d2", tier: 3, concept: "alloc", p: "alloc-practice", hl: [2],
      ask: "Where does the 302(a) total come from?",
      opts: [
        { t: "The budget resolution", ok: true, why: "It allocates totals to committees.", at: [2] },
        { t: "The President’s budget", why: "That is a request." },
        { t: "The prior year’s act", why: "That is a CR’s baseline." },
        { t: "The subcommittees", why: "They receive 302(b)s." },
      ],
    },
    {
      id: "pd.d3", tier: 3, concept: "alloc", p: "alloc-practice", hl: [6],
      ask: "How many appropriations subcommittees does each chamber have?",
      opts: [
        { t: "12", ok: true, why: "Three named plus nine more.", at: [6] },
        { t: "9", why: "That is the remainder.", at: [6] },
        { t: "3", why: "Only three are named." },
        { t: "20", why: "Each chamber has 12." },
      ],
    },
    {
      id: "pd.d4", tier: 3, concept: "authapprop",
      ask: "Which committee writes NIST’s authorization in the House?",
      opts: [
        { t: "Science", ok: true, why: "Science authorizes NIST; Appropriations funds it." },
        { t: "Appropriations", why: "Appropriations funds it." },
        { t: "Budget", why: "Budget sets totals." },
        { t: "Ways and Means", why: "That is taxes." },
      ],
    },
    {
      id: "pd.d5", tier: 3, concept: "authapprop",
      ask: "An appropriation gives $30 million to a program authorized at $50 million. Is that allowed?",
      opts: [
        { t: "Yes", ok: true, why: "Appropriations can be lower than authorizations." },
        { t: "No; it must match", why: "No such requirement." },
        { t: "Only with a waiver", why: "No waiver is needed." },
        { t: "No; the agency can spend $50 million", why: "It can spend only what is appropriated." },
      ],
    },
    {
      id: "pd.d6", tier: 4, concept: "authapprop",
      ask: "What gives an agency legal authority to obligate funds?",
      opts: [
        { t: "Budget authority", ok: true, why: "Appropriations provide it." },
        { t: "An authorization of appropriations", why: "That provides no money." },
        { t: "A budget request", why: "A request is not law." },
        { t: "A 302(b) suballocation", why: "That is a cap on bills." },
      ],
    },
    {
      id: "pd.d7", tier: 3, concept: "cr", p: "cr-practice", hl: [2],
      ask: "Under the CR, may an agency begin a new AI program not funded in FY2026?",
      opts: [
        { t: "No; no new starts", ok: true, why: "Section 102 bars initiating new projects.", at: [2] },
        { t: "Yes, at the prior rate", why: "There was no prior rate." },
        { t: "Yes, if authorized", why: "Authorization does not override 102." },
        { t: "Only through December 18", why: "No date makes it allowed." },
      ],
    },
    {
      id: "pd.d8", tier: 3, concept: "cr", p: "cr-practice", hl: [7],
      ask: "What makes section 104 an anomaly?",
      opts: [
        { t: "It sets a different rate", ok: true, why: "Notwithstanding 101, it sets NIST’s rate.", at: [7] },
        { t: "It ends the CR early", why: "It sets a rate.", at: [7] },
        { t: "It creates NIST", why: "NIST exists." },
        { t: "It bars new starts", why: "That is 102.", at: [2] },
      ],
    },
    {
      id: "pd.d9", tier: 3, concept: "cr", p: "cr-practice", hl: [6],
      ask: "What is the CR’s latest end date?",
      opts: [
        { t: "December 18, 2026", ok: true, why: "Paragraph (3).", at: [6] },
        { t: "September 30, 2027", why: "That is the fiscal year end." },
        { t: "October 1, 2026", why: "That is the fiscal year start." },
        { t: "No end date", why: "Paragraph (3) sets one.", at: [6] },
      ],
    },
    {
      id: "pd.d10", tier: 3, concept: "ada", p: "ada", hl: [3],
      ask: "An agency obligates $12 million from a $10 million appropriation. Which clause is broken?",
      opts: [
        { t: "(a)(1)(A)", ok: true, why: "Exceeding an amount available.", at: [3] },
        { t: "(a)(1)(B)", why: "That is obligating before an appropriation.", at: [4] },
        { t: "(a)(1)(C)", why: "That is sequestered funds.", at: [5] },
        { t: "Section 1342", why: "That is voluntary services.", at: [9] },
      ],
    },
    {
      id: "pd.d11", tier: 3, concept: "ada", p: "ada", hl: [9],
      ask: "During a lapse, may unpaid staff volunteer to keep a public AI help line running?",
      opts: [
        { t: "No; it is not an emergency", ok: true, why: "Routine functions are not emergencies.", at: [9] },
        { t: "Yes, if they volunteer", why: "1342 bars voluntary services." },
        { t: "Yes, with a waiver", why: "No waiver exists." },
        { t: "Only part-time", why: "Hours do not matter." },
      ],
    },
    {
      id: "pd.d12", tier: 4, concept: "ada", p: "ada", hl: [2],
      ask: "Who is bound by section 1341(a)(1)?",
      opts: [
        { t: "Federal and DC employees", ok: true, why: "The text names both.", at: [2] },
        { t: "Only agency heads and their deputies", why: "Any officer or employee." },
        { t: "Contractors", why: "It binds government personnel." },
        { t: "Members of Congress", why: "Not the subject." },
      ],
    },
    {
      id: "pd.d13", tier: 3, concept: "reconciliation",
      ask: "How long is debate on a reconciliation bill in the Senate?",
      opts: [
        { t: "20 hours", ok: true, why: "Section 310(e) of the Budget Act." },
        { t: "30 hours", why: "That is post-cloture time." },
        { t: "40 minutes", why: "That is House suspension." },
        { t: "Unlimited", why: "Debate is limited." },
      ],
    },
    {
      id: "pd.d14", tier: 4, concept: "reconciliation",
      ask: "A reconciliation bill includes a provision renaming an agency, with no budget effect. What happens in the Senate?",
      opts: [
        { t: "The Byrd rule applies", ok: true, why: "No budgetary effect makes it extraneous." },
        { t: "Nothing; anything goes", why: "The Byrd rule limits contents." },
        { t: "The whole bill fails", why: "The provision is struck." },
        { t: "It needs a House waiver", why: "The Byrd rule is a Senate rule." },
      ],
    },
    {
      id: "pd.d15", tier: 3, concept: "reconciliation",
      ask: "How many votes does it take to waive the Byrd rule?",
      opts: [
        { t: "60", ok: true, why: "Three-fifths of Senators duly chosen and sworn." },
        { t: "51", why: "A majority is not enough." },
        { t: "67", why: "Not two-thirds." },
        { t: "It cannot be waived", why: "It can." },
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
      id: "pd.g2", tier: 5, concept: "authapprop",
      ask: "Your boss’s bill authorizes a new AI office “such sums as may be necessary.” What is still needed for staff?",
      opts: [
        { t: "An appropriation", ok: true, why: "Authorization provides no money." },
        { t: "Nothing", why: "Authorization is not funding." },
        { t: "A budget resolution", why: "That does not fund agencies." },
        { t: "A 302(b) increase", why: "Still needs an appropriation." },
      ],
    },
    {
      id: "pd.g3", tier: 5, concept: "cr", p: "cr-practice", hl: [1, 7],
      ask: "NIST got $1.4 billion in FY2026. What rate does it get under this CR?",
      opts: [
        { t: "$1.2 billion", ok: true, why: "Section 104 overrides the general rate.", at: [7] },
        { t: "$1.4 billion", why: "The anomaly overrides that.", at: [1] },
        { t: "Zero", why: "It is funded." },
        { t: "$2.6 billion", why: "They do not add." },
      ],
    },
    {
      id: "pd.g4", tier: 5, concept: "ada", p: "ada", hl: [4, 9],
      ask: "Which employees can keep working during a lapse?",
      opts: [
        { t: "Those protecting life or property", ok: true, why: "The 1342 emergency exception.", at: [9] },
        { t: "All employees, unpaid", why: "That would be voluntary services." },
        { t: "Only the political appointees", why: "Not the test." },
        { t: "None at all", why: "Excepted employees work." },
      ],
    },
    {
      id: "pd.g5", tier: 5, concept: "reconciliation",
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
      id: "pd.g7", tier: 5, concept: "cr", p: "cr-practice", hl: [2, 3],
      ask: "Why do agencies dislike long CRs?",
      opts: [
        { t: "No new starts; unclear end", ok: true, why: "Sections 102 and 103.", at: [2, 3] },
        { t: "CRs cut all funding", why: "They continue funding." },
        { t: "CRs need two-thirds votes", why: "A majority passes them." },
        { t: "CRs bypass the President", why: "CRs are signed." },
      ],
    },
    {
      id: "pd.g8", tier: 5, concept: "ada", p: "ada", hl: [3, 4],
      ask: "An agency signs a contract December 1 for work after a CR expires December 18. What is the risk?",
      opts: [
        { t: "Obligating before funds exist", ok: true, why: "Clause (B), unless authorized by law.", at: [4] },
        { t: "Exceeding a 302(b)", why: "That limits bills, not agencies." },
        { t: "Violating the Byrd rule", why: "Unrelated." },
        { t: "None; contracts are exempt here", why: "No exemption." },
      ],
    },
    {
      id: "pd.g9", tier: 4, concept: "alloc",
      ask: "Congress never adopts a budget resolution. Can appropriations still move?",
      opts: [
        { t: "Yes, under a deeming resolution", ok: true, why: "Chambers can deem allocations without a resolution." },
        { t: "No; agencies shut down", why: "Bills can still move." },
        { t: "Only through reconciliation", why: "Reconciliation needs a resolution." },
        { t: "Only with 67 Senate votes", why: "Not required." },
      ],
    },
    {
      id: "pd.g10", tier: 5, concept: "authapprop",
      ask: "An appropriations bill funds a program whose authorization expired. In the House, what can a Member do?",
      opts: [
        { t: "Raise a point of order", ok: true, why: "House rules bar unauthorized appropriations unless waived." },
        { t: "Nothing; it is routine", why: "House rule XXI applies." },
        { t: "File cloture", why: "That is the Senate." },
        { t: "Veto the line", why: "There is no line-item veto." },
      ],
    },
  ],
}
