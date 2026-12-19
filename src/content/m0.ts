import type { Module } from '../types'

export const m0: Module = {
  id: 'm0',
  num: 0,
  title: 'Where bill text lives',
  blurb:
    'Before reading a word of a bill, know what kind of document you are holding: which measures can become law, how a bill turns into a Public Law and then into the U.S. Code, and which version of the text you actually have.',
  objectives: [
    'Tell which measures can become law and which never can',
    'Decode {Public Law 119–12}, {139 Stat. 55}, and {47 U.S.C. 223a note}',
    'Explain why some bills amend "title 18, United States Code" and others amend "the Communications Act of 1934"',
    'Identify a bill version from its code (IS, RH, ES, ENR) and its header',
    'Read a legislative history note and know what a companion bill is',
  ],
  concepts: [
    {
      id: 'measures',
      title: 'Only two kinds of measures become law',
      body: [
        'Congress passes six kinds of things. Only **bills** (H.R., S.) and **joint resolutions** (H.J.Res., S.J.Res.) go to the President and can become law. There is no legal difference between a law that started as a bill and one that started as a joint resolution.',
        '- Concurrent resolutions (H.Con.Res., S.Con.Res.) pass both chambers but are never presented to the President. Use: the budget resolution, adjournments of more than three days, sense-of-Congress statements.',
        '- Simple resolutions (H.Res., S.Res.) act only in one chamber. Use: House special rules, chamber rules, commemorations.',
        '- One exception to remember: a joint resolution proposing a constitutional amendment skips the President and goes to the states.',
      ],
      check: 'm0.c1',
    },
    {
      id: 'numbers',
      title: 'Bill, Act, Public Law, Statutes at Large',
      p: 'tid-top',
      body: [
        'Once a bill passes its first chamber, the printed text is headed "An Act". When signed, it gets a **Public Law number**: {Public Law 119–12} is the 12th public law enacted by the 119th Congress, numbered in order of enactment.',
        'Each law is first printed alone as a **slip law**, then compiled in the **Statutes at Large** by volume and page: {139 Stat. 55} is volume 139, page 55.',
        'Neither the slip law nor the Statutes at Large is updated when later laws amend it. They show the text as enacted, frozen.',
      ],
      check: 'm0.c2',
    },
    {
      id: 'code',
      title: 'Where the pieces land in the U.S. Code',
      p: 'tid-history',
      hl: [1, 2, 3],
      body: [
        'The U.S. Code arranges current law by subject in 54 titles, and the Law Revision Counsel updates it as laws change. A single Act gets scattered across it.',
        '- Amendments to an existing Act change that Act\'s Code section. TAKE IT DOWN sec. 2 rewrote 47 U.S.C. 223.',
        '- Freestanding sections that do not amend anything are often placed in a **note** under a related section: {47 USC 223a note}. A note can be real, binding law. It is not commentary just because it is called a note.',
        'The margin notes in the slip law (the {<<NOTE: …>>} text) tell you where each section went.',
      ],
      check: 'm0.c3',
    },
    {
      id: 'positive',
      title: 'Positive law: why citations come in two styles',
      p: 'tid-top',
      hl: [5],
      body: [
        'About half the Code\'s titles have been **enacted as positive law**: Congress re-passed the title itself, so the Code text *is* the law. Title 18 (crimes) is one. Bills amend these directly: {section 2256 of title 18, United States Code}.',
        'The other titles are only **prima facie evidence** of the law (1 U.S.C. 204). The underlying Act is the law, so bills amend the Act and add the Code cite as a finding aid: {Section 223 of the Communications Act of 1934 (47 U.S.C. 223)}.',
        'If a non-positive-law Code title and the Statutes at Large disagree, the Statutes at Large wins.',
      ],
      check: 'm0.c4',
    },
    {
      id: 'versions',
      title: 'Which version are you holding?',
      p: 'tid-is-head',
      body: [
        'Every printing has a version code. GovInfo puts it in the file name: {BILLS-119s146is} is S. 146, 119th Congress, introduced in Senate.',
        '- IH / IS: introduced. The header says "A BILL".',
        '- RH / RS: reported by committee, often with the committee\'s changes.',
        '- EH / ES: engrossed, as passed by the first chamber. Now headed "AN ACT".',
        '- ENR: enrolled, the identical text both chambers passed, sent to the President. Not law until signed (or the 10-day clock runs out while Congress is in session).',
        'A bill keeps its number in the other chamber. S. 146 stayed S. 146 in the House.',
      ],
      check: 'm0.c5',
    },
    {
      id: 'history',
      title: 'Legislative history and companion bills',
      p: 'tid-history',
      hl: [5, 6, 7, 8, 9],
      body: [
        'The legislative history note at the end of a slip law lists reports, floor action, and related bills. {S. 146 (H.R. 633)} means H.R. 633 was a related bill, usually a **companion** with the same or similar text, introduced in the other chamber.',
        'Here the House committee (Energy and Commerce) reported H.R. 633, but the House then passed the Senate\'s S. 146 instead. So the House report explains a companion, not the exact bill that became law. Check that the texts match before relying on it.',
        'Bills that have not been enacted die when a Congress ends. A new Congress starts from zero.',
      ],
      check: 'm0.c6',
    },
  ],
  pretest: ['m0.d1', 'm0.d4', 'm0.d7', 'm0.d10', 'm0.d15'],
  drill: [
    'm0.d1', 'm0.d2', 'm0.d3', 'm0.d4', 'm0.d15', 'm0.d5', 'm0.d8', 'm0.d7',
    'm0.d6', 'm0.d12', 'm0.d9', 'm0.d10', 'm0.d14', 'm0.d13', 'm0.d11', 'm0.d16',
  ],
  gauntlet: ['m0.g1', 'm0.g2', 'm0.g3', 'm0.g4', 'm0.g5', 'm0.g6', 'm0.g7', 'm0.g8', 'm0.g9', 'm0.g10'],
  questions: [
    // Concept checks
    {
      id: 'm0.c1', tier: 2, concept: 'measures',
      ask: 'Which of these can become law if it passes both chambers and is signed?',
      opts: [
        { t: 'H.J.Res. 41, making continuing appropriations', ok: true, why: 'Joint resolutions are presented to the President and become law exactly like bills.' },
        { t: 'H.Con.Res. 14, the budget resolution', why: 'Concurrent resolutions are never presented to the President, so they cannot become law. The budget resolution binds only Congress\'s internal procedures.' },
        { t: 'S.Res. 77, adopted by a recorded vote', why: 'A simple resolution acts only within one chamber. A recorded vote does not change that.' },
        { t: 'H.Res. 5, the House rules package', why: 'House rules are adopted by simple resolution and govern only the House.' },
      ],
    },
    {
      id: 'm0.c2', tier: 1, concept: 'numbers',
      ask: 'What does "Public Law 119–12" tell you?',
      opts: [
        { t: 'It was the 12th public law enacted by the 119th Congress', ok: true, why: 'First number: the Congress. Second: order of enactment.' },
        { t: 'It was the 12th bill introduced in the 119th Congress', why: 'Public Law numbers count enactments, not introductions. This law started as S. 146.' },
        { t: 'It is codified at title 119, section 12', why: 'The Code has only 54 titles. The Public Law number is not a Code location.' },
        { t: 'It was enacted on the 12th day of the session', why: 'The number is a sequence count, not a date.' },
      ],
    },
    {
      id: 'm0.c3', tier: 3, concept: 'code', p: 'tid-history', hl: [2],
      ask: 'Section 3 of the Act (the takedown requirement) was placed at {47 USC 223a note}. What does that mean?',
      opts: [
        { t: 'It is binding law filed in the notes under section 223a', ok: true, why: 'Freestanding provisions are routinely placed in notes. Their placement is editorial; their force comes from the Act.' },
        { t: 'It is an explanatory comment by the Code editors and not law', why: 'Some notes are editorial, but this one is the enacted text of section 3. "Note" describes where it sits, not whether it binds.' },
        { t: 'It amends section 223a of title 47', why: 'An amendment would change 223a\'s text. Section 3 amends nothing; it stands on its own.' },
        { t: 'It will become law once the Code is next updated', why: 'The Act became law on enactment. Code placement follows; it does not trigger anything.' },
      ],
    },
    {
      id: 'm0.c4', tier: 3, concept: 'positive', p: 'tid-top', hl: [5],
      ask: 'Why does the Act amend {Section 223 of the Communications Act of 1934 (47 U.S.C. 223)} instead of simply "section 223 of title 47, United States Code"?',
      opts: [
        { t: 'Title 47 is not positive law, so the Communications Act is the law; the U.S.C. cite is a finding aid', ok: true, why: 'For non-positive-law titles, you amend the underlying Act and give the Code location in parentheses.' },
        { t: 'Title 47 is positive law, so the Act must be named first', why: 'Backwards. For positive-law titles, bills amend the Code directly ("section X of title 18, United States Code").' },
        { t: 'It is only a style preference; both forms do the same thing', why: 'The form tracks which text is legally authoritative. It is not interchangeable.' },
        { t: 'The Communications Act was repealed, so the Code is all that is left', why: 'If the Act were repealed there would be nothing to amend. The Act is very much in force.' },
      ],
    },
    {
      id: 'm0.c5', tier: 2, concept: 'versions',
      ask: 'You open a GovInfo file named {BILLS-119hr633rh}. What is it?',
      opts: [
        { t: 'H.R. 633 as reported by a House committee', ok: true, why: 'rh = reported in House: the committee-approved text, often with its amendments.' },
        { t: 'H.R. 633 as referred to a House committee', why: 'Referral is a different status. "rh" means a committee has reported the bill back.' },
        { t: 'H.R. 633 as passed by the House', why: 'Passed by the House would be eh (engrossed in House).' },
        { t: 'A Rules Committee Print of H.R. 633', why: 'Rules Committee Prints are a separate document series, not a bill version code.' },
      ],
    },
    {
      id: 'm0.c6', tier: 3, concept: 'history', p: 'tid-history', hl: [5, 6],
      ask: 'The House report for this law (H. Rept. 119–82) accompanied H.R. 633, not S. 146. Why?',
      opts: [
        { t: 'The report covered the House companion; the House then passed S. 146 itself', ok: true, why: 'This is common: the House committee works on its own bill, then the House passes the Senate\'s version so it can go straight to the President.' },
        { t: 'S. 146 was renumbered H.R. 633 when it reached the House', why: 'Bills keep their numbers in the other chamber. S. 146 stayed S. 146.' },
        { t: 'Senate bills cannot have committee reports', why: 'Senate committees can and do file reports. Here the report simply came from the House side, on a different bill.' },
        { t: 'H.R. 633 was the conference version reconciling the two chambers\' texts', why: 'Conference reports are reports, not H.R. bills, and this law did not go to conference.' },
      ],
    },

    // Drill
    {
      id: 'm0.d1', tier: 2, concept: 'measures',
      ask: 'Congress adopts a budget resolution (S.Con.Res.). What legal effect does it have on federal agencies?',
      opts: [
        { t: 'None directly; it binds only Congress\'s own procedures', ok: true, why: 'Budget resolutions are concurrent resolutions. They shape later bills through points of order but bind no agency.' },
        { t: 'It becomes law once both chambers adopt it in identical form', why: 'Adoption by both chambers is necessary for a concurrent resolution, but it still never becomes law.' },
        { t: 'It becomes law if the President signs it', why: 'Concurrent resolutions are not sent to the President at all.' },
        { t: 'It appropriates the totals it lists for each budget function', why: 'Only an appropriations law provides money. The budget resolution only sets ceilings.' },
      ],
    },
    {
      id: 'm0.d2', tier: 3, concept: 'measures',
      ask: 'Stopgap funding to keep the government open is usually a joint resolution. Why does the type matter?',
      opts: [
        { t: 'It is presented to the President and becomes law, so it can provide money', ok: true, why: 'Only law can appropriate. A joint resolution is law-making; a concurrent or simple resolution is not.' },
        { t: 'Joint resolutions skip the President, so they can pass faster', why: 'Only joint resolutions proposing constitutional amendments skip the President. A CR must be signed.' },
        { t: 'Joint resolutions need only one chamber, which helps beat a shutdown deadline', why: 'That describes a simple resolution. A joint resolution needs both chambers.' },
        { t: 'Bills cannot appropriate, so a joint resolution is required', why: 'Regular appropriations are bills. Either form can appropriate; CRs are just traditionally joint resolutions.' },
      ],
    },
    {
      id: 'm0.d3', tier: 3, concept: 'measures',
      ask: 'Which joint resolution is **not** presented to the President?',
      opts: [
        { t: 'One proposing a constitutional amendment', ok: true, why: 'After two-thirds of each chamber, it goes to the states for ratification instead.' },
        { t: 'A Congressional Review Act disapproval of an agency rule', why: 'CRA resolutions must be signed (or passed over a veto) to void the rule.' },
        { t: 'A continuing resolution', why: 'CRs become law only when signed.' },
        { t: 'A debt-limit increase', why: 'Debt-limit joint resolutions are law-making and need the President.' },
      ],
    },
    {
      id: 'm0.d4', tier: 3, concept: 'numbers',
      ask: 'Public Law 117–167 is the CHIPS and Science Act. Which statement must be true?',
      opts: [
        { t: 'It was enacted during the 117th Congress, after Public Law 117–166', ok: true, why: 'Public Law numbers run in order of enactment within each Congress.' },
        { t: 'It was the 167th bill introduced in the 117th Congress', why: 'Introductions get bill numbers (H.R., S.), not Public Law numbers.' },
        { t: 'It was enacted in 2017', why: 'The 117th Congress sat in 2021–2022. Congress numbers are not years.' },
        { t: 'It appears in title 117 of the U.S. Code', why: 'There is no title 117. Its sections are spread across many Code titles.' },
      ],
    },
    {
      id: 'm0.d5', tier: 4, concept: 'numbers',
      ask: 'You pull the slip law of an Act from 2019. A 2023 law later amended it. What are you reading?',
      opts: [
        { t: 'The 2019 text as enacted, without the 2023 changes', ok: true, why: 'Slip laws and the Statutes at Large are frozen at enactment. For current text, use the Code or a statute compilation.' },
        { t: 'Current law, because slip laws are reissued after amendments', why: 'Slip laws are never reissued. That is exactly the trap.' },
        { t: 'Current law, but only if the Act is in a positive-law title', why: 'Positive-law status affects the Code, not the slip law. The slip law is frozen either way.' },
        { t: 'The 2023 version, since the newest law controls', why: 'The newest law controls legally, but the 2019 slip law does not show its changes.' },
      ],
    },
    {
      id: 'm0.d6', tier: 5, concept: 'positive',
      ask: 'The text of 15 U.S.C. 9401 differs slightly from the Statutes at Large version of the Act it came from. Title 15 is not positive law. Which text controls?',
      opts: [
        { t: 'The Statutes at Large', ok: true, why: '1 U.S.C. 204: positive-law titles are legal evidence; other titles yield to the Statutes at Large if they conflict.' },
        { t: 'The Code, because it reflects every later amendment', why: 'The Code is more current for amendments, but if its wording conflicts with the enacted text in a non-positive title, the enacted text wins.' },
        { t: 'Whichever was printed most recently', why: 'Print date does not decide legal authority.' },
        { t: 'The agency\'s regulation interpreting it', why: 'A regulation cannot fix which statutory text is authoritative.' },
      ],
    },
    {
      id: 'm0.d7', tier: 3, concept: 'positive',
      ask: 'Title 18 is positive law. A bill changes 18 U.S.C. 2256. How will its instruction most likely read?',
      opts: [
        { t: '"Section 2256 of title 18, United States Code, is amended…"', ok: true, why: 'Positive-law titles are amended directly as the Code.' },
        { t: '"Section 2256 of the Crimes Act (18 U.S.C. 2256) is amended…"', why: 'That form is for non-positive-law titles, where an underlying Act is the law. Title 18 is itself the law.' },
        { t: '"18 U.S.C. 2256 note is amended…"', why: '"Note" refers to text placed in the notes, not to section 2256 itself.' },
        { t: '"The Statutes at Large page for section 2256 is amended…"', why: 'Bills never amend a page of the Statutes at Large.' },
      ],
    },
    {
      id: 'm0.d8', tier: 2, concept: 'code', p: 'tid-history', hl: [1],
      ask: 'The Act\'s short title (sec. 1) is placed at {47 USC 609 note}. Is the short title part of section 609\'s numbered text?',
      opts: [
        { t: 'No. It is filed in the notes', ok: true, why: 'The note location is a filing decision by the Code editors.' },
        { t: 'Yes. The note means it was inserted into section 609', why: 'Insertion into section 609 would be an amendment to 609. Nothing in sec. 1 amends anything.' },
        { t: 'No, because short titles are not law', why: 'Short titles are enacted text. The reason it is in a note is placement, not legal force.' },
        { t: 'Yes, but only after the next Code edition', why: 'Code editions do not turn notes into numbered sections.' },
      ],
    },
    {
      id: 'm0.d9', tier: 4, concept: 'versions',
      ask: 'A Senate bill is reported by committee, passes the Senate, then passes the House with no changes. What is the usual order of its text versions?',
      opts: [
        { t: 'IS → RS → ES → ENR', ok: true, why: 'Introduced, reported, engrossed (passed Senate), enrolled for the President.' },
        { t: 'IS → ES → RS → ENR', why: 'Engrossment comes after floor passage, which comes after the committee reports.' },
        { t: 'IS → RH → EH → ENR', why: 'The H codes are House actions on a House bill. A Senate bill keeps S codes for its own passage.' },
        { t: 'IS → RS → ENR → ES', why: 'Enrollment is last: it is the final text sent to the President.' },
      ],
    },
    {
      id: 'm0.d10', tier: 5, concept: 'versions',
      ask: 'The text in front of you is headed "AN ACT", shows "S. 146" at the top, and has no Public Law number. What is it most likely?',
      opts: [
        { t: 'The Senate-passed (engrossed) text', ok: true, why: 'A bill is printed as "An Act" once it passes its first chamber, long before it becomes law.' },
        { t: 'The enacted law, as signed by the President', why: 'Enacted law carries a Public Law number. "An Act" alone does not mean enacted.' },
        { t: 'The introduced bill as printed for referral', why: 'An introduced bill is headed "A BILL".' },
        { t: 'A Senate committee report', why: 'Reports are numbered S. Rept. and are not headed "An Act".' },
      ],
    },
    {
      id: 'm0.d11', tier: 3, concept: 'history',
      ask: 'A bill passed the Senate in December of a Congress\'s second session. The House never acted. In January a new Congress convenes. What happens to the bill?',
      opts: [
        { t: 'It is dead. It must be reintroduced and pass both chambers again', ok: true, why: 'Measures not enacted by the end of a Congress expire. Treaties are the exception; bills are not.' },
        { t: 'The House can pass it in the new Congress and send it to the President', why: 'Senate passage does not carry over. The new Congress has no record of it.' },
        { t: 'It carries over automatically because it passed one chamber', why: 'Nothing carries over between Congresses except pending treaties.' },
        { t: 'It becomes law if the House does not act within 10 days', why: 'The 10-day rule is about the President after presentment, not the other chamber.' },
      ],
    },
    {
      id: 'm0.d12', tier: 2, concept: 'code', p: 'tid-history',
      ask: 'Which source shows most directly where each section of a new public law was placed in the U.S. Code?',
      opts: [
        { t: 'The slip law\'s margin notes', ok: true, why: 'Slip laws carry these location notes for each section.' },
        { t: 'The CBO cost estimate', why: 'CBO estimates budget effects. It does not track Code placement.' },
        { t: 'The Congressional Record for the day of final passage', why: 'The Record covers floor proceedings, not codification.' },
        { t: 'The Statement of Administration Policy', why: 'A SAP states the White House position on a pending bill.' },
      ],
    },
    {
      id: 'm0.d13', tier: 3, concept: 'history', p: 'tid-history', hl: [5],
      ask: 'In the legislative history, {S. 146 (H.R. 633)} means:',
      opts: [
        { t: 'H.R. 633 was a related House bill', ok: true, why: 'The parenthetical points you to related measures whose documents may be useful.' },
        { t: 'S. 146 was renamed H.R. 633 in the House', why: 'Bills keep their original numbers in the other chamber.' },
        { t: 'H.R. 633 was the conference version', why: 'A conference produces a report, not a new H.R. number.' },
        { t: 'S. 146 amended H.R. 633', why: 'One unenacted bill does not amend another.' },
      ],
    },
    {
      id: 'm0.d14', tier: 5, concept: 'versions',
      ask: 'When S. 146 reached the House, how was it numbered there?',
      opts: [
        { t: 'Still S. 146', ok: true, why: 'A measure keeps its number for life. The House debated and passed "S. 146".' },
        { t: 'H.R. 633', why: 'H.R. 633 was a separate House companion bill, not the Senate bill renumbered.' },
        { t: 'It got the next available H.R. number', why: 'Bills are not renumbered when they cross.' },
        { t: 'H.Res. 146', why: 'An H.Res. is a different kind of measure. A special rule (an H.Res.) may have governed the debate, but the bill stayed S. 146.' },
      ],
    },
    {
      id: 'm0.d15', tier: 2, concept: 'numbers',
      ask: '{139 Stat. 55} means:',
      opts: [
        { t: 'Volume 139 of the Statutes at Large, page 55', ok: true, why: 'Stat. cites are volume and page.' },
        { t: 'Title 139, section 55 of the Code', why: 'There is no title 139. Stat. is a different publication from the Code.' },
        { t: 'The 139th Congress, 55th law', why: 'That would be a Public Law number, written 139–55.' },
        { t: 'Statute 139, paragraph 55', why: 'The Statutes at Large are cited by volume and page, not statute and paragraph.' },
      ],
    },
    {
      id: 'm0.d16', tier: 4, concept: 'code',
      ask: 'You need what section 223 of the Communications Act says today, after the TAKE IT DOWN Act changed it. Best source?',
      opts: [
        { t: 'The current U.S. Code at 47 U.S.C. 223', ok: true, why: 'The Code shows the amendments executed into one text. Title 47 is non-positive law, so the enacted text is authoritative if they conflict.' },
        { t: 'The Communications Act of 1934 in the Statutes at Large', why: 'That shows 1934 text, frozen, without nearly a century of amendments.' },
        { t: 'The slip law of Public Law 119–12 alone', why: 'The slip law shows only the instructions and new text, not the full section as it now reads.' },
        { t: 'S. 146 as introduced', why: 'An introduced bill is not law and may differ from what passed.' },
      ],
    },

    // Gauntlet
    {
      id: 'm0.g1', tier: 3, concept: 'measures',
      ask: 'The House adopts H.Res. 812 condemning a foreign government\'s AI export policy. What legal effect does it have outside the House?',
      opts: [
        { t: 'None. A simple resolution speaks only for the House', ok: true, why: 'Simple resolutions are not presented to the President and bind no one outside the chamber.' },
        { t: 'It becomes law upon adoption', why: 'Nothing becomes law without both chambers and presentment (or a veto override).' },
        { t: 'It binds the State Department until rescinded', why: 'A resolution of one chamber cannot direct an executive agency.' },
        { t: 'It becomes law if the Senate adopts it too', why: 'An H.Res. never goes to the Senate. Both chambers acting together would need a concurrent resolution, which still is not law.' },
      ],
    },
    {
      id: 'm0.g2', tier: 4, concept: 'positive',
      ask: 'A bill says {Section 605 of the Fair Credit Reporting Act (15 U.S.C. 1681c) is amended…}. What does the parenthetical do?',
      opts: [
        { t: 'It tells you where the section sits in the Code. The Act itself is what is amended', ok: true, why: 'Title 15 is not positive law, so the FCRA is the law. The cite is a finding aid.' },
        { t: 'It names a second provision that is also amended', why: 'Both cites refer to the same provision, once by Act section and once by Code location.' },
        { t: 'It makes the Code version legally controlling', why: 'A finding aid changes nothing about authority.' },
        { t: 'It identifies the regulation that implements section 605', why: 'Regulations are cited to the C.F.R., not the U.S.C.' },
      ],
    },
    {
      id: 'm0.g3', tier: 5, concept: 'versions',
      ask: 'You have the enrolled version (ENR) of a bill. Which is true?',
      opts: [
        { t: 'Both chambers passed it; it is not law yet', ok: true, why: 'Enrollment is the last step before the President acts.' },
        { t: 'It is law; enrollment happens after signature', why: 'Enrollment precedes presentment. After signature it becomes a Public Law.' },
        { t: 'It is the House-passed text only', why: 'House-passed text is engrossed (EH). Enrolled text is what both chambers agreed to.' },
        { t: 'It can still be changed by a conference committee', why: 'By enrollment, the chambers have already resolved their differences. A correction would need a concurrent resolution.' },
      ],
    },
    {
      id: 'm0.g4', tier: 2, concept: 'versions',
      ask: 'GovInfo file {BILLS-119s146es} is:',
      opts: [
        { t: 'S. 146 as passed by the Senate (engrossed)', ok: true, why: 'es = engrossed in Senate.' },
        { t: 'S. 146 as enrolled', why: 'Enrolled is enr.' },
        { t: 'S. 146 as reported in the Senate', why: 'Reported in Senate is rs.' },
        { t: 'An executive summary of S. 146', why: 'GovInfo version codes are status codes, not summaries.' },
      ],
    },
    {
      id: 'm0.g5', tier: 5, concept: 'positive',
      ask: 'Which citation, as written in a bill, signals that the cited Code title has been enacted as positive law?',
      opts: [
        { t: '"section 1001 of title 18, United States Code"', ok: true, why: 'Drafters cite positive-law titles directly as the Code.' },
        { t: '"section 230 of the Communications Act of 1934 (47 U.S.C. 230)"', why: 'Act-name-plus-parenthetical is the non-positive-law form.' },
        { t: '"(15 U.S.C. 9401 note)"', why: 'A note cite says where text sits, not whether the title is positive law.' },
        { t: '"Public Law 116–283"', why: 'Citing a Public Law number suggests the provision may not be in the Code text at all.' },
      ],
    },
    {
      id: 'm0.g6', tier: 4, concept: 'code',
      ask: 'Is text that appears as a "note" in the U.S. Code legally binding?',
      opts: [
        { t: 'Sometimes; it depends on whether the note is enacted text', ok: true, why: 'Check whether the note reproduces enacted text (with a source credit) or is an editor\'s explanation.' },
        { t: 'Never. Notes are commentary by the Law Revision Counsel', why: 'Many important provisions, including whole statutes, live in notes.' },
        { t: 'Always. Everything printed in the Code is law', why: 'Editorial notes, amendment histories, and cross-references are not law.' },
        { t: 'Only in positive-law titles', why: 'Positive-law status does not decide whether a particular note is enacted text.' },
      ],
    },
    {
      id: 'm0.g7', tier: 3, concept: 'measures',
      ask: 'To let one chamber adjourn for more than three days, Congress uses a:',
      opts: [
        { t: 'Concurrent resolution', ok: true, why: 'Article I requires the other chamber\'s consent; both chambers adopt a concurrent resolution, with no presentment.' },
        { t: 'Joint resolution', why: 'Joint resolutions are for law-making. Adjournment needs only the two chambers.' },
        { t: 'Simple resolution', why: 'A simple resolution cannot bind the other chamber, and the Constitution requires its consent.' },
        { t: 'Bill', why: 'Adjournment is an internal matter of the two chambers, not law.' },
      ],
    },
    {
      id: 'm0.g8', tier: 4, concept: 'history',
      ask: 'A colleague says: "That bill passed the House last Congress, so we just need the Senate to pass it now." What is wrong?',
      opts: [
        { t: 'Bills die at the end of a Congress; it must be reintroduced and pass both chambers again', ok: true, why: 'Every Congress starts fresh. Earlier passage helps politically, not procedurally.' },
        { t: 'Nothing, as long as the Senate acts within its first session', why: 'There is no grace period across Congresses.' },
        { t: 'The Senate can pass it only if the House reaffirms by unanimous consent', why: 'There is no reaffirmation procedure. The bill no longer exists.' },
        { t: 'It needs only a new House committee report', why: 'A report does not revive a dead bill.' },
      ],
    },
    {
      id: 'm0.g9', tier: 4, concept: 'history',
      ask: 'How much weight should you give H. Rept. 119–82 when reading the TAKE IT DOWN Act?',
      opts: [
        { t: 'Nonbinding context, useful only where H.R. 633 and S. 146 match', ok: true, why: 'Committee reports are legislative history. A report on a companion only speaks to identical language.' },
        { t: 'Binding, because the law\'s legislative history note lists it', why: 'Committee reports are never part of the enacted text.' },
        { t: 'It is the conference report, so it is the most authoritative source', why: 'There was no conference. This is a standard committee report on the House companion.' },
        { t: 'None. Courts never consult reports on companion bills', why: 'Courts and agencies do consult companion reports, cautiously.' },
      ],
    },
    {
      id: 'm0.g10', tier: 2, concept: 'numbers',
      ask: 'Which was enacted first: Public Law 119–12 or Public Law 119–13?',
      opts: [
        { t: 'Public Law 119–12', ok: true, why: 'Within a Congress, Public Law numbers follow enactment order.' },
        { t: 'Public Law 119–13', why: 'Higher numbers come later.' },
        { t: 'You cannot tell from the numbers', why: 'You can: the numbering is sequential by enactment.' },
        { t: 'Whichever started with the lower bill number', why: 'Bill numbers reflect introduction order and are unrelated to Public Law numbers.' },
      ],
    },
  ],
}
