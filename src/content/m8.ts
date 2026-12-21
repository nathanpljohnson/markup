import type { Module } from '../types'

export const m8: Module = {
  id: "m8",
  num: 8,
  title: "Which provision wins",
  blurb: "Resolve overlapping provisions by identifying the conflict, the scope of the priority language, and the rights or rules it preserves.",
  objectives: ["Identify the priority and its scope", "Read interpretive limits before summarizing", "Locate preserved authority", "Distinguish a floor from a ceiling", "Read the trigger and surviving provisions", "Distinguish policy from operative text"],
  concepts: [
    {
      id: 'priority',
      title: 'Identify the priority and its scope',
      p: 'priority-pilot',
      look: 'Two rules collide. Find the words that pick the winner.',
      stops: [
        {
          at: [3, 3], t: '“Subject to”: this one yields',
          says: 'The Secretary may share data, but (b) comes first.',
        },
        {
          at: [4, 4], t: 'What it yields to',
          says: 'No confidentiality agreement, no data.',
        },
        {
          at: [5, 5], t: '“Notwithstanding”: this one wins',
          says: 'It beats any conflicting law, within what the rule covers: sharing anonymized data with the Inspector General. One law is spared. The Records Privacy Act still applies.',
          change: 'Drop {other than the Records Privacy Act}, and this would override that Act too.',
        },
      ],
      check: 'm8.c1',
    },
    {
      id: 'construction',
      title: 'Read interpretive limits before summarizing',
      p: 'chips-disclosure-rule',
      look: 'This section gives no orders. It tells you how not to read the rest.',
      stops: [
        {
          at: [2, 2], t: 'Don’t read in a duty to disclose',
          says: '{Nothing in this title} sets the reach: one title, not the whole law. Within it, you can’t claim some other line forces out information that section 552 protects.',
          why: 'Section 552 of title 5 is the Freedom of Information Act. This line keeps its exemptions in place, so nobody can use the new title to get around them.',
        },
      ],
      check: 'm8.c2',
    },
    {
      id: 'savings',
      title: 'Locate preserved authority',
      p: 'tid-enforce',
      look: 'Find the line that gives power and the line that only protects it.',
      stops: [
        {
          at: [4, 4], t: 'The grant',
          says: 'The FTC {shall enforce this section} with the powers it already uses under its own Act.',
        },
        {
          at: [5, 5], t: 'The savings clause',
          says: 'The FTC keeps whatever authority it has under other laws. This line adds nothing new.',
          change: '“The Commission shall have authority under any other provision of law” would be a grant. {Nothing in this Act shall be construed to limit} only preserves.',
        },
        {
          at: [6, 6], t: 'A second grant',
          says: 'This one reaches nonprofits. It uses {Notwithstanding} to get past limits in the FTC Act.',
        },
      ],
      check: 'm8.c3',
    },
    {
      id: 'states',
      title: 'Distinguish a floor from a ceiling',
      p: 'priority-pilot',
      look: 'Ask whether each line stops states, or lets them go further.',
      stops: [
        {
          at: [7, 7], t: 'No different labels',
          says: '**Express preemption**: the line names the kind of state rule that’s out. It works as a ceiling, because even a stricter state label is barred.',
          change: '“A label less protective than the Federal label” would make it a floor.',
        },
        {
          at: [8, 8], t: 'States can go longer',
          says: 'Two years is the floor. A state may require more.',
        },
        {
          at: [11, 11], t: 'State audits survive, mostly',
          says: 'They stay {to the extent it is consistent with this title}. The part that conflicts doesn’t.',
        },
      ],
      check: 'm8.c4',
    },
    {
      id: 'sever',
      title: 'Read the trigger and surviving provisions',
      p: 'priority-pilot',
      look: 'If a court strikes one part, what’s left?',
      stops: [
        {
          at: [7, 7], t: 'The part at risk',
          says: 'The federal label requirement lives here.',
        },
        {
          at: [9, 9], t: 'A trigger and a list',
          says: 'If section 13’s label requirement falls, sections 10 to 12 and 14 stay. The clause names one ruling and says what survives it. It says nothing about a ruling against any other section.',
          change: '“If any provision of this title is held invalid, the remainder shall not be affected” would cover every ruling.',
        },
      ],
      check: 'm8.c5',
    },
    {
      id: 'nonbinding',
      title: 'Distinguish policy from operative text',
      p: 'priority-pilot',
      look: 'One of these lines changes the law. The other only shares a view.',
      stops: [
        {
          at: [8, 8], t: 'This one does something',
          says: '{may require} confirms a power states can use.',
        },
        {
          at: [10, 10], t: 'This one hopes',
          says: 'Congress thinks states {should} use uniform practices. No state has to. Findings and purposes work the same way: they explain, and they don’t order.',
        },
      ],
      check: 'm8.c6',
    },
  ],
  drill: ["m8.d1", "m8.d2", "m8.d3", "m8.d4", "m8.d5", "m8.d6", "m8.d7", "m8.d8", "m8.d9", "m8.d10", "m8.d11", "m8.d12", "m8.d13", "m8.d14", "m8.d15", "m8.d16", "m8.d17", "m8.d18"],
  gauntlet: ["m8.g1", "m8.g2", "m8.g3", "m8.g4", "m8.g5", "m8.g6", "m8.g7", "m8.g8", "m8.g9", "m8.g10"],
  questions: [
    {
      id: "m8.c1", tier: 3, concept: "priority", p: "priority-pilot", hl: [3, 4],
      ask: "Can the Secretary distribute data to a participant without the agreement?",
      opts: [
        { t: "No; (a) yields to (b)", ok: true, why: "The permission is expressly subject to the agreement requirement.", at: [3, 4] },
        { t: "Yes; (a) overrides (b)", why: "Subject to establishes the reverse priority." },
        { t: "Yes; (b) governs only Inspector General access", why: "The Inspector General authority is in (c)." },
        { t: "No; every agency is barred even after signing", why: "Signing can satisfy (b)." },
      ],
    },
    {
      id: "m8.c2", tier: 3, concept: "construction", p: "chips-disclosure-rule", hl: [2],
      ask: "What reading does § 10407 foreclose?",
      opts: [
        { t: "Title IV compels disclosure of the exempt material", ok: true, why: "The clause addresses requiring public disclosure of that information.", at: [2] },
        { t: "The cited provision remains applicable", why: "The rule expressly relies on the exemption." },
        { t: "Exempt material can ever be disclosed voluntarily", why: "The clause addresses mandatory disclosure." },
        { t: "Later titles may include disclosure provisions", why: "The rule is scoped to this title." },
      ],
    },
    {
      id: "m8.c3", tier: 3, concept: "savings", p: "tid-enforce", hl: [4, 5, 6],
      ask: "Counsel says subparagraph (C) grants a new FTC power to investigate unrelated conduct. What is the better reading?",
      opts: [
        { t: "Subparagraph (C) preserves powers supplied by other law. Subparagraph (D) addresses enforcement under this Act.", ok: true, why: "The savings clause points to preexisting authority. The jurisdiction clause applies to enforcement of this section.", at: [5, 6] },
        { t: "Subparagraph (C) creates the new power. Subparagraph (D) limits it to nonprofit organizations.", why: "The two clauses concern preserved powers and the Act’s enforcement scope, respectively." },
        { t: "Subparagraph (C) replaces powers supplied by other law. Subparagraph (D) re-creates them for nonprofits.", why: "The savings language expressly preserves other powers." },
        { t: "Subparagraph (C) preserves only powers created by this Act. Subparagraph (D) supplies all authority under other laws.", why: "That reverses the statutory scope of both clauses." },
      ],
    },
    {
      id: "m8.c4", tier: 3, concept: "states", p: "priority-pilot", hl: [7],
      ask: "May a city require a different label under § 13?",
      opts: [
        { t: "No; the clause expressly includes political subdivisions", ok: true, why: "A city’s different label falls within the prohibition.", at: [7] },
        { t: "Yes; the clause bars only statewide rules", why: "Political subdivisions are included." },
        { t: "Yes, if the city label is more demanding", why: "Difference, rather than strength, triggers the bar." },
        { t: "No; the city cannot require the same label either", why: "The stated bar concerns a different label." },
      ],
    },
    {
      id: "m8.c5", tier: 3, concept: "sever", p: "priority-pilot", hl: [9],
      ask: "Which event triggers the stated preservation rule?",
      opts: [
        { t: "A holding that the § 13 label requirement is invalid", ok: true, why: "The clause names both the event and provision.", at: [9] },
        { t: "A finding that § 14’s retention period is too short", why: "Section 14 is in the survival list.", at: [8] },
        { t: "Expiration of the pilot", why: "The clause has an invalidity trigger." },
        { t: "Any challenge filed against § 13", why: "Filing is different from a holding." },
      ],
    },
    {
      id: "m8.c6", tier: 3, concept: "nonbinding", p: "priority-pilot", hl: [8, 10],
      ask: "Does § 16 require every State to adopt uniform retention practices?",
      opts: [
        { t: "No; it expresses a sense of Congress", ok: true, why: "The operative retention rule separately permits stricter state requirements.", at: [10] },
        { t: "Yes; the sense clause amends § 14", why: "It supplies no amendatory instruction.", at: [8] },
        { t: "Yes, if a State has already adopted a labeling rule", why: "The statement adds no such condition." },
        { t: "No; § 16 instead requires different retention practices", why: "It does not direct an enforceable result." },
      ],
    },
    {
      id: "m8.d1", tier: 3, concept: "priority", p: "priority-pilot", hl: [5],
      ask: "Two invented laws conflict with an otherwise authorized transfer of anonymized data to the Inspector General. One is the Records Privacy Act. The other is the Agency Records Transfer Act. Which bar does subsection (c) override?",
      opts: [
        { t: "The Agency Records Transfer Act’s bar only", ok: true, why: "The override reaches other conflicting law, but it expressly leaves the Records Privacy Act outside its scope.", at: [5] },
        { t: "The Records Privacy Act’s bar only, since it is named", why: "The named Act is the exception to the override." },
        { t: "Both statutes’ bars to the transfer", why: "The named exception preserves the Records Privacy Act’s bar." },
        { t: "Neither statute’s bar", why: "The Records Privacy Act is spared, but the override reaches the other conflicting statute. The preserved bar may still prevent the transfer." },
      ],
    },
    {
      id: "m8.d2", tier: 3, concept: "construction", p: "priority-pilot", hl: [1, 2],
      ask: "How should a staffer qualify the public evaluation duty?",
      opts: [
        { t: "It does not require public disclosure of unredacted personal records", ok: true, why: "Section 11 constrains the reading of the title-wide duty.", at: [1, 2] },
        { t: "It requires all underlying personal records without redaction", why: "Section 11 rules out that construction." },
        { t: "It applies only when the Inspector General orders publication", why: "No such trigger appears." },
        { t: "It makes all evaluation publication discretionary", why: "The headline duty still uses shall." },
      ],
    },
    {
      id: "m8.d3", tier: 3, concept: "savings", p: "priority-pilot", hl: [6],
      ask: "Does § 12(d) create audit authority for the Comptroller General?",
      opts: [
        { t: "It preserves whatever authority otherwise exists", ok: true, why: "No new grant appears in the sentence.", at: [6] },
        { t: "It grants authority to audit every State agency", why: "That scope is not stated." },
        { t: "It transfers Inspector General authority to GAO", why: "The preservation clause names existing authority only." },
        { t: "It narrows the earlier authority to anonymized data", why: "The provision says nothing limits it." },
      ],
    },
    {
      id: "m8.d4", tier: 3, concept: "states", p: "priority-pilot", hl: [8],
      ask: "Can a State prescribe five years of retention?",
      opts: [
        { t: "Yes; the federal two years operates as a floor in this clause", ok: true, why: "Longer state retention is expressly permitted.", at: [8] },
        { t: "No; two years is the maximum", why: "That would reverse the permission to require longer retention." },
        { t: "Yes; it can also substitute a one-year minimum", why: "The authorization concerns longer retention." },
        { t: "No; stricter state labels and retention are equally barred", why: "The sections treat different standards differently." },
      ],
    },
    {
      id: "m8.d5", tier: 3, concept: "sever", p: "tid-sec4", hl: [12, 13],
      ask: "Does section 5 only preserve the Act’s numbered provisions?",
      opts: [
        { t: "No; it also addresses amendments made by the Act", ok: true, why: "Both categories are expressly named.", at: [13] },
        { t: "Yes; amendments are categorically outside severability", why: "The clause explicitly includes them." },
        { t: "No; it preserves every unrelated Act as well", why: "It names the Act and amendments it makes." },
        { t: "Yes; it reaches only the definitions section", why: "The text is Act-wide." },
      ],
    },
    {
      id: "m8.d6", tier: 3, concept: "nonbinding", p: "pr-body", hl: [5, 6, 7, 8, 9, 10],
      ask: "Which provision actually imposes the pilot testing duty?",
      opts: [
        { t: "Section 4(a)", ok: true, why: "Its shall carry out wording imposes the duty.", at: [10] },
        { t: "Section 2", why: "Its statement uses a finding with should.", at: [6] },
        { t: "Section 3", why: "Its sense language addresses publication.", at: [8] },
        { t: "The table of contents", why: "It lists the later provisions." },
      ],
    },
    {
      id: "m8.d7", tier: 4, concept: "priority", p: "ndaa-asean-override", hl: [3, 4, 5],
      ask: "Where does the notwithstanding language appear?",
      opts: [
        { t: "The Center’s functions in (c)", ok: true, why: "The override qualifies the listed functions.", at: [4] },
        { t: "The Secretary’s partnership authority in (b)", why: "Subsection (b) has a separate grant without that language.", at: [3] },
        { t: "The definition of ASEAN in (a)", why: "No override appears in that definition.", at: [2] },
        { t: "An Act-wide rule preceding every division", why: "The clause appears inside a subsection." },
      ],
    },
    {
      id: "m8.d8", tier: 4, concept: "construction", p: "chips-disclosure-rule", hl: [2],
      ask: "An exempt record has already been voluntarily released. Does § 10407 itself prohibit that release?",
      opts: [
        { t: "No; it governs what can be construed as required", ok: true, why: "The clause leaves voluntary disclosure to applicable law.", at: [2] },
        { t: "Yes; it says exempt records may never be disclosed", why: "The text addresses a disclosure mandate." },
        { t: "Yes; a statute cited in a rule of construction is always a prohibition", why: "The referenced exemption is not the same as an affirmative ban." },
        { t: "No; therefore all voluntary releases are lawful", why: "The construction rule does not decide other authority." },
      ],
    },
    {
      id: "m8.d9", tier: 4, concept: "savings", p: "tid-enforce", hl: [4, 5, 6],
      ask: "What does paragraph (2) do to enforcement against qualifying nonprofits and to FTC powers under other laws?",
      opts: [
        { t: "It extends the section’s enforcement to qualifying nonprofits and preserves other FTC powers.", ok: true, why: "Subparagraph (D) supplies the additional jurisdiction. Subparagraph (C) preserves authority under other laws.", at: [5, 6] },
        { t: "It extends the section’s enforcement to qualifying nonprofits and displaces other FTC powers.", why: "The first clause is right. The savings clause does not displace other power." },
        { t: "It excludes qualifying nonprofits and preserves other FTC powers.", why: "The savings reading is right, but (D) extends enforcement to the named organizations." },
        { t: "It excludes qualifying nonprofits and displaces other FTC powers.", why: "The answer reverses both the jurisdiction extension and the savings clause." },
      ],
    },
    {
      id: "m8.d10", tier: 4, concept: "states", p: "priority-pilot", hl: [7, 8],
      ask: "A State adds a different label and requires an extra year of retention. What is expressly barred?",
      opts: [
        { t: "The different label only", ok: true, why: "The text preserves longer retention.", at: [7] },
        { t: "Both additions", why: "The retention provision expressly permits longer periods." },
        { t: "The added retention only", why: "The different label is the rule expressly barred.", at: [8] },
        { t: "Neither addition", why: "Section 13 expressly preempts the label." },
      ],
    },
    {
      id: "m8.d11", tier: 4, concept: "sever", p: "priority-pilot", hl: [8, 9, 10],
      ask: "Does the express survival list include the sense-of-Congress statement?",
      opts: [
        { t: "No; § 16 is outside the list", ok: true, why: "The text names §§ 10–12 and 14. Other interpretive questions are separate.", at: [9] },
        { t: "Yes; §§ 14–16 survive as a range", why: "Only section 14 follows the first range.", at: [10] },
        { t: "Yes; the whole title survives expressly", why: "The clause supplies a specific list." },
        { t: "No; omission means every other section necessarily falls", why: "Omission from the list alone does not decide that." },
      ],
    },
    {
      id: "m8.d12", tier: 4, concept: "nonbinding", p: "priority-pilot", hl: [8, 10],
      ask: "A State adopts a longer retention period but declines uniform practices. What follows from §§ 14 and 16?",
      opts: [
        { t: "Longer retention is permitted and the sense statement does not bar it", ok: true, why: "The operative clause and policy statement are consistent with that result.", at: [8, 10] },
        { t: "The policy statement preempts the longer period", why: "The statement is nonbinding and § 14 allows the longer period." },
        { t: "Longer retention is required for all States", why: "The clause uses may." },
        { t: "The State must implement uniform practices before changing retention", why: "No such condition links the sections." },
      ],
    },
    {
      id: "m8.d13", tier: 4, concept: "priority", p: "priority-pilot", hl: [3, 4, 5],
      ask: "An Inspector General who has not signed the agency confidentiality agreement requests anonymized data. The Records Privacy Act bars the transfer. Which analysis follows?",
      opts: [
        { t: "No agreement is required for this route, but the privacy bar survives.", ok: true, why: "The separate route in (c) bypasses the (a)–(b) agreement condition and expressly excepts the privacy law from its override.", at: [5] },
        { t: "No agreement is required for this route, and the privacy bar is overridden.", why: "The agreement point is right. The named exception preserves the Records Privacy Act." },
        { t: "The agreement is required for this route, and the privacy bar survives.", why: "The privacy point is right, but (b) limits the participating-agency route under (a).", at: [4] },
        { t: "The agreement is required for this route, but the privacy bar is overridden.", why: "This imports the condition from the wrong route and ignores the exception in (c)." },
      ],
    },
    {
      id: "m8.d14", tier: 4, concept: "construction", p: "priority-pilot", hl: [1, 2],
      ask: "Can a redacted evaluation meet § 10 without the release § 11 protects?",
      opts: [
        { t: "Yes; read the public duty with the unredacted-disclosure limit", ok: true, why: "The provisions can operate together on these facts.", at: [1, 2] },
        { t: "No; § 11 cancels § 10 entirely", why: "The limit reaches only the designated material." },
        { t: "No; § 10 commands publication of the unredacted evaluation", why: "Section 11 precludes that construction." },
        { t: "Yes; but only because § 10 then has no operative effect", why: "It continues to impose a duty." },
      ],
    },
    {
      id: "m8.d15", tier: 4, concept: "savings", p: "priority-pilot", hl: [5, 6],
      ask: "Does the limited exception for one privacy law eliminate the Comptroller General’s preserved authority?",
      opts: [
        { t: "No; the two clauses concern different authority and scope", ok: true, why: "One carves out a privacy statute and the other preserves an official’s power.", at: [5, 6] },
        { t: "Yes; every preserved power must appear inside (c)", why: "The preservation is stated in (d)." },
        { t: "Yes; anonymized disclosure is the only federal audit power", why: "The displayed provisions do not say that." },
        { t: "No; (d) authorizes disclosure of every raw record", why: "Preservation is not an affirmative grant." },
      ],
    },
    {
      id: "m8.d16", tier: 4, concept: "states", p: "priority-pilot", hl: [7, 11],
      ask: "A State applies a consistent audit obligation with no different label. What does the excerpt say?",
      opts: [
        { t: "The audit obligation remains in effect", ok: true, why: "Section 17 preserves it to the extent consistent.", at: [11] },
        { t: "It is expressly barred as a political subdivision label", why: "No labeling requirement is described.", at: [7] },
        { t: "It survives even if inconsistent later", why: "The preservation is expressly limited to consistency." },
        { t: "It survives only if it lengthens retention", why: "Section 17 does not impose that criterion." },
      ],
    },
    {
      id: "m8.d17", tier: 4, concept: "sever", p: "priority-pilot", hl: [7, 8, 9],
      ask: "If § 13 is held invalid, what does the clause say about longer state retention?",
      opts: [
        { t: "Section 14 remains in effect", ok: true, why: "It appears specifically in the survivor list.", at: [9] },
        { t: "Section 14 is invalid with § 13", why: "The explicit clause provides otherwise." },
        { t: "Only § 13 remains", why: "The invalid label is the trigger, not a survivor." },
        { t: "Section 14 applies only after reenactment", why: "The clause says it shall remain in effect." },
      ],
    },
    {
      id: "m8.d18", tier: 4, concept: "nonbinding", p: "pr-body", hl: [7, 8, 9, 10],
      ask: "Does the pilot duty make the accompanying recommendation to publish legally mandatory?",
      opts: [
        { t: "No. Check for an operative publication requirement elsewhere", ok: true, why: "The pilot command and publication recommendation have different objects.", at: [8, 10] },
        { t: "Yes; every statement about a mandatory pilot is mandatory", why: "The publication sentence is a sense statement." },
        { t: "Yes, whenever the Director completes a test", why: "Completion does not change the recommendation’s legal character." },
        { t: "No; the publication statement repeals the pilot", why: "Nothing in the clause has that effect." },
      ],
    },
    {
      id: "m8.g1", tier: 5, concept: "priority", p: "priority-pilot", hl: [5],
      ask: "For transfer X, only an ordinary title-based restriction conflicts with subsection (c). For transfer Y, only the Records Privacy Act conflicts. Both would send anonymized data to the Inspector General. Which may proceed under (c)?",
      opts: [
        { t: "X may proceed. Y remains barred.", ok: true, why: "The notwithstanding language overrides the conflicting title rule, while the named exception preserves the Records Privacy Act.", at: [5] },
        { t: "X remains barred. Y may proceed.", why: "The named Act is spared by the override. The ordinary conflicting rule is not." },
        { t: "Both may proceed.", why: "The privacy exception still controls transfer Y." },
        { t: "Both remain barred.", why: "Transfer X is within the operative override and no separate bar is stipulated." },
      ],
    },
    {
      id: "m8.g2", tier: 5, concept: "construction", p: "priority-pilot", hl: [1, 2, 5],
      ask: "May the public use (c) to demand unredacted records despite § 11?",
      opts: [
        { t: "No; (c) permits sharing anonymized data with an Inspector General", ok: true, why: "The actor, recipient, material, and modal all differ from the claim.", at: [5] },
        { t: "Yes; notwithstanding creates public access rights that override § 11", why: "The rule’s scope comes from its own operative text.", at: [2] },
        { t: "Yes; anonymized means the public can choose unredacted access", why: "That reverses the qualifier." },
        { t: "No; § 11 eliminates even Inspector General access to the data", why: "The construction clause addresses required public disclosure." },
      ],
    },
    {
      id: "m8.g3", tier: 5, concept: "savings", p: "tid-enforce", hl: [4, 5, 6],
      ask: "The FTC has stipulated authority under another law to investigate a for-profit company. Counsel says subparagraph (D)’s focus on nonprofits removes that power. What follows from the excerpt?",
      opts: [
        { t: "The authority survives. Subparagraph (D) expands enforcement of this section, and (C) preserves other powers.", ok: true, why: "The specific jurisdiction extension neither defines nor displaces the independent power.", at: [5, 6] },
        { t: "The authority survives, but only if the company qualifies as a nonprofit under (D).", why: "That condition attaches to the additional enforcement reach of this section, rather than to preexisting authority under another law." },
        { t: "The authority is displaced because (D) lists the organizations the FTC may investigate under any law.", why: "Subparagraph (D) applies to enforcement of this section. Subparagraph (C) expressly preserves authority under other laws." },
        { t: "The authority is replaced by an equivalent new power in (C).", why: "A savings clause preserves existing authority without creating a replacement power." },
      ],
    },
    {
      id: "m8.g4", tier: 5, concept: "states", p: "priority-pilot", hl: [7, 8, 11],
      ask: "A State calls a different label part of its consistent audit law. What must the reader test?",
      opts: [
        { t: "Whether the label conflicts with § 13 despite the audit law’s title", ok: true, why: "Preservation extends only to consistency.", at: [7, 11] },
        { t: "Only whether the audit law is older than § 13", why: "The text gives consistency the controlling role." },
        { t: "Only whether the State intends a higher labeling standard", why: "The label prohibition reaches different labels." },
        { t: "Whether all audit obligations are prohibited automatically by § 13", why: "The savings text recognizes consistent audit rules." },
      ],
    },
    {
      id: "m8.g5", tier: 5, concept: "sever", p: "priority-pilot", hl: [7, 8, 9],
      ask: "A court invalidates § 14 but leaves the label rule untouched. Does § 15’s express trigger apply?",
      opts: [
        { t: "No; the trigger identifies invalidity of the label requirement", ok: true, why: "The clause does not identify a ruling against § 14 as its trigger.", at: [9] },
        { t: "Yes; every invalidity finding triggers it", why: "The specified object limits the clause." },
        { t: "Yes; retention and labels are identical standards", why: "They are separate sections." },
        { t: "No; any invalidity necessarily voids the whole title", why: "Absence of this trigger does not decide general severability." },
      ],
    },
    {
      id: "m8.g6", tier: 5, concept: "nonbinding",
      ask: "An invented law requires State grantees to keep files for at least two years. A separate penalty section applies only when a grantee keeps files for less than two years. A sense-of-Congress clause favors five years. A grantee keeps its files for three years. What result follows under the shown provisions?",
      opts: [
        { t: "The grantee satisfies the retention duty and avoids the penalty.", ok: true, why: "The two operative clauses set the duty and the penalty trigger. The policy preference does not increase either threshold." },
        { t: "The grantee violates the retention duty but avoids the penalty.", why: "The sense-of-Congress language does not raise the operative duty from two years to five." },
        { t: "The grantee satisfies the retention duty but incurs the penalty.", why: "Three years is outside the express penalty trigger." },
        { t: "The grantee violates the retention duty and incurs the penalty.", why: "This treats the five-year policy preference as an operative amendment to both provisions." },
      ],
    },
    {
      id: "m8.g7", tier: 5, concept: "priority", p: "ndaa-asean-override", hl: [2, 3, 4, 10],
      ask: "Does the override give the Secretary power to disregard every law when forming the initial partnership?",
      opts: [
        { t: "No; the qualifier sits in the Center’s functions provision", ok: true, why: "The establishment authority is a separate sentence with a different actor.", at: [4] },
        { t: "Yes; every reference to subsection (b) carries the override backward", why: "The reference identifies the entity and does not rewrite (b).", at: [3] },
        { t: "Yes, whenever the Secretary considers an activity necessary", why: "Necessity is a test for other Center activities under (6)." },
        { t: "No; the clause instead requires forming the partnership", why: "Both the establishment and function clauses are permissive." },
      ],
    },
    {
      id: "m8.g8", tier: 5, concept: "construction", p: "chips-disclosure-rule", hl: [2],
      ask: "Would the rule of construction alone settle a claim for private damages?",
      opts: [
        { t: "No; it addresses required public disclosure, not a damages remedy", ok: true, why: "A private claim would require looking elsewhere for its legal basis.", at: [2] },
        { t: "Yes; it expressly grants damages for exempt information", why: "No remedy language appears." },
        { t: "Yes; it expressly bars every private suit under this title", why: "The clause deals with a narrower subject." },
        { t: "No; it necessarily creates an agency-only remedy", why: "It gives no enforcement allocation." },
      ],
    },
    {
      id: "m8.g9", tier: 5, concept: "states", p: "priority-pilot", hl: [7, 8, 11],
      ask: "What result stays closest to the excerpt if a State keeps consistent audits and increases retention but leaves labels alone?",
      opts: [
        { t: "Both the audits and longer retention can remain", ok: true, why: "The audit rule is consistent and the retention floor permits more.", at: [8, 11] },
        { t: "Only the audits can remain", why: "Section 14 expressly permits longer retention." },
        { t: "Only the longer retention can remain", why: "Section 17 preserves consistent audit requirements." },
        { t: "Neither can remain because the label provision occupies the whole field", why: "The text targets different labels and preserves the stated state rules.", at: [7] },
      ],
    },
    {
      id: "m8.g10", tier: 5, concept: "sever", p: "tid-sec4", hl: [12, 13],
      ask: "A court holds one amendment made by the Act invalid. What intention does section 5 express?",
      opts: [
        { t: "Preserve the rest of the Act and its remaining amendments", ok: true, why: "The severability language expressly covers an amendment as a trigger.", at: [13] },
        { t: "Preserve only sections of the Act without amendments", why: "The clause also covers remaining amendments." },
        { t: "Reopen the validity of all remaining provisions automatically", why: "It states an intention to preserve them." },
        { t: "Preserve only section 4", why: "The clause speaks broadly." },
      ],
    },
  ],
}
