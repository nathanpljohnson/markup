import type { Module } from '../types'

export const pb: Module = {
  id: 'pb',
  num: 2,
  title: 'Referral and jurisdiction',
  blurb: 'Predict which committees get a bill in each chamber, read a referral, and know the rules for sponsors and cosponsors.',
  objectives: ["Read the House referral rule", "Map a topic to a House committee", "Read the Senate referral rule", "Read a referral entry", "Know the rules for sponsors and cosponsors", "Know what else shapes referral"],
  reads: [
    { t: 'Committee Jurisdiction and Referral in the House', by: 'CRS R46251', url: 'https://www.congress.gov/crs-product/R46251' },
    { t: 'Committee Jurisdiction and Referral in the Senate', by: 'CRS R46815', url: 'https://www.congress.gov/crs-product/R46815' },
    { t: 'Sponsorship and Cosponsorship of House Bills', by: 'CRS RS22477', url: 'https://www.congress.gov/crs-product/RS22477' },
    { t: 'Sponsorship and Cosponsorship of Senate Bills', by: 'CRS 98-279', url: 'https://www.congress.gov/crs-product/98-279' },
    { t: 'Rules of the House of Representatives, 119th Congress (Rules X and XII)', by: 'Clerk of the House', url: 'https://clerk.house.gov/legislative/house-rules.pdf' },
    { t: 'Standing Rules of the Senate (Rules XVII and XXV)', by: 'S. Doc. 113–18', url: 'https://www.govinfo.gov/content/pkg/CDOC-113sdoc18/pdf/CDOC-113sdoc18.pdf' },
  ],
  concepts: [
    {
      id: 'houseref',
      title: 'Read the House referral rule',
      p: 'hrule-xii-ref',
      look: 'Find who sends out the bill and how many committees can get it.',
      stops: [
        {
          at: [2, 2], t: 'The Speaker refers',
          says: 'In practice the Parliamentarian makes the day-to-day calls for the Speaker.',
        },
        {
          at: [3, 3], t: 'Everyone with a piece gets a look',
          says: 'Each committee considers the parts within its own subject.',
        },
        {
          at: [5, 5], t: 'One committee is primary',
          says: 'The exception, {extraordinary circumstances}, allows more than one.',
        },
        {
          at: [6, 6], t: 'Others join, now or later',
          says: '{in sequence} can mean at introduction or after the primary committee reports.',
        },
        {
          at: [7, 7], t: 'Splitting a bill',
          says: 'The rule allows it. It’s rare today.',
        },
        {
          at: [9, 9], t: 'A time limit',
          says: '{may} makes it optional in the rule. In practice, a sequential referral always gets one.',
        },
      ],
      check: 'pb.c1',
    },
    {
      id: 'housejuris',
      title: 'Map a topic to a House committee',
      p: 'hrule-x-juris',
      look: 'An AI bill lands on the Speaker’s desk. Which of these committees gets it?',
      stops: [
        {
          at: [2, 2], t: 'Subjects decide',
          says: 'A bill goes to the committees whose listed subjects it touches.',
        },
        {
          at: [5, 6], t: 'Energy and Commerce',
          says: 'Consumer protection and commerce in general.',
        },
        {
          at: [9, 9], t: 'Judiciary',
          says: 'Copyright and patents.',
        },
        {
          at: [12, 14], t: 'Science, Space, and Technology',
          says: 'NIST, NSF, and research.',
          more: 'The subjects are broad, so one bill can reach several committees, each for its own provisions.',
        },
      ],
      check: 'pb.c2',
    },
    {
      id: 'senateref',
      title: 'Read the Senate referral rule',
      p: 'srule-xvii',
      look: 'The Senate usually picks one committee. Find the word that decides which.',
      stops: [
        {
          at: [2, 2], t: 'The subject that {predominates}',
          says: 'Usually the one the bill covers at greatest length. A bill with revenue provisions goes to Finance.',
          change: '“Each committee with jurisdiction” would work like the House, with several committees on one bill.',
        },
        {
          at: [4, 4], t: 'Two committees: the rare way',
          says: 'Both leaders have to move it together. CRS found no such motion has ever been made. When it happens, it’s normally by unanimous consent.',
        },
        {
          at: [7, 10], t: 'What Commerce covers',
          says: 'Consumer products, technology research, and standards. Many AI bills land here.',
        },
      ],
      check: 'pb.c3',
    },
    {
      id: 'record',
      title: 'Read a referral entry',
      p: 'ref-record',
      look: 'Read each entry for the committee, and for the words that connect a second one.',
      stops: [
        {
          at: [2, 2], t: 'Two House committees',
          says: 'Energy and Commerce comes first, so it’s primary. {in addition to} brings in Science for its own provisions.',
        },
        {
          at: [3, 3], t: 'One is enough',
          says: 'A Defense program goes to Armed Services alone.',
        },
        {
          at: [5, 5], t: 'How agencies use AI',
          says: 'In the Senate, that’s Homeland Security and Governmental Affairs.',
        },
        {
          at: [6, 6], t: 'A tax credit goes to Finance',
          says: 'The bill is about AI safety, but it amends the tax code, and that decides it.',
        },
      ],
      check: 'pb.c4',
    },
    {
      id: 'sponsors',
      title: 'Know the rules for sponsors and cosponsors',
      p: 'hrule-xii-spons',
      look: 'One sponsor, any number of cosponsors. Find how names get on and off.',
      stops: [
        {
          at: [1, 1], t: 'Adding a name',
          says: 'It can happen until the last committee reports the bill or is discharged.',
        },
        {
          at: [2, 2], t: 'Taking a name off',
          says: 'The cosponsor asks on the floor, or the sponsor gets unanimous consent. The sponsor’s own name can’t come off.',
        },
        {
          at: [4, 4], t: 'The House wants a reason',
          says: 'Every House bill needs a statement of which constitutional power it uses.',
          more: 'Cosponsoring signals support. It isn’t a vote. The Senate does it differently: cosponsors are added by unanimous consent, and a bill can’t be withdrawn once it’s handed to the clerk.',
        },
      ],
      check: 'pb.c5',
    },
    {
      id: 'beyond',
      title: 'Know what else shapes referral',
      p: 'srule-xiv',
      look: 'A Senate bill can skip committee entirely. Find the line that lets it.',
      stops: [
        {
          at: [2, 2], t: 'Three readings',
          says: 'Every bill needs them before it can pass.',
        },
        {
          at: [3, 3], t: 'Two readings, then a committee',
          says: 'Referral comes after the second.',
        },
        {
          at: [4, 4], t: 'Object, and it goes on the calendar',
          says: 'A Senator objects {to further proceeding}, and the bill waits for the floor instead of going to a committee.',
          more: 'Referral isn’t only a matter of rules. Past referrals set precedents, and some committees sign memoranda of understanding about shared subjects, though neither can override House Rule X. And select committees with no legislative jurisdiction, like the House China committee, can’t report bills.',
        },
      ],
      check: 'pb.c6',
    },
  ],
  drill: ["pb.d1", "pb.d2", "pb.d3", "pb.d4", "pb.d5", "pb.d6", "pb.d7", "pb.d8", "pb.d9", "pb.d10", "pb.d11", "pb.d12", "pb.d13", "pb.d14", "pb.d15", "pb.d16", "pb.d17", "pb.d18"],
  gauntlet: ["pb.g1", "pb.g2", "pb.g3", "pb.g4", "pb.g5", "pb.g6", "pb.g7", "pb.g8", "pb.g9", "pb.g10"],
  questions: [
    {
      id: "pb.c1", tier: 3, concept: "houseref", p: "hrule-xii-ref", hl: [5],
      ask: "When the Speaker refers a bill to several committees, what must the Speaker do?",
      opts: [
        { t: "Name a primary committee", ok: true, why: "Clause 2(c)(1), barring extraordinary circumstances.", at: [5] },
        { t: "Split the bill into parts", why: "That is optional under clause 2(c)(3).", at: [7] },
        { t: "Create an ad hoc committee", why: "That is optional.", at: [8] },
        { t: "Get the House’s approval first", why: "Only an ad hoc committee needs that.", at: [8] },
      ],
    },
    {
      id: "pb.c2", tier: 3, concept: "housejuris", p: "hrule-x-juris", hl: [12],
      ask: "A bill rewrites NIST’s AI standards work. Which House committee is likely primary?",
      opts: [
        { t: "Science, Space, and Technology", ok: true, why: "NIST is listed under Science.", at: [12] },
        { t: "Judiciary", why: "Judiciary has IP, not NIST.", at: [9] },
        { t: "Energy and Commerce", why: "NIST is a Science subject." },
        { t: "Select Committee on the CCP", why: "It has no legislative jurisdiction." },
      ],
    },
    {
      id: "pb.c3", tier: 3, concept: "senateref", p: "srule-xvii", hl: [2],
      ask: "A Senate bill is mostly about consumer AI products but has one short tax provision. Where is it likely referred?",
      opts: [
        { t: "Finance", ok: true, why: "Revenue provisions send a bill to Finance, per CRS R46815." },
        { t: "Commerce", why: "Revenue provisions change the result." },
        { t: "Both, automatically", why: "Senate multiple referral needs consent or a leaders’ motion." },
        { t: "Judiciary", why: "Neither part is Judiciary’s." },
      ],
    },
    {
      id: "pb.c4", tier: 3, concept: "record", p: "ref-record", hl: [2],
      ask: "Which committee is primary for H.R. 2100?",
      opts: [
        { t: "Energy and Commerce", ok: true, why: "Named first; Science is in addition.", at: [2] },
        { t: "Science, Space, and Technology", why: "Science is the additional committee.", at: [2] },
        { t: "Both equally", why: "One is primary." },
        { t: "The Rules Committee", why: "Rules does not get introduced bills like this." },
      ],
    },
    {
      id: "pb.c5", tier: 3, concept: "sponsors", p: "hrule-xii-spons", hl: [1],
      ask: "The last committee reported H.R. 2100 yesterday. Can a Member still be added as a cosponsor?",
      opts: [
        { t: "No", ok: true, why: "Additions stop when the last committee reports.", at: [1] },
        { t: "Yes, until floor passage", why: "The cutoff is the last committee’s report.", at: [1] },
        { t: "Yes, by unanimous consent", why: "That is the Senate practice." },
        { t: "Only original cosponsors", why: "Originals were added at introduction." },
      ],
    },
    {
      id: "pb.c6", tier: 3, concept: "beyond",
      ask: "Two House committees sign a memorandum on AI jurisdiction. Can it override Rule X?",
      opts: [
        { t: "No", ok: true, why: "Memoranda explain shared understandings; Rule X controls." },
        { t: "Yes, once printed in the Record", why: "Printing does not change Rule X." },
        { t: "Yes, with the Speaker’s signature", why: "Rule X still controls." },
        { t: "Only for one Congress", why: "It cannot override Rule X at all." },
      ],
    },
    {
      id: "pb.d1", tier: 2, concept: "houseref", p: "hrule-xii-ref", hl: [2],
      ask: "Who refers House bills under Rule XII?",
      opts: [
        { t: "The Speaker", ok: true, why: "Clause 2(a); the Parliamentarian advises day to day.", at: [2] },
        { t: "The Majority Leader", why: "The rule names the Speaker." },
        { t: "The Clerk", why: "The Clerk receives bills." },
        { t: "The Rules Committee", why: "The rule names the Speaker." },
      ],
    },
    {
      id: "pb.d2", tier: 3, concept: "houseref", p: "hrule-xii-ref", hl: [6],
      ask: "When can an additional committee get a bill?",
      opts: [
        { t: "Initially or in sequence", ok: true, why: "Initially or in sequence.", at: [6] },
        { t: "Only after floor passage", why: "Referral comes before the floor." },
        { t: "Only at introduction", why: "Sequential referral comes later.", at: [6] },
        { t: "Only if the primary committee declines", why: "No such condition." },
      ],
    },
    {
      id: "pb.d3", tier: 3, concept: "houseref", p: "hrule-xii-ref", hl: [3],
      ask: "May an additional committee amend the whole bill?",
      opts: [
        { t: "Only its own provisions", ok: true, why: "Each considers provisions within its jurisdiction.", at: [3] },
        { t: "Yes, the whole bill", why: "The rule ties review to jurisdiction." },
        { t: "No; it can only hold hearings", why: "It may consider and report." },
        { t: "Only the title", why: "Jurisdiction, not the title, sets the limit." },
      ],
    },
    {
      id: "pb.d4", tier: 3, concept: "housejuris", p: "hrule-x-juris", hl: [9],
      ask: "A House AI bill deals with copyright and training data. Where does it likely go?",
      opts: [
        { t: "Judiciary", ok: true, why: "Copyrights are listed under Judiciary.", at: [9] },
        { t: "Energy and Commerce", why: "Copyright is Judiciary’s.", at: [5] },
        { t: "Science", why: "Science has research, not copyright.", at: [14] },
        { t: "Financial Services", why: "Not a financial subject." },
      ],
    },
    {
      id: "pb.d5", tier: 3, concept: "housejuris", p: "hrule-x-juris", hl: [5],
      ask: "A House bill lets the FTC fine deceptive AI chatbots. Which committee is likely primary?",
      opts: [
        { t: "E&C", ok: true, why: "Consumer protection is E&C’s.", at: [5] },
        { t: "Judiciary", why: "Consumer protection is E&C’s." },
        { t: "Science", why: "Not a research subject.", at: [14] },
        { t: "Armed Services", why: "Not a defense subject." },
      ],
    },
    {
      id: "pb.d6", tier: 3, concept: "housejuris", p: "hrule-x-juris", hl: [13, 14],
      ask: "A bill authorizes NSF research grants on AI safety. Which committee handles it?",
      opts: [
        { t: "Science", ok: true, why: "NSF and scientific research are Science’s.", at: [13, 14] },
        { t: "Appropriations", why: "Appropriations funds; Science authorizes." },
        { t: "Energy and Commerce", why: "NSF is Science’s." },
        { t: "Education and Workforce", why: "NSF is Science’s." },
      ],
    },
    {
      id: "pb.d7", tier: 3, concept: "senateref", p: "srule-xvii", hl: [2],
      ask: "Who decides a Senate jurisdiction dispute over a bill?",
      opts: [
        { t: "The presiding officer", ok: true, why: "Without debate, subject to appeal.", at: [2] },
        { t: "The Majority Leader", why: "Rule XVII names the presiding officer." },
        { t: "The committees, by vote", why: "Committees do not decide it." },
        { t: "The Parliamentarian, finally", why: "The Parliamentarian advises; the chair rules." },
      ],
    },
    {
      id: "pb.d8", tier: 3, concept: "senateref", p: "srule-xvii", hl: [4],
      ask: "Under Rule XVII, who can move to refer a bill to two committees?",
      opts: [
        { t: "Both leaders, together", ok: true, why: "Majority and minority leaders or designees.", at: [4] },
        { t: "Any Senator", why: "The motion needs both leaders." },
        { t: "The bill’s sponsor", why: "The motion needs both leaders." },
        { t: "The presiding officer", why: "The chair rules; it does not move." },
      ],
    },
    {
      id: "pb.d9", tier: 3, concept: "senateref", p: "srule-xvii", hl: [8, 9, 10],
      ask: "Which Senate committee gets a bill on AI standards and measurement?",
      opts: [
        { t: "Commerce", ok: true, why: "Standards and measurement are listed for Commerce.", at: [10] },
        { t: "Judiciary", why: "Not a Judiciary subject." },
        { t: "Banking", why: "Not a banking subject." },
        { t: "HELP", why: "Not a HELP subject." },
      ],
    },
    {
      id: "pb.d10", tier: 2, concept: "record", p: "ref-record", hl: [3],
      ask: "How many committees received H.R. 2102?",
      opts: [
        { t: "One", ok: true, why: "Only Armed Services.", at: [3] },
        { t: "Two", why: "No additional committee is named." },
        { t: "Three", why: "Only one is named." },
        { t: "None", why: "It went to Armed Services.", at: [3] },
      ],
    },
    {
      id: "pb.d11", tier: 3, concept: "record", p: "ref-record", hl: [2],
      ask: "How long does Science have on H.R. 2100?",
      opts: [
        { t: "A period set later", ok: true, why: "For a period to be subsequently determined by the Speaker.", at: [2] },
        { t: "30 legislative days", why: "That is the discharge waiting period." },
        { t: "Unlimited time", why: "The Speaker sets a period." },
        { t: "Until the next session starts", why: "The Speaker sets the period." },
      ],
    },
    {
      id: "pb.d12", tier: 3, concept: "record", p: "ref-record", hl: [5],
      ask: "Why does S. 880 go to Homeland Security and Governmental Affairs?",
      opts: [
        { t: "It governs agencies", ok: true, why: "Government operations are HSGAC’s.", at: [5] },
        { t: "It regulates companies", why: "It covers Federal agencies." },
        { t: "It concerns tax", why: "No tax provision." },
        { t: "It concerns copyright", why: "That would be Judiciary." },
      ],
    },
    {
      id: "pb.d13", tier: 2, concept: "sponsors",
      ask: "How many sponsors can a bill have?",
      opts: [
        { t: "One", ok: true, why: "The first name listed; the rest are cosponsors." },
        { t: "As many as sign on", why: "Those are cosponsors." },
        { t: "Two, one per party", why: "No such rule." },
        { t: "None until reported", why: "The sponsor introduces it." },
      ],
    },
    {
      id: "pb.d14", tier: 3, concept: "sponsors", p: "hrule-xii-spons", hl: [4],
      ask: "What must accompany a House bill at introduction?",
      opts: [
        { t: "An authority statement", ok: true, why: "Clause 7(c)(1).", at: [4] },
        { t: "A CBO cost estimate attached", why: "Not required at introduction." },
        { t: "At least ten cosponsors", why: "No minimum." },
        { t: "A committee report filed", why: "Reports come later." },
      ],
    },
    {
      id: "pb.d15", tier: 3, concept: "sponsors", p: "hrule-xii-spons", hl: [2],
      ask: "A cosponsor changes their mind. How can their name come off a House bill?",
      opts: [
        { t: "By their own floor demand", ok: true, why: "Or by the sponsor’s unanimous-consent request.", at: [2] },
        { t: "By a note to the Clerk", why: "The rule requires a floor demand or consent." },
        { t: "By the committee chair", why: "The chair has no role." },
        { t: "It can never come off", why: "Clause 7(b)(2) allows removal." },
      ],
    },
    {
      id: "pb.d16", tier: 3, concept: "sponsors",
      ask: "How is a Senator added as a cosponsor after introduction?",
      opts: [
        { t: "By unanimous consent", ok: true, why: "Per CRS 98-279." },
        { t: "By signing the bill", why: "Cosponsors are added by consent." },
        { t: "By the sponsor alone, in writing", why: "That is the House practice." },
        { t: "By a vote", why: "No vote is held." },
      ],
    },
    {
      id: "pb.d17", tier: 4, concept: "beyond",
      ask: "A Senator objects to a bill’s second reading. What happens?",
      opts: [
        { t: "It goes on the calendar", ok: true, why: "Rule XIV places it directly on the calendar." },
        { t: "It dies", why: "It is placed on the calendar." },
        { t: "It goes to two committees", why: "It skips committee." },
        { t: "It goes to the House", why: "It stays in the Senate." },
      ],
    },
    {
      id: "pb.d18", tier: 4, concept: "beyond",
      ask: "Can the House Select Committee on the CCP report an AI export control bill?",
      opts: [
        { t: "No", ok: true, why: "It has no legislative jurisdiction." },
        { t: "Yes, on China bills", why: "Subject matter gives it no jurisdiction." },
        { t: "Yes, with Foreign Affairs", why: "It still cannot report bills." },
        { t: "With the Speaker’s consent", why: "Consent does not create jurisdiction." },
      ],
    },
    {
      id: "pb.g1", tier: 5, concept: "houseref", p: "hrule-xii-ref", hl: [6, 9],
      ask: "Energy and Commerce reports H.R. 2100. Is the committee stage finished?",
      opts: [
        { t: "Not until Science reports or is discharged", ok: true, why: "Science holds the bill in addition until it reports or its time limit discharges it.", at: [6, 9] },
        { t: "Yes; only the primary committee matters", why: "The additional referral still applies." },
        { t: "Yes, after a 24-hour wait", why: "No such rule." },
        { t: "No; Science must pass it", why: "Committees report; they don’t pass bills." },
      ],
    },
    {
      id: "pb.g2", tier: 5, concept: "senateref", p: "srule-xvii", hl: [2, 4],
      ask: "A Senate AI bill splits between agency use and consumer products. What is the likely path?",
      opts: [
        { t: "One committee, absent consent", ok: true, why: "Predominance picks one; joint referral is rare.", at: [2, 4] },
        { t: "Both committees, automatically, always", why: "The Senate does not do this automatically." },
        { t: "The presiding officer splits it", why: "The chair picks one committee." },
        { t: "It skips committee", why: "Only on an objection under Rule XIV." },
      ],
    },
    {
      id: "pb.g3", tier: 5, concept: "housejuris", p: "hrule-x-juris", hl: [5, 9, 12],
      ask: "An AI bill covers FTC enforcement, NIST standards, and copyright. Which House committees likely get it?",
      opts: [
        { t: "E&C, Science, and Judiciary", ok: true, why: "Each covers one part.", at: [5, 9, 12] },
        { t: "Only Energy and Commerce", why: "Other parts belong elsewhere." },
        { t: "Rules, Oversight, Judiciary", why: "Rules and Oversight have no part." },
        { t: "Only Science", why: "Other parts belong elsewhere." },
      ],
    },
    {
      id: "pb.g4", tier: 5, concept: "sponsors", p: "hrule-xii-spons", hl: [1, 2],
      ask: "A press release says “the bill now has 200 cosponsors, so it must get a vote.” What is wrong?",
      opts: [
        { t: "Cosponsors force nothing", ok: true, why: "Only a discharge petition can force action over leaders’ objection." },
        { t: "Cosponsors cannot exceed 100", why: "There is no limit." },
        { t: "Only the Senate has cosponsors", why: "Both chambers do." },
        { t: "Nothing; 200 forces a vote", why: "No such rule." },
      ],
    },
    {
      id: "pb.g5", tier: 4, concept: "record", p: "ref-record", hl: [2, 3],
      ask: "Which House bill has a single referral?",
      opts: [
        { t: "H.R. 2102", ok: true, why: "Only Armed Services.", at: [3] },
        { t: "H.R. 2100", why: "Two committees.", at: [2] },
        { t: "Both", why: "H.R. 2100 has two." },
        { t: "Neither", why: "H.R. 2102 has one." },
      ],
    },
    {
      id: "pb.g6", tier: 5, concept: "beyond",
      ask: "A new AI subject fits no committee clearly. What does the Parliamentarian likely weigh?",
      opts: [
        { t: "Rule X and precedent", ok: true, why: "CRS R46251 lists these factors." },
        { t: "The sponsor’s preference", why: "Preference does not decide referral." },
        { t: "Which chair asks first for it", why: "Not a factor." },
        { t: "Cosponsor counts", why: "Not a factor." },
      ],
    },
    {
      id: "pb.g7", tier: 5, concept: "houseref", p: "hrule-xii-ref", hl: [5],
      ask: "Can the Speaker treat two committees as primary?",
      opts: [
        { t: "In extraordinary cases", ok: true, why: "The exception in clause 2(c)(1).", at: [5] },
        { t: "Yes, whenever a chair asks", why: "Only in extraordinary circumstances." },
        { t: "Never", why: "The exception allows it." },
        { t: "Only with House approval", why: "That is for ad hoc committees.", at: [8] },
      ],
    },
    {
      id: "pb.g8", tier: 5, concept: "sponsors",
      ask: "A Senator wants to stop their own bill after handing it to the clerk. What can they do?",
      opts: [
        { t: "Seek consent to postpone it", ok: true, why: "It cannot be withdrawn, per CRS 98-279." },
        { t: "Withdraw it from the clerk’s desk", why: "It is Senate property once handed in." },
        { t: "Remove their name as sponsor", why: "That does not stop the bill." },
        { t: "Refer it to the House", why: "Not an option." },
      ],
    },
    {
      id: "pb.g9", tier: 4, concept: "housejuris", p: "hrule-x-juris", hl: [2],
      ask: "What decides which House committees get a bill?",
      opts: [
        { t: "The subjects in its provisions", ok: true, why: "Matters go to the committees whose subjects they touch.", at: [2] },
        { t: "The sponsor’s committee seat", why: "Not the test." },
        { t: "The bill’s title", why: "Provisions, not titles." },
        { t: "The bill’s length", why: "Length matters in the Senate’s predominance test, not here." },
      ],
    },
    {
      id: "pb.g10", tier: 5, concept: "senateref", p: "srule-xvii", hl: [9],
      ask: "A Senate bill authorizes Federal AI research. Which committee likely gets it?",
      opts: [
        { t: "Commerce", ok: true, why: "Technology R&D and policy are listed for Commerce.", at: [9] },
        { t: "Appropriations", why: "Appropriations funds; Commerce authorizes." },
        { t: "Judiciary", why: "Not Judiciary’s." },
        { t: "Finance", why: "No revenue provision." },
      ],
    },
  ],
}
