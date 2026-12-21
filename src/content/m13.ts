import type { Module } from '../types'

export const m13: Module = {
  id: "m13",
  num: 13,
  title: "Appropriations: its own dialect",
  blurb: "Read account paragraphs, provisos, availability periods, transfers, riders, and continuing resolutions the way appropriators write them.",
  objectives: ["Read an account paragraph and its provisos", "Tell one-year, multi-year, and no-year money apart", "Read earmarks, caps, floors, and designations", "Apply transfer and reprogramming limits", "Read limitation riders and rescissions", "Read a continuing resolution"],
  concepts: [
    {
      id: 'accounts',
      title: 'Read an account paragraph and its provisos',
      p: 'nist-strs',
      look: 'Appropriations Acts fund accounts, not sections. Find where this account starts and stops.',
      stops: [
        {
          at: [2, 2], t: 'The account’s name',
          says: 'Scientific and Technical Research and Services. Each account is one heading and one unnumbered paragraph.',
        },
        {
          at: [3, 3], t: 'A warning flag',
          says: '{(including transfer of funds)} tells you some of the money can move.',
        },
        {
          at: [4, 4], t: 'The lump sum',
          says: '{For necessary expenses of} opens nearly every account. Here it’s $1.08 billion, available until spent.',
        },
        {
          at: [5, 5], t: 'Provisos attach strings',
          says: '{Provided, That} starts a condition on the money above. This one points to a table in the explanatory statement.',
          why: 'Pointing to the table makes its projects and amounts binding, even though the table isn’t printed here.',
        },
        {
          at: [6, 6], t: 'And more strings',
          says: '{Provided further, That}: the project money can’t be moved to anything else.',
        },
        {
          at: [9, 9], t: 'A new account',
          says: 'A new heading means new money and new rules. The conditions above don’t carry over.',
        },
      ],
      check: 'm13.c1',
    },
    {
      id: 'availability',
      title: 'Tell one-year, multi-year, and no-year money apart',
      p: 'nsf-availability',
      look: 'Find how long each amount lasts. If a line doesn’t say, look at section 502.',
      stops: [
        {
          at: [3, 3], t: 'Two years',
          says: '{to remain available until September 30, 2025} makes it multi-year money.',
        },
        {
          at: [4, 4], t: 'No end date for this part',
          says: 'Up to $680 million for polar work lasts {until expended}. That’s no-year money.',
        },
        {
          at: [5, 5], t: 'A floor inside that part',
          says: 'At least $109 million of it goes to Antarctic logistics.',
        },
        {
          at: [6, 6], t: 'Extra money can come in',
          says: 'Certain receipts may be added to the account.',
        },
        {
          at: [8, 8], t: 'The default is one year',
          says: 'Anything the Act doesn’t expressly extend ends with the fiscal year. After that the agency can’t make new commitments. It can still pay old ones for five more years, and then the account closes.',
        },
      ],
      check: 'm13.c2',
    },
    {
      id: 'earmarks',
      title: 'Read earmarks, caps, floors, and designations',
      p: 'ita-ops',
      look: 'Pick out the caps, the floors, and one amount that follows different rules.',
      stops: [
        {
          at: [3, 3], t: 'A cap, a total, and a slice',
          says: '{not to exceed} is a ceiling. {of which} carves a piece out: $85 million lasts until September 30, 2025. The rest is one-year money by default.',
        },
        {
          at: [4, 4], t: 'Emergency money',
          says: 'The designation keeps this $50 million from counting against the spending caps.',
        },
        {
          at: [5, 5], t: 'Paid for by fees',
          says: 'The agency keeps $12 million in fees. {notwithstanding section 3302} is needed because collections normally go to the Treasury.',
        },
        {
          at: [6, 6], t: 'A floor',
          says: '{not less than} $16.4 million for this one job. It limits only the amount it names.',
        },
      ],
      check: 'm13.c3',
    },
    {
      id: 'transfers',
      title: 'Apply transfer and reprogramming limits',
      p: 'cjs-transfer',
      look: 'Two ways to move money, with two sets of limits.',
      stops: [
        {
          at: [1, 1], t: 'Between accounts: a **transfer**',
          says: 'It needs authority in law, and this is it. Up to 5 percent can leave an account, but no account can grow by more than 10 percent. Every transfer also has to follow section 505.',
        },
        {
          at: [3, 3], t: 'Within an account: a **reprogramming**',
          says: 'The rule covers this Act’s money, leftover money from earlier Acts, and fees.',
        },
        {
          at: [4, 9], t: 'Six kinds of moves',
          says: 'New programs, killed programs, moved offices, and more. Any one of them triggers the rule.',
        },
        {
          at: [10, 10], t: 'The size test',
          says: 'More than $500,000 or 10 percent, {whichever is less}.',
          change: '“Whichever is greater” would let large programs move far more without telling anyone.',
        },
        {
          at: [12, 12], t: 'Tell Congress first',
          says: 'Both Appropriations Committees need notice 15 days ahead. This line applies to the whole list, (1) through (8).',
        },
      ],
      check: 'm13.c4',
    },
    {
      id: 'limits',
      title: 'Read limitation riders and rescissions',
      p: 'approps-limits',
      look: 'Two of these stop spending. The third takes money back.',
      stops: [
        {
          at: [1, 1], t: 'A limitation rider',
          says: '{No part of any appropriation contained in this Act} blocks one use of this Act’s money. The underlying law stays as it was.',
        },
        {
          at: [3, 3], t: 'A rider with an exception',
          says: '{None of the funds provided by this Act} is the usual opening. A rider lasts only as long as the money does, usually one year.',
        },
        {
          at: [5, 5], t: 'A rescission',
          says: '{are hereby rescinded} cancels $7 million provided in earlier years and never committed. Money designated as emergency is protected.',
        },
      ],
      check: 'm13.c5',
    },
    {
      id: 'cr',
      title: 'Read a continuing resolution',
      p: 'cr-practice',
      look: 'This is a **continuing resolution**, or CR. Find the rate, the end date, and the exception.',
      stops: [
        {
          at: [1, 1], t: 'Last year’s rate',
          says: 'Agencies keep going {at a rate for operations as provided in} last year’s Act. That’s a rate for the time the CR runs, not a full year’s money at once.',
        },
        {
          at: [2, 2], t: 'No new starts',
          says: 'If it wasn’t funded in 2026, it can’t begin now.',
        },
        {
          at: [3, 5], t: 'Three ways it ends',
          says: '{whichever of the following first occurs}: a full-year bill that funds the project, one that leaves it out, or the date below.',
        },
        {
          at: [6, 6], t: 'The fallback date',
          says: 'December 18, 2026, if nothing else happens first.',
        },
        {
          at: [7, 7], t: 'An anomaly',
          says: '{Notwithstanding section 101} gives one NIST account its own rate.',
          change: 'Without this section, that account would run at last year’s rate like everything else.',
        },
      ],
      check: 'm13.c6',
    },
  ],
  drill: ["m13.d1", "m13.d2", "m13.d3", "m13.d4", "m13.d5", "m13.d6", "m13.d7", "m13.d8", "m13.d9", "m13.d10", "m13.d11", "m13.d12", "m13.d13", "m13.d14", "m13.d15", "m13.d16", "m13.d17", "m13.d18"],
  gauntlet: ["m13.g1", "m13.g2", "m13.g3", "m13.g4", "m13.g5", "m13.g6", "m13.g7", "m13.g8", "m13.g9", "m13.g10"],
  questions: [
    {
      id: "m13.c1", tier: 3, concept: "accounts", p: "nist-strs", hl: [5, 6],
      ask: "Why are the project amounts in the explanatory statement’s table binding on NIST?",
      opts: [
        { t: "The proviso adopts the table’s amounts by reference", ok: true, why: "The proviso adopts the projects, and in the amounts, specified in the table.", at: [5] },
        { t: "Every explanatory statement has the force of law", why: "Report language binds only where the Act adopts it, as here.", at: [5] },
        { t: "The House passed the table as a separate bill", why: "The table is in the explanatory statement, not a separate bill." },
        { t: "NIST agreed to the table in its budget request", why: "The agency’s request does not make anything binding." },
      ],
    },
    {
      id: "m13.c2", tier: 3, concept: "availability", p: "nsf-availability", hl: [3, 8],
      ask: "Fiscal year 2024 ends. Can NSF sign new research grants from this account in fiscal year 2025?",
      opts: [
        { t: "Yes; the money is available to September 30, 2025", ok: true, why: "The paragraph expressly extends availability, which section 502 allows.", at: [3, 8] },
        { t: "No; section 502 makes all of it one-year money", why: "Section 502 yields where the Act expressly provides otherwise, as line 3 does.", at: [8] },
        { t: "Only from the polar research slice", why: "The polar slice is no-year, but the rest also lasts through fiscal year 2025.", at: [4] },
        { t: "Only to pay grants signed in fiscal year 2024", why: "That describes an expired account. This one is still available." },
      ],
    },
    {
      id: "m13.c3", tier: 3, concept: "earmarks", p: "ita-ops", hl: [3],
      ask: "How much of the $623,000,000 is one-year money?",
      opts: [
        { t: "$538,000,000", ok: true, why: "$623,000,000 minus the $85,000,000 that stays available until September 30, 2025.", at: [3] },
        { t: "$85,000,000", why: "That is the two-year part.", at: [3] },
        { t: "$573,000,000", why: "That subtracts the emergency amount, which says nothing about availability.", at: [4] },
        { t: "None; the account is no-year", why: "Nothing makes the account no-year. Only the $85,000,000 is extended." },
      ],
    },
    {
      id: "m13.c4", tier: 3, concept: "transfers", p: "cjs-transfer", hl: [1],
      ask: "Commerce wants to move $15,000,000 into an account of $100,000,000 under section 103. Is that allowed?",
      opts: [
        { t: "No; it may grow by at most $10,000,000", ok: true, why: "No account may be increased by more than 10 percent by transfers.", at: [1] },
        { t: "Yes, if the source loses 5 percent or less", why: "Both limits apply. The receiving cap is exceeded here.", at: [1] },
        { t: "Yes, after 15 days’ notice to the committees", why: "Notice is required too, but it does not lift the 10 percent cap.", at: [1, 12] },
        { t: "No; transfers need a separate Act", why: "Section 103 is the authority. It just limits the amount." },
      ],
    },
    {
      id: "m13.c5", tier: 3, concept: "limits", p: "approps-limits", hl: [3],
      ask: "Does section 509 repeal any law that directs Commerce to promote exports?",
      opts: [
        { t: "No; it bars using this Act’s funds for tobacco", ok: true, why: "A limitation restricts funds provided by this Act. The underlying law stands.", at: [3] },
        { t: "Yes, for tobacco products only", why: "A funding limitation does not amend other law." },
        { t: "Yes, for every fiscal year after 2024", why: "It reaches only funds provided by this Act." },
        { t: "No; it covers only foreign governments’ funds", why: "It covers funds provided by this Act.", at: [3] },
      ],
    },
    {
      id: "m13.c6", tier: 3, concept: "cr", p: "cr-practice", hl: [2],
      ask: "During the CR, NIST wants to begin a program that had no funding in fiscal year 2026. What does section 102 say?",
      opts: [
        { t: "It may not start it with CR funds", ok: true, why: "Section 102 bars initiating a project or activity that lacked funds last year.", at: [2] },
        { t: "It may, at last year’s rate", why: "Last year’s rate for a program that had no funding is zero, and 102 bars it anyway." },
        { t: "It may, once the CR ends on December 18", why: "When the CR ends, its funds end too.", at: [6] },
        { t: "It may, if the program is under $500,000", why: "That threshold belongs to reprogramming notices, not CRs." },
      ],
    },
    {
      id: "m13.d1", tier: 2, concept: "accounts", p: "nist-strs", hl: [3],
      ask: "What does the heading line “(including transfer of funds)” tell you?",
      opts: [
        { t: "The paragraph contains a transfer", ok: true, why: "The flag warns that money moves to or from the account.", at: [3, 4] },
        { t: "The account was moved from another agency", why: "The flag is about money, not where the account sits." },
        { t: "The money must be spent by transfer only", why: "Most of the money is spent directly." },
        { t: "The account is funded by another Act", why: "This Act provides the $1,080,000,000.", at: [4] },
      ],
    },
    {
      id: "m13.d2", tier: 3, concept: "accounts", p: "nist-strs", hl: [4],
      ask: "Must NIST transfer $9,000,000 to the Working Capital Fund?",
      opts: [
        { t: "No; it may transfer up to that amount", ok: true, why: "Not to exceed and may make it an optional transfer with a cap.", at: [4] },
        { t: "Yes; the amount is required", why: "May be transferred makes it optional.", at: [4] },
        { t: "Yes, unless the committees object", why: "Nothing makes the transfer mandatory." },
        { t: "No; the transfer needs a later Act", why: "This paragraph already grants the authority.", at: [4] },
      ],
    },
    {
      id: "m13.d3", tier: 3, concept: "accounts", p: "nist-strs", hl: [10],
      ask: "How much of the industrial technology services account is left after the two “of which” amounts?",
      opts: [
        { t: "Nothing; they add up to $212,000,000", ok: true, why: "$175,000,000 plus $37,000,000 is the full $212,000,000.", at: [10] },
        { t: "$37,000,000 for any purpose", why: "$37,000,000 is earmarked for Manufacturing USA.", at: [10] },
        { t: "$175,000,000 for any purpose", why: "$175,000,000 is earmarked for the Partnership.", at: [10] },
        { t: "$1,080,000,000 from the account above", why: "That belongs to a separate account.", at: [4] },
      ],
    },
    {
      id: "m13.d4", tier: 4, concept: "accounts", p: "nist-strs", hl: [6],
      ask: "One earmarked project is canceled. Can NIST move its money to laboratory operations?",
      opts: [
        { t: "No; earmarked project money may not be transferred", ok: true, why: "The proviso bars transfer of those amounts for any other purpose.", at: [6] },
        { t: "Yes; it stays in the same account", why: "The proviso blocks using it for any other purpose." },
        { t: "Yes, under the Working Capital Fund authority", why: "That authority does not reach the earmarked amounts.", at: [4, 6] },
        { t: "Yes, after 15 days’ notice", why: "Notice cannot override an express bar." },
      ],
    },
    {
      id: "m13.d5", tier: 2, concept: "availability", p: "nsf-availability", hl: [8],
      ask: "An account paragraph in this Act says nothing about availability. How long can its money be newly obligated?",
      opts: [
        { t: "Through fiscal year 2024", ok: true, why: "Section 502 makes the default one fiscal year.", at: [8] },
        { t: "Until expended", why: "Until expended must be stated expressly." },
        { t: "Through September 30, 2025", why: "That date applies only where a paragraph states it." },
        { t: "For five full fiscal years", why: "Five years is how long expired money can pay old obligations." },
      ],
    },
    {
      id: "m13.d6", tier: 3, concept: "availability", p: "nsf-availability", hl: [4],
      ask: "In fiscal year 2027, NSF still holds $40,000,000 from the polar research slice. Can it be newly obligated?",
      opts: [
        { t: "Yes; that slice remains available until expended", ok: true, why: "The proviso makes up to $680,000,000 no-year money.", at: [4] },
        { t: "No; the account ended September 30, 2025", why: "The no-year proviso outlasts the account’s date.", at: [3, 4] },
        { t: "No; section 502 cuts it off in 2024", why: "The proviso expressly provides otherwise.", at: [8] },
        { t: "Only for U.S. Antarctic Logistical Support", why: "That is a floor, not the only use.", at: [5] },
      ],
    },
    {
      id: "m13.d7", tier: 4, concept: "availability", p: "nsf-availability", hl: [3],
      ask: "A grant signed in fiscal year 2025 from the two-year funds needs a cost adjustment in fiscal year 2027. Can the expired money pay it?",
      opts: [
        { t: "Yes; expired money can adjust old obligations", ok: true, why: "For five years after expiring, an account can still pay and adjust existing obligations.", at: [3] },
        { t: "No; the money lapsed on September 30, 2025", why: "Availability ends new obligations, not payment of old ones.", at: [3] },
        { t: "Only from the polar research slice", why: "Expired funds can pay their own obligations." },
        { t: "Only if a new appropriation restores it", why: "No new appropriation is needed for an existing obligation." },
      ],
    },
    {
      id: "m13.d8", tier: 3, concept: "earmarks", p: "ita-ops", hl: [3],
      ask: "ITA buys a vehicle abroad for $52,000. What does the paragraph say?",
      opts: [
        { t: "It exceeds the $45,000 per-vehicle cap", ok: true, why: "Purchase of passenger vehicles abroad is not to exceed $45,000 each.", at: [3] },
        { t: "It is allowed, as part of the $294,300", why: "That cap covers representation expenses, not vehicles.", at: [3] },
        { t: "It is allowed with the two-year money", why: "Availability does not lift the vehicle cap." },
        { t: "It is allowed if bought with fee money", why: "The cap applies to the account as a whole." },
      ],
    },
    {
      id: "m13.d9", tier: 4, concept: "earmarks", p: "ita-ops", hl: [4],
      ask: "What does the emergency designation do for the $50,000,000?",
      opts: [
        { t: "Exempts it from the spending caps", ok: true, why: "A section 251(b)(2)(A)(i) designation adjusts the caps for that amount.", at: [4] },
        { t: "Makes it available until it is expended", why: "Availability comes from separate wording." },
        { t: "Lets ITA spend it without any law", why: "It is still appropriated by this paragraph." },
        { t: "Transfers it to a disaster account", why: "It stays in this account." },
      ],
    },
    {
      id: "m13.d10", tier: 4, concept: "earmarks", p: "ita-ops", hl: [5],
      ask: "Why does the fee proviso say “notwithstanding section 3302 of title 31”?",
      opts: [
        { t: "So ITA may keep fees, not deposit them in the Treasury", ok: true, why: "Section 3302 normally requires receipts to go to the Treasury; the proviso overrides it.", at: [5] },
        { t: "So the fees count as an emergency requirement", why: "The emergency designation is a separate proviso.", at: [4] },
        { t: "So ITA may charge fees beyond the $623,000,000 total", why: "The fees finance part of the $623,000,000." },
        { t: "So fees are refunded to the businesses that pay", why: "Nothing provides refunds." },
      ],
    },
    {
      id: "m13.d11", tier: 3, concept: "earmarks", p: "ita-ops", hl: [6],
      ask: "ITA spends $19,000,000 on China antidumping enforcement. Is that consistent with the last proviso?",
      opts: [
        { t: "Yes; $16,400,000 is a floor", ok: true, why: "Not less than sets a minimum.", at: [6] },
        { t: "No; $16,400,000 is a ceiling", why: "Not less than is a floor, not a cap." },
        { t: "No; the amount must be exactly $16,400,000", why: "Nothing fixes the amount exactly." },
        { t: "Yes, but only from the fee money", why: "The proviso draws on amounts under this heading." },
      ],
    },
    {
      id: "m13.d12", tier: 3, concept: "transfers", p: "cjs-transfer", hl: [10],
      ask: "A program funded at $3,000,000 is to be increased by $400,000 within its account. Does section 505 require notice?",
      opts: [
        { t: "Yes; the threshold here is $300,000", ok: true, why: "10 percent of $3,000,000 is $300,000, which is less than $500,000.", at: [10] },
        { t: "No; $400,000 is under $500,000", why: "The rule uses whichever is less, here $300,000.", at: [10] },
        { t: "No; increases never need notice", why: "Paragraph (7) covers augmentations.", at: [10] },
        { t: "Yes, but only if staff positions also move", why: "Notice turns on the funding increase alone." },
      ],
    },
    {
      id: "m13.d13", tier: 4, concept: "transfers", p: "cjs-transfer", hl: [12],
      ask: "Commerce notifies the committees on March 1 of a reprogramming that renames an office. When may it act?",
      opts: [
        { t: "On or after March 16, once 15 days pass", ok: true, why: "Notice must come 15 days in advance.", at: [8, 12] },
        { t: "Immediately, since renaming costs nothing", why: "Paragraph (5) covers renaming regardless of cost.", at: [8] },
        { t: "Only after both committees vote to approve", why: "The text requires notice, not approval.", at: [12] },
        { t: "Only in the next fiscal year", why: "Nothing delays it to the next year." },
      ],
    },
    {
      id: "m13.d14", tier: 3, concept: "limits", p: "approps-limits", hl: [5],
      ask: "Where does the $7,000,000 in section 729 come from?",
      opts: [
        { t: "Unused balances from earlier appropriations", ok: true, why: "Of the unobligated balances from prior year appropriations.", at: [5] },
        { t: "This Act’s new appropriation for the program", why: "Section 729 reaches prior-year money." },
        { t: "Emergency-designated amounts", why: "The proviso protects those from rescission.", at: [5] },
        { t: "Loans already made to borrowers", why: "Obligated money is not touched." },
      ],
    },
    {
      id: "m13.d15", tier: 3, concept: "limits", p: "approps-limits", hl: [1],
      ask: "In fiscal year 2025, under a new Act without section 501, does section 501 still bar publicity spending?",
      opts: [
        { t: "Not for the new Act’s money", ok: true, why: "Section 501 reaches appropriations contained in this Act only.", at: [1] },
        { t: "Yes; riders are permanent law", why: "A rider lasts as long as the Act’s money, unless it says otherwise." },
        { t: "Yes, for every agency in government", why: "It reaches only appropriations in this Act." },
        { t: "No; it expired when the Act was signed", why: "It applied to this Act’s money while available." },
      ],
    },
    {
      id: "m13.d16", tier: 3, concept: "cr", p: "cr-practice", hl: [3, 4, 5, 6],
      ask: "The CJS appropriations Act for fiscal year 2027 is enacted on December 5, 2026. When do CR funds for CJS programs stop?",
      opts: [
        { t: "December 5, 2026, the first trigger", ok: true, why: "Enactment of the applicable Act comes before the fallback date.", at: [3, 4, 5] },
        { t: "December 18, 2026, the fixed date", why: "The CR ends at whichever trigger comes first.", at: [3, 6] },
        { t: "September 30, 2027", why: "A CR is not a full-year Act." },
        { t: "When the President signs a new CR", why: "That is not one of the listed triggers." },
      ],
    },
    {
      id: "m13.d17", tier: 4, concept: "cr", p: "cr-practice", hl: [7],
      ask: "Suppose the 2026 Act gave NIST’s research account $1,080,000,000. What rate does the CR allow?",
      opts: [
        { t: "$1,200,000,000, by the anomaly", ok: true, why: "Section 104 overrides the default rate notwithstanding section 101.", at: [7] },
        { t: "$1,080,000,000, last year’s rate", why: "That is the default the anomaly replaces.", at: [1, 7] },
        { t: "Both, added together", why: "The anomaly replaces the rate. It does not add to it." },
        { t: "Nothing until the full-year Act", why: "The CR funds the account now." },
      ],
    },
    {
      id: "m13.d18", tier: 3, concept: "cr", p: "cr-practice", hl: [1],
      ask: "How much does section 101 appropriate for the CR period?",
      opts: [
        { t: "Last year’s rate, for the CR’s duration", ok: true, why: "Such amounts as may be necessary at a rate for operations funds the period, not a full year.", at: [1] },
        { t: "Last year’s full-year amount, at once", why: "The rate applies only while the CR runs." },
        { t: "The President’s budget request", why: "The rate comes from last year’s Act.", at: [1] },
        { t: "A fixed dollar total stated in the CR", why: "Section 101 states no dollar figure." },
      ],
    },
    {
      id: "m13.g1", tier: 5, concept: "accounts", p: "nist-strs", hl: [4, 7],
      ask: "NIST spends $6,500 on an official reception and charges it to the research account. Which reading fits?",
      opts: [
        { t: "It exceeds the $5,000 reception cap", ok: true, why: "Not to exceed $5,000 shall be for reception and representation.", at: [7] },
        { t: "It is allowed, as the lump sum covers it", why: "A specific cap controls over the general lump sum.", at: [4, 7] },
        { t: "It is allowed with Working Capital Fund money", why: "The cap applies to amounts under this heading." },
        { t: "It is allowed if the committees are notified", why: "Notice does not lift a statutory cap." },
      ],
    },
    {
      id: "m13.g2", tier: 5, concept: "availability", p: "nsf-availability", hl: [4, 5],
      ask: "NSF spends $600,000,000 on polar operations, including $100,000,000 on Antarctic logistics. Which limit is broken?",
      opts: [
        { t: "The $109,310,000 logistics floor", ok: true, why: "Not less than $109,310,000 must go to logistics.", at: [5] },
        { t: "The $680,000,000 polar ceiling", why: "$600,000,000 is under the ceiling.", at: [4] },
        { t: "Both the floor and the ceiling", why: "Only the floor is missed." },
        { t: "Neither limit", why: "$100,000,000 falls short of the floor." },
      ],
    },
    {
      id: "m13.g3", tier: 4, concept: "earmarks", p: "ita-ops", hl: [3, 4, 5],
      ask: "A summary says ITA “gets $50,000,000 in emergency money on top of $623,000,000.” What is wrong?",
      opts: [
        { t: "The $50,000,000 is part of the $623,000,000", ok: true, why: "Of the amounts made available under this heading points inside the lump sum.", at: [4] },
        { t: "The $50,000,000 comes from fees", why: "The fee amount is $12,000,000.", at: [5] },
        { t: "The emergency money is the two-year part", why: "The two-year part is $85,000,000 and is a separate matter.", at: [3] },
        { t: "Nothing; the amounts are separate", why: "The proviso draws from the same heading." },
      ],
    },
    {
      id: "m13.g4", tier: 5, concept: "transfers", p: "cjs-transfer", hl: [1, 12],
      ask: "Commerce transfers 4 percent from one account to another, increasing it 8 percent, without notice. Is that valid?",
      opts: [
        { t: "No; transfers also need section 505 notice", ok: true, why: "Transfers are treated as reprogrammings and need section 505 notice.", at: [1, 12] },
        { t: "Yes; both percentages are within limits", why: "The percentages fit, but notice is still required.", at: [1] },
        { t: "Yes; notice applies only to reprogrammings", why: "Section 103 treats transfers as reprogrammings.", at: [1] },
        { t: "No; the source may lose only 2 percent", why: "The limit out is 5 percent.", at: [1] },
      ],
    },
    {
      id: "m13.g5", tier: 4, concept: "transfers", p: "cjs-transfer", hl: [3],
      ask: "Does section 505 reach money from a fiscal year 2023 Act still available in fiscal year 2024?",
      opts: [
        { t: "Yes; it covers prior Acts’ available money", ok: true, why: "It names funds under previous appropriations Acts that remain available in fiscal year 2024.", at: [3] },
        { t: "No; it covers only this Act’s money", why: "The text reaches prior Acts and fee accounts too.", at: [3] },
        { t: "Only if the money first came from fees", why: "Fees are one category, not the only one." },
        { t: "Only for new programs", why: "Coverage is by source; the eight triggers list what needs notice." },
      ],
    },
    {
      id: "m13.g6", tier: 5, concept: "limits", p: "approps-limits", hl: [3],
      ask: "A foreign country restricts only American-made cigarettes. Can Commerce use this Act’s funds to seek removal of that rule?",
      opts: [
        { t: "Yes; it falls within the exception", ok: true, why: "The bar does not cover restrictions not applied equally to all products of the same type.", at: [3] },
        { t: "No; all tobacco advocacy is barred", why: "The exception carves out unequal restrictions." },
        { t: "No; section 501 bars it as publicity", why: "Section 501 concerns publicity or propaganda.", at: [1] },
        { t: "Yes, but only with prior-year money", why: "The question is about this Act’s funds, which the exception reaches." },
      ],
    },
    {
      id: "m13.g7", tier: 4, concept: "limits", p: "approps-limits", hl: [5],
      ask: "The program’s unobligated balance includes $3,000,000 designated as emergency. How much non-emergency balance must exist for the full rescission?",
      opts: [
        { t: "$7,000,000", ok: true, why: "The rescission cannot touch the emergency money.", at: [5] },
        { t: "$4,000,000", why: "The emergency $3,000,000 cannot count toward the $7,000,000.", at: [5] },
        { t: "$10,000,000", why: "Only $7,000,000 is rescinded." },
        { t: "None; the rescission takes emergency money first", why: "The proviso protects emergency money." },
      ],
    },
    {
      id: "m13.g8", tier: 5, concept: "cr", p: "cr-practice", hl: [3, 5],
      ask: "The fiscal year 2027 CJS Act is enacted with no money for a program the CR had funded. What happens to that program’s CR funding?",
      opts: [
        { t: "It ends on enactment", ok: true, why: "Trigger (2) is enactment without any provision for the program.", at: [5] },
        { t: "It continues to December 18", why: "Enactment comes first, so it ends then.", at: [6] },
        { t: "It continues for the full year", why: "The CR does not outlast its triggers." },
        { t: "It becomes a no-year balance", why: "Nothing converts CR money to no-year money." },
      ],
    },
    {
      id: "m13.g9", tier: 4, concept: "cr", p: "cr-practice", hl: [1, 2, 7],
      ask: "Which provision shows Congress choosing a different amount for one account during the CR?",
      opts: [
        { t: "Section 104, the anomaly", ok: true, why: "Notwithstanding section 101 sets a different rate for NIST.", at: [7] },
        { t: "Section 101, the rate rule", why: "Section 101 sets the default for all.", at: [1] },
        { t: "Section 102, the new-start bar", why: "Section 102 forbids new starts; it sets no amounts.", at: [2] },
        { t: "Section 103, the end date", why: "Section 103 sets duration.", at: [3] },
      ],
    },
    {
      id: "m13.g10", tier: 5, concept: "accounts", p: "nist-strs", hl: [4, 5],
      ask: "How much of the research account is left for NIST to direct after the earmarked projects and the maximum transfer?",
      opts: [
        { t: "$848,159,000", ok: true, why: "$1,080,000,000 minus $222,841,000 minus $9,000,000.", at: [4, 5] },
        { t: "$857,159,000", why: "That omits the possible $9,000,000 transfer.", at: [5] },
        { t: "$1,071,000,000", why: "That omits the earmarked projects." },
        { t: "$866,159,000", why: "That adds the transfer back instead of subtracting it." },
      ],
    },
  ],
}
