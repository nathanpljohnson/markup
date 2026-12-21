import type { Module } from '../types'

export const pi: Module = {
  id: 'pi',
  num: 7,
  title: 'Appropriations and continuing resolutions',
  blurb: 'Tell authorizers from appropriators, read the House limits on appropriations bills, and read a CR and the law that governs a lapse.',
  objectives: ["Know the appropriations process", "Tell authorizers from appropriators", "Read limits and riders", "Read a continuing resolution", "Know a CR’s parts", "Know what a lapse forbids"],
  reads: [
    { t: 'The Congressional Appropriations Process: An Introduction', by: 'CRS R42388', url: 'https://www.congress.gov/crs-product/R42388' },
    { t: 'Authorization of Appropriations: Procedural and Legal Issues', by: 'CRS R42098', url: 'https://www.congress.gov/crs-product/R42098' },
    { t: 'Continuing Resolutions: Overview of Components and Practices', by: 'CRS R46595', url: 'https://www.congress.gov/crs-product/R46595' },
    { t: 'Rules of the House of Representatives, 119th Congress (Rule XXI)', by: 'Clerk of the House', url: 'https://clerk.house.gov/legislative/house-rules.pdf' },
    { t: 'Antideficiency Act, 31 U.S.C. 1341–1342', by: 'U.S. Code', url: 'https://www.govinfo.gov/link/uscode/31/1341?link-type=html' },
  ],
  concepts: [
    {
      id: 'process',
      title: 'Know the appropriations process',
      p: 'alloc-practice',
      look: 'Twelve subcommittees, twelve bills a year. Find where the money limits sit.',
      stops: [
        {
          at: [2, 2], t: 'One total',
          says: 'It caps the whole set. It doesn’t provide any money. Only appropriations bills do.',
        },
        {
          at: [3, 5], t: 'One bill per subcommittee',
          says: 'Each regular bill should be law by October 1.',
        },
        {
          at: [6, 6], t: 'Twelve in all',
          says: 'When some stall, Congress often combines them into an **omnibus**. A **continuing resolution** fills a gap, and a **supplemental** adds money during the year.',
        },
      ],
      check: 'pi.c1',
    },
    {
      id: 'authapprop',
      title: 'Tell authorizers from appropriators',
      p: 'chips-nist-authorization',
      look: 'This law came from an authorizing committee. Watch for what it doesn’t do.',
      stops: [
        {
          at: [1, 2], t: 'Permission, not payment',
          says: 'Authorizing committees create programs and set limits like this one.',
        },
        {
          at: [3, 3], t: '$1.55 billion, on paper',
          says: '{authorized to be appropriated} provides no money.',
          inset: { p: 'nist-strs', only: [4] },
        },
        {
          at: [4, 4], t: 'Then the money',
          says: 'A different law, from a different committee, for the next fiscal year. It provides real money for NIST’s research account.',
          more: 'An appropriation can come in below the authorization. Sometimes one even funds a program with no authorization at all.',
        },
      ],
      check: 'pi.c2',
    },
    {
      id: 'limits',
      title: 'Read limits and riders',
      p: 'hrule-xxi',
      look: 'The House tries to keep policy out of its spending bills. Find each barrier.',
      stops: [
        {
          at: [2, 2], t: 'No money without permission',
          says: 'The program has to be authorized first.',
        },
        {
          at: [4, 4], t: 'No new law',
          says: 'You can’t change existing law in a spending bill. Cutting amounts and taking money back are allowed.',
        },
        {
          at: [5, 5], t: '“None of the funds” has to wait',
          says: 'That kind of amendment is a **limitation**.',
        },
        {
          at: [6, 6], t: 'The leader can shut it out',
          says: 'It comes up only if the motion to finish and report the bill fails or isn’t made.',
          more: 'The House often waives all of this in a special rule. And none of it applies to a continuing resolution.',
        },
      ],
      check: 'pi.c3',
    },
    {
      id: 'cr',
      title: 'Read a continuing resolution',
      p: 'cr-practice',
      look: 'A stopgap has a rate, an end, and usually an exception. Find all three.',
      stops: [
        {
          at: [1, 1], t: 'Last year’s rate',
          says: 'The same pace as the year before.',
        },
        {
          at: [2, 2], t: 'Nothing new',
          says: 'Only what was funded in 2026 can go on.',
        },
        {
          at: [3, 5], t: 'It ends at the first of these',
          says: 'A full-year bill that funds the project, a full-year bill that doesn’t, or the date below.',
        },
        {
          at: [6, 6], t: 'The hard stop',
          says: 'December 18, 2026.',
        },
        {
          at: [7, 7], t: 'One account does better',
          says: '{Notwithstanding section 101} is how an **anomaly** starts. NIST gets its own rate.',
        },
      ],
      check: 'pi.c4',
    },
    {
      id: 'crparts',
      title: 'Know a CR’s parts',
      p: 'cr-practice',
      look: 'CRS names six parts of a continuing resolution. Five of them are on this page.',
      stops: [
        {
          at: [1, 1], t: 'Coverage and rate',
          says: 'What it funds, and how much.',
        },
        {
          at: [2, 2], t: 'A bar on new starts',
          says: 'Common, because this is only a stopgap.',
        },
        {
          at: [3, 6], t: 'Duration',
          says: 'It lasts until one of these happens.',
        },
        {
          at: [7, 7], t: 'An anomaly',
          says: 'A special rate for one account.',
          more: 'The sixth isn’t here: extra provisions that extend or change other laws. These bills are routine. Congress has passed at least one in all but three fiscal years since 1977, and 1997 was the last year without one.',
        },
      ],
      check: 'pi.c5',
    },
    {
      id: 'ada',
      title: 'Know what a lapse forbids',
      p: 'ada',
      look: 'The money runs out at midnight. Find what an agency can and can’t do.',
      stops: [
        {
          at: [2, 2], t: 'It binds the people',
          says: '{an officer or employee} may not, so this is about what each official does.',
        },
        {
          at: [3, 3], t: 'Don’t spend more than you have',
          says: 'Not over what’s in the account.',
        },
        {
          at: [4, 4], t: 'Don’t spend before you have it',
          says: 'This is what stops work in a shutdown. With no appropriation, no new commitments.',
        },
        {
          at: [9, 9], t: 'No volunteers',
          says: 'Except in {emergencies involving the safety of human life or the protection of property}. Those employees keep working.',
          why: 'The last sentence closes a loophole. Regular work that can safely wait isn’t an emergency.',
        },
      ],
      check: 'pi.c6',
    },
  ],
  drill: ["pi.d1", "pi.d2", "pi.d3", "pi.d4", "pi.d5", "pi.d6", "pi.d7", "pi.d8", "pi.d9", "pi.d10", "pi.d11", "pi.d12", "pi.d13", "pi.d14", "pi.d15", "pi.d16", "pi.d17", "pi.d18"],
  gauntlet: ["pi.g1", "pi.g2", "pi.g3", "pi.g4", "pi.g5", "pi.g6", "pi.g7", "pi.g8", "pi.g9", "pi.g10"],
  questions: [
    {
      id: "pi.c1", tier: 3, concept: "process",
      ask: "Which is not one of the three types of appropriations measures?",
      opts: [
        { t: "An authorization bill", ok: true, why: "Authorizations create programs; they don’t appropriate." },
        { t: "A regular appropriations bill", why: "One of the three, per CRS R42388." },
        { t: "A supplemental appropriation", why: "One of the three." },
        { t: "A continuing resolution", why: "One of the three." },
      ],
    },
    {
      id: "pi.c2", tier: 3, concept: "authapprop",
      ask: "A law says “there is authorized to be appropriated $50,000,000” for an AI program. Can the agency spend it?",
      opts: [
        { t: "Not without an appropriation", ok: true, why: "Authorization provides no money." },
        { t: "Yes, immediately", why: "Authorization is not budget authority." },
        { t: "Yes, after a 30-day wait", why: "No waiting period makes it money." },
        { t: "Only half of it", why: "None is available without an appropriation." },
      ],
    },
    {
      id: "pi.c3", tier: 3, concept: "limits", p: "hrule-xxi", hl: [4],
      ask: "A House Appropriations bill includes a section rewriting an agency’s statutory mission. What can a Member raise?",
      opts: [
        { t: "A Rule XXI point of order", ok: true, why: "Legislation in an appropriation bill is barred by clause 2(b).", at: [4] },
        { t: "A 302(f) point of order", why: "That is about the suballocation." },
        { t: "Nothing; it’s in order", why: "Clause 2(b) bars it.", at: [4] },
        { t: "A Byrd rule objection", why: "That is Senate reconciliation." },
      ],
    },
    {
      id: "pi.c4", tier: 3, concept: "cr", p: "cr-practice", hl: [3, 4, 5, 6],
      ask: "The full-year CJS bill is enacted December 5. When does CR funding for NIST end?",
      opts: [
        { t: "December 5", ok: true, why: "Whichever of the events occurs first.", at: [3, 4] },
        { t: "December 18", why: "An earlier event came first.", at: [6] },
        { t: "September 30", why: "No event names that date." },
        { t: "It continues alongside", why: "Enactment ends the CR funding.", at: [4] },
      ],
    },
    {
      id: "pi.c5", tier: 3, concept: "crparts", p: "cr-practice", hl: [1],
      ask: "What usually sets the funding level for an account under a modern CR?",
      opts: [
        { t: "A rate tied to last year", ok: true, why: "CRs usually provide a funding rate, per CRS R46595.", at: [1] },
        { t: "A fixed dollar amount per account", why: "Usually a rate, except anomalies.", at: [1, 7] },
        { t: "The President’s request", why: "The prior-year act sets the rate.", at: [1] },
        { t: "The 302(b) for next year", why: "The prior-year act sets the rate.", at: [1] },
      ],
    },
    {
      id: "pi.c6", tier: 3, concept: "ada", p: "ada", hl: [4],
      ask: "During a lapse, may an agency sign a new contract for AI services?",
      opts: [
        { t: "No, unless authorized by law", ok: true, why: "No obligations before an appropriation is made.", at: [4] },
        { t: "Yes, if the price is small", why: "No small-dollar exception." },
        { t: "Yes, if the agency repays later", why: "Repayment does not cure the violation." },
        { t: "Yes, with OMB approval", why: "OMB cannot override the Act." },
      ],
    },
    {
      id: "pi.d1", tier: 2, concept: "process",
      ask: "How many regular appropriations bills are there each year?",
      opts: [
        { t: "12", ok: true, why: "One per subcommittee, per CRS R42388." },
        { t: "13", why: "The number is 12." },
        { t: "One omnibus", why: "Several bills are sometimes combined, but there are 12." },
        { t: "As many as agencies", why: "One per subcommittee." },
      ],
    },
    {
      id: "pi.d2", tier: 3, concept: "process",
      ask: "Several regular bills are combined into one vehicle. What is it called?",
      opts: [
        { t: "An omnibus", ok: true, why: "Per CRS R42388." },
        { t: "A supplemental", why: "That adds money mid-year." },
        { t: "A rescission", why: "That cancels budget authority." },
        { t: "An anomaly", why: "That adjusts a CR." },
      ],
    },
    {
      id: "pi.d3", tier: 3, concept: "process",
      ask: "When must regular appropriations be enacted to avoid a gap?",
      opts: [
        { t: "By October 1", ok: true, why: "The fiscal year starts then." },
        { t: "By April 15", why: "That is the budget resolution target." },
        { t: "By June 30", why: "That is the House completion target." },
        { t: "By December 31", why: "The fiscal year starts October 1." },
      ],
    },
    {
      id: "pi.d4", tier: 3, concept: "authapprop",
      ask: "Which committee writes NIST’s authorization in the House?",
      opts: [
        { t: "Science", ok: true, why: "Science authorizes NIST; Appropriations funds it." },
        { t: "Appropriations", why: "Appropriations funds it." },
        { t: "Budget", why: "Budget sets totals." },
        { t: "Ways and Means", why: "That is taxes." },
      ],
    },
    {
      id: "pi.d5", tier: 3, concept: "authapprop",
      ask: "An appropriation gives $30 million to a program authorized at $50 million. Is that allowed?",
      opts: [
        { t: "Yes", ok: true, why: "Appropriations can be lower than authorizations." },
        { t: "No; it must match", why: "No such requirement." },
        { t: "Only with a waiver", why: "No waiver is needed." },
        { t: "No; the agency can spend $50 million", why: "It can spend only what is appropriated." },
      ],
    },
    {
      id: "pi.d6", tier: 4, concept: "authapprop",
      ask: "What gives an agency legal authority to obligate funds?",
      opts: [
        { t: "Budget authority", ok: true, why: "Appropriations provide it." },
        { t: "An authorization of appropriations", why: "That provides no money." },
        { t: "A budget request", why: "A request is not law." },
        { t: "A 302(b) suballocation", why: "That is a cap on bills." },
      ],
    },
    {
      id: "pi.d7", tier: 3, concept: "limits", p: "hrule-xxi", hl: [5, 6],
      ask: "When can a House Member offer a new limitation amendment to an appropriations bill?",
      opts: [
        { t: "After the bill is read", ok: true, why: "Clause 2(c)–(d).", at: [5, 6] },
        { t: "Any time", why: "Clause 2(c) restricts it.", at: [5] },
        { t: "Never", why: "Clause 2(d) allows it after reading.", at: [6] },
        { t: "Only during general debate", why: "Only after the bill is read." },
      ],
    },
    {
      id: "pi.d8", tier: 3, concept: "limits", p: "approps-limits", hl: [3],
      ask: "Section 509 bars funds to promote tobacco exports. What kind of provision is it?",
      opts: [
        { t: "A limitation", ok: true, why: "It limits how funds may be used.", at: [3] },
        { t: "A rescission", why: "That cancels funds.", at: [5] },
        { t: "An authorization", why: "It provides nothing.", at: [3] },
        { t: "An anomaly", why: "That is a CR term." },
      ],
    },
    {
      id: "pi.d9", tier: 3, concept: "limits", p: "approps-limits", hl: [5],
      ask: "What does section 729 do?",
      opts: [
        { t: "Rescinds $7 million", ok: true, why: "Cancels unobligated balances.", at: [5] },
        { t: "Appropriates $7 million", why: "It rescinds.", at: [5] },
        { t: "Limits publicity spending", why: "That is section 501.", at: [1] },
        { t: "Authorizes a loan program", why: "It rescinds from one.", at: [5] },
      ],
    },
    {
      id: "pi.d10", tier: 3, concept: "cr", p: "cr-practice", hl: [2],
      ask: "Under the CR, may an agency begin a new AI program not funded in FY2026?",
      opts: [
        { t: "No; no new starts", ok: true, why: "Section 102 bars initiating new projects.", at: [2] },
        { t: "Yes, at the prior rate", why: "There was no prior rate." },
        { t: "Yes, if authorized", why: "Authorization does not override 102." },
        { t: "Only through December 18", why: "No date makes it allowed." },
      ],
    },
    {
      id: "pi.d11", tier: 3, concept: "cr", p: "cr-practice", hl: [7],
      ask: "What makes section 104 an anomaly?",
      opts: [
        { t: "It sets a different rate", ok: true, why: "Notwithstanding 101, it sets NIST’s rate.", at: [7] },
        { t: "It ends the CR early", why: "It sets a rate.", at: [7] },
        { t: "It creates NIST", why: "NIST exists." },
        { t: "It bars new starts", why: "That is 102.", at: [2] },
      ],
    },
    {
      id: "pi.d12", tier: 3, concept: "cr", p: "cr-practice", hl: [6],
      ask: "What is the CR’s latest end date?",
      opts: [
        { t: "December 18, 2026", ok: true, why: "Paragraph (3).", at: [6] },
        { t: "September 30, 2027", why: "That is the fiscal year end." },
        { t: "October 1, 2026", why: "That is the fiscal year start." },
        { t: "No end date", why: "Paragraph (3) sets one.", at: [6] },
      ],
    },
    {
      id: "pi.d13", tier: 3, concept: "crparts",
      ask: "Which is one of the six main features of a CR named by CRS?",
      opts: [
        { t: "Anomalies", ok: true, why: "Adjustments for specific accounts." },
        { t: "Earmark caps", why: "Not one of the six." },
        { t: "Reconciliation directives", why: "That is the budget resolution." },
        { t: "Sequestration orders", why: "Not one of the six." },
      ],
    },
    {
      id: "pi.d14", tier: 3, concept: "crparts",
      ask: "How long can a CR last?",
      opts: [
        { t: "A day to the full year", ok: true, why: "Per CRS R46595." },
        { t: "No more than 30 days", why: "No such limit." },
        { t: "Exactly until December", why: "The duration varies." },
        { t: "Only until the next session", why: "The duration varies." },
      ],
    },
    {
      id: "pi.d15", tier: 4, concept: "crparts",
      ask: "When was the last fiscal year with no CR?",
      opts: [
        { t: "FY1997", ok: true, why: "Per CRS R46595." },
        { t: "FY2019", why: "CRs were enacted." },
        { t: "FY2007", why: "That year had a full-year CR." },
        { t: "Never", why: "FY1997 had none." },
      ],
    },
    {
      id: "pi.d16", tier: 3, concept: "ada", p: "ada", hl: [3],
      ask: "An agency obligates $12 million from a $10 million appropriation. Which clause is broken?",
      opts: [
        { t: "(a)(1)(A)", ok: true, why: "Exceeding an amount available.", at: [3] },
        { t: "(a)(1)(B)", why: "That is obligating before an appropriation.", at: [4] },
        { t: "(a)(1)(C)", why: "That is sequestered funds.", at: [5] },
        { t: "Section 1342", why: "That is voluntary services.", at: [9] },
      ],
    },
    {
      id: "pi.d17", tier: 3, concept: "ada", p: "ada", hl: [9],
      ask: "During a lapse, may unpaid staff volunteer to keep a public AI help line running?",
      opts: [
        { t: "No; it is not an emergency", ok: true, why: "Routine functions are not emergencies.", at: [9] },
        { t: "Yes, if they volunteer", why: "1342 bars voluntary services." },
        { t: "Yes, with a waiver", why: "No waiver exists." },
        { t: "Only part-time", why: "Hours do not matter." },
      ],
    },
    {
      id: "pi.d18", tier: 4, concept: "ada", p: "ada", hl: [2],
      ask: "Who is bound by section 1341(a)(1)?",
      opts: [
        { t: "Federal and DC employees", ok: true, why: "The text names both.", at: [2] },
        { t: "Only agency heads and their deputies", why: "Any officer or employee." },
        { t: "Contractors", why: "It binds government personnel." },
        { t: "Members of Congress", why: "Not the subject." },
      ],
    },
    {
      id: "pi.g1", tier: 5, concept: "process",
      ask: "Your boss says, “The budget resolution funded NIST.” Correct them.",
      opts: [
        { t: "Only an act funds it", ok: true, why: "The resolution sets totals; acts appropriate." },
        { t: "Nothing; it did", why: "A concurrent resolution is not law." },
        { t: "The authorization funded it", why: "Authorizations don’t provide money." },
        { t: "The 302(a) funded it", why: "Allocations cap spending; they don’t provide it." },
      ],
    },
    {
      id: "pi.g2", tier: 5, concept: "authapprop",
      ask: "Your boss’s bill authorizes a new AI office “such sums as may be necessary.” What is still needed for staff?",
      opts: [
        { t: "An appropriation", ok: true, why: "Authorization provides no money." },
        { t: "Nothing", why: "Authorization is not funding." },
        { t: "A budget resolution", why: "That does not fund agencies." },
        { t: "A 302(b) increase", why: "Still needs an appropriation." },
      ],
    },
    {
      id: "pi.g3", tier: 5, concept: "cr", p: "cr-practice", hl: [1, 7],
      ask: "NIST got $1.4 billion in FY2026. What rate does it get under this CR?",
      opts: [
        { t: "$1.2 billion", ok: true, why: "Section 104 overrides the general rate.", at: [7] },
        { t: "$1.4 billion", why: "The anomaly overrides that.", at: [1] },
        { t: "Zero", why: "It is funded." },
        { t: "$2.6 billion", why: "They do not add." },
      ],
    },
    {
      id: "pi.g4", tier: 5, concept: "ada", p: "ada", hl: [4, 9],
      ask: "Which employees can keep working during a lapse?",
      opts: [
        { t: "Those protecting life or property", ok: true, why: "The 1342 emergency exception.", at: [9] },
        { t: "All employees, unpaid", why: "That would be voluntary services." },
        { t: "Only the political appointees", why: "Not the test." },
        { t: "None at all", why: "Excepted employees work." },
      ],
    },
    {
      id: "pi.g5", tier: 5, concept: "limits", p: "hrule-xxi", hl: [4],
      ask: "A House appropriations bill adds a rescission of unused AI funds. Does Rule XXI bar it?",
      opts: [
        { t: "No; it is excepted", ok: true, why: "Clause 2(b) excepts rescissions.", at: [4] },
        { t: "Yes; it changes law", why: "Rescissions are excepted.", at: [4] },
        { t: "Yes, unless authorized", why: "Clause 2(a) is about new appropriations.", at: [2] },
        { t: "Only in a CR", why: "Rule XXI covers general bills.", at: [4] },
      ],
    },
    {
      id: "pi.g6", tier: 5, concept: "crparts",
      ask: "A CR includes a section extending an expiring AI authority. What kind of CR component is it?",
      opts: [
        { t: "Legislative", ok: true, why: "CRs sometimes extend or amend other laws, per CRS R46595." },
        { t: "An anomaly", why: "Anomalies adjust funding." },
        { t: "Rate", why: "The rate sets funding." },
        { t: "Duration", why: "Duration sets the end date." },
      ],
    },
    {
      id: "pi.g7", tier: 5, concept: "cr", p: "cr-practice", hl: [2, 3],
      ask: "Why do agencies dislike long CRs?",
      opts: [
        { t: "No new starts; unclear end", ok: true, why: "Sections 102 and 103.", at: [2, 3] },
        { t: "CRs cut all funding", why: "They continue funding." },
        { t: "CRs need two-thirds votes", why: "A majority passes them." },
        { t: "CRs bypass the President", why: "CRs are signed." },
      ],
    },
    {
      id: "pi.g8", tier: 5, concept: "ada", p: "ada", hl: [3, 4],
      ask: "An agency signs a contract December 1 for work after a CR expires December 18. What is the risk?",
      opts: [
        { t: "Obligating before funds exist", ok: true, why: "Clause (B), unless authorized by law.", at: [4] },
        { t: "Exceeding a 302(b)", why: "That limits bills, not agencies." },
        { t: "Violating the Byrd rule", why: "Unrelated." },
        { t: "None; contracts are exempt here", why: "No exemption." },
      ],
    },
    {
      id: "pi.g9", tier: 5, concept: "process",
      ask: "Disaster strikes in March and agencies need more money this year. What measure fits?",
      opts: [
        { t: "A supplemental", ok: true, why: "It adds funds during the year, per CRS R42388." },
        { t: "A new budget resolution", why: "That sets totals, not funds." },
        { t: "A CR", why: "CRs continue funding at a rate." },
        { t: "An authorization", why: "Authorizations provide no money." },
      ],
    },
    {
      id: "pi.g10", tier: 5, concept: "authapprop",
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
