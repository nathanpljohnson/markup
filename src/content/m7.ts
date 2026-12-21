import type { Module } from '../types'

export const m7: Module = {
  id: "m7",
  num: 7,
  title: "Logic and grammar traps",
  blurb: "Read connectors, modifiers, scope phrases, and nested exceptions before deciding which facts satisfy a provision.",
  objectives: ["Group conjunctions and alternatives", "Attach a trailing modifier", "Read qualifiers with their targets", "Trace relation words and antecedents", "Classify conditions and date signals", "Track consistent and changed wording"],
  concepts: [
    {
      id: 'joins',
      title: 'Group conjunctions and alternatives',
      p: 'logic-review',
      look: 'Sort the “and” from the “or” in line 1.',
      stops: [
        {
          at: [1, 1], t: 'A plan, plus one of two',
          says: 'The applicant submits a plan **and** either completes an audit **or** files a certification. The plan is needed both ways, because the “and” sits outside the “or” pair.',
          change: 'Move the plan inside as “(1) submits a plan and completes an audit or (2) files a certification”, and a certification alone would be enough.',
        },
        {
          at: [2, 2], t: 'A plain list',
          says: 'Three kinds of records, joined by one “and”. The Director keeps all of them.',
        },
      ],
      check: 'm7.c1',
    },
    {
      id: 'modifier',
      title: 'Attach a trailing modifier',
      p: 'logic-review',
      look: 'Two lists look alike. Ask what the last few words attach to.',
      stops: [
        {
          at: [2, 2], t: '{executed overseas}: just contracts, or all three?',
          says: 'You can read it both ways. One canon attaches it to the nearest item, the contracts. Another stretches it over the whole list. Wording, punctuation, and context decide which fits.',
        },
        {
          at: [3, 3], t: 'This one is clear',
          says: '{in each case} makes {prepared during the pilot} apply to reports, invoices, and contracts alike.',
          why: 'Those three words exist to prevent the fight that line 2 invites.',
        },
      ],
      check: 'm7.c2',
    },
    {
      id: 'limits',
      title: 'Read qualifiers with their targets',
      p: 'logic-review',
      look: 'Find each limiting word and what it limits.',
      stops: [
        {
          at: [4, 4], t: '“Subject to”: another line wins',
          says: 'The Director may release a record if the applicant consents, but only within (e).',
        },
        {
          at: [5, 5], t: '“Unless”, then “except that”',
          says: 'Records stay closed unless anonymized. That’s the condition for getting out of the ban. Then a carveout: an original can go to a court under a sealed order.',
        },
        {
          at: [12, 12], t: '“Other than”, then “provided that”',
          says: 'Raw transcripts are out from the start. The proviso then puts a condition on what’s left: each published record must be anonymized. How far a proviso reaches depends on where it sits and what it says.',
        },
      ],
      check: 'm7.c3',
    },
    {
      id: 'references',
      title: 'Trace relation words and antecedents',
      p: 'logic-review',
      look: 'Small linking words tell you where power and meaning come from.',
      stops: [
        {
          at: [6, 6], t: 'By, under, pursuant to',
          says: 'This section creates the review ({by}). Section 3 is the authority for the grant ({under}). The determination under section 4 is what the grant followed ({pursuant to}).',
        },
        {
          at: [8, 8], t: '“Such a request” looks back',
          says: 'It means the request in the sentence before, one an inspector makes for a file. “Such” always points to something already named.',
        },
      ],
      check: 'm7.c4',
    },
    {
      id: 'conditions',
      title: 'Classify conditions and date signals',
      p: 'logic-review',
      look: '“If”, “when”, and “where” do different work.',
      stops: [
        {
          at: [1, 1], t: '“If” sets a condition',
          says: 'Approval depends on what the applicant does.',
        },
        {
          at: [7, 7], t: '“When” is timing. “Where” is place.',
          says: 'Notice is due once the register opens. The posting duty applies only in places that have a public counter.',
          change: '“Where” can also mean “in cases where”. “Where a public counter exists” points to a place. Read the whole clause to tell.',
        },
      ],
      check: 'm7.c5',
    },
    {
      id: 'consistency',
      title: 'Track consistent and changed wording',
      p: 'logic-review',
      look: 'When the wording changes, ask whether the meaning did too.',
      stops: [
        {
          at: [9, 9], t: '“Covered” office, “eligible” office',
          says: 'Two different words suggest two different groups. Don’t assume every covered office can ask for more time.',
        },
        {
          at: [10, 10], t: 'A ban on one reason',
          says: 'The Director can’t reject a filing {solely because an attachment is not signed}. Other reasons still work. And (k) makes an exception.',
        },
        {
          at: [11, 11], t: 'The exception',
          says: 'If the unsigned attachment is the {only certification}, the Director must reject it. That’s the attachment, not the whole filing.',
        },
      ],
      check: 'm7.c6',
    },
  ],
  drill: ["m7.d1", "m7.d2", "m7.d3", "m7.d4", "m7.d5", "m7.d6", "m7.d7", "m7.d8", "m7.d9", "m7.d10", "m7.d11", "m7.d12", "m7.d13", "m7.d14", "m7.d15", "m7.d16", "m7.d17", "m7.d18"],
  gauntlet: ["m7.g1", "m7.g2", "m7.g3", "m7.g4", "m7.g5", "m7.g6", "m7.g7", "m7.g8", "m7.g9", "m7.g10"],
  questions: [
    {
      id: "m7.c1", tier: 3, concept: "joins", p: "logic-review", hl: [1],
      ask: "An applicant submits a plan and files certification without an audit. Is approval required?",
      opts: [
        { t: "Yes, plan plus certification", ok: true, why: "The certification branch is an alternative to the audit.", at: [1] },
        { t: "No, all three items are needed", why: "Or separates the two branches." },
        { t: "No, certification never supports approval", why: "Paragraph (2) expressly provides it as an alternative." },
        { t: "Yes, certification alone suffices", why: "The common plan condition still applies." },
      ],
    },
    {
      id: "m7.c2", tier: 3, concept: "modifier", p: "logic-review", hl: [2, 3],
      ask: "An invoice was prepared before the pilot, but it was part of a transaction executed overseas. Which conclusion is certain from subsection (c) without resolving the modifier in (b)?",
      opts: [
        { t: "Subsection (c) does not require retaining that invoice.", ok: true, why: "The phrase “in each case” applies the pilot-period qualification to invoices as well as reports and contracts.", at: [3] },
        { t: "Subsection (c) requires retaining it because the transaction was overseas.", why: "The relevant qualification in (c) concerns preparation during the pilot.", at: [2] },
        { t: "Subsection (c) requires retaining it regardless of when it was prepared.", why: "The timing modifier applies to all three record types." },
        { t: "Subsection (c) only requires retention if the invoice is also a contract.", why: "Invoices have their own place in the list and do not have to be contracts." },
      ],
    },
    {
      id: "m7.c3", tier: 3, concept: "limits", p: "logic-review", hl: [4, 5],
      ask: "A consenting applicant wants a non-anonymized public release. Can the Director use subsection (d)?",
      opts: [
        { t: "No, (e) still bars that release", ok: true, why: "Subject to carries the (e) condition into the permission.", at: [5] },
        { t: "Yes, consent displaces anonymization", why: "Consent and anonymization are distinct conditions.", at: [4] },
        { t: "Yes, because (d) appears first", why: "Order does not defeat the subject-to clause.", at: [4] },
        { t: "No, because consent must always be judicial", why: "The sealed-order carveout names a different path." },
      ],
    },
    {
      id: "m7.c4", tier: 3, concept: "references", p: "logic-review", hl: [6],
      ask: "Which provision directly creates the review?",
      opts: [
        { t: "This section", ok: true, why: "The phrase established by this section identifies the creating provision.", at: [6] },
        { t: "Section 3", why: "That provision supplies authority for the grant." },
        { t: "Section 4", why: "That provision supplies authority for the determination." },
        { t: "The grant itself", why: "The grant is evaluated rather than creating the review." },
      ],
    },
    {
      id: "m7.c5", tier: 3, concept: "conditions", p: "logic-review", hl: [7],
      ask: "When does the notice obligation in the first sentence arise?",
      opts: [
        { t: "When the register opens", ok: true, why: "That event is the timing trigger.", at: [7] },
        { t: "When a public counter opens", why: "The counter clause gives a place condition for posting." },
        { t: "When an inspector requests a file", why: "The notice sentence does not depend on a request." },
        { t: "When the underlying statute is enacted", why: "The clause uses a later event as its trigger." },
      ],
    },
    {
      id: "m7.c6", tier: 3, concept: "consistency", p: "logic-review", hl: [9],
      ask: "May an eligible office assume it is a covered office solely from the wording of subsection (i)?",
      opts: [
        { t: "No; check each term’s scope", ok: true, why: "The two different terms modify different rules.", at: [9] },
        { t: "Yes; both terms modify office", why: "The modifiers can identify distinct categories." },
        { t: "Yes; all offices requesting extensions are covered", why: "The section states no such equivalence." },
        { t: "No; the eligibility term necessarily excludes every covered office", why: "Different terms can overlap." },
      ],
    },
    {
      id: "m7.d1", tier: 3, concept: "joins", p: "logic-review", hl: [1],
      ask: "An applicant completed both audit and certification but omitted a plan. What does (a) require?",
      opts: [
        { t: "Approval is not required on these facts", ok: true, why: "The plan is a common prerequisite.", at: [1] },
        { t: "Approval is required because both branches are met", why: "Neither branch removes the plan condition." },
        { t: "Approval is required on audit alone", why: "The audit sits within the alternative group." },
        { t: "Approval is forbidden", why: "The paragraph states when approval is required, without this prohibition." },
      ],
    },
    {
      id: "m7.d2", tier: 3, concept: "modifier", p: "logic-review", hl: [2, 3],
      ask: "Which contrast gives stronger textual support for applying a trailing qualifier to every listed item?",
      opts: [
        { t: "Subsection (c) adds “in each case,” which expressly distributes its qualifier.", ok: true, why: "Those words clarify the reach of the pilot-period modifier across all three record types.", at: [3] },
        { t: "Subsection (b) omits “in each case,” which expressly distributes its qualifier.", why: "Omission of the distributing phrase does not expressly broaden the modifier.", at: [2] },
        { t: "Subsection (c) mentions contracts last, which confines its qualifier to contracts.", why: "The explicit distributing phrase defeats that narrow reading." },
        { t: "Subsection (b) uses a three-item list, which conclusively applies the qualifier only to contracts.", why: "List structure alone does not make that reading conclusive. Subsection (c) offers the clearer textual signal." },
      ],
    },
    {
      id: "m7.d3", tier: 3, concept: "limits", p: "logic-review", hl: [12],
      ask: "Can the Director publish an anonymized raw transcript under subsection (l)?",
      opts: [
        { t: "No; raw transcripts are excluded", ok: true, why: "Anonymization does not remove the independent other-than clause.", at: [12] },
        { t: "Yes; anonymization overrides exclusion", why: "The proviso limits publication that the opening language permits." },
        { t: "Yes, if the applicant consents", why: "This sentence does not give consent an exception role." },
        { t: "No; the proviso bans all anonymized publication", why: "The proviso requires anonymization for other records." },
      ],
    },
    {
      id: "m7.d4", tier: 3, concept: "references", p: "logic-review", hl: [8],
      ask: "What must an inspector log under subsection (h)?",
      opts: [
        { t: "The file request they make", ok: true, why: "The first sentence permits an inspector to request a file. “Such a request” points back to that file request, so the inspector must log the request itself.", at: [8] },
        { t: "Every file on the register", why: "The sentence specifies requests as the object." },
        { t: "Only requests made by another inspector", why: "The text links each inspector to the request duty." },
        { t: "Only requests made after a deadline", why: "No time limit appears in the requirement." },
      ],
    },
    {
      id: "m7.d5", tier: 3, concept: "conditions", p: "logic-review", hl: [7],
      ask: "The register opens at a site without a public counter. What is owed?",
      opts: [
        { t: "Notice, with no counter posting required", ok: true, why: "The first sentence applies and the second requires a counter.", at: [7] },
        { t: "Counter posting only, without notice", why: "The triggering counter condition is absent." },
        { t: "Neither form of notice", why: "The first duty is independent of the counter." },
        { t: "Both general notice and counter posting", why: "Posting depends on where a counter exists." },
      ],
    },
    {
      id: "m7.d6", tier: 3, concept: "consistency", p: "logic-review", hl: [10, 11],
      ask: "The applicant’s only certification is an unsigned attachment. What does subsection (k) require the Director to do with that attachment?",
      opts: [
        { t: "Reject the attachment.", ok: true, why: "Subsection (k) requires rejection of the unsigned attachment when it is the only certification.", at: [11] },
        { t: "Accept the attachment.", why: "Subsection (j) addresses rejection of the filing. Subsection (k) separately directs rejection of this attachment." },
        { t: "Decide whether to reject the attachment.", why: "Subsection (k) uses “shall,” which makes rejection mandatory when the condition is met." },
        { t: "Reject the attachment only if the filing is late.", why: "Subsection (k) turns on whether the attachment is the applicant’s only certification. It does not impose a lateness condition." },
      ],
    },
    {
      id: "m7.d7", tier: 4, concept: "joins", p: "tid-sec4", hl: [5, 6, 7, 8],
      ask: "A service primarily provides forums but does not serve the public. Does it meet (A)?",
      opts: [
        { t: "No; (i) is a separate required condition", ok: true, why: "The internal or sits within the second requirement.", at: [6] },
        { t: "Yes; subclause (I) replaces clause (i)", why: "The clauses at the outer level are joined by and.", at: [7] },
        { t: "Yes; meeting either outer clause is enough", why: "The or joins subclauses of (ii)." },
        { t: "No; both subclauses of (ii) must be met", why: "They are alternatives.", at: [7, 8] },
      ],
    },
    {
      id: "m7.d8", tier: 4, concept: "modifier", p: "logic-review", hl: [2, 3],
      ask: "A report was prepared during the pilot but never executed overseas. What is certain under (c)?",
      opts: [
        { t: "The report meets (c)’s temporal qualifier", ok: true, why: "The qualifier explicitly applies to each listed type.", at: [3] },
        { t: "It fails (c) unless also executed overseas", why: "Subsection (c) uses a different qualifier." },
        { t: "It meets (c) only if it is a contract", why: "Reports appear independently in the list." },
        { t: "The temporal qualifier applies only to contracts", why: "In each case makes the qualifier distributive." },
      ],
    },
    {
      id: "m7.d9", tier: 4, concept: "limits", p: "logic-review", hl: [4, 5],
      ask: "A court requests an original under a sealed order and there is consent. Which condition changes the anonymization result?",
      opts: [
        { t: "The sealed-order carveout", ok: true, why: "The exception permits supplying the original to the court.", at: [5] },
        { t: "The fact of consent alone", why: "Consent does not displace (e).", at: [4] },
        { t: "The subject-to phrase", why: "It subordinates (d); the carveout supplies the exception." },
        { t: "The fact the request arrives first", why: "Timing does not establish that exception." },
      ],
    },
    {
      id: "m7.d10", tier: 4, concept: "references", p: "logic-review", hl: [6],
      ask: "Which link correctly pairs the grant and determination?",
      opts: [
        { t: "Grant under § 3, determination under § 4", ok: true, why: "Each phrase modifies the adjacent named action.", at: [6] },
        { t: "Grant under § 4, determination under § 3", why: "The two references are reversed." },
        { t: "Both under § 3", why: "Section 4 separately supports the determination." },
        { t: "Both under § 4", why: "Section 3 separately supports the grant." },
      ],
    },
    {
      id: "m7.d11", tier: 4, concept: "conditions", p: "logic-review", hl: [1, 7],
      ask: "Which distinction explains why opening the register can trigger notice without settling approval?",
      opts: [
        { t: "Opening is a timing trigger; approval has separate factual predicates", ok: true, why: "The two provisions name different events.", at: [1, 7] },
        { t: "Opening the register replaces submission of a plan under (a)", why: "The plan requirement remains in (a)." },
        { t: "Approval is triggered at any office where a public counter exists", why: "The counter concerns posting." },
        { t: "Certification determines where notice must be posted and when", why: "Posting depends on a public counter." },
      ],
    },
    {
      id: "m7.d12", tier: 4, concept: "consistency", p: "logic-review", hl: [10, 11],
      ask: "The filing has an unsigned attachment and a separate signed certification. What do subsections (j) and (k) say about rejecting the entire filing solely because of the unsigned attachment?",
      opts: [
        { t: "The Director may not reject the filing on that ground alone.", ok: true, why: "Subsection (j) bars rejection on that sole ground. The separate signed certification means the condition in (k) is unmet.", at: [10] },
        { t: "The Director must reject the filing on that ground.", why: "Subsection (k) addresses rejection of an attachment that is the only certification. The signed certification makes that condition inapplicable.", at: [11] },
        { t: "The Director may reject the filing on that ground.", why: "Subsection (j) bars even discretionary rejection of the filing on that sole ground." },
        { t: "The Director must accept the filing even if another ground for rejection exists.", why: "Subsection (j) bars rejection solely for the unsigned attachment. It does not address other grounds." },
      ],
    },
    {
      id: "m7.d13", tier: 4, concept: "joins", p: "tid-notice", hl: [9, 10, 11],
      ask: "Which pair correctly states the removal obligations when a covered platform receives a valid request?",
      opts: [
        { t: "Remove the identified material and make reasonable efforts to identify and remove known identical copies.", ok: true, why: "Subparagraph (A) requires removal. Subparagraph (B) adds a reasonable-efforts standard for known identical copies.", at: [10, 11] },
        { t: "Make reasonable efforts to remove the identified material and guarantee removal of known identical copies.", why: "This swaps the standards in the two subparagraphs." },
        { t: "Remove the identified material and make reasonable efforts to remove all substantially similar material.", why: "The second duty concerns known identical copies, rather than everything substantially similar." },
        { t: "Remove the identified material and keep a list of known identical copies for later review.", why: "The second duty includes reasonable efforts to identify and remove copies, beyond compiling a list." },
      ],
    },
    {
      id: "m7.d14", tier: 4, concept: "modifier", p: "logic-review", hl: [2],
      ask: "A local invoice is disputed under (b). If a court reads the series as integrated, what plausible consequence follows?",
      opts: [
        { t: "The overseas qualifier could reach invoices", ok: true, why: "The series-qualifier reading can reach every member of a parallel list.", at: [2] },
        { t: "The qualifier must skip contracts and reach invoices alone", why: "The reading extends the qualifier rather than skipping the last item." },
        { t: "Invoices are excluded from the series entirely", why: "They are expressly enumerated." },
        { t: "The last-antecedent result becomes legally mandatory", why: "Context can influence the choice of canon." },
      ],
    },
    {
      id: "m7.d15", tier: 4, concept: "limits", p: "nist-construction-appropriation", hl: [3, 4],
      ask: "What does the administrative-cost proviso measure one percent against?",
      opts: [
        { t: "Amounts for the projects named in the preceding proviso", ok: true, why: "The referential phrase names the project set-aside.", at: [3, 4] },
        { t: "The whole construction appropriation in the paragraph", why: "The first proviso identifies a particular portion.", at: [2] },
        { t: "All NIST annual appropriations for the fiscal year", why: "The scope is the named projects." },
        { t: "One percent of the next spending plan instead", why: "The plan does not define the base." },
      ],
    },
    {
      id: "m7.d16", tier: 4, concept: "references", p: "ndaa-asean-override", hl: [3, 4],
      ask: "What does established pursuant to subsection (b) identify?",
      opts: [
        { t: "The entity formed through the authorized partnership", ok: true, why: "The phrase links the Center to the earlier establishment authority.", at: [3, 4] },
        { t: "A grant already made under paragraph (1)", why: "Grants are a later function of the Center.", at: [5] },
        { t: "The Secretary acting under another Act", why: "The reference is internal to this section." },
        { t: "The standard for deciding other necessary activities", why: "That is stated in paragraph (6).", at: [10] },
      ],
    },
    {
      id: "m7.d17", tier: 4, concept: "conditions", p: "logic-review", hl: [4, 5],
      ask: "Does consent guarantee release of an anonymized record?",
      opts: [
        { t: "No. It clears a condition on a discretionary permission", ok: true, why: "May still governs the release decision.", at: [4] },
        { t: "Yes. If means the Director shall release", why: "The conditional phrase does not change may to shall." },
        { t: "Yes, but only if the Director is a court", why: "No court role is required for ordinary anonymized release." },
        { t: "No. Consent is immaterial for ordinary release", why: "Subsection (d) expressly conditions the permission on consent." },
      ],
    },
    {
      id: "m7.d18", tier: 4, concept: "consistency", p: "logic-review", hl: [9],
      ask: "An office is both covered and eligible. What follows from the two sentences?",
      opts: [
        { t: "It owes a report and may ask for an extension", ok: true, why: "The two statuses can overlap and the modals differ.", at: [9] },
        { t: "Its extension request automatically cancels its duty", why: "No automatic extension is supplied." },
        { t: "It need not report because eligible supersedes covered", why: "The categories can operate together." },
        { t: "It must request an extension when it reports", why: "May permits a request." },
      ],
    },
    {
      id: "m7.g1", tier: 5, concept: "joins", p: "tid-sec4", hl: [5, 6, 7, 8, 9],
      ask: "A public forum meets both clauses in (A). Can the reader stop at (A)?",
      opts: [
        { t: "No. Check the exclusions in (B)", ok: true, why: "Meeting the positive definition can still be overridden by a carveout.", at: [9] },
        { t: "Yes; the conjunction supersedes all later provisions", why: "And organizes (A) and does not remove (B)." },
        { t: "No; the forum must meet both subclauses of (ii)", why: "The subclauses are alternatives." },
        { t: "Yes, unless the two subclauses conflict", why: "The exclusion question is separate from the or group." },
      ],
    },
    {
      id: "m7.g2", tier: 5, concept: "modifier", p: "logic-review", hl: [2, 3],
      ask: "Which reading remains possible even if (b) lacks the comma that appears in (c)?",
      opts: [
        { t: "A broad modifier in (b), if the context supports it", ok: true, why: "Punctuation is evidence and does not make a canon absolute.", at: [2] },
        { t: "Only the last-antecedent reading can ever apply", why: "The broader reading remains possible in context." },
        { t: "The qualifier in (c) must therefore be local to contracts", why: "In each case expressly distributes it.", at: [3] },
        { t: "Both lines must have identical legal effect", why: "The wording differs in more than punctuation." },
      ],
    },
    {
      id: "m7.g3", tier: 5, concept: "limits", p: "logic-review", hl: [4, 5, 12],
      ask: "An anonymized original is a raw transcript. What can you infer about publication under (l) even if consent exists under (d)?",
      opts: [
        { t: "Subsection (l) gives no publication authority for raw transcripts", ok: true, why: "Its exclusion is independent of permission elsewhere.", at: [12] },
        { t: "The proviso in (l) overrides its raw-transcript exclusion", why: "Anonymization is a condition and cannot erase the opening carveout." },
        { t: "Subsection (d) commands publication of the transcript", why: "It supplies a discretionary release rule rather than a publication mandate.", at: [4] },
        { t: "A sealed court order is required to publish every record", why: "The sealed-order clause concerns supplying an original to a court.", at: [5] },
      ],
    },
    {
      id: "m7.g4", tier: 5, concept: "references", p: "logic-review", hl: [6],
      ask: "An auditor has found the grant document and the determination authorizing it. Which order of references traces the review, the grant, and the determination to their respective authority?",
      opts: [
        { t: "This section, section 3, then section 4", ok: true, why: "“By this section” establishes the review, “under section 3” modifies the grant, and “under section 4” modifies the determination.", at: [6] },
        { t: "Section 3, this section, then section 4", why: "The grant and the review are reversed. Section 3 attaches to the grant." },
        { t: "This section, section 4, then section 3", why: "The review is right, but the grant and determination references are reversed." },
        { t: "Section 4, section 3, then this section", why: "The grant is right, but the review and determination references are reversed." },
      ],
    },
    {
      id: "m7.g5", tier: 5, concept: "conditions", p: "logic-review", hl: [1, 7, 8],
      ask: "Which pairing keeps the two conditional duties distinct?",
      opts: [
        { t: "Opening triggers notice; making the file request triggers logging", ok: true, why: "The notice event and the request’s antecedent appear separately.", at: [7, 8] },
        { t: "Opening triggers approval; logging triggers notice", why: "Approval depends on the plan and either branch.", at: [1] },
        { t: "Counter location triggers logging; plan submission triggers notice", why: "Location controls posting, while the plan is an approval input." },
        { t: "Every inspector must make a request and post notice", why: "Any inspector may request; only actual requests must be logged." },
      ],
    },
    {
      id: "m7.g6", tier: 5, concept: "consistency", p: "logic-review", hl: [4, 5, 10, 11],
      ask: "Why can the exceptions not be combined into one blanket waiver?",
      opts: [
        { t: "They apply to different baseline rules and different facts", ok: true, why: "The court carveout affects release, and the only-certification carveout affects rejection.", at: [5, 10] },
        { t: "Because except as provided never limits a rule", why: "Here it incorporates a specific exception." },
        { t: "Because subject to always overrides every later subsection", why: "Subject to points only to its named rule here." },
        { t: "Because unless automatically turns release into a duty", why: "Unless removes a bar where its condition is met." },
      ],
    },
    {
      id: "m7.g7", tier: 5, concept: "joins", p: "initiative-task-force", hl: [4, 5, 6],
      ask: "The Task Force finds establishing the research resource feasible and proposes how to launch it. The proposal is silent about sustaining it. Which assessment fits the two clauses?",
      opts: [
        { t: "The inquiry must address feasibility of sustainment, and the roadmap must explain how to sustain the resource.", ok: true, why: "Both clauses name establishment and sustainment. A launch-only roadmap leaves out one of its express subjects.", at: [5, 6] },
        { t: "The feasibility function is met, and the roadmap may omit sustainment if launch is feasible.", why: "The feasibility inquiry and roadmap both expressly extend to sustainment." },
        { t: "The roadmap is complete, but the Task Force must operate the resource before it finishes its inquiry.", why: "The roadmap is incomplete, and the shown clauses require investigation and proposal rather than operation." },
        { t: "The roadmap is complete if it identifies a feasible launch, but the Task Force must then implement sustainment.", why: "The statutory product is a roadmap covering sustainment, not implementation by the Task Force." },
      ],
    },
    {
      id: "m7.g8", tier: 5, concept: "limits", p: "chips-disclosure-rule", hl: [2],
      ask: "What does Nothing in this title limit, and how far does it reach?",
      opts: [
        { t: "Reading the title to require disclosure of the exempt information", ok: true, why: "The sentence specifies the construction and its scope.", at: [2] },
        { t: "All disclosure prohibitions that apply under title 5", why: "The reference identifies exempt information rather than changing title 5." },
        { t: "Voluntary disclosure under every other provision of law", why: "The sentence concerns what the title can be read to require." },
        { t: "Access by House and Senate committees to all agency records", why: "The clause addresses public disclosure of exempt information." },
      ],
    },
    {
      id: "m7.g9", tier: 4, concept: "references", p: "tid-notice", hl: [8, 9],
      ask: "What does such request in the 48-hour clause refer to?",
      opts: [
        { t: "The valid removal request just described", ok: true, why: "Such refers back to the paragraph’s triggering request.", at: [9] },
        { t: "A request to create a notice process", why: "The establishment duty is in a different paragraph.", at: [4] },
        { t: "Any notification irrespective of validity", why: "The antecedent expressly includes validity." },
        { t: "A request about a copy made later", why: "The copies duty follows the same original request." },
      ],
    },
    {
      id: "m7.g10", tier: 5, concept: "modifier", p: "logic-review", hl: [2, 3],
      ask: "Which change adds clearer evidence of broad modifier reach without swapping listed items?",
      opts: [
        { t: "Add in each case immediately before the modifier", ok: true, why: "That signals distribution across the entire series.", at: [3] },
        { t: "Place the modifier inside a separate definition of contracts", why: "That makes its local attachment stronger." },
        { t: "Delete all punctuation from the list", why: "That removes a signal without explicitly broadening the modifier." },
        { t: "Repeat the modifier after contracts only", why: "Repeating it at the last item leaves other attachments unresolved." },
      ],
    },
  ],
}
