import type { Module } from '../types'

export const m4: Module = {
  id: "m4",
  num: 4,
  title: "Actors, agencies, and how they relate",
  blurb: "Trace a duty from its defined official to the agency that performs it, the offices that participate, and the committees that receive the result.",
  objectives: ["Read the local definition", "Find the actor and the instrument", "Separate notice from consultation", "Distinguish joint action and consent", "Read the named recipients", "Locate the institution and branch"],
  concepts: [
    {
      id: 'scope',
      title: 'Read the local definition',
      p: 'actor-map',
      look: 'Before you say who “the Secretary” is, find the line that defines it.',
      stops: [
        {
          at: [1, 1], t: '“Secretary” means Commerce here',
          says: 'Another bill, or another section, could give the same title to someone else.',
        },
        {
          at: [2, 2], t: '“Secretary concerned” changes',
          says: 'For defense data it’s the Secretary of Defense. For everything else it’s the Commerce Secretary.',
        },
        {
          at: [11, 12], t: 'A definition with a short reach',
          says: '{Administrator} means the Archivist only {For purposes of subsection (k)}. Anywhere else, the word isn’t defined.',
        },
      ],
      check: 'm4.c1',
    },
    {
      id: 'chain',
      title: 'Find the actor and the instrument',
      p: 'actor-map',
      look: 'Find who holds the duty, then who does the work.',
      stops: [
        {
          at: [3, 3], t: '“Acting through”: NIST does the work',
          says: 'The duty stays with the Secretary. The NIST Director carries it out. Watch for “on behalf of” too: it tells you whose authority or interests someone is acting for.',
        },
        {
          at: [4, 4], t: 'Many heads, many duties',
          says: 'Each agency head prepares a catalogue of that agency’s own records. No single official does it for everyone.',
        },
      ],
      check: 'm4.c2',
    },
    {
      id: 'input',
      title: 'Separate notice from consultation',
      p: 'actor-map',
      look: 'Three lines bring in another office. Ask how much say each one gives it.',
      stops: [
        {
          at: [5, 5], t: 'Notice: OMB is told',
          says: 'OMB must hear about it before the evaluation begins. Its opinion isn’t asked for.',
        },
        {
          at: [6, 6], t: 'Consultation: OMB is asked',
          says: 'The Secretary has to seek OMB’s input. The Secretary still decides.',
          change: '“With the concurrence of” would let OMB say no.',
        },
        {
          at: [7, 7], t: 'Coordination: work lined up',
          says: 'The Secretary and the Archivist align related work. Look for any extra steps the sentence adds.',
        },
      ],
      check: 'm4.c3',
    },
    {
      id: 'control',
      title: 'Distinguish joint action and consent',
      p: 'actor-map',
      look: 'Now the other office has real power. Work out how much.',
      stops: [
        {
          at: [8, 8], t: '“Jointly”: both must act',
          says: 'The Secretary and OMB issue the schedule together.',
        },
        {
          at: [9, 9], t: '“Concurrence”: OMB must agree',
          says: 'The Secretary may extend a deadline only if OMB consents.',
        },
        {
          at: [10, 10], t: '“Approval”: the Archivist must agree',
          says: 'The Archivist can block the transfer but has no duty to carry one out. A power to approve isn’t a duty to act.',
        },
      ],
      check: 'm4.c4',
    },
    {
      id: 'recipients',
      title: 'Read the named recipients',
      p: 'chips-nist-report',
      look: 'Count the committees that get this report.',
      stops: [
        {
          at: [2, 2], t: 'Four committees, named outright',
          says: 'House Science and House Appropriations, then Senate Commerce and Senate Appropriations. No definition to look up.',
          change: 'If it said “the appropriate congressional committees”, you’d have to find that definition before you could name anyone.',
        },
        {
          at: [3, 4], t: 'What the report must cover',
          says: '{at a minimum} makes these two items a floor. The Director can add more.',
        },
      ],
      check: 'm4.c5',
    },
    {
      id: 'offices',
      title: 'Locate the institution and branch',
      p: 'tid-sec4',
      look: 'A title points to an office. Work out what kind of office it is.',
      stops: [
        {
          at: [2, 2], t: 'These reach the whole Act',
          says: '{In this Act:} fixes the meaning of each term everywhere in the law.',
        },
        {
          at: [3, 3], t: '“Commission” means the FTC',
          says: 'The Federal Trade Commission is an independent commission, not part of a cabinet department. Other offices you’ll meet: the Comptroller General heads GAO, and an inspector general works inside an agency. NIST is part of Commerce, and its Center for AI Standards and Innovation (CAISI) develops standards and evaluation guidance.',
          change: 'In a different bill, “Commission” could mean the FCC or the SEC. The definition is the only way to know.',
        },
      ],
      check: 'm4.c6',
    },
  ],
  drill: ["m4.d1", "m4.d2", "m4.d3", "m4.d4", "m4.d5", "m4.d6", "m4.d7", "m4.d8", "m4.d9", "m4.d10", "m4.d11", "m4.d12", "m4.d13", "m4.d14", "m4.d15", "m4.d16", "m4.d17", "m4.d18"],
  gauntlet: ["m4.g1", "m4.g2", "m4.g3", "m4.g4", "m4.g5", "m4.g6", "m4.g7", "m4.g8", "m4.g9", "m4.g10"],
  questions: [
    {
      id: "m4.c1", tier: 3, concept: "scope", p: "actor-map", hl: [1, 2],
      ask: "Who decides on the disclosure of the civilian dataset?",
      opts: [
        { t: "The Secretary of Commerce", ok: true, why: "The second definition assigns nondefense datasets to Commerce.", at: [1, 2] },
        { t: "The Secretary of Defense", why: "The defense assignment requires a defense dataset.", at: [2] },
        { t: "The Archivist of the United States", why: "The Archivist is defined as Administrator only for subsection (k).", at: [12] },
        { t: "The NIST Director", why: "Acting through NIST in the inventory clause does not define Secretary concerned.", at: [3] },
      ],
    },
    {
      id: "m4.c2", tier: 3, concept: "chain", p: "actor-map", hl: [3],
      ask: "Who has the inventory duty and who carries it out?",
      opts: [
        { t: "Commerce Secretary through the NIST Director", ok: true, why: "Commerce is the subject of shall and NIST the specified instrument.", at: [3] },
        { t: "NIST Director through the Commerce Secretary", why: "This reverses the grammatical roles." },
        { t: "Commerce Secretary in consultation with NIST", why: "The provision requires action through NIST rather than consultation." },
        { t: "Commerce and NIST as joint statutory principals", why: "The clause sets a channel of action without naming co-principals." },
      ],
    },
    {
      id: "m4.c3", tier: 3, concept: "input", p: "actor-map", hl: [5, 6],
      ask: "Which action requires asking OMB for input?",
      opts: [
        { t: "Issuing the guidance", ok: true, why: "The guidance clause expressly calls for consultation.", at: [6] },
        { t: "Starting the evaluation", why: "The evaluation provision calls only for notice to OMB.", at: [5] },
        { t: "Both actions", why: "Only the guidance clause uses consultation." },
        { t: "Neither action", why: "Consultation is expressly required for guidance." },
      ],
    },
    {
      id: "m4.c4", tier: 3, concept: "control", p: "actor-map", hl: [8, 9],
      ask: "Which action gives OMB a consent role without making it the lead actor?",
      opts: [
        { t: "Extending the deadline", ok: true, why: "The Secretary acts with OMB concurrence.", at: [9] },
        { t: "Issuing the schedule", why: "The schedule names OMB and the Secretary as joint actors.", at: [8] },
        { t: "Both actions", why: "They use different structures for participation." },
        { t: "Neither action", why: "Concurrence requires assent." },
      ],
    },
    {
      id: "m4.c5", tier: 3, concept: "recipients", p: "chips-nist-report", hl: [2],
      ask: "Which pair of House committees must receive the report?",
      opts: [
        { t: "Science, Space, and Technology and Appropriations", ok: true, why: "Both House names appear before the Senate recipients.", at: [2] },
        { t: "Energy and Commerce and Appropriations", why: "Energy and Commerce is absent from the recipient list." },
        { t: "Science, Space, and Technology and Budget", why: "The fiscal committee named is Appropriations." },
        { t: "Science, Space, and Technology and Oversight", why: "The second House recipient is Appropriations." },
      ],
    },
    {
      id: "m4.c6", tier: 3, concept: "offices", p: "commission-pair",
      ask: "Which pair identifies the Commission for this Act and the provision directing it to enforce the section?",
      opts: [
        { t: "Section 4(1) identifies the FTC, and section 3(b)(2)(A) directs enforcement.", ok: true, why: "The first provision supplies the defined actor. The second assigns the actor its duty.", at: [3, 7] },
        { t: "Section 3(b)(2)(A) identifies the FTC, and section 4(1) directs enforcement.", why: "This reverses the roles of the definition and the operative clause." },
        { t: "Section 4(1) identifies the FTC, and section 3(b)(2)(A) directs covered platforms to enforce.", why: "The Commission, rather than a covered platform, is the subject of the enforcement clause." },
        { t: "Section 3(b)(2)(A) both defines the Commission and directs enforcement.", why: "It directs the Commission to enforce, while the definition comes from section 4(1)." },
      ],
    },
    {
      id: "m4.d1", tier: 3, concept: "scope", p: "actor-map", hl: [1, 11, 12],
      ask: "Who must review complaints under subsection (k)?",
      opts: [
        { t: "The Archivist", ok: true, why: "The local definition supplies the actor for (k).", at: [11, 12] },
        { t: "The Commerce Secretary", why: "Secretary is a different defined term.", at: [1] },
        { t: "The NIST Director", why: "The inventory clause assigns NIST a different role." },
        { t: "The Secretary concerned", why: "The complaint clause uses Administrator, regardless of dataset.", at: [2] },
      ],
    },
    {
      id: "m4.d2", tier: 3, concept: "chain", p: "ndaa-data-council", hl: [2],
      ask: "Which statement correctly traces the actor, the represented official, and the scope of “component”?",
      opts: [
        { t: "The Chief Digital Officer acts for the Defense Secretary, using the definition in FY2023 NDAA § 1513.", ok: true, why: "Subsection (a) assigns access to the Officer on the Secretary’s behalf and expressly borrows the earlier definition.", at: [2] },
        { t: "The Defense Secretary acts for the Chief Digital Officer, using the definition in FY2023 NDAA § 1513.", why: "The definition is right, but the relationship between the two actors is reversed." },
        { t: "The Chief Digital Officer acts for the Defense Secretary, using the definition in the council amendment.", why: "The later amendment establishes a council. The component definition comes from the external reference in (a).", at: [5] },
        { t: "The council acts for the Defense Secretary, using the definition in FY2023 NDAA § 1513.", why: "The borrowed definition is right, but the access provision names the Officer rather than the council." },
      ],
    },
    {
      id: "m4.d3", tier: 3, concept: "input", p: "initiative-task-force", hl: [4],
      ask: "Which reading best matches the task-force establishment clause?",
      opts: [
        { t: "NSF’s Director establishes it in coordination with OSTP", ok: true, why: "The sentence names the lead and specifies coordination.", at: [4] },
        { t: "OSTP establishes it in coordination with NSF", why: "This reverses subject and coordinating office." },
        { t: "NSF establishes it with OSTP concurrence", why: "Coordination is the stated relationship." },
        { t: "NSF and OSTP must jointly establish it as co-leads", why: "The Director alone is the subject of shall establish." },
      ],
    },
    {
      id: "m4.d4", tier: 4, concept: "control", p: "actor-map", hl: [8, 9, 10],
      ask: "OMB concurs in an extension and the Archivist refuses approval of a record transfer. What can proceed on these facts?",
      opts: [
        { t: "The extension only", ok: true, why: "The relevant assent exists for the extension but not the transfer.", at: [9] },
        { t: "The transfer only", why: "The transfer depends on the withheld approval.", at: [10] },
        { t: "Both actions", why: "OMB’s assent does not stand in for the Archivist’s approval." },
        { t: "Neither action", why: "The extension’s specified concurrence has been given." },
      ],
    },
    {
      id: "m4.d5", tier: 3, concept: "recipients", p: "chips-nist-report", hl: [2],
      ask: "Which recipient appears for both chambers?",
      opts: [
        { t: "The Committee on Appropriations", ok: true, why: "Each chamber’s Appropriations Committee is named.", at: [2] },
        { t: "The Committee on Commerce, Science, and Transportation", why: "Only its Senate committee is listed under that name." },
        { t: "The Committee on Science, Space, and Technology", why: "Only its House committee is listed under that name." },
        { t: "The Committee on the Budget", why: "Neither chamber’s budget committee is listed." },
      ],
    },
    {
      id: "m4.d6", tier: 3, concept: "offices", p: "actor-oversight", hl: [1, 2],
      ask: "Which body carries out the review assigned to the Comptroller General?",
      opts: [
        { t: "GAO", ok: true, why: "The Comptroller General heads GAO.", at: [1] },
        { t: "Treasury", why: "The title refers to the head of GAO." },
        { t: "Commerce’s inspector general", why: "The inspector general has the separate audit assignment.", at: [1] },
        { t: "CBO", why: "The paragraph gives the cost estimate to CBO.", at: [2] },
      ],
    },
    {
      id: "m4.d7", tier: 4, concept: "scope", p: "actor-map", hl: [2, 4],
      ask: "Who authorizes a defense dataset disclosure and who prepares the agency catalogue?",
      opts: [
        { t: "Defense Secretary and each federal agency head", ok: true, why: "The first depends on dataset type. The catalogue duty is distributed across agency heads.", at: [2, 4] },
        { t: "Commerce Secretary and NIST Director", why: "The first misses the defense assignment and the second confuses inventory with catalogue." },
        { t: "Defense Secretary and the Archivist", why: "The Archivist’s role concerns the transfer and complaints clauses." },
        { t: "Every agency head and the Commerce Secretary", why: "This swaps the single decision and distributed duty." },
      ],
    },
    {
      id: "m4.d8", tier: 4, concept: "chain", p: "actor-map", hl: [3, 4],
      ask: "Can the NIST Director’s inventory automatically discharge every agency head’s catalogue duty?",
      opts: [
        { t: "No; inventory and catalogues have separate named actors", ok: true, why: "One provision uses NIST as Commerce’s instrument. The other imposes a duty on each agency head.", at: [3, 4] },
        { t: "Yes; acting through passes all related duties to NIST", why: "The phrase is attached to the inventory duty only." },
        { t: "Yes, if Commerce approves the work", why: "Approval does not alter the separate agency-head duty." },
        { t: "No; the catalogue is the Archivist’s sole task", why: "The catalogue sentence names each federal agency head." },
      ],
    },
    {
      id: "m4.d9", tier: 4, concept: "input", p: "actor-map", hl: [5, 6, 7],
      ask: "OMB received a copy of proposed guidance but was never asked for input. Which obligation still needs attention?",
      opts: [
        { t: "Consultation before guidance", ok: true, why: "Giving notice alone does not solicit input.", at: [6] },
        { t: "Approval of the evaluation", why: "Starting the evaluation requires notice to OMB and no approval.", at: [5] },
        { t: "Joint signature on the release list", why: "The release list uses coordination with the Archivist.", at: [7] },
        { t: "Concurrence before reviewing complaints", why: "The complaint obligation has no OMB role.", at: [11] },
      ],
    },
    {
      id: "m4.d10", tier: 4, concept: "control", p: "actor-map", hl: [5, 8, 9],
      ask: "Can the Secretary and OMB satisfy the schedule duty by having OMB merely concur in a schedule issued by the Secretary?",
      opts: [
        { t: "The text calls for the two to issue it jointly", ok: true, why: "Schedule issuance is assigned jointly. Concurrence is the extension rule.", at: [8] },
        { t: "Yes, because concurrence substitutes for joint issuance", why: "The statute uses different relationships for the two actions.", at: [9] },
        { t: "Yes, after notifying the Archivist", why: "The Archivist has no named schedule role." },
        { t: "No, because OMB alone must issue it", why: "The Secretary is a co-issuer." },
      ],
    },
    {
      id: "m4.d11", tier: 4, concept: "recipients", p: "actor-oversight", hl: [2, 3, 4],
      ask: "The Director sends an estimate to Senate Commerce and House Appropriations. Which listed committee remains unserved?",
      opts: [
        { t: "House Science, Space, and Technology", ok: true, why: "The definition lists that House committee with Senate Commerce. House Appropriations is not the named House recipient here.", at: [4] },
        { t: "Senate Appropriations", why: "Neither appropriations committee appears in the practice definition." },
        { t: "House Energy and Commerce", why: "The House committee named here covers science and technology." },
        { t: "Senate Homeland Security and Governmental Affairs", why: "The definition does not designate that recipient." },
      ],
    },
    {
      id: "m4.d12", tier: 4, concept: "offices", p: "actor-oversight", hl: [1, 2, 3],
      ask: "Which pairing correctly assigns the audit and the cost estimate?",
      opts: [
        { t: "Commerce Inspector General audits, CBO estimates", ok: true, why: "The two sentences name distinct oversight and budget officials.", at: [1, 2] },
        { t: "GAO audits, Commerce Inspector General estimates", why: "The displayed tasks go to the inspector general and CBO." },
        { t: "CBO audits, CRS estimates", why: "CBO is named for the estimate and CRS prepares background research." },
        { t: "Treasury audits, GAO estimates", why: "Neither assignment appears in the excerpt." },
      ],
    },
    {
      id: "m4.d13", tier: 4, concept: "scope", p: "actor-map", hl: [2, 11, 12],
      ask: "The Archivist’s subsection (k) role is cited as authority to authorize civilian disclosure. What is the error?",
      opts: [
        { t: "The definition is scoped to (k), while disclosure names the Secretary concerned", ok: true, why: "The civilian branch of that role belongs to Commerce.", at: [2, 12] },
        { t: "The National Archivist has authority over defense datasets only", why: "The defense branch names the Defense Secretary." },
        { t: "The Administrator is defined throughout the Act as the Commerce Secretary", why: "The definition identifies the Archivist in (k).", at: [11] },
        { t: "Disclosure and complaints both require a joint NIST–Archives decision", why: "The two acts have separately assigned actors." },
      ],
    },
    {
      id: "m4.d14", tier: 4, concept: "chain", p: "ndaa-data-council", hl: [2, 3, 5],
      ask: "A dataset was acquired only by an entity outside the borrowed definition of “component.” The council votes to obtain it. Can the Chief Digital Officer rely on subsection (a) on the Secretary’s behalf?",
      opts: [
        { t: "No. The dataset lacks the required component link, and the vote does not supply it.", ok: true, why: "Subsection (a) limits eligible data by its connection to a defined component. The council amendment does not change that condition.", at: [2] },
        { t: "Yes. The vote substitutes for acquisition by a defined component.", why: "The council’s governance role is separate from the conditions in (a)." },
        { t: "Yes. Acting on the Secretary’s behalf extends access to any entity’s data.", why: "The representative role leaves the component limit in place." },
        { t: "No. The vote transfers all access authority from the Officer to the council.", why: "The Officer remains the named actor. The issue is the dataset’s lack of a qualifying component connection." },
      ],
    },
    {
      id: "m4.d15", tier: 4, concept: "input", p: "actor-map", hl: [6, 7, 10],
      ask: "The Archivist coordinates the release list but withholds approval of transfer. Which action remains blocked?",
      opts: [
        { t: "Transfer of records", ok: true, why: "The transfer clause expressly requires approval.", at: [10] },
        { t: "The issuance of guidance", why: "That action requires consultation with OMB.", at: [6] },
        { t: "The inventory", why: "That duty runs through the NIST Director." },
        { t: "The catalogue", why: "Agency heads are separately responsible." },
      ],
    },
    {
      id: "m4.d16", tier: 4, concept: "control", p: "actor-map", hl: [8, 9, 10],
      ask: "Which wording would turn the transfer approval role into a co-performance role?",
      opts: [
        { t: "The Secretary shall transfer the records jointly with the Archivist", ok: true, why: "Jointly makes both responsible for carrying out the transfer.", at: [8] },
        { t: "The Secretary shall transfer with the Archivist’s approval", why: "This preserves approval as a condition.", at: [10] },
        { t: "The Secretary shall transfer after consulting the Archivist", why: "Consultation calls for input rather than co-performance.", at: [6] },
        { t: "The Secretary shall transfer after notice to the Archivist", why: "Notice tells the Archivist about the transfer without assigning the task.", at: [5] },
      ],
    },
    {
      id: "m4.d17", tier: 4, concept: "recipients", p: "chips-nist-report", hl: [2, 3],
      ask: "Can the Institute send the report to the Senate Commerce committee alone because it is the subject-matter committee?",
      opts: [
        { t: "No; the report lists four named recipients", ok: true, why: "The direct list contains two committees for each chamber.", at: [2] },
        { t: "Yes; the other committees are required to receive just the assessment", why: "The lead-in applies the recipient list to the report itself." },
        { t: "Yes, if the report covers all minimum topics", why: "Content compliance cannot substitute for delivery." },
        { t: "No; only Appropriations in each chamber can receive it", why: "The provision also specifies one subject-matter committee in each chamber." },
      ],
    },
    {
      id: "m4.d18", tier: 4, concept: "offices", p: "actor-oversight", hl: [5],
      ask: "NTIA provides policy input but disagrees with the FCC’s proposed commercial communications rule. Under subsection (e), who issues the rule and is NTIA’s concurrence required?",
      opts: [
        { t: "The FCC issues it after receiving input, without a concurrence requirement.", ok: true, why: "The FCC is the named regulator. The provision requires input, rather than approval by NTIA.", at: [5] },
        { t: "The FCC issues it only with NTIA’s concurrence.", why: "The provision requires receipt of input and does not give NTIA a veto." },
        { t: "NTIA issues it after receiving FCC input.", why: "This switches the issuing and advisory roles." },
        { t: "The FCC and NTIA issue it jointly after resolving their disagreement.", why: "The provision does not prescribe joint issuance." },
      ],
    },
    {
      id: "m4.g1", tier: 5, concept: "scope", p: "actor-map", hl: [1, 2, 9],
      ask: "Does a defense dataset change who extends the general deadline in subsection (i)?",
      opts: [
        { t: "No; (i) uses Secretary, defined as Commerce", ok: true, why: "Only Secretary concerned varies by dataset type.", at: [1, 9] },
        { t: "Yes; every use of Secretary shifts to Defense for a defense dataset", why: "The bill uses two distinct defined terms.", at: [2] },
        { t: "Yes; the Defense Secretary acts with the Archivist’s concurrence", why: "Neither of those roles appears in (i)." },
        { t: "No; OMB can extend it on its own", why: "OMB’s role is concurrence." },
      ],
    },
    {
      id: "m4.g2", tier: 5, concept: "chain", p: "actor-map", hl: [3, 9, 10],
      ask: "Can the NIST Director approve the file transfer on the Commerce Secretary’s behalf because the inventory goes through NIST?",
      opts: [
        { t: "No. NIST is named only for the inventory; the Archivist approves transfer", ok: true, why: "The actor-channel phrase attaches to one duty only.", at: [3, 10] },
        { t: "Yes, if OMB concurs in the transfer before the deadline", why: "The concurrence clause applies to deadline extension.", at: [9] },
        { t: "Yes, for all inventory records that NIST compiles", why: "The transfer clause still names the Archivist." },
        { t: "No; transfer needs joint approval by OMB and the Archivist acting together", why: "The approval condition has no OMB role." },
      ],
    },
    {
      id: "m4.g3", tier: 5, concept: "input", p: "actor-map", hl: [5, 6, 7, 8],
      ask: "A memo bundles the evaluation, guidance, release list, and schedule as actions requiring joint issuance. Which one actually does?",
      opts: [
        { t: "The schedule", ok: true, why: "The schedule subsection expressly names both actors acting jointly.", at: [8] },
        { t: "The evaluation", why: "The requirement is advance notice to OMB.", at: [5] },
        { t: "The guidance", why: "The requirement is consultation with OMB.", at: [6] },
        { t: "The release list", why: "The requirement is coordination with the Archivist.", at: [7] },
      ],
    },
    {
      id: "m4.g4", tier: 5, concept: "control", p: "actor-map", hl: [7, 10],
      ask: "Subsection (j) requires the Archivist’s approval for a records transfer. Which separate action requires coordination with the Archivist instead?",
      opts: [
        { t: "Publishing the release list under subsection (g)", ok: true, why: "The release-list clause expressly requires coordination with the Archivist.", at: [7] },
        { t: "Extending a deadline under subsection (i)", why: "The deadline extension requires OMB’s concurrence.", at: [9] },
        { t: "Beginning the evaluation under subsection (e)", why: "The evaluation clause requires notice to OMB.", at: [5] },
        { t: "Issuing a schedule under subsection (h)", why: "The schedule is issued jointly with OMB.", at: [8] },
      ],
    },
    {
      id: "m4.g5", tier: 5, concept: "recipients", p: "committee-pair",
      ask: "Which recipients appear in the enacted report provision but are absent from the practice section’s defined committee list?",
      opts: [
        { t: "The House and Senate Appropriations Committees", ok: true, why: "The enacted list adds each chamber’s appropriations committee to the two authorizing committees in the practice list.", at: [1] },
        { t: "House Science and Senate Commerce", why: "Both appear in the practice list as well as the enacted list." },
        { t: "House Appropriations and Senate Commerce", why: "House Appropriations is unique to the enacted list, but Senate Commerce is shared." },
        { t: "House Science and Senate Appropriations", why: "Senate Appropriations is unique to the enacted list, but House Science is shared." },
      ],
    },
    {
      id: "m4.g6", tier: 5, concept: "offices", p: "actor-oversight", hl: [5, 6],
      ask: "Which proposed implementation preserves the distinction between the responsible Secretaries and the components through which they act?",
      opts: [
        { t: "Commerce administers licensing through BIS, and Homeland Security publishes guidance through CISA.", ok: true, why: "Each department’s Secretary acts through the component named for that function.", at: [6] },
        { t: "BIS administers licensing independently, and Homeland Security publishes guidance through CISA.", why: "The licensing clause assigns the duty to the Commerce Secretary acting through BIS." },
        { t: "Commerce administers licensing through BIS, and CISA publishes guidance independently.", why: "The guidance clause names the Homeland Security Secretary acting through CISA." },
        { t: "Commerce and BIS issue licenses jointly, and Homeland Security and CISA issue guidance jointly.", why: "“Acting through” identifies the component used to carry out the Secretary’s duty. It does not prescribe joint action by two distinct principals." },
      ],
    },
    {
      id: "m4.g7", tier: 4, concept: "scope", p: "initiative-defs-code", hl: [5, 6],
      ask: "Which person qualifies as an agency head under the displayed definition?",
      opts: [
        { t: "The head of an Executive agency under the cited definition", ok: true, why: "The Code borrows the meaning of Executive agency from title 5.", at: [6] },
        { t: "The head of any committee that receives a report", why: "The definition is tied to Executive agencies." },
        { t: "The head of any participating university", why: "A university’s participation is not enough to satisfy the borrowed definition." },
        { t: "Every officer whose agency is an Executive agency under title 5", why: "The clause identifies the head of that agency." },
      ],
    },
    {
      id: "m4.g8", tier: 5, concept: "chain", p: "actor-oversight", hl: [6, 7, 8],
      ask: "Which office supplies the interagency cyber coordination in the practice text without taking over CISA’s guidance duty?",
      opts: [
        { t: "Office of the National Cyber Director", ok: true, why: "The paired clauses give ONCD coordination and CISA the civilian guidance role.", at: [8] },
        { t: "DARPA", why: "The practice assigns it defense research.", at: [7] },
        { t: "ODNI", why: "The practice assigns it an intelligence assessment." },
        { t: "The Chief Digital and Artificial Intelligence Officer", why: "The practice has it coordinate adoption within Defense.", at: [7] },
      ],
    },
    {
      id: "m4.g9", tier: 5, concept: "recipients", p: "actor-oversight", hl: [1, 2, 3, 4],
      ask: "For the cost estimate, which division of labor follows the text?",
      opts: [
        { t: "CBO prepares it. The program Director sends it to the designated committees.", ok: true, why: "Subsections (b)–(d) distinguish the preparer, sender, and recipients.", at: [2, 3] },
        { t: "The program Director prepares it. CBO sends it to the designated committees.", why: "That reverses the two named roles." },
        { t: "CRS prepares it. The program Director sends it to the designated committees.", why: "CRS prepares the legislative history brief. CBO prepares the estimate.", at: [2] },
        { t: "CBO prepares it. The program Director sends it to the Commerce Inspector General.", why: "The Inspector General audits disbursements. The committees are the recipients." },
      ],
    },
    {
      id: "m4.g10", tier: 5, concept: "offices", p: "actor-oversight", hl: [6, 7, 8, 9],
      ask: "Which pairing keeps the named budget review and scientific research programs separate?",
      opts: [
        { t: "OMB handles the budget review, and NSF and DOE support research", ok: true, why: "The practice assigns each of those roles expressly.", at: [9] },
        { t: "OSTP handles the budget review alone, and OIRA supports research", why: "OSTP coordinates science policy and OIRA reviews regulations." },
        { t: "GAO handles the budget review, and NSF alone runs all research", why: "GAO has the program review and the text gives research roles to both agencies.", at: [1] },
        { t: "CBO handles the executive budget review, and Commerce’s inspector general funds labs", why: "CBO supplies a cost estimate and the inspector general audits.", at: [2] },
      ],
    },
  ],
}
