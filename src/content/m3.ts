import type { Module } from '../types'

export const m3: Module = {
  id: "m3",
  num: 3,
  title: "Operative words: shall, may, must, should",
  blurb: "Read what the provision requires, permits, or prohibits, then identify the actor, condition, and legal effect.",
  objectives: [
    "Distinguish authority, duties, recommendations, and prohibitions",
    "Apply effort and discretion qualifiers to the right actor and obligation",
    "Recognize direct legal effects, deeming rules, and passive commands"
  ],
  concepts: [
    {
      id: 'duty',
      title: 'Read the verb against its object',
      p: 'initiative-task-force',
      look: 'Match each verb to the person doing it and the thing being done.',
      stops: [
        {
          at: [4, 4], t: '“Shall establish”: a duty',
          says: '{shall} and “must” state requirements. This one belongs to the NSF Director. {in coordination with the Office of Science and Technology Policy} says how the Director acts. It doesn’t add a second person with the duty.',
        },
        {
          at: [5, 5], t: 'First job: look into it',
          says: 'The task force investigates whether a national AI research resource is feasible and wise. Nobody has to build one yet.',
        },
        {
          at: [6, 6], t: 'This “should” orders nothing',
          says: 'The task force proposes a roadmap, and {should} describes what the roadmap is about.',
          change: '“How such resource shall be established” still wouldn’t order anyone to build it. The word sits inside the description of the roadmap.',
        },
        {
          at: [7, 7], t: 'It gets a name',
          says: '{shall be known as} only names the task force, and sets its short form for this section.',
        },
      ],
      check: 'm3.c1',
    },
    {
      id: 'permission',
      title: 'Authority can later become a duty',
      p: 'ndaa-data-council',
      look: 'Find “may” in one subsection and “shall” in the other. They belong to different people.',
      stops: [
        {
          at: [2, 2], t: '“May”: a power',
          says: 'The Chief Digital and AI Officer {may access and control} the data. “Is authorized to” works the same way. The officer can use this power or leave it alone.',
          change: 'A later line saying the officer “shall” use the authority in some situation would make it a duty in that situation.',
        },
        {
          at: [3, 4], t: 'These words change another law',
          says: 'Subsection (b) rewrites a paragraph of the 2019 defense act. What follows in quotation marks goes into that law.',
        },
        {
          at: [5, 5], t: '“Shall”: the Secretary’s duty',
          says: 'The Secretary must set up the council. That’s a different person from the officer in (a).',
        },
      ],
      check: 'm3.c2',
    },
    {
      id: 'prohibition',
      title: 'Read the scope of the prohibition',
      p: 'op-limits',
      look: 'For each ban, find who is bound, what is barred, and what gets them out of it.',
      stops: [
        {
          at: [1, 1], t: '“May not”, with a way out',
          says: 'Staff are barred from disclosing raw responses {without written consent}. With consent, they can. House drafting guidance prefers “may not” for bans.',
        },
        {
          at: [2, 2], t: '“No contractor may”: no way out',
          says: 'The same ban on a different group, with no consent exception.',
          change: 'Read (a)’s consent exception into (b), and you’d let contractors do something this line bars outright.',
        },
        {
          at: [3, 3], t: '“Shall not” also bars',
          says: 'This binds the Office, and it only covers releases {to the public}. What happens if someone breaks the ban, such as whether the act still counts, can be a separate question.',
        },
        {
          at: [6, 6], t: 'A ban with one door',
          says: 'Contractors can’t deliver a summary {except through the secure portal}.',
        },
      ],
      check: 'm3.c3',
    },
    {
      id: 'effort',
      title: 'Distinguish outcome and effort',
      p: 'op-effort',
      look: 'Ask whether each line promises a result or only an effort.',
      stops: [
        {
          at: [1, 1], t: '“Shall ensure”: a result',
          says: 'Every applicant must get an acknowledgment. If one doesn’t, the Office has failed.',
        },
        {
          at: [2, 2], t: '“Shall seek to”: an effort',
          says: 'The Office must try to decide within 30 days. Missing 30 days doesn’t by itself break this rule.',
          change: '“Shall decide each application within 30 days” would make every late decision a violation.',
        },
        {
          at: [3, 3], t: '“Shall endeavor to”: also an effort',
          says: 'Weekly statistics are the goal. To judge compliance, ask what the Office did to get there.',
        },
      ],
      check: 'm3.c4',
    },
    {
      id: 'discretion',
      title: 'Find who decides and under what standard',
      p: 'op-effort',
      look: 'Each line says “shall publish”, then loosens it. Find who decides how much.',
      stops: [
        {
          at: [4, 4], t: 'As far as it’s practicable',
          says: '{to the maximum extent practicable} makes feasibility matter. The Director has to publish what can reasonably be published.',
        },
        {
          at: [5, 5], t: '“As appropriate”, says who?',
          says: 'Publishing depends on what’s appropriate. The line doesn’t say who judges that.',
        },
        {
          at: [6, 6], t: 'Here the Director decides',
          says: '{as the Director determines appropriate} hands the judgment to a named person. “If the Director considers it necessary” does the same.',
        },
      ],
      check: 'm3.c5',
    },
    {
      id: 'effect',
      title: 'Find the legal effect and any missing actor',
      p: 'op-status',
      look: 'Some verbs change what something is, not what someone must do.',
      stops: [
        {
          at: [1, 1], t: '“Hereby” creates it',
          says: 'The fund exists because of this sentence. Nobody has to set it up.',
        },
        {
          at: [2, 2], t: 'Who makes the deposit?',
          says: '{shall be deposited} is passive. It says what must happen but not who does it, so look for the responsible person elsewhere.',
          change: '“The Director shall deposit proceeds” would settle it.',
        },
        {
          at: [3, 3], t: '“Treat as”: a label for one use',
          says: 'The Director counts the money as offsets {for reporting purposes} and nothing else.',
        },
        {
          at: [4, 5], t: '“Is deemed”: an agency on paper',
          says: 'A provider counts as an agency {solely for filing}. So the duty in (e) reaches it, and no other agency rule does.',
        },
      ],
      check: 'm3.c6',
    },
  ],
  drill: [
    "m3.d1",
    "m3.d2",
    "m3.d3",
    "m3.d4",
    "m3.d5",
    "m3.d6",
    "m3.d7",
    "m3.d8",
    "m3.d9",
    "m3.d10",
    "m3.d11",
    "m3.d12",
    "m3.d13",
    "m3.d14",
    "m3.d15",
    "m3.d16",
    "m3.d17",
    "m3.d18"
  ],
  gauntlet: [
    "m3.g1",
    "m3.g2",
    "m3.g3",
    "m3.g4",
    "m3.g5",
    "m3.g6",
    "m3.g7",
    "m3.g8",
    "m3.g9",
    "m3.g10"
  ],
  questions: [
    {
      id: "m3.c1",
      tier: 3,
      concept: "duty",
      p: "initiative-task-force",
      hl: [
        4,
        6
      ],
      ask: "What does the reference to how the resource should be established require the task force to deliver?",
      opts: [
        {
          t: "A roadmap describing how to establish and sustain it",
          ok: true,
          why: "The object of propose is a roadmap with that content.",
          at: [6]
        },
        {
          t: "A roadmap and an operational resource",
          why: "The resource is the subject of the roadmap."
        },
        {
          t: "A roadmap describing establishment only",
          why: "The clause also calls for addressing how to sustain it."
        },
        {
          t: "An operational resource and a feasibility report",
          why: "The provision calls for investigation and a proposed roadmap.",
          at: [5]
        }
      ]
    },
    {
      id: "m3.c2",
      tier: 3,
      concept: "permission",
      p: "ndaa-data-council",
      hl: [
        2,
        5
      ],
      ask: "Who may access component data, and who must establish the council?",
      opts: [
        {
          t: "The Chief Officer may access it, and the Secretary must establish the council",
          ok: true,
          why: "The grant in (a) and the duty in the quoted text name different actors.",
          at: [2, 5]
        },
        {
          t: "The Chief Officer must access it, and the Secretary may establish the council",
          why: "This reverses both modals."
        },
        {
          t: "The Secretary may access it, and the Chief Officer must establish the council",
          why: "This reverses the named actors."
        },
        {
          t: "The Chief Officer may access it and must establish the council",
          why: "The establishment sentence assigns the council to the Secretary."
        }
      ]
    },
    {
      id: "m3.c3",
      tier: 3,
      concept: "prohibition",
      p: "op-limits",
      hl: [
        1,
        2,
        3
      ],
      ask: "A contractor receives written consent. Which rule still bars disclosure of the raw responses?",
      opts: [
        {
          t: "The rule addressed to contractors",
          ok: true,
          why: "Consent applies to agency staff under (a).",
          at: [2]
        },
        {
          t: "The rule addressed to agency staff",
          why: "The consent exception removes that barrier for staff.",
          at: [1]
        },
        {
          t: "Both disclosure rules",
          why: "The staff rule has a consent exception and a different actor."
        },
        {
          t: "Neither disclosure rule",
          why: "The contractor prohibition has no consent exception."
        }
      ]
    },
    {
      id: "m3.c4", tier: 3, concept: "effort", p: "op-effort", hl: [1, 2],
      ask: "The Office made the required effort to decide an application within 30 days but missed that target. It sent an acknowledgment that never reached the applicant. Which assessment follows?",
      opts: [
        { t: "The effort duty is met, but the acknowledgment duty is unmet.", ok: true, why: "Subsection (b) requires an effort. Subsection (a) requires the applicant to receive the acknowledgment.", at: [1, 2] },
        { t: "Both duties are met because the Office made an effort on each.", why: "Sending the acknowledgment does not establish the actual receipt required by (a)." },
        { t: "Both duties are unmet because neither result occurred.", why: "The facts stipulate that the Office made the effort required by (b)." },
        { t: "The acknowledgment duty is met, but the decision duty is unmet.", why: "Sending is not receipt, and (b) does not guarantee a decision within 30 days." },
      ],
    },
    {
      id: "m3.c5",
      tier: 3,
      concept: "discretion",
      p: "op-effort",
      hl: [
        4,
        5,
        6
      ],
      ask: "Who chooses additional datasets for release under subsection (f)?",
      opts: [
        {
          t: "The Director, using the Director’s own judgment",
          ok: true,
          why: "The provision names the Director as the one who determines appropriateness.",
          at: [6]
        },
        {
          t: "The office with jurisdiction over each dataset",
          why: "The provision names the Director rather than individual offices."
        },
        {
          t: "The Director and every affected office jointly",
          why: "There is no joint decision language in (f)."
        },
        {
          t: "The applicants whose data appears in the dataset",
          why: "Eligibility and choice of datasets are separate."
        }
      ]
    },
    {
      id: "m3.c6",
      tier: 3,
      concept: "effect",
      p: "op-status",
      hl: [
        1,
        2,
        3
      ],
      ask: "Where does the statute itself create a fund?",
      opts: [
        {
          t: "Subsection (a)",
          ok: true,
          why: "Hereby establishes makes the account exist by force of the provision.",
          at: [1]
        },
        {
          t: "Subsection (b)",
          why: "This directs future deposits into the account.",
          at: [2]
        },
        {
          t: "Subsection (c)",
          why: "This directs how deposits are classified for reporting.",
          at: [3]
        },
        {
          t: "Subsection (d)",
          why: "This makes a limited classification of service providers.",
          at: [4]
        }
      ]
    },
    {
      id: "m3.d1", tier: 2, concept: "duty", p: "chips-nist-report", hl: [2],
      ask: "Which phrase makes reporting mandatory while leaving the listed recipients to the rest of the sentence?",
      opts: [
        { t: "“The Director shall submit a report”", ok: true, why: "The subject and mandatory verb impose the submission duty. The following phrases identify the recipients.", at: [2] },
        { t: "“Not later than 6 months”", why: "This sets the deadline for an obligation imposed by the operative verb." },
        { t: "“describing the Institute’s challenges”", why: "This specifies subject matter for the required report." },
        { t: "“The report shall include, at a minimum”", why: "This imposes a content requirement on the report. The earlier submission clause establishes that a report must be sent." },
      ],
    },
    {
      id: "m3.d2",
      tier: 2,
      concept: "permission",
      p: "ndaa-asean-override",
      hl: [
        3,
        4
      ],
      ask: "Which action does subsection (b) authorize the Secretary to take?",
      opts: [
        {
          t: "Enter a partnership to establish the Center",
          ok: true,
          why: "Is authorized to grants the power to enter that partnership.",
          at: [3]
        },
        {
          t: "Enter a partnership to award the Center’s research grants",
          why: "Subsection (c) gives the Center its own grant authority.",
          at: [5]
        },
        {
          t: "Enter a partnership only when the Center requests one",
          why: "The text attaches no such request condition."
        },
        {
          t: "Enter a partnership only after providing training",
          why: "Training is a separate Center function in (c).",
          at: [8]
        }
      ]
    },
    {
      id: "m3.d3",
      tier: 2,
      concept: "prohibition",
      p: "op-limits",
      hl: [
        1,
        2
      ],
      ask: "Do No contractor may and A contractor may not express the same prohibition here?",
      opts: [
        {
          t: "Yes, both prohibit the contractor’s disclosure",
          ok: true,
          why: "Each formulation negates permission to disclose.",
          at: [2, 6]
        },
        {
          t: "Yes, both prohibit disclosure by all staff",
          why: "The subject in each version is the contractor."
        },
        {
          t: "No, the first only limits permission to consent",
          why: "It governs disclosure of raw responses."
        },
        {
          t: "No, the second gives a choice about disclosure",
          why: "May not denies permission as a unit."
        }
      ]
    },
    {
      id: "m3.d4", tier: 3, concept: "effort", p: "op-effort", hl: [4, 5, 6],
      ask: "Eight evaluation datasets are ready. Three can be published now. Technical constraints prevent publishing the other five. How many of the eight does subsection (d) require the Director to publish now?",
      opts: [
        { t: "Three, the datasets that can be published now", ok: true, why: "The qualifier limits the mandatory duty to the amount practicable.", at: [4] },
        { t: "Eight, because all eight datasets are ready", why: "Readiness does not resolve the obstacles to publication identified in the facts." },
        { t: "None, until all eight can be published together", why: "The text calls for publication to the extent practicable and sets no all-or-nothing threshold." },
        { t: "Any number the Director chooses, from zero to three", why: "Subsection (d) requires the maximum practicable publication. It does not use the discretion language in (f).", at: [6] },
      ],
    },
    {
      id: "m3.d5",
      tier: 3,
      concept: "discretion",
      p: "ndaa-asean-override",
      hl: [
        4,
        10
      ],
      ask: "Who decides whether other activities are necessary under paragraph (6)?",
      opts: [
        {
          t: "The Secretary",
          ok: true,
          why: "The paragraph expressly assigns the judgment to the Secretary.",
          at: [10]
        },
        {
          t: "The Center",
          why: "The Center may carry out activities that satisfy the stated test."
        },
        {
          t: "The partnership as a whole",
          why: "Subsection (b) authorizes its formation without giving it this decision."
        },
        {
          t: "The research grantees",
          why: "Paragraph (1) identifies a grant activity without assigning this discretion."
        }
      ]
    },
    {
      id: "m3.d6", tier: 3, concept: "effect", p: "passive-deposit",
      ask: "Which duty does subsection (b) expressly assign to the Treasurer or the Director by name?",
      opts: [
        { t: "Neither is named as the person who must deposit.", ok: true, why: "Subsection (b) requires the deposit in passive voice. The surrounding clauses name different responsibilities.", at: [2] },
        { t: "The Treasurer must deposit because the Treasurer maintains the fund.", why: "Maintenance under (a) does not supply a named subject for the deposit clause.", at: [1] },
        { t: "The Director must deposit because the Director reports the proceeds.", why: "Reporting under (c) is a separate duty.", at: [3] },
        { t: "Both must jointly make the deposit.", why: "The provision neither names both as depositors nor requires joint performance." },
      ],
    },
    {
      id: "m3.d7",
      tier: 4,
      concept: "duty",
      p: "initiative-task-force",
      hl: [
        3,
        4,
        6
      ],
      ask: "The Office of Science and Technology Policy offers to establish the task force by itself. How does that fit (a)(1)(A)?",
      opts: [
        {
          t: "The Director keeps the establishment duty and must coordinate with the Office",
          ok: true,
          why: "The coordination phrase qualifies the Director’s action.",
          at: [4]
        },
        {
          t: "The Office can assume the duty if the Director proposes a roadmap first",
          why: "The roadmap is a task force purpose and does not reassign establishment."
        },
        {
          t: "The Office has the duty and the Director only coordinates",
          why: "The Director is the subject of shall establish."
        },
        {
          t: "Either can perform the duty alone if the roadmap is published on time",
          why: "The text names both a lead actor and a coordination requirement."
        }
      ]
    },
    {
      id: "m3.d8",
      tier: 4,
      concept: "permission",
      p: "op-limits",
      hl: [
        4,
        5
      ],
      ask: "The Director has never used the archive authority. A backlog develops. Which provision creates an obligation now?",
      opts: [
        {
          t: "Subsection (e) requires use of the authority in (d)",
          ok: true,
          why: "The backlog activates the later command to use an existing power.",
          at: [5]
        },
        {
          t: "Subsection (d) requires archival as soon as authority exists",
          why: "May is permissive in (d).",
          at: [4]
        },
        {
          t: "Both subsections impose the duty only on request",
          why: "The trigger in (e) is the backlog."
        },
        {
          t: "Subsection (e) replaces all limits in (d)",
          why: "The instruction expressly operates under (d)."
        }
      ]
    },
    {
      id: "m3.d9",
      tier: 4,
      concept: "prohibition",
      p: "op-limits",
      hl: [
        1,
        3,
        6
      ],
      ask: "Do the displayed prohibitions alone settle whether an unauthorized release is legally void?",
      opts: [
        {
          t: "They prohibit release but do not specify legal validity",
          ok: true,
          why: "An act’s permissibility and its legal effect can be separate questions.",
          at: [1, 3, 6]
        },
        {
          t: "The shall not clause expressly voids every release",
          why: "It contains no voidness language.",
          at: [3]
        },
        {
          t: "The may not clause invalidates releases only by staff",
          why: "That formulation denies permission without specifying validity.",
          at: [1]
        },
        {
          t: "Both clauses authorize the release once it happens",
          why: "Post-release status does not supply prior permission."
        }
      ]
    },
    {
      id: "m3.d10",
      tier: 4,
      concept: "effort",
      p: "op-effort",
      hl: [
        1,
        2,
        3
      ],
      ask: "Every applicant receives an acknowledgment, and the office works toward 30 days but misses that deadline. What can be concluded from those facts alone?",
      opts: [
        {
          t: "Receipt was met; the missed target alone does not show breach of the effort duty",
          ok: true,
          why: "Ensure specifies the first outcome. Seek to focuses on pursuit of the second.",
          at: [1, 2]
        },
        {
          t: "Both duties were breached because every target in the clause was binding",
          why: "The receipt requirement was met and the deadline uses seek to."
        },
        {
          t: "Neither clause imposes a duty because both follow shall in the same sentence",
          why: "Shall binds the office to ensure receipt and to seek timely decisions."
        },
        {
          t: "The office may ignore timeliness entirely after acknowledging every application",
          why: "The clauses impose separate obligations."
        }
      ]
    },
    {
      id: "m3.d11", tier: 4, concept: "discretion", p: "op-effort", hl: [4, 5, 6],
      ask: "Under subsections (d)–(f), which reading correctly pairs each publication requirement with its qualifier?",
      opts: [
        { t: "Evaluation datasets as practicable, summaries as appropriate, and additional datasets as the Director finds appropriate", ok: true, why: "The three subsections use distinct qualifiers in that order.", at: [4, 5, 6] },
        { t: "Evaluation datasets as appropriate, summaries as practicable, and additional datasets as the Director finds appropriate", why: "The first two qualifiers are swapped." },
        { t: "Evaluation datasets as the Director finds appropriate, summaries as appropriate, and additional datasets as practicable", why: "This transfers the specific discretion in (f) to (d)." },
        { t: "Evaluation datasets as practicable, summaries as the Director finds appropriate, and additional datasets as appropriate", why: "Only (f) expressly assigns the appropriateness determination to the Director." },
      ],
    },
    {
      id: "m3.d12",
      tier: 4,
      concept: "effect",
      p: "tid-enforce",
      hl: [
        1,
        2
      ],
      ask: "What effect does paragraph (1) assign to failure to reasonably comply with subsection (a)?",
      opts: [
        {
          t: "Treat it as a violation of the specified FTC rule",
          ok: true,
          why: "The statute gives that failure the legal treatment of the referenced rule violation.",
          at: [2]
        },
        {
          t: "Wait for the Commission to issue a separate rule",
          why: "The treatment follows from the enacted provision itself."
        },
        {
          t: "Treat every missed request as automatically intentional",
          why: "The text turns on failure to reasonably comply, without an intent finding."
        },
        {
          t: "Treat the complainant as a Commission employee",
          why: "The legal treatment attaches to the compliance failure."
        }
      ]
    },
    {
      id: "m3.d13",
      tier: 4,
      concept: "duty",
      p: "op-limits",
      hl: [
        4,
        5,
        7
      ],
      ask: "An office has no backlog but receives a request for an audit copy. What do (d), (e), and (g) together require?",
      opts: [
        {
          t: "Keep the audit copy while archival remains discretionary",
          ok: true,
          why: "The request activates must retain. A backlog would separately activate (e).",
          at: [7]
        },
        {
          t: "Archive all files and keep the audit copy",
          why: "The request does not activate the backlog-triggered command to archive.",
          at: [5]
        },
        {
          t: "Archive all files but discard the audit copy",
          why: "This reverses both operative effects."
        },
        {
          t: "Neither keep nor archive anything until there is a backlog",
          why: "The audit-copy duty has its own trigger."
        }
      ]
    },
    {
      id: "m3.d14",
      tier: 4,
      concept: "permission",
      p: "ndaa-data-council",
      hl: [
        2,
        3,
        5
      ],
      ask: "Counsel says the council must approve the Chief Officer’s access before any data can be accessed. What does the excerpt itself support?",
      opts: [
        {
          t: "Access is permissive and conditioned on consistency with the cited section",
          ok: true,
          why: "The access clause states the condition. The council clause establishes a separate body.",
          at: [2]
        },
        {
          t: "Access is mandatory once the council approves",
          why: "The access clause uses may and does not state that trigger."
        },
        {
          t: "Access is permissive once council approval replaces the cited condition",
          why: "The consistency condition remains in the text."
        },
        {
          t: "Access is mandatory once the Secretary establishes the council",
          why: "The council establishment duty does not change the access modal.",
          at: [5]
        }
      ]
    },
    {
      id: "m3.d15",
      tier: 4,
      concept: "prohibition",
      p: "tid-notice",
      hl: [
        9,
        10,
        11
      ],
      ask: "After a valid request, the platform removes the identified item but makes no effort on known identical copies. Does the excerpt’s duty end with the removal?",
      opts: [
        {
          t: "No. It must also make reasonable efforts concerning known identical copies",
          ok: true,
          why: "Subparagraphs (A) and (B) are both required.",
          at: [10, 11]
        },
        {
          t: "Yes. Efforts on copies are only permitted",
          why: "The shall in the lead-in covers both subparagraphs."
        },
        {
          t: "No. It must guarantee every identical copy is removed",
          why: "Subparagraph (B) requires reasonable efforts as to known identical copies."
        },
        {
          t: "Yes. Copies are covered only by a separate request for each one",
          why: "Paragraph (3) links both duties to the same valid request.",
          at: [9]
        }
      ]
    },
    {
      id: "m3.d16",
      tier: 4,
      concept: "effort",
      p: "initiative-task-force",
      hl: [
        4,
        5,
        6
      ],
      ask: "The task force investigates feasibility but finds the resource impractical. Which obligation remains explicit?",
      opts: [
        {
          t: "Propose a roadmap addressing establishment and sustainment",
          ok: true,
          why: "The feasibility inquiry and roadmap are joined by and.",
          at: [5, 6]
        },
        {
          t: "Establish the resource despite the finding",
          why: "The statute requires a task force and a roadmap."
        },
        {
          t: "Propose a roadmap only if the Director finds establishment feasible",
          why: "The displayed text provides no feasibility trigger for the roadmap."
        },
        {
          t: "Sustain the resource without proposing a roadmap",
          why: "Sustainment is a roadmap topic."
        }
      ]
    },
    {
      id: "m3.d17",
      tier: 5,
      concept: "discretion",
      p: "ndaa-asean-override",
      hl: [
        3,
        4,
        10
      ],
      ask: "Does the Secretary’s necessity judgment in paragraph (6) apply to the research grants listed in paragraph (1)?",
      opts: [
        {
          t: "Not by that clause; it qualifies other activities under (6)",
          ok: true,
          why: "The necessity language sits inside the last enumerated function.",
          at: [10]
        },
        {
          t: "Yes; it is a condition on all functions listed in subsection (c)",
          why: "It does not appear in the lead-in governing the list.",
          at: [4]
        },
        {
          t: "Yes; the determination is required before the partnership can form",
          why: "The partnership power is in (b), outside the qualifier.",
          at: [3]
        },
        {
          t: "No; paragraph (6) assigns the necessity judgment to the Center",
          why: "The Secretary is the actor whose judgment matters under (6)."
        }
      ]
    },
    {
      id: "m3.d18",
      tier: 5,
      concept: "effect",
      p: "op-status",
      hl: [
        3,
        4,
        5
      ],
      ask: "A provider is treated as an agency solely for filing. Does that deeming rule also make all its deposits appropriations?",
      opts: [
        {
          t: "No. The provider classification and deposit treatment have separate scopes",
          ok: true,
          why: "One rule applies to filing actors while another applies to deposits for reporting.",
          at: [3, 4]
        },
        {
          t: "Yes. Agency status automatically controls all deposit treatment",
          why: "The deemed status is limited to filing."
        },
        {
          t: "Yes. A deposit becomes an appropriation whenever a provider files",
          why: "The filing clause includes no such fiscal consequence."
        },
        {
          t: "No. The deposit rule itself applies to filing only",
          why: "The deposit rule names reporting as its scope."
        }
      ]
    },
    {
      id: "m3.g1",
      tier: 5,
      concept: "duty",
      p: "op-limits",
      hl: [
        5,
        7
      ],
      ask: "An office receives an audit request and a backlog appears on the same day. Which duties are activated?",
      opts: [
        {
          t: "Archive under (d) and retain an audit copy",
          ok: true,
          why: "Two independent triggers are satisfied.",
          at: [5, 7]
        },
        {
          t: "Archive instead of retaining the copy",
          why: "Nothing makes the archival duty supersede retention."
        },
        {
          t: "Retain the copy while archival stays optional",
          why: "The backlog triggers (e) even though (d) starts as an authority.",
          at: [4]
        },
        {
          t: "Archive only the audit copy and discard the remaining files",
          why: "The copy condition governs retention, not the scope of archival."
        }
      ]
    },
    {
      id: "m3.g2",
      tier: 5,
      concept: "permission",
      p: "ndaa-asean-override",
      hl: [
        3,
        4,
        5
      ],
      ask: "Which statement best distinguishes the grant in (c)(1) from the partnership in (b)?",
      opts: [
        {
          t: "The Center may grant funds after establishment, and the Secretary may enter the partnership",
          ok: true,
          why: "Each provision gives a different actor an authority.",
          at: [3, 5]
        },
        {
          t: "The Secretary must establish a partnership, and the Center must grant funds",
          why: "Neither provision states a mandate."
        },
        {
          t: "The Secretary may award the Center’s grants, and the Center may enter the partnership",
          why: "This swaps the actors assigned to the two actions."
        },
        {
          t: "The partnership must award funds before the Secretary may establish it",
          why: "No grant condition appears in the establishment provision."
        }
      ]
    },
    {
      id: "m3.g3", tier: 5, concept: "prohibition", p: "op-limits", hl: [1, 2, 3, 6],
      ask: "A contractor acting in that capacity delivers only an anonymized summary on a public website outside the secure portal. Which prohibition does that conduct breach?",
      opts: [
        { t: "Subsection (f), delivery outside the secure portal", ok: true, why: "The summary is anonymized, but the contractor must still use the secure portal.", at: [6] },
        { t: "Subsection (b), disclosure of raw responses", why: "The contractor delivered an anonymized summary, with no raw responses disclosed.", at: [2] },
        { t: "Subsection (c), public release by the Office", why: "The contractor is not the Office, and the material is not a raw response.", at: [3] },
        { t: "Subsection (a), disclosure by agency staff", why: "Neither the stated actor nor the material falls within (a).", at: [1] },
      ],
    },
    {
      id: "m3.g4",
      tier: 5,
      concept: "effort",
      p: "op-effort",
      hl: [
        1,
        2,
        3,
        4
      ],
      ask: "The office skips acknowledgment, works toward 30 days, and claims all publication is infeasible. Which outcome duty did it plainly miss?",
      opts: [
        {
          t: "Ensure every applicant receives an acknowledgment",
          ok: true,
          why: "The acknowledgment obligation is framed as an outcome without a feasibility qualifier.",
          at: [1]
        },
        {
          t: "Seek to decide every case within 30 days",
          why: "Working toward the deadline is relevant to this separate effort duty.",
          at: [2]
        },
        {
          t: "Endeavor to publish statistics each week",
          why: "This describes effort, and the facts do not establish what effort was made.",
          at: [3]
        },
        {
          t: "Publish datasets to the maximum extent practicable",
          why: "The facts do not establish any amount of practicable publication.",
          at: [4]
        }
      ]
    },
    {
      id: "m3.g5",
      tier: 5,
      concept: "discretion",
      p: "op-effort",
      hl: [
        4,
        5,
        6
      ],
      ask: "Why can the Director choose zero additional datasets under (f) while (d) still applies?",
      opts: [
        {
          t: "The finding under (f) governs additional datasets only",
          ok: true,
          why: "The express judgment in (f) does not carry back to the practicability standard in (d).",
          at: [6]
        },
        {
          t: "Choosing zero under (f) makes publication under (d) discretionary",
          why: "The provisions give distinct instructions."
        },
        {
          t: "The Director’s choice under (f) establishes impracticability under (d)",
          why: "The two provisions use different criteria."
        },
        {
          t: "Only (d) covers additional datasets and (f) governs summaries",
          why: "That reverses the categories the text names."
        }
      ]
    },
    {
      id: "m3.g6",
      tier: 5,
      concept: "effect",
      p: "tid-enforce",
      hl: [
        2,
        4,
        5,
        6
      ],
      ask: "Does treating the failure as a rule violation replace other Federal Trade Commission authority?",
      opts: [
        {
          t: "No. Existing authority is expressly preserved",
          ok: true,
          why: "Paragraph (1) assigns treatment and subparagraph (C) preserves other authority.",
          at: [2, 5]
        },
        {
          t: "Yes. The assigned treatment becomes the sole source of authority",
          why: "The preservation language forecloses that reading."
        },
        {
          t: "No. Existing authority survives only for organizations outside ordinary jurisdiction",
          why: "The preservation clause is general. The nonprofit provision addresses a different issue.",
          at: [6]
        },
        {
          t: "Yes. Existing authority survives only if the Commission incorporates it by rule",
          why: "The Act preserves it directly."
        }
      ]
    },
    {
      id: "m3.g7",
      tier: 4,
      concept: "duty",
      p: "chips-nist-report",
      hl: [
        2,
        3,
        4
      ],
      ask: "A report describes personnel-sharing obstacles but omits projects disrupted by them. Which part remains unmet?",
      opts: [
        {
          t: "Paragraph (2)’s project-description requirement",
          ok: true,
          why: "The minimum includes both an assessment and descriptions of disrupted projects.",
          at: [4]
        },
        {
          t: "Paragraph (1)’s personnel-sharing requirement",
          why: "The report does discuss that issue.",
          at: [3]
        },
        {
          t: "Only the deadline in the opening sentence",
          why: "The stated defect concerns content, not timing."
        },
        {
          t: "No requirement, because at a minimum makes the list illustrative",
          why: "At a minimum makes the enumerated content a floor."
        }
      ]
    },
    {
      id: "m3.g8",
      tier: 5,
      concept: "permission",
      p: "pr-body",
      hl: [
        10,
        11,
        12
      ],
      ask: "Does permission for joint testing authorize testing a system used solely for national security under the pilot?",
      opts: [
        {
          t: "The permission concerns testing already required under (a), which (b) excepts here",
          ok: true,
          why: "The words testing required under subsection (a) carry the exception through.",
          at: [11, 12]
        },
        {
          t: "Yes, if an eligible small agency requests it",
          why: "The rule applies to required testing and adds no request trigger."
        },
        {
          t: "Yes, because permission in (c) overrides (b)",
          why: "No override appears in the joint-testing rule."
        },
        {
          t: "The exception disappears only when both agencies have fewer than 500 employees",
          why: "The text has no two-agency size test or exception override."
        }
      ]
    },
    {
      id: "m3.g9",
      tier: 5,
      concept: "effect",
      p: "op-status",
      hl: [
        1,
        3,
        4,
        5
      ],
      ask: "Which paired effect occurs directly, and which requires a later actor’s treatment?",
      opts: [
        {
          t: "The fund is established directly. The Director must treat proceeds as offsets for reporting",
          ok: true,
          why: "Hereby creates the fund. Shall treat directs the Director’s handling of proceeds.",
          at: [1, 3]
        },
        {
          t: "The Director must establish the fund. Proceeds become offsets for every purpose",
          why: "This changes both the actor and scope."
        },
        {
          t: "The account opens when the Director first files. Provider status changes for all purposes",
          why: "Neither condition is in the text."
        },
        {
          t: "The provider establishes the fund. Deposit classification is optional",
          why: "The fund is created by the statute and the classification is mandatory for reporting."
        }
      ]
    },
    {
      id: "m3.g10",
      tier: 5,
      concept: "discretion",
      p: "chips-disclosure-rule",
      hl: [
        2
      ],
      ask: "An official says title IV both compels disclosure and forbids voluntary release of material exempt under the cited provision. What does § 10407 address?",
      opts: [
        {
          t: "It precludes reading the title to compel disclosure of exempt material",
          ok: true,
          why: "The rule controls construction of required disclosure. It says nothing here about voluntary release.",
          at: [2]
        },
        {
          t: "It prohibits voluntary release while preserving a disclosure mandate",
          why: "That reverses the sentence’s treatment of compelled disclosure."
        },
        {
          t: "It removes the underlying exemption if title IV addresses the material",
          why: "The rule preserves the effect of the exemption for this purpose."
        },
        {
          t: "It precludes compelled disclosure under every federal law",
          why: "The text limits its instruction to this title."
        }
      ]
    }
  ]
}
