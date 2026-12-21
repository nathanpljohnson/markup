import type { Module } from '../types'

export const m12: Module = {
  id: "m12",
  num: 12,
  title: "Money in authorizing bills",
  blurb: "Tell a ceiling from money, read the form of each amount, and catch the qualifiers, grant terms, and offsets that change what a headline number means.",
  objectives: ["Read an authorization as a ceiling", "Recognize a direct appropriation", "Read the form of each amount", "Spot qualifiers that supply no money", "Read grant terms and cost shares", "Check fees, offsets, and multiyear totals"],
  concepts: [
    {
      id: 'authorize',
      title: 'Read an authorization as a ceiling',
      p: 'chips-nist-authorization',
      look: 'Find every dollar sign, then ask whether any money has been provided.',
      stops: [
        {
          at: [1, 2], t: 'The heading tells you',
          says: 'An **authorization**. Expect limits, not money.',
        },
        {
          at: [3, 3], t: 'A ceiling of $1.55 billion',
          says: '{authorized to be appropriated} sets a ceiling and signals a priority. An appropriations Act still has to provide the money, and it can provide less, or nothing.',
          change: '“There is appropriated” would provide the money right here.',
        },
        {
          at: [4, 5], t: 'Splitting the ceiling',
          says: '{Of the amount authorized by paragraph (1)} divides the $1.55 billion. It adds nothing on top.',
        },
        {
          at: [6, 6], t: 'A slice of a slice',
          says: '{of which $80,000,000} sits inside the $200 million for buildings.',
        },
      ],
      check: 'm12.c1',
    },
    {
      id: 'direct',
      title: 'Recognize a direct appropriation',
      p: 'wireless-fund',
      look: 'Compare this wording with “authorized to be appropriated”.',
      stops: [
        {
          at: [2, 2], t: 'This is real money',
          says: '{there is appropriated} … {out of amounts in the Treasury not otherwise appropriated} provides it on the spot. No later appropriations Act is needed. It’s called direct, or mandatory, spending.',
        },
        {
          at: [3, 3], t: '$150 million, good until 2031',
          says: 'It’s for fiscal year 2022, but it stays available until September 30, 2031.',
        },
        {
          at: [4, 4], t: '$1.35 billion, good until 2032',
          says: 'Each amount has its own end date, so read them separately.',
        },
        {
          at: [6, 6], t: 'A cap on overhead',
          says: '{not more than 5 percent} for running the programs.',
        },
        {
          at: [7, 7], t: 'A floor for oversight',
          says: '{not less than $2,000,000} a year goes to the Inspector General.',
        },
      ],
      check: 'm12.c2',
    },
    {
      id: 'caps',
      title: 'Read the form of each amount',
      p: 'fincen-auth',
      look: 'Ask how many years each amount covers.',
      stops: [
        {
          at: [3, 3], t: 'A ceiling, meant to last',
          says: '{to remain available until expended} shows how long Congress wants the money to last. The appropriations Act that provides it has the final say.',
        },
        {
          at: [4, 5], t: 'One amount, one year',
          says: '$136 million for 2021, and $60 million for 2022.',
        },
        {
          at: [6, 6], t: 'One amount, every year',
          says: '{for each of fiscal years 2023 through 2026} means $35 million in each of four years, or $140 million in all.',
          change: '“For the period of fiscal years 2023 through 2026” would be $35 million total.',
        },
        {
          at: [8, 8], t: 'No number at all',
          says: '{such sums as may be necessary} authorizes without a dollar cap.',
        },
      ],
      check: 'm12.c3',
    },
    {
      id: 'qualifiers',
      title: 'Spot qualifiers that supply no money',
      p: 'money-terms',
      look: 'Two phrases here sound like funding. Neither one is.',
      stops: [
        {
          at: [2, 2], t: 'No money, no duty',
          says: '{Subject to the availability of appropriations} makes the {shall} depend on money showing up. Don’t read it as a promise of new grants.',
        },
        {
          at: [7, 7], t: 'Use what you have',
          says: '{using amounts otherwise made available} tells the Director to pay from existing funds. The next sentence rules out new ones.',
        },
        {
          at: [8, 8], t: 'That money is for section 5',
          says: 'This authorization doesn’t pay for the grants in this section.',
        },
      ],
      check: 'm12.c4',
    },
    {
      id: 'grants',
      title: 'Read grant terms and cost shares',
      p: 'tech-hub-grants',
      look: 'For any grant, find four things: how winners are picked, who can apply, how many, and who pays.',
      stops: [
        {
          at: [2, 2], t: 'How and who',
          says: 'A {competitive, merit-review process}, open to {eligible consortia}.',
        },
        {
          at: [3, 3], t: 'At least 60, if possible',
          says: '{shall seek to} is an effort, and it’s subject to appropriations. So 60 is a goal.',
        },
        {
          at: [4, 4], t: 'Washington pays up to 80 percent',
          says: '{may not exceed 80 percent} caps the **Federal share**. The consortium covers at least 20 percent. It’s a matching requirement seen from the other side.',
        },
        {
          at: [5, 5], t: 'What counts as your share',
          says: 'In-kind contributions count. Federal money from other sources doesn’t.',
        },
        {
          at: [6, 7], t: 'Higher caps for some',
          says: 'Up to 90 percent for small, rural, or underserved communities, and up to 100 percent when a Tribal government leads.',
        },
      ],
      check: 'm12.c5',
    },
    {
      id: 'offsets',
      title: 'Check fees, offsets, and multiyear totals',
      p: 'money-fees',
      look: 'Follow the fee money, then check whether the “offset” saves anything.',
      stops: [
        {
          at: [2, 2], t: 'The Director may charge a fee',
          says: '{may} makes it optional.',
        },
        {
          at: [3, 3], t: 'Collected, but not free to spend',
          says: '**Offsetting collections** go to the program’s account, but they can be spent only as appropriations Acts allow.',
        },
        {
          at: [4, 4], t: 'The extra goes to the Treasury',
          says: 'Anything above that amount leaves the program.',
        },
        {
          at: [6, 6], t: 'This cuts no spending',
          says: 'It lowers another authorization, from $400 million to $300 million. A ceiling never provided money, so lowering it saves none directly.',
        },
        {
          at: [8, 8], t: 'One total for five years',
          says: '{for the period of} makes it $100 million altogether.',
          change: '“For each of fiscal years 2027 through 2031” would make it $500 million.',
        },
      ],
      check: 'm12.c6',
    },
  ],
  drill: ["m12.d1", "m12.d2", "m12.d3", "m12.d4", "m12.d5", "m12.d6", "m12.d7", "m12.d8", "m12.d9", "m12.d10", "m12.d11", "m12.d12", "m12.d13", "m12.d14", "m12.d15", "m12.d16", "m12.d17", "m12.d18"],
  gauntlet: ["m12.g1", "m12.g2", "m12.g3", "m12.g4", "m12.g5", "m12.g6", "m12.g7", "m12.g8", "m12.g9", "m12.g10"],
  questions: [
    {
      id: "m12.c1", tier: 3, concept: "authorize", p: "chips-nist-authorization", hl: [3],
      ask: "Fiscal year 2023 ends. Appropriations Acts gave NIST $1,200,000,000. What does § 10211(a)(1) say about the $351,450,000 difference?",
      opts: [
        { t: "Nothing is owed; the section set a ceiling", ok: true, why: "An authorization caps what appropriators may provide. It creates no payment.", at: [3] },
        { t: "NIST may draw it from the Treasury directly", why: "An authorization creates no claim on the Treasury. Only an appropriation does.", at: [3] },
        { t: "It carries over to fiscal year 2024", why: "Nothing carries over, because no money existed under the authorization." },
        { t: "Commerce must cover it by transfer", why: "The section grants no transfer authority and requires no payment." },
      ],
    },
    {
      id: "m12.c2", tier: 3, concept: "direct", p: "wireless-fund", hl: [2],
      ask: "No appropriations Act for fiscal year 2023 mentions the Wireless Fund. Is the $1,350,000,000 still available?",
      opts: [
        { t: "Yes; section 106 appropriates it directly", ok: true, why: "There is appropriated … out of amounts in the Treasury is itself the appropriation.", at: [2, 4] },
        { t: "No; an annual appropriations Act must provide it", why: "That is true of an authorization, not of this language.", at: [2] },
        { t: "Only up to the amount in the President’s budget", why: "The budget request does not limit an enacted appropriation." },
        { t: "Only after the Inspector General transfer occurs", why: "The transfer in (b)(2) is a use of the money, not a condition on it.", at: [7] },
      ],
    },
    {
      id: "m12.c3", tier: 3, concept: "caps", p: "fincen-auth", hl: [4, 5, 6],
      ask: "What is the total authorized for FinCEN under new § 310(l)(1) across fiscal years 2021 through 2026?",
      opts: [
        { t: "$336,000,000", ok: true, why: "$136,000,000 + $60,000,000 + $35,000,000 for each of four years (2023, 2024, 2025, 2026).", at: [4, 5, 6] },
        { t: "$231,000,000", why: "That counts the $35,000,000 once, not for each of four years.", at: [6] },
        { t: "$301,000,000", why: "That counts the $35,000,000 for only three years.", at: [6] },
        { t: "$371,000,000", why: "That counts five years at $35,000,000. Fiscal years 2023 through 2026 are four." },
      ],
    },
    {
      id: "m12.c4", tier: 3, concept: "qualifiers", p: "money-terms", hl: [7],
      ask: "Congress provides no new money for section 4. What does subsection (f) direct?",
      opts: [
        { t: "Fund the grants from money the Director already has", ok: true, why: "Using amounts otherwise made available points to existing funds.", at: [7] },
        { t: "Fund the grants from the $50,000,000 in subsection (g)", why: "Subsection (g) authorizes appropriations only for section 5.", at: [8] },
        { t: "Suspend the program until a new appropriation", why: "Subsection (f) points to existing funds. It imposes no wait." },
        { t: "Collect fees to replace the missing money", why: "Section 4 contains no fee authority." },
      ],
    },
    {
      id: "m12.c5", tier: 3, concept: "grants", p: "tech-hub-grants", hl: [4, 5],
      ask: "A consortium offers donated lab space and a grant from another Federal agency toward its non-Federal share. Which counts?",
      opts: [
        { t: "The donated lab space only", ok: true, why: "In-kind contributions may count. Federal funding from other sources may not.", at: [5] },
        { t: "The other agency’s grant only", why: "Subparagraph (A) bars counting Federal funding from other government sources.", at: [5] },
        { t: "Both contributions", why: "Only the in-kind contribution qualifies.", at: [5] },
        { t: "Neither contribution", why: "In-kind contributions may be used for all or part of the non-Federal share." },
      ],
    },
    {
      id: "m12.c6", tier: 3, concept: "offsets", p: "money-fees", hl: [8],
      ask: "How much does section 9 authorize for fiscal year 2027 alone?",
      opts: [
        { t: "No set amount; $100,000,000 covers all five years", ok: true, why: "For the period of fiscal years 2027 through 2031 sets one total for the whole span.", at: [8] },
        { t: "$100,000,000, repeated for each of the five years", why: "That would need for each of. The period wording sets a single total.", at: [8] },
        { t: "$20,000,000, because the total must be split evenly", why: "Nothing requires equal annual amounts." },
        { t: "Nothing, because fees replace the authorization", why: "Section 7 fees do not displace section 9.", at: [3] },
      ],
    },
    {
      id: "m12.d1", tier: 2, concept: "authorize", p: "chips-nist-authorization", hl: [3],
      ask: "Which phrase shows that § 10211(a)(1) provides no money by itself?",
      opts: [
        { t: "“There are authorized to be appropriated”", ok: true, why: "Authorized to be appropriated sets a ceiling for later appropriations.", at: [3] },
        { t: "“for the National Institute of Standards and Technology”", why: "This names what the money would be for." },
        { t: "“for fiscal year 2023”", why: "This names the year the ceiling covers." },
        { t: "“to the Secretary of Commerce”", why: "This names who would receive any appropriation." },
      ],
    },
    {
      id: "m12.d2", tier: 3, concept: "authorize", p: "chips-nist-authorization", hl: [4, 5, 6],
      ask: "Which amount is carved out of a subparagraph’s allocation rather than directly out of the paragraph (1) total?",
      opts: [
        { t: "The $80,000,000 repair set-aside", ok: true, why: "Of which $80,000,000 comes out of the $200,000,000 in subparagraph (B).", at: [6] },
        { t: "The $979,100,000 for laboratories", why: "This comes straight out of the paragraph (1) total.", at: [5] },
        { t: "The $200,000,000 for facilities", why: "This is the allocation the $80,000,000 comes out of.", at: [6] },
        { t: "The $1,551,450,000 total", why: "This is the paragraph (1) ceiling itself.", at: [3] },
      ],
    },
    {
      id: "m12.d3", tier: 3, concept: "direct", p: "wireless-fund", hl: [3],
      ask: "On October 1, 2031, part of the fiscal year 2022 amount is unobligated. Can it be used for new obligations under paragraph (1)?",
      opts: [
        { t: "No; its availability ended September 30, 2031", ok: true, why: "Paragraph (1) sets that date for the fiscal year 2022 amount.", at: [3] },
        { t: "Yes; it remains available until expended", why: "Paragraph (1) sets a fixed date, not until expended.", at: [3] },
        { t: "Yes; it merges into the fiscal year 2023 amount", why: "Each amount carries its own availability period.", at: [4] },
        { t: "Yes, for one more year, through September 30, 2032", why: "September 30, 2032 applies only to the fiscal year 2023 amount.", at: [4] },
      ],
    },
    {
      id: "m12.d4", tier: 4, concept: "direct", p: "wireless-fund", hl: [5, 6, 7],
      ask: "In a fiscal year, $1,000,000,000 is allocated under subsection (c). What may NTIA spend on administration, and what must go to the Inspector General?",
      opts: [
        { t: "Up to $50,000,000; at least $2,000,000", ok: true, why: "Not more than 5 percent of allocations caps administration. Not less than $2,000,000 sets the IG floor.", at: [6, 7] },
        { t: "Exactly $50,000,000; at most $2,000,000", why: "This reverses both directions: not more than is a cap and not less than is a floor." },
        { t: "At least $50,000,000; exactly $2,000,000", why: "Five percent is a maximum, and $2,000,000 is a minimum." },
        { t: "Up to $50,000,000; nothing unless requested", why: "The IG transfer is required every fiscal year.", at: [7] },
      ],
    },
    {
      id: "m12.d5", tier: 3, concept: "caps", p: "fincen-auth", hl: [8],
      ask: "What dollar cap does new § 5336(j) set for each of its 3 fiscal years?",
      opts: [
        { t: "None; it authorizes such sums as necessary", ok: true, why: "Such sums as may be necessary sets no dollar ceiling.", at: [8] },
        { t: "$35,000,000, the last amount in § 310(l)", why: "That amount belongs to a different subsection of a different section.", at: [6] },
        { t: "$136,000,000, the largest amount shown", why: "That is the fiscal year 2021 figure in § 310(l)(1).", at: [4] },
        { t: "Whatever the States report as compliance costs", why: "State compliance costs are one permitted use, not a cap." },
      ],
    },
    {
      id: "m12.d6", tier: 2, concept: "caps", p: "fincen-auth", hl: [8],
      ask: "When do the 3 fiscal years in new § 5336(j) begin?",
      opts: [
        { t: "When the (b)(4) regulations take effect", ok: true, why: "The text ties the period to those regulations.", at: [8] },
        { t: "On the date the NDAA was enacted", why: "Enactment is not the anchor named in (j)." },
        { t: "In fiscal year 2021, as in § 310(l)(1)", why: "That schedule belongs to the other provision.", at: [4] },
        { t: "When FinCEN first pays the States", why: "Payments to States are a use, not the start of the period." },
      ],
    },
    {
      id: "m12.d7", tier: 3, concept: "qualifiers", p: "money-terms", hl: [2],
      ask: "No funds are appropriated for section 4 in fiscal year 2027, and the Director awards no grants. Has the Director violated subsection (a)?",
      opts: [
        { t: "No; the duty depends on available appropriations", ok: true, why: "Subject to the availability of appropriations conditions the duty on money being provided.", at: [2] },
        { t: "Yes; shall award grants is unconditional", why: "The qualifier at the start of (a) conditions the shall.", at: [2] },
        { t: "Yes, unless the Director reports the shortfall", why: "Subsection (a) states no reporting condition." },
        { t: "No, because no entity applied for a grant", why: "The facts do not say that. The funding qualifier is what excuses it." },
      ],
    },
    {
      id: "m12.d8", tier: 3, concept: "grants", p: "money-terms", hl: [4],
      ask: "A grant-funded project costs $400,000. What is the smallest non-Federal contribution subsection (c) requires?",
      opts: [
        { t: "$100,000", ok: true, why: "Twenty-five percent of the $400,000 cost of the activities.", at: [4] },
        { t: "$80,000", why: "That is 20 percent. The text says 25 percent." },
        { t: "$75,000", why: "That takes 25 percent of a $300,000 Federal portion, not of the cost." },
        { t: "$0, since matching only earns priority", why: "Matching is required by (c). Priority is a separate rule in (e).", at: [6] },
      ],
    },
    {
      id: "m12.d9", tier: 4, concept: "grants", p: "money-terms", hl: [5],
      ask: "A $200,000 grant pays $14,000 in administrative costs. What does subsection (d) say?",
      opts: [
        { t: "It exceeds the $10,000 limit by $4,000", ok: true, why: "Five percent of the $200,000 grant is $10,000.", at: [5] },
        { t: "It fits within a 10 percent limit", why: "The limit is 5 percent, not 10." },
        { t: "It is allowed if the match covers the excess", why: "Subsection (d) has no such exception." },
        { t: "It fits, because the cap uses total project cost", why: "The cap is measured against the grant." },
      ],
    },
    {
      id: "m12.d10", tier: 2, concept: "grants", p: "money-terms", hl: [6],
      ask: "Two applicants score equally. One partners with a community college. What does subsection (e) require?",
      opts: [
        { t: "Priority for the applicant with the partnership", ok: true, why: "Priority favors the partnering applicant.", at: [6] },
        { t: "Awards only to applicants with that partnership", why: "Priority favors an applicant. It does not make partnership a condition of eligibility." },
        { t: "An equal split of one award between both", why: "Subsection (e) says nothing about splitting awards." },
        { t: "Nothing, since priority applies to cost share only", why: "The priority turns on the partnership, not on cost share." },
      ],
    },
    {
      id: "m12.d11", tier: 3, concept: "grants", p: "tech-hub-grants", hl: [3],
      ask: "Appropriations allow only 40 strategy grants. Has the Secretary violated paragraph (2)?",
      opts: [
        { t: "No; the goal is subject to funds and is to seek", ok: true, why: "Subject to availability of appropriations and shall seek to make 60 a goal, not a fixed minimum.", at: [3] },
        { t: "Yes; not fewer than 60 is a fixed minimum", why: "That ignores both the funding qualifier and shall seek to.", at: [3] },
        { t: "Yes, unless a third of the 40 go to rural consortia", why: "The rural rule (omitted here) does not set the number of awards." },
        { t: "No, because paragraph (2) starts only in 2030", why: "Paragraph (2) contains no date." },
      ],
    },
    {
      id: "m12.d12", tier: 2, concept: "grants", p: "tech-hub-grants", hl: [2],
      ask: "Which process must the Secretary use to choose recipients under paragraph (1)?",
      opts: [
        { t: "A competitive, merit-review process", ok: true, why: "Paragraph (1) names it expressly.", at: [2] },
        { t: "A formula based on regional population", why: "No formula appears in the text." },
        { t: "Selection by governors of eligible States", why: "Governors have no selection role here." },
        { t: "First come, first served among consortia", why: "Paragraph (1) requires competition and merit review." },
      ],
    },
    {
      id: "m12.d13", tier: 4, concept: "offsets", p: "money-fees", hl: [3],
      ask: "The Director collects $5,000,000 in fees. The year’s appropriations Act lets $3,000,000 of collections be used. How much may the program spend from the fees?",
      opts: [
        { t: "$3,000,000", ok: true, why: "Collections are available only to the extent provided in appropriations Acts.", at: [3] },
        { t: "$5,000,000", why: "Offsetting collections here are not spent automatically." },
        { t: "$2,000,000", why: "That is the excess, which goes to the general fund.", at: [4] },
        { t: "Nothing until the next fiscal year", why: "The appropriations Act already made $3,000,000 available." },
      ],
    },
    {
      id: "m12.d14", tier: 3, concept: "offsets", p: "money-fees", hl: [4],
      ask: "Fees collected total $5,000,000. Appropriations Acts provide $3,000,000. Where does the other $2,000,000 go?",
      opts: [
        { t: "The general fund of the Treasury", ok: true, why: "Subsection (c) sends the excess there.", at: [4] },
        { t: "The certification program, next year", why: "Nothing carries excess collections forward to the program.", at: [3] },
        { t: "Back to the applicants as refunds", why: "Section 7 provides no refunds." },
        { t: "The account for section 5 grants", why: "Section 7 does not route fees to other programs." },
      ],
    },
    {
      id: "m12.d15", tier: 5, concept: "offsets", p: "money-fees", hl: [6],
      ask: "A sponsor calls section 8 a $100,000,000 offset for the bill’s spending. What is the better reading?",
      opts: [
        { t: "It lowers a ceiling and cuts no direct spending", ok: true, why: "Section 9(b) authorizes appropriations. Lowering that ceiling saves money only if appropriators would have used it.", at: [6] },
        { t: "It cuts $100,000,000 of direct spending", why: "An authorization provides no money, so reducing it cuts no direct spending." },
        { t: "It rescinds $100,000,000 already appropriated", why: "A rescission cancels budget authority. Section 8 changes an authorization figure." },
        { t: "It transfers $100,000,000 to the Director", why: "Section 8 strikes and inserts a figure. It moves no money." },
      ],
    },
    {
      id: "m12.d16", tier: 5, concept: "direct", p: "wireless-fund", hl: [2],
      ask: "A summary calls section 106 an authorization of appropriations. Why is that wrong?",
      opts: [
        { t: "It appropriates money from the Treasury itself", ok: true, why: "There is appropriated … out of amounts in the Treasury provides the funds directly.", at: [2] },
        { t: "It is a loan program, so neither label fits", why: "Nothing in (a) creates a loan." },
        { t: "It is an earmark in the annual Commerce bill", why: "It stands in an authorizing law, not an appropriations Act." },
        { t: "It only reprograms money the Fund already held", why: "In addition to amounts otherwise available: it adds new money.", at: [2] },
      ],
    },
    {
      id: "m12.d17", tier: 4, concept: "caps", p: "fincen-auth", hl: [3, 6],
      ask: "An appropriations Act gives FinCEN $30,000,000 for fiscal year 2025 for this section. Does § 310(l)(1) require more?",
      opts: [
        { t: "No; it sets a ceiling, not a floor", ok: true, why: "Authorized amounts limit appropriations. They do not require them.", at: [3, 6] },
        { t: "Yes; each listed amount is a minimum", why: "An authorization does not oblige appropriators to provide the full amount." },
        { t: "Yes; unspent 2021 amounts must be added", why: "Nothing adds earlier amounts to later years." },
        { t: "No; the authorization ended after 2022", why: "Subparagraph (C) runs through fiscal year 2026.", at: [6] },
      ],
    },
    {
      id: "m12.d18", tier: 4, concept: "authorize", p: "chips-nist-authorization", hl: [3],
      ask: "An appropriations Act gives NIST $1,600,000,000 for fiscal year 2023. Compared with § 10211(a)(1), what happened?",
      opts: [
        { t: "Appropriators provided more than the ceiling", ok: true, why: "The appropriation exceeds the authorized amount. The later appropriations Act controls the money provided.", at: [3] },
        { t: "The authorization rose to match it automatically", why: "An appropriation does not amend the authorizing text." },
        { t: "The extra $48,550,000 is void and lapses", why: "An appropriation larger than its authorization still provides the money it states." },
        { t: "The laboratory line rose in proportion", why: "Nothing scales the paragraph (2) allocations.", at: [5] },
      ],
    },
    {
      id: "m12.g1", tier: 5, concept: "authorize", p: "chips-nist-authorization", hl: [3],
      ask: "A press release says the law “gives NIST $1.55 billion for fiscal year 2023.” Which correction fits § 10211?",
      opts: [
        { t: "It authorizes up to that sum; appropriations supply it", ok: true, why: "Authorized to be appropriated sets a ceiling for later appropriations.", at: [3] },
        { t: "It gives that amount, spread over five years", why: "The amount is for fiscal year 2023 only." },
        { t: "It gives that whole amount to the laboratories alone", why: "The laboratory allocation is $979,100,000, and it is also a ceiling.", at: [5] },
        { t: "It gives that amount minus the facilities share", why: "Facilities money is part of the ceiling, and none of it is money yet.", at: [6] },
      ],
    },
    {
      id: "m12.g2", tier: 4, concept: "direct", p: "wireless-fund", hl: [2, 3, 4],
      ask: "What is the total direct appropriation in subsection (a), and how many availability periods does it carry?",
      opts: [
        { t: "$1,500,000,000, with two periods", ok: true, why: "$150,000,000 plus $1,350,000,000, each with its own end date.", at: [3, 4] },
        { t: "$1,500,000,000, with one period to 2032", why: "The fiscal year 2022 amount ends in 2031." },
        { t: "$1,350,000,000, with one period to 2032", why: "That omits the fiscal year 2022 amount.", at: [4] },
        { t: "$150,000,000, with two periods", why: "That omits the fiscal year 2023 amount.", at: [3] },
      ],
    },
    {
      id: "m12.g3", tier: 4, concept: "caps", p: "fincen-auth", hl: [4, 5, 6, 8],
      ask: "What ceiling does § 310(l)(1) set for fiscal year 2026, and does that year fall within the authorization?",
      opts: [
        { t: "$35,000,000; yes, 2026 is the last year listed", ok: true, why: "Each of fiscal years 2023 through 2026 includes 2026.", at: [6] },
        { t: "$35,000,000; no, the list ends with 2025", why: "Through 2026 includes 2026." },
        { t: "$60,000,000; yes, the earlier figure carries on", why: "That figure applies only to fiscal year 2022.", at: [5] },
        { t: "No cap; such sums applies after 2023", why: "Such sums belongs to § 5336(j), a different provision.", at: [8] },
      ],
    },
    {
      id: "m12.g4", tier: 5, concept: "qualifiers", p: "money-terms", hl: [2, 7],
      ask: "A summary says section 4 “creates a grant program with its own new funding.” Which correction fits subsections (a) and (f)?",
      opts: [
        { t: "It is paid from existing funds, if available", ok: true, why: "Subsection (f) points to existing funds, and (a) conditions the duty on appropriations.", at: [2, 7] },
        { t: "It receives $50,000,000 for each year", why: "That authorization is for section 5.", at: [8] },
        { t: "It exists only once a later Act authorizes it", why: "Section 4 creates the program now." },
        { t: "It is funded entirely by grantee matches", why: "Matching covers part of project costs, not the program.", at: [4] },
      ],
    },
    {
      id: "m12.g5", tier: 4, concept: "grants", p: "money-terms", hl: [4, 5],
      ask: "A $300,000 grant supports a project whose total cost is $500,000. Which result follows from subsections (c) and (d)?",
      opts: [
        { t: "Match met; administration may reach $15,000", ok: true, why: "The $200,000 non-Federal share exceeds 25 percent of $500,000. Five percent of the grant is $15,000.", at: [4, 5] },
        { t: "Match short; administration may reach $25,000", why: "The match is met, and $25,000 is 5 percent of total cost, not of the grant." },
        { t: "Match met; administration may reach $25,000", why: "The administrative cap is 5 percent of the grant.", at: [5] },
        { t: "Match short; administration may reach $15,000", why: "A $200,000 contribution clears the $125,000 required.", at: [4] },
      ],
    },
    {
      id: "m12.g6", tier: 4, concept: "grants", p: "tech-hub-grants", hl: [4, 5],
      ask: "A $2,000,000 effort uses a grant at the 80 percent Federal share cap. The consortium offers $300,000 in donated staff time and $200,000 from another Federal agency. Is the non-Federal share met?",
      opts: [
        { t: "No; only $300,000 counts, short of $400,000", ok: true, why: "The non-Federal share must be at least $400,000, and other Federal funds cannot count.", at: [4, 5] },
        { t: "Yes; the $500,000 together exceeds $400,000", why: "The $200,000 from another agency cannot count.", at: [5] },
        { t: "Yes; in-kind may cover the whole share", why: "It may, but $300,000 in-kind is less than the $400,000 needed." },
        { t: "No; in-kind contributions cannot count", why: "Subparagraph (A) lets in-kind contributions count.", at: [5] },
      ],
    },
    {
      id: "m12.g7", tier: 5, concept: "offsets", p: "money-fees", hl: [2, 3],
      ask: "Can the Director spend fee collections when no appropriations Act mentions them?",
      opts: [
        { t: "No; they are available only as appropriations provide", ok: true, why: "Subsection (b) limits availability to amounts provided in advance in appropriations Acts.", at: [3] },
        { t: "Yes; offsetting collections are spent automatically", why: "This provision makes them available only through appropriations Acts." },
        { t: "Yes, but only for administrative costs", why: "Subsection (b) has no such carve-out." },
        { t: "No; fees always go to the general fund", why: "Only collections above the appropriated amount go there.", at: [4] },
      ],
    },
    {
      id: "m12.g8", tier: 4, concept: "offsets", p: "money-fees", hl: [8],
      ask: "Appropriators provide $40,000,000 under section 9 in each of fiscal years 2027 and 2028. How much of the authorization is left for 2029 through 2031?",
      opts: [
        { t: "$20,000,000 in total", ok: true, why: "The $100,000,000 covers the whole period, and $80,000,000 has been used.", at: [8] },
        { t: "$60,000,000 for each year", why: "The period wording sets a single total." },
        { t: "$100,000,000 for each year", why: "That reads the period total as an annual amount." },
        { t: "Nothing; section 9 ended in 2028", why: "The period runs through fiscal year 2031." },
      ],
    },
    {
      id: "m12.g9", tier: 5, concept: "direct", p: "wireless-fund", hl: [6],
      ask: "A staff memo says NTIA may use 5 percent of the full $1,500,000,000 for administration. What does paragraph (b)(1) actually measure?",
      opts: [
        { t: "5 percent of amounts allocated in a given year", ok: true, why: "The base is the amount allocated under (c) in that fiscal year.", at: [6] },
        { t: "5 percent of the full appropriation, at any time", why: "The text ties the cap to each year’s allocations." },
        { t: "5 percent of the Inspector General transfer", why: "The IG transfer is a separate floor.", at: [7] },
        { t: "5 percent of the fiscal year 2022 amount only", why: "The cap applies to allocations in any given fiscal year.", at: [3] },
      ],
    },
    {
      id: "m12.g10", tier: 4, concept: "qualifiers", p: "money-terms", hl: [7, 8],
      ask: "Is the $50,000,000 in subsection (g) available for section 4 grants?",
      opts: [
        { t: "No; it is authorized only for section 5", ok: true, why: "Subsection (g) names section 5, and (f) authorizes nothing new for section 4.", at: [7, 8] },
        { t: "Yes; it is the only dollar figure here", why: "Being the only figure does not change its stated purpose." },
        { t: "Yes, once existing funds run out", why: "Subsection (f) has no fallback to (g)." },
        { t: "No; it is a fee ceiling under another Act", why: "It is an authorization of appropriations in this section." },
      ],
    },
  ],
}
