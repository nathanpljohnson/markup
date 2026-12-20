import type { Question } from '../types'

export const capstoneRetest: Question[] = [
  {
    id: 'm18.r1', tier: 4, concept: 'initiative', p: 'naiia-5101', evidence: 7,
    ask: 'A memo calls the stakeholder outreach optional because the activities list uses “include.” How should you revise it?',
    opts: [
      { t: 'Outreach is among the required activities; the list can extend further.', ok: true, why: 'The lead-in says the President shall carry out activities that include the listed activities.' },
      { t: 'Every activity is optional; “include” makes the lead-in permissive.', why: 'The lead-in says shall.' },
      { t: 'Only outreach is mandatory; the other listed activities are examples.', why: 'The same lead-in governs all listed activities.' },
      { t: 'Outreach is required, and the listed activities exhaust the initiative.', why: 'The word include leaves room for additional activities.' },
    ],
  },
  {
    id: 'm18.r2', tier: 4, concept: 'initiative', p: 'naiia-5101', evidence: 13,
    ask: 'An initiative staffer cites this division as authority to change an intelligence classification. What does the excerpt establish?',
    opts: [
      { t: 'This division supplies no such authority.', ok: true, why: 'The rule of construction expressly disclaims that interpretation.' },
      { t: 'The initiative can delegate that power to agency heads.', why: 'The rule covers the initiative and persons associated with its derivative efforts.' },
      { t: 'Only the initiative itself can exercise that power.', why: 'The rule disclaims authority for both the initiative and its associated actors.' },
      { t: 'The coordination purpose supplies that power.', why: 'The general coordination purpose does not overcome the specific rule of construction.' },
    ],
  },
  {
    id: 'm18.r3', tier: 4, concept: 'office', p: 'state-caio', evidence: 4,
    ask: 'State appoints a separate Chief Data Officer and gives the new technology officer a non-SES post. Which part conflicts with the excerpt?',
    opts: [
      { t: 'The non-SES post alone.', ok: true, why: 'Membership in the Senior Executive Service is mandatory. Holding both positions is optional.' },
      { t: 'The separate data officer alone.', why: 'The text permits holding both jobs but does not require it.' },
      { t: 'Both the appointment structure and the non-SES post.', why: 'The appointment structure is permitted.' },
      { t: 'Neither decision conflicts.', why: 'The text requires SES membership.' },
    ],
  },
  {
    id: 'm18.r4', tier: 4, concept: 'office', p: 'state-caio', evidence: 6,
    ask: 'State concludes a deployment is inappropriate. Which remaining obligations does the first duty describe?',
    opts: [
      { t: 'Evaluate and oversee; facilitation is conditional.', ok: true, why: 'The qualifier if appropriate is placed immediately before facilitate.' },
      { t: 'Evaluate; oversight and facilitation are conditional.', why: 'Oversee appears outside the qualifier.' },
      { t: 'Evaluate, oversee, and facilitate regardless.', why: 'Facilitation has an express qualifier.' },
      { t: 'None; the qualifier governs all three verbs.', why: 'Evaluate and oversee precede the qualifier.' },
    ],
  },
  {
    id: 'm18.r5', tier: 4, concept: 'omnibus', p: 'omnibus-frame', evidence: 4,
    ask: 'An analyst applies the explanatory-statement clause to Division G because the statement concerns the Act. What should the analyst report?',
    opts: [
      { t: 'The clause grants that effect for Divisions A–F.', ok: true, why: 'The clause specifies A through F for allocation and implementation.' },
      { t: 'The clause grants that effect for Divisions A–G.', why: 'The clause stops at F.' },
      { t: 'The clause grants that effect for Division G alone.', why: 'The clause specifies A through F.' },
      { t: 'The clause grants that effect only if there was a conference committee.', why: 'It gives the statement the same effect as a joint explanatory statement.' },
    ],
  },
  {
    id: 'm18.r6', tier: 4, concept: 'omnibus', p: 'omnibus-frame', evidence: 8,
    ask: 'Congress designates an amount as an emergency requirement. The President also designates it but does not transmit the designation. Can the amount become available under this clause?',
    opts: [
      { t: 'No. Presidential designation and transmittal are both required.', ok: true, why: 'The availability clause makes the two presidential steps cumulative.' },
      { t: 'Yes. The presidential designation finishes the process.', why: 'The clause also requires transmittal to Congress.' },
      { t: 'Yes. Congressional designation itself is sufficient.', why: 'The clause explicitly adds presidential steps.' },
      { t: 'No. A second congressional designation is required.', why: 'The missing step is presidential transmittal, not a second congressional designation.' },
    ],
  },
  {
    id: 'm18.r7', tier: 4, concept: 'account', p: 'nasa-accounts', evidence: 5,
    ask: 'A reader cites the Science paragraph to support the amount for Aeronautics. What should go in the briefing?',
    opts: [
      { t: 'Use the amount stated under the separate Aeronautics heading.', ok: true, why: 'Each heading introduces its own account language, including a distinct amount.' },
      { t: 'Use the Science amount because both accounts end on the same date.', why: 'Matching dates do not make the appropriation amounts identical.' },
      { t: 'Use the Science amount because the excerpts share some expense wording.', why: 'Shared wording does not merge the two accounts.' },
      { t: 'Treat the Aeronautics amount as a transfer from Science.', why: 'The Aeronautics paragraph states its own appropriation.' },
    ],
  },
  {
    id: 'm18.r8', tier: 4, concept: 'takedown', p: 'tid-notice', evidence: 11,
    ask: 'A platform removes a reported depiction but takes no steps to look for known identical copies. Which part of the duty still matters?',
    opts: [
      { t: 'The platform must make reasonable efforts regarding known identical copies.', ok: true, why: 'Paragraph (3)(B) adds a reasonable-efforts duty alongside removal of the reported depiction.' },
      { t: 'The platform must guarantee removal of every similar depiction.', why: 'The text addresses reasonable efforts and known identical copies.' },
      { t: 'The platform may stop after removing the reported depiction.', why: 'The two subparagraphs are joined by and.' },
      { t: 'The platform can satisfy the copy duty by publishing a request form.', why: 'The process requirement is separate from the post-request removal duties.' },
    ],
  },
  {
    id: 'm18.r9', tier: 4, concept: 'takedown', p: 'tid-notice', evidence: 9,
    ask: 'A memo starts the 48-hour clock when a depiction first appears online. What event does the excerpt actually use?',
    opts: [
      { t: 'Receipt of a valid removal request through the described process.', ok: true, why: 'The opening words of paragraph (3) identify the trigger and the outer limit.' },
      { t: 'The original publication of the depiction on the platform.', why: 'Publication alone is not the trigger in paragraph (3).' },
      { t: 'Enactment of the law establishing the duty.', why: 'Enactment starts the separate period for establishing the process.' },
      { t: 'The platform finding its first known identical copy.', why: 'Finding a copy does not start the clock.' },
    ],
  },
  {
    id: 'm18.r10', tier: 4, concept: 'enforcement', p: 'tid-enforce', evidence: 5,
    ask: 'The Commission already has authority under another law. Which line answers whether this Act limits that separate authority?',
    opts: [
      { t: 'The separate authority is preserved.', ok: true, why: 'The authority-preserved clause expressly addresses the Commission’s authority under other laws.' },
      { t: 'The authority becomes limited to nonprofit enforcement.', why: 'The nonprofit provision expands coverage under this section; it does not curtail other authority.' },
      { t: 'The authority is replaced by the rule-violation provision.', why: 'The rule-violation provision defines treatment of failures under this Act.' },
      { t: 'The authority is suspended unless named in this Act.', why: 'The authority-preserved clause does not impose that condition.' },
    ],
  },
]
