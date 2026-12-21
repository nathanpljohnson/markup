import type { Module } from '../types'

export const m5: Module = {
  id: "m5",
  num: 5,
  title: "Definitions",
  blurb: "Trace a defined term to its scope, exclusions, and borrowed meanings before classifying a real or hypothetical case.",
  objectives: ["Apply means and includes", "Find the boundary of a definition", "Trace nested terms", "Read the borrowed provision", "Resolve a local parenthetical", "Apply default rules in context"],
  concepts: [
    {
      id: 'operators',
      title: 'Apply means and includes',
      p: 'def-lab',
      look: 'Look at the verb in each definition: “means” or “includes”.',
      stops: [
        {
          at: [1, 1], t: '“Means” closes the list',
          says: 'A system has to pass both tests: meet the section 9401(3) definition and be used to recommend eligibility for a benefit. Nothing else counts.',
        },
        {
          at: [4, 4], t: '“Includes” leaves it open',
          says: 'Benchmark results and protocols count, and other things might too.',
          change: '“Means benchmark results and evaluation protocols” would leave out everything else.',
        },
      ],
      check: 'm5.c1',
    },
    {
      id: 'scope',
      title: 'Find the boundary of a definition',
      p: 'def-scope',
      look: 'The same term is defined three times. Check how far each definition reaches.',
      stops: [
        {
          at: [2, 3], t: 'Title I’s meaning',
          says: '{In this title} covers section 101, so its list holds only public research institutions approved under section 104.',
        },
        {
          at: [5, 6], t: 'Title II’s meaning',
          says: 'The same words now mean an accredited university or a State agency. Section 201 uses this meaning.',
        },
        {
          at: [7, 7], t: 'One section goes its own way',
          says: '{In this section} narrows it to State agencies, but only inside section 210.',
          why: 'When a narrow definition and a wide one both seem to fit, use the narrower one inside its own unit.',
        },
      ],
      check: 'm5.c2',
    },
    {
      id: 'chain',
      title: 'Trace nested terms',
      p: 'def-lab',
      look: 'Start at “covered applicant” and work back up. Each term leans on the one before.',
      stops: [
        {
          at: [1, 1], t: 'Link one: covered model',
          says: 'The base of the chain. If the system isn’t a covered model, nothing below applies.',
        },
        {
          at: [2, 2], t: 'Link two: covered service',
          says: 'It uses a covered model for an agency.',
        },
        {
          at: [3, 3], t: 'Link three: covered applicant',
          says: 'It runs a covered service. But a subcontractor that provides {only data storage} is out, and the chain stops there.',
        },
      ],
      check: 'm5.c3',
    },
    {
      id: 'borrow',
      title: 'Read the borrowed provision',
      p: 'initiative-defs-code',
      look: 'Another law borrows this definition by citing its number. Read the real thing.',
      stops: [
        {
          at: [1, 2], t: 'The number depends on the book',
          says: 'This is section 9401 of title 15. The Act that created it uses a different section number for the same text. When a bill borrows a definition, check which source it cites and which version applies.',
        },
        {
          at: [7, 8], t: 'The definition being borrowed',
          says: 'A machine-based system, with goals set by people, that makes predictions, recommendations, or decisions.',
        },
        {
          at: [9, 11], t: 'Three uses of its inputs',
          says: '{and} joins them: perceive, turn that into models, and use the models to form options.',
        },
      ],
      check: 'm5.c4',
    },
    {
      id: 'local',
      title: 'Resolve a local parenthetical',
      p: 'def-lab',
      look: 'Some definitions hide in the middle of a sentence. Find one.',
      stops: [
        {
          at: [5, 5], t: '“Repository”, for this section',
          says: 'The definition comes with its reach: {In this section}.',
        },
        {
          at: [6, 6], t: '“Director”, set in parentheses',
          says: '{in this section referred to as the} makes a short name on the spot. It works from here on, and only in this section.',
        },
      ],
      check: 'm5.c5',
    },
    {
      id: 'defaults',
      title: 'Apply default rules in context',
      p: 'usc-1-1',
      look: 'If a bill doesn’t define a word, these rules fill the gap.',
      stops: [
        {
          at: [2, 2], t: 'Only a default',
          says: '{unless the context indicates otherwise} means the bill’s own words come first.',
        },
        {
          at: [3, 4], t: 'One can mean many',
          says: 'Singular covers plural, and plural covers singular. So a rule about “a report” can cover several.',
        },
        {
          at: [5, 5], t: 'Present covers future',
          says: '“A platform that serves the public” includes one that starts next year.',
        },
        {
          at: [6, 6], t: '“Person” includes companies',
          says: 'Corporations and partnerships count, along with individuals.',
          more: 'A bill can define “person” more narrowly. Then its own definition wins.',
        },
      ],
      check: 'm5.c6',
    },
  ],
  drill: ["m5.d1", "m5.d2", "m5.d3", "m5.d4", "m5.d5", "m5.d6", "m5.d7", "m5.d8", "m5.d9", "m5.d10", "m5.d11", "m5.d12", "m5.d13", "m5.d14", "m5.d15", "m5.d16", "m5.d17", "m5.d18"],
  gauntlet: ["m5.g1", "m5.g2", "m5.g3", "m5.g4", "m5.g5", "m5.g6", "m5.g7", "m5.g8", "m5.g9", "m5.g10"],
  questions: [
    {
      id: "m5.c1", tier: 3, concept: "operators", p: "evaluation-materials",
      ask: "The office uses a calibration log to rerun a completed evaluation. It also prepares a cost estimate justifying its budget. Which record can be treated as evaluation material?",
      opts: [
        { t: "The calibration log only", ok: true, why: "The log helps reproduce the test. The cost estimate falls under the express budget exclusion.", at: [1] },
        { t: "The cost estimate only", why: "Work on the evaluation budget is expressly excluded. A reproducibility log can qualify without being listed.", at: [2] },
        { t: "Both records", why: "The nonexclusive examples permit the log, but the express exclusion removes the cost estimate." },
        { t: "Neither record", why: "The word “includes” leaves room for other records that satisfy the general definition." },
      ],
    },
    {
      id: "m5.c2", tier: 3, concept: "scope", p: "def-scope", hl: [2, 3, 6],
      ask: "Which definition applies to eligible providers in section 101?",
      opts: [
        { t: "A public research institution approved under section 104", ok: true, why: "Section 108 defines the term throughout title I.", at: [3] },
        { t: "An accredited university or a State agency, as section 209 says", why: "Section 209 scopes that meaning to title II.", at: [6] },
        { t: "A State agency only, under the section 210 definition", why: "That definition is local to section 210.", at: [7] },
        { t: "Any provider on the Director’s list of eligible providers", why: "The later title I definition supplies the criteria.", at: [2] },
      ],
    },
    {
      id: "m5.c3", tier: 3, concept: "chain", p: "def-lab", hl: [1, 2, 3],
      ask: "A service deploys a qualifying system for an agency, but it recommends only building maintenance. Is its operator covered by this chain?",
      opts: [
        { t: "No, the model fails the benefit-eligibility use condition", ok: true, why: "The service definition depends on a covered model.", at: [1] },
        { t: "Yes, because the system otherwise qualifies under title 15", why: "The borrowed meaning is only the first model condition." },
        { t: "Yes, because the service deploys it for an agency", why: "The deployment also needs to involve a covered model.", at: [2] },
        { t: "No, because the service has to be operated by an agency", why: "The service must deploy for an agency. Its operator can be another person." },
      ],
    },
    {
      id: "m5.c4", tier: 3, concept: "borrow", p: "initiative-defs-act", hl: [8, 9, 10, 11],
      ask: "Which feature of the cited definition distinguishes a qualifying system’s use of inputs?",
      opts: [
        { t: "The inputs support perception, abstraction, and model inference", ok: true, why: "The lead-in and three subparagraphs describe those uses.", at: [9, 10, 11] },
        { t: "The system must rely solely on machine inputs", why: "The text specifies machine and human-based inputs." },
        { t: "The system must operate only in virtual environments", why: "Real as well as virtual environments appear in the text." },
        { t: "The system predicts only after receiving new objectives from Congress", why: "The definition states no origin of the objectives." },
      ],
    },
    {
      id: "m5.c5", tier: 3, concept: "local", p: "def-lab", hl: [5, 6],
      ask: "Where must the NIST Director publish the protocols under the displayed provision?",
      opts: [
        { t: "In the Archivist’s public archive", ok: true, why: "Repository has the defined local meaning.", at: [5, 6] },
        { t: "In any public NIST collection", why: "The definition specifies the archive’s custodian." },
        { t: "In an internal archive maintained by the Archivist", why: "The definition requires public access." },
        { t: "In a public archive maintained by another agency", why: "The definition specifies the Archivist." },
      ],
    },
    {
      id: "m5.c6", tier: 3, concept: "defaults", p: "def-lab", hl: [3, 7],
      ask: "Can a corporation count as the person operating a covered service?",
      opts: [
        { t: "Yes, subject to the context and the specific exclusion", ok: true, why: "The default definition of person includes corporations.", at: [3, 7] },
        { t: "No, only natural people count as persons", why: "The default law includes certain entities." },
        { t: "Yes, even if it qualifies only as a storage subcontractor", why: "The local exclusion still applies." },
        { t: "No, unless it operates through a partnership", why: "Corporations qualify under the default without that condition." },
      ],
    },
    {
      id: "m5.d1", tier: 3, concept: "operators", p: "initiative-defs-code-rest", hl: [1],
      ask: "Which two groups does the community-college definition expressly name after “including”?",
      opts: [
        { t: "Two-year Tribal colleges or universities under the cited law and public two-year State institutions", ok: true, why: "The clause names both groups and cites the law that identifies the Tribal institutions.", at: [1] },
        { t: "Two-year Tribal colleges or universities under the cited law and private two-year State institutions", why: "The second group is expressly limited to public institutions." },
        { t: "Two-year Tribal colleges or universities under the cited law and public four-year State institutions", why: "The second group is described as two-year institutions." },
        { t: "All Tribal colleges or universities and public two-year State institutions", why: "The first group specifies two-year institutions under the cited law." },
      ],
    },
    {
      id: "m5.d2", tier: 3, concept: "scope", p: "def-scope", hl: [4, 5, 6, 7],
      ask: "Can an accredited university that is not a State agency qualify for a section 201 transfer?",
      opts: [
        { t: "Yes; section 209 supplies the title II definition", ok: true, why: "An accredited university is a named option in the title-wide definition.", at: [6] },
        { t: "No; section 210 removes universities throughout title II", why: "The exclusion by definition is local to section 210.", at: [7] },
        { t: "Yes, but only if approved under section 104", why: "That test comes from title I." },
        { t: "No; universities are omitted from title II", why: "Section 209 expressly names accredited universities." },
      ],
    },
    {
      id: "m5.d3", tier: 3, concept: "chain", p: "def-lab", hl: [1, 2, 3],
      ask: "A subcontractor provides only storage for a service that deploys a covered model. Is the subcontractor a covered applicant?",
      opts: [
        { t: "No; the storage-only carveout excludes it", ok: true, why: "The exclusion applies even if the service otherwise qualifies.", at: [3] },
        { t: "Yes; its service uses a qualifying model", why: "The local carveout still needs to be applied." },
        { t: "Yes, because an entity can count as a person", why: "The default person definition does not override the carveout." },
        { t: "No; the definition excludes every subcontractor", why: "The stated exclusion is limited to storage-only providers." },
      ],
    },
    {
      id: "m5.d4", tier: 3, concept: "borrow", p: "initiative-defs-code", hl: [3, 4],
      ask: "The enacted definition in section 5002(1) points to Act § 5104(a). Which Code reference does the codified definition give for that same establishing provision?",
      opts: [
        { t: "15 U.S.C. § 9414(a)", ok: true, why: "The named committee is the link between the Act reference and the Code cross-reference. “This title” is title 15.", at: [4] },
        { t: "15 U.S.C. § 9401(1)", why: "That is where the definition is classified. The question asks for the provision establishing the committee." },
        { t: "15 U.S.C. § 9414(b)", why: "The Code definition expressly points to subsection (a)." },
        { t: "15 U.S.C. § 5104(a)", why: "This carries the enacted section number into the Code. The displayed Code reference uses § 9414(a)." },
      ],
    },
    {
      id: "m5.d5", tier: 3, concept: "local", p: "def-lab", hl: [6],
      ask: "Can another section use Director to mean a different officer?",
      opts: [
        { t: "Yes; this parenthetical governs its own section", ok: true, why: "The phrase expressly limits the shorthand’s scope.", at: [6] },
        { t: "No; a parenthetical always governs the whole Act", why: "Its explicit local scope controls." },
        { t: "Yes, but only if the definition is printed in a Code note", why: "Scope depends on the language rather than placement in a note." },
        { t: "No; the NIST Director holds the sole possible meaning", why: "Officer titles are context-dependent." },
      ],
    },
    {
      id: "m5.d6", tier: 3, concept: "defaults", p: "def-lab", hl: [7, 8],
      ask: "One operator controls two services. Can the singular-includes-plural default satisfy the explicit one-service condition?",
      opts: [
        { t: "No. Only one supplies contrary context", ok: true, why: "An express numerical limit displaces the ordinary default for this rule.", at: [8] },
        { t: "Yes. Singular always includes plural", why: "The default applies unless the context indicates otherwise." },
        { t: "Yes, if the same person controls both", why: "Common control does not remove the numerical limit." },
        { t: "No. A service cannot be owned or controlled", why: "The provision expressly contemplates ownership or control." },
      ],
    },
    {
      id: "m5.d7", tier: 4, concept: "operators", p: "def-lab", hl: [1, 4],
      ask: "How do the two definitions handle an unlisted example?",
      opts: [
        { t: "It might count as evaluation material, but a model must meet both tests", ok: true, why: "Includes leaves its list open while means supplies the criteria for a model.", at: [1, 4] },
        { t: "It may qualify under both without meeting either stated model test", why: "The means definition still controls the model." },
        { t: "It is barred under both definitions", why: "The evaluation materials list is nonexclusive." },
        { t: "It can qualify as a model only if it is also listed evaluation material", why: "The two definitions are independent." },
      ],
    },
    {
      id: "m5.d8", tier: 4, concept: "scope", p: "def-scope", hl: [2, 3, 5, 6, 7],
      ask: "The same university meets title I’s approval test and title II’s accreditation test. Where does it still fail the local test if it is not a State agency?",
      opts: [
        { t: "Section 210", ok: true, why: "The title II section-specific definition narrows that provision.", at: [7] },
        { t: "Section 101", why: "It meets the given title I approval test.", at: [2] },
        { t: "Section 201", why: "The title II default includes accredited universities.", at: [5] },
        { t: "Every title II provision", why: "The section 210 definition is local." },
      ],
    },
    {
      id: "m5.d9", tier: 4, concept: "chain", p: "def-lab", hl: [1, 2, 3],
      ask: "A corporation deploys a qualifying model for an agency only to recommend federal benefit eligibility. What else should you check before classifying it as a covered applicant?",
      opts: [
        { t: "Whether it operates the service and falls within the carveout", ok: true, why: "The applicant definition adds an operator criterion and an exclusion.", at: [3] },
        { t: "Whether it is a public agency itself", why: "The service is deployed for the agency, without requiring agency ownership." },
        { t: "Whether it publishes its protocols in the repository", why: "Publication is a separate duty assigned to the Director." },
        { t: "Whether the system recommends only State benefits", why: "The given use is a federal benefit use." },
      ],
    },
    {
      id: "m5.d10", tier: 4, concept: "borrow", p: "initiative-defs-act", hl: [6],
      ask: "Why does the enacted definition of Advisory Committee refer to section 5104(a), while 15 U.S.C. § 9401(1) refers to section 9414(a)?",
      opts: [
        { t: "These are the Act and Code locations of the corresponding establishing provision", ok: true, why: "The codified definition uses Code numbering.", at: [6] },
        { t: "The Code creates a second advisory committee", why: "The two versions point to the same statutory body." },
        { t: "Congress repealed the enacted definition when it assigned a Code number", why: "Different locators can describe the same provision." },
        { t: "The first citation points to the title 15 section", why: "The enrolled text cites its own Act provision." },
      ],
    },
    {
      id: "m5.d11", tier: 4, concept: "local", p: "def-lab", hl: [5, 6],
      ask: "A compliance memo assigns publication under subsection (f) to the Archivist because the protocols go into the Archivist’s repository. Which reading follows the local definitions?",
      opts: [
        { t: "The NIST Director publishes, and the Archivist maintains the repository.", ok: true, why: "The parenthetical identifies the publishing actor. Subsection (e) identifies who maintains the destination.", at: [5, 6] },
        { t: "The Archivist publishes, and the NIST Director maintains the repository.", why: "This reverses the roles assigned in the two lines." },
        { t: "The NIST Director publishes and maintains the repository.", why: "The actor assignment is right, but (e) assigns repository maintenance to the Archivist." },
        { t: "The Archivist publishes and maintains the repository.", why: "The Archivist maintains the archive. The defined Director has the publication duty." },
      ],
    },
    {
      id: "m5.d12", tier: 4, concept: "defaults", p: "def-lab", hl: [1, 3, 7],
      ask: "An operator begins its qualifying service next year. Does the present-tense operates alone bar coverage?",
      opts: [
        { t: "No, the federal default includes future operation unless context indicates otherwise", ok: true, why: "The present tense does not inherently freeze eligibility as of enactment.", at: [3] },
        { t: "Yes, all applicants must already operate qualifying services on the date of enactment", why: "The use of present tense does not establish an enactment cutoff." },
        { t: "No, planned future operation overrides every other eligibility test in the section", why: "All remaining criteria still apply." },
        { t: "Yes, unless the operator is a natural person rather than an entity", why: "The tense default does not depend on entity type." },
      ],
    },
    {
      id: "m5.d13", tier: 4, concept: "operators", p: "initiative-defs-code-rest", hl: [1, 8],
      ask: "If a private university offers associate degrees, does that alone satisfy the shown definition of community college?",
      opts: [
        { t: "No; public status and the predominant degree conditions matter", ok: true, why: "Offering an associate degree alone omits the stated institutional criteria.", at: [1] },
        { t: "Yes; any associate-degree program is sufficient", why: "The definition looks to the predominantly awarded degree and public status." },
        { t: "Yes; the separate institutional definition displaces the community college criteria", why: "The provision expressly supplies the latter criteria." },
        { t: "No; there is an express exclusion for all universities", why: "Some Tribal Colleges or Universities are specifically included." },
      ],
    },
    {
      id: "m5.d14", tier: 4, concept: "scope", p: "division-scope",
      ask: "A public library has neither a federal accreditation nor a private sponsor. Is it eligible under Division B’s § 202?",
      opts: [
        { t: "Yes. Division B covers public libraries without that accreditation condition.", ok: true, why: "The procurement provision is in Division B. Division A’s accreditation condition stays within Division A.", at: [4] },
        { t: "No. Division A’s accreditation condition also applies in Division B.", why: "Division A limits its definition to its own division.", at: [2] },
        { t: "Yes, but only if a private sponsor is later identified.", why: "Division B’s definition does not impose a sponsorship condition." },
        { t: "No. Division B recognizes only accredited laboratories.", why: "That category comes from Division A’s definition." },
      ],
    },
    {
      id: "m5.d15", tier: 4, concept: "chain", p: "initiative-defs-code-rest", hl: [2, 3, 4],
      ask: "What mistake turns the Initiative Office into a Research Institute in a summary?",
      opts: [
        { t: "Following the definition for Institute instead of Initiative Office", ok: true, why: "Those entries use distinct establishing provisions.", at: [4] },
        { t: "Following the section 9412(a) citation for Initiative Office", why: "That is the correct reference for the Office.", at: [3] },
        { t: "Reading both entries within the same chapter", why: "Chapter scope does not collapse distinct terms." },
        { t: "Using Code section numbers for the two entries", why: "The respective references appear in the Code definitions." },
      ],
    },
    {
      id: "m5.d16", tier: 4, concept: "borrow", p: "initiative-defs-code-rest", hl: [5],
      ask: "A research memo checked only 20 U.S.C. § 1001 before excluding a school. What gap prevents the memo from resolving the definition in § 9401?",
      opts: [
        { t: "It may have missed eligible postsecondary vocational institutions under § 1002(c).", ok: true, why: "The definition cites both provisions. Section 1002(c) separately defines postsecondary vocational institutions, so ruling out a school under § 1001 alone leaves that route unchecked.", at: [5] },
        { t: "It may have missed schools covered only by § 1002(a).", why: "The cross-reference identifies subsection (c), rather than subsection (a)." },
        { t: "It checked title 20 rather than the identically numbered provisions in title 15.", why: "The quoted definition expressly places both referenced sections in title 20." },
        { t: "It used the Code instead of the short-title note.", why: "The definition itself supplies Code cross-references. The short-title note is a different locator." },
      ],
    },
    {
      id: "m5.d17", tier: 4, concept: "local", p: "initiative-task-force", hl: [7],
      ask: "If another section refers to Task Force, does this parenthetical by itself settle its meaning there?",
      opts: [
        { t: "No, the parenthetical is scoped to this section", ok: true, why: "The name may also appear elsewhere, but the parenthetical makes “Task Force” shorthand only within section 5106. Read the other section for a direct reference or a definition that carries the name there.", at: [7] },
        { t: "Yes, a capitalized name is necessarily Act-wide", why: "Capitalization does not override scope language." },
        { t: "Yes, because the organization has a formal name", why: "The formal designation and the local shorthand are distinct." },
        { t: "No, because the parenthetical expires when the roadmap is proposed", why: "The text states a section limit rather than a time limit." },
      ],
    },
    {
      id: "m5.d18", tier: 4, concept: "defaults", p: "def-lab", hl: [3, 7, 8],
      ask: "Can a partnership that operates one qualifying service satisfy the person criterion?",
      opts: [
        { t: "Yes; the federal default includes partnerships", ok: true, why: "The applicant must also satisfy the remaining local tests.", at: [7] },
        { t: "No; partnership law requires the partners to apply individually", why: "The applicant definition uses person in its federal statutory sense." },
        { t: "Yes, but only by forming a corporation", why: "The default includes both forms." },
        { t: "No; an applicant must be a federal agency", why: "The agency is the service’s customer under the stated criteria." },
      ],
    },
    {
      id: "m5.g1", tier: 5, concept: "operators", p: "def-lab", hl: [1, 3, 4],
      ask: "A storage-only subcontractor supplies unlisted evaluation materials. Does that fact override the applicant exclusion?",
      opts: [
        { t: "No; the applicant carveout still applies", ok: true, why: "The materials classification does not alter the applicant definition.", at: [3] },
        { t: "Yes; includes also expands the term covered applicant", why: "The open list belongs to evaluation materials only.", at: [4] },
        { t: "Yes, if the subcontractor’s materials are unique", why: "The applicant carveout contains no uniqueness exception." },
        { t: "No; unlisted materials can never be included", why: "The materials list is open." },
      ],
    },
    {
      id: "m5.g2", tier: 5, concept: "scope", p: "applicant-scope",
      ask: "Four entities apply for the equipment grant in subsection (b). Which pair is eligible under the section’s definitions?",
      opts: [
        { t: "A public university and a nonprofit laboratory", ok: true, why: "Subsection (b) expands the category to nonprofit labs while retaining public universities.", at: [1, 2] },
        { t: "A public university and a for-profit laboratory", why: "The expansion applies to nonprofit laboratories." },
        { t: "A private university and a nonprofit laboratory", why: "The special rule adds nonprofit laboratories. It does not expand the university category." },
        { t: "A nonprofit laboratory and a municipal office", why: "The special rule reaches the lab, but a municipal office does not fit either category." },
      ],
    },
    {
      id: "m5.g3", tier: 5, concept: "chain", p: "def-lab", hl: [1, 2, 3, 8],
      ask: "A qualifying corporation owns and operates one agency service but its system is used only to recommend local permits. Which link fails first from the underlying facts?",
      opts: [
        { t: "Covered model", ok: true, why: "The required use concerns federal benefit eligibility.", at: [1] },
        { t: "Covered applicant because a corporation cannot be a person", why: "The federal default includes corporations." },
        { t: "Covered service because ownership disqualifies its operator", why: "Ownership appears in the practice rule as a qualifying factor." },
        { t: "The one-service condition", why: "Only one service is given.", at: [8] },
      ],
    },
    {
      id: "m5.g4", tier: 5, concept: "borrow", p: "def-lab", hl: [1, 2],
      ask: "A later Act alters 15 U.S.C. § 9401(3). What can you responsibly conclude before examining the amendment and the borrowing language?",
      opts: [
        { t: "Check which version the reference adopts", ok: true, why: "Read the reference, amendment, and effective-date provisions before deciding what applies.", at: [1] },
        { t: "The practice bill necessarily incorporates every future change", why: "The text and interpretive context determine the effect of incorporation." },
        { t: "The original version necessarily governs forever", why: "No express as-of date appears in the excerpt." },
        { t: "The citation now points to a legal nullity", why: "Amending a definition does not by itself eliminate the reference." },
      ],
    },
    {
      id: "m5.g5", tier: 5, concept: "local", p: "def-lab", hl: [5, 6],
      ask: "Which edit would give the parenthetical’s shorthand wider scope without changing who the Director is?",
      opts: [
        { t: "Replace in this section with in this title", ok: true, why: "The referent stays NIST’s Director while the scope changes.", at: [6] },
        { t: "Replace Director of NIST with the Archivist", why: "That changes the assigned officer, not the scope phrase." },
        { t: "Replace shall publish with may publish", why: "That changes the duty, not the scope of the definition." },
        { t: "Replace repository with any public archive", why: "That changes the place of publication." },
      ],
    },
    {
      id: "m5.g6", tier: 5, concept: "defaults", p: "def-lab", hl: [3, 7, 8],
      ask: "A corporation operates two services. Which result follows from the two default-rule issues?",
      opts: [
        { t: "It can be a person, but two services fail the express one-service condition", ok: true, why: "Apply the entity default and the express numerical limit independently.", at: [7, 8] },
        { t: "The corporation cannot be a person, and two services fail", why: "The default includes corporations." },
        { t: "The corporation can be a person, and two services count as one", why: "The explicit numerical condition controls over the number default." },
        { t: "The corporation cannot be a person unless it operates only one service at a time", why: "The number of services does not determine entity status." },
      ],
    },
    {
      id: "m5.g7", tier: 5, concept: "operators", p: "initiative-defs-code", hl: [7, 8, 9, 10, 11],
      ask: "Which reading stays closest to the quoted system definition?",
      opts: [
        { t: "Ordinary meaning cannot replace the stated objectives, outputs, and input uses", ok: true, why: "The definition uses means and gives the features to apply.", at: [8, 9, 10, 11] },
        { t: "The three input uses are only examples, expressly introduced by includes", why: "The connector and lead-in do not use that formulation." },
        { t: "A human recommendation alone, with no machine involved, satisfies the definition", why: "The definition requires a machine-based system." },
        { t: "The system must influence both real and virtual environments at once", why: "The output sentence uses or." },
      ],
    },
    {
      id: "m5.g8", tier: 5, concept: "scope", p: "initiative-defs-act", hl: [5, 8],
      ask: "Could another division borrow this definition even though the lead-in says In this division?",
      opts: [
        { t: "Yes, by expressly incorporating it", ok: true, why: "The local default scope does not bar a cross-reference that borrows the definition elsewhere.", at: [5] },
        { t: "Yes, without any scope or cross-reference language", why: "An explicit local definition does not automatically extend to other divisions." },
        { t: "No, a definition can never be borrowed outside its own division", why: "Federal drafting regularly uses cross-referenced definitions." },
        { t: "No, unless the entire first division is repeated verbatim", why: "A cross-reference can borrow the definition." },
      ],
    },
    {
      id: "m5.g9", tier: 5, concept: "borrow", p: "initiative-defs-code", hl: [5, 6],
      ask: "Which method best determines whether a particular federal body’s leader is an agency head?",
      opts: [
        { t: "Check the body against 5 U.S.C. § 105, then verify the person heads it", ok: true, why: "The provision requires both the borrowed agency category and the officer’s position.", at: [6] },
        { t: "Read the Advisory Committee definition and check who chairs the committee", why: "That is a separate entry.", at: [4] },
        { t: "Assume any government body is an Executive agency and its leader its head", why: "The cross-reference supplies the statutory boundary." },
        { t: "Read the law’s short-title note to see which official signed it", why: "The short title cannot resolve the defined category." },
      ],
    },
    {
      id: "m5.g10", tier: 5, concept: "chain", p: "education-chain",
      ask: "A nonprofit tutoring provider operates inside a school district but is not a public authority and does not qualify under any other branch of § 7801(30). The provider alone supplies the instruction. How does the borrowed definition affect coverage?",
      opts: [
        { t: "The instruction falls outside the definition because the provider fails the agency test.", ok: true, why: "The definition conditions coverage on who provides the education. Operating inside a district does not give the nonprofit the district’s status.", at: [1, 2] },
        { t: "The instruction qualifies because it takes place inside a qualifying district.", why: "The incorporated definition concerns the provider. Geography alone does not supply that status." },
        { t: "The instruction qualifies if the students are enrolled in public schools.", why: "Student enrollment does not cure the provider requirement in § 9401(10)." },
        { t: "The instruction falls outside the definition because only state agencies qualify.", why: "The exclusion follows from the provider’s failure to qualify, while the borrowed provision expressly includes certain local public authorities." },
      ],
    },
  ],
}
