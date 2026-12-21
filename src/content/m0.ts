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
      p: 'four-forms',
      look: 'Look at the first word of each one. It tells you what kind of measure you’re holding.',
      stops: [
        {
          at: [1, 2], t: 'Bill: “Be it enacted”',
          says: '**Bills** (H.R., S.) go to the President and can become law. Any of these four forms can start in either chamber.',
        },
        {
          at: [3, 4], t: 'Joint resolution: also makes law',
          says: '**Joint resolutions** (H.J. Res., S.J. Res.) go to the President too. A law that began as one is no different from a law that began as a bill. One exception: a joint resolution proposing a constitutional amendment skips the President and goes to the states.',
        },
        {
          at: [5, 6], t: 'Concurrent resolution: both chambers, no President',
          says: '{the Senate concurring} means both chambers must agree. It is never presented to the President, so it isn’t law. Congress uses it for the budget resolution, adjournments of more than three days, and sense-of-Congress statements.',
        },
        {
          at: [7, 8], t: 'Simple resolution: one chamber',
          says: '{Resolved} stands alone, with no other chamber named. It governs only the chamber that passes it. Uses: House special rules, chamber rules, and commemorations.',
        },
      ],
      check: 'm0.c1',
    },
    {
      id: 'numbers',
      title: 'Bill, Act, Public Law, Statutes at Large',
      p: 'tid-top',
      look: 'Each stage gives the text a new name or number. Find them in the header and the citation.',
      stops: [
        {
          at: [1, 2], head: true, t: 'The Public Law number',
          says: '{Public Law 119–12} is the 12th public law of the 119th Congress, numbered in order of enactment.',
        },
        {
          at: [3, 3], head: true, t: '“An Act”, not “A Bill”',
          says: 'The heading changes once a bill passes its first chamber. By the time it’s a public law, it has carried this heading for a while.',
        },
        {
          at: [1, 1], t: 'The page it was printed on',
          says: 'This text starts at 139 Stat. 55: volume 139 of the **Statutes at Large**, page 55. Each law is first printed alone as a **slip law**, then bound into those volumes. Neither is updated when a later law amends it. They show the text as enacted, frozen.',
        },
        {
          at: [3, 3], t: 'The name people use',
          says: 'The short title. Section 1 of this law gives it two, one long and one short.',
        },
        {
          at: [5, 5], t: 'It changes another law',
          says: 'The Communications Act is being amended. The U.S.C. cite in parentheses shows where to find that Act’s current text.',
        },
      ],
      check: 'm0.c2',
    },
    {
      id: 'code',
      title: 'Where the pieces land in the U.S. Code',
      p: 'tid-history',
      look: 'Read the notes in double brackets. They show where each section landed in the U.S. Code.',
      stops: [
        {
          at: [1, 1], t: 'A section filed as a note',
          says: 'The U.S. Code arranges current law by subject in 54 titles, and one Act gets scattered across it. The short title landed in a **note** under 47 U.S.C. 609. Section 2 isn’t listed here. It amended 47 U.S.C. 223, so it changed that section’s own text.',
        },
        {
          at: [2, 2], t: 'A note can be binding',
          says: 'Section 3 amends nothing, so it was filed as a note under 223a. It is still law. It isn’t commentary just because it’s called a note.',
          why: 'The Law Revision Counsel decides where freestanding text goes. Filing it as a note puts it beside related law without inventing a new section number.',
        },
        {
          at: [3, 3], t: 'Same law, different spot',
          says: 'Section 5 went to a note under 223. Margin notes point you to the place. Confirm it in the Code or its classification tables.',
        },
      ],
      check: 'm0.c3',
    },
    {
      id: 'positive',
      title: 'Positive law: why citations come in two styles',
      p: 'tid-top',
      look: 'Line 5 names an Act first and a Code section second. Find out why.',
      stops: [
        {
          at: [5, 5], t: 'Amends the Act, not the Code',
          says: 'Title 47 was never passed as law in its own right. It is only **prima facie evidence** of the law (1 U.S.C. 204). So the bill amends the Communications Act and adds {47 U.S.C. 223} as a finding aid. If the two ever disagree, the Statutes at Large wins.',
          more: 'In a title enacted as **positive law**, like title 18, the Code text is the law. The bill would name the Code directly: “Section 2256 of title 18, United States Code, is amended”. About half the titles work that way.',
        },
        {
          at: [6, 6], t: 'The edit lands in the Act',
          says: 'Subsection (h) here means (h) of section 223 of the Communications Act. The Code is updated to match.',
        },
      ],
      check: 'm0.c4',
    },
    {
      id: 'versions',
      title: 'Which version are you holding?',
      p: 'tid-is-head',
      look: 'Before you read a word of a bill, work out which printing you have.',
      stops: [
        {
          at: [1, 3], head: true, t: 'Congress, session, number',
          says: '{S. 146} of the 119th. A bill keeps its number in the other chamber, so it stayed S. 146 in the House. GovInfo adds the version to the file name: BILLS-119s146**is** means introduced in the Senate.',
        },
        {
          at: [8, 8], head: true, t: '“A BILL” means introduced',
          says: 'IH and IS are introduced versions. RH and RS were reported by a committee, often with its changes. EH and ES are **engrossed**, as passed by the first chamber, and the heading becomes “AN ACT”.',
        },
        {
          at: [1, 1], t: 'The last version',
          says: 'ENR is **enrolled**: the identical text both chambers passed, sent to the President. Enrollment doesn’t make it law. It becomes law by signature, by veto override, or after 10 days without a return (Sundays excepted), as long as adjournment doesn’t prevent return.',
        },
        {
          at: [3, 3], t: 'These lines won’t tell you',
          says: 'The enacting clause and short title often read the same in every printing. Check the header or the file name.',
        },
      ],
      check: 'm0.c5',
    },
    {
      id: 'history',
      title: 'Legislative history and companion bills',
      p: 'tid-history',
      look: 'Read the history note at the bottom from top to bottom. It’s the bill’s life story.',
      stops: [
        {
          at: [4, 4], t: 'The day it became law',
          says: 'The approval date is the day the President signed.',
        },
        {
          at: [5, 5], t: 'The related bill',
          says: '{S. 146 (H.R. 633)} names the bill that became law, then a related one. That is usually a **companion**: the same or similar text in the other chamber.',
        },
        {
          at: [6, 6], t: 'Check the match',
          says: 'This report explains H.R. 633, not the S. 146 text that became law. Compare the two texts before you rely on it.',
        },
        {
          at: [7, 9], t: 'What each chamber passed',
          says: 'Both passed S. 146, the Senate’s bill. The House set its own H.R. 633 aside. A bill that isn’t enacted dies when its Congress ends, and a new Congress starts from zero.',
        },
      ],
      check: 'm0.c6',
    },
  ],
  drill: [
    'm0.d1', 'm0.d2', 'm0.d3', 'm0.d4', 'm0.d15', 'm0.d5', 'm0.d8', 'm0.d7',
    'm0.d6', 'm0.d12', 'm0.d9', 'm0.d10', 'm0.d14', 'm0.d13', 'm0.d11', 'm0.d16',
    'm0.d17', 'm0.d18', 'm0.d19', 'm0.d20', 'm0.d21', 'm0.d22', 'm0.d23', 'm0.d24',
  ],
  gauntlet: ['m0.g1', 'm0.g2', 'm0.g3', 'm0.g4', 'm0.g5', 'm0.g6', 'm0.g7', 'm0.g8', 'm0.g9', 'm0.g10'],
  questions: [
    // Concept checks
    {
      id: 'm0.c1', tier: 2, concept: 'measures',
      ask: 'Which of these can become law if it passes both chambers and is signed?',
      opts: [
        { t: 'An H.J.Res. making continuing appropriations', ok: true, why: 'Joint resolutions are presented to the President and become law exactly like bills.' },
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
        { t: 'It is binding law filed in the notes under section 223a', ok: true, why: 'Freestanding provisions are routinely placed in notes. Their placement is editorial; their force comes from the Act.', at: [2] },
        { t: 'It is an explanatory comment by the Code editors and not law', why: 'Some notes are editorial, but this one is the enacted text of section 3. "Note" describes where it sits, not whether it binds.' },
        { t: 'It amends section 223a of title 47', why: 'An amendment would change 223a\'s text. Section 3 amends nothing; it stands on its own.' },
        { t: 'It will become law once the Code is next updated', why: 'The Act became law on enactment. Code placement follows; it does not trigger anything.' },
      ],
    },
    {
      id: 'm0.c4', tier: 3, concept: 'positive', p: 'tid-top', hl: [5],
      ask: 'Why does the Act amend {Section 223 of the Communications Act of 1934 (47 U.S.C. 223)} instead of simply "section 223 of title 47, United States Code"?',
      opts: [
        { t: 'Title 47 is not positive law, so the Act is the law and the U.S.C. cite only locates it', ok: true, why: 'For non-positive-law titles, you amend the underlying Act and give the Code location in parentheses.', at: [5] },
        { t: 'Title 47 is positive law, so the Act must be named first and the Code cite comes second', why: 'Backwards. For positive-law titles, bills amend the Code directly ("section X of title 18, United States Code").' },
        { t: 'It is only a style preference; both forms do the same thing and carry the same authority', why: 'The form tracks which text is legally authoritative. It is not interchangeable.' },
        { t: 'The Communications Act was repealed, so the Code is all that is left to amend', why: 'If the Act were repealed there would be nothing to amend. The Act is very much in force.' },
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
        { t: 'The report covered the House companion; the House then passed S. 146 itself', ok: true, why: 'This is common: the House committee works on its own bill, then the House passes the Senate\'s version so it can go straight to the President.', at: [6] },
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
        { t: 'Joint resolutions skip the President, so they can pass faster', why: 'Only joint resolutions proposing constitutional amendments skip the President. A CR must be enacted.' },
        { t: 'Joint resolutions need only one chamber, which helps beat a shutdown deadline', why: 'That describes a simple resolution. A joint resolution needs both chambers.' },
        { t: 'Bills cannot appropriate, so a joint resolution is required', why: 'Regular appropriations are bills. Either form can appropriate; CRs are just traditionally joint resolutions.' },
      ],
    },
    {
      id: 'm0.d3', tier: 3, concept: 'measures',
      ask: 'Which joint resolution is **not** presented to the President?',
      opts: [
        { t: 'One proposing a constitutional amendment', ok: true, why: 'After two-thirds of each chamber, it goes to the states for ratification instead.' },
        { t: 'A Congressional Review Act disapproval of an agency rule', why: 'A CRA disapproval resolution must be enacted to have legal effect.' },
        { t: 'A continuing resolution', why: 'CRs are presented to the President.' },
        { t: 'A debt-limit increase', why: 'Debt-limit joint resolutions are law-making and need the President.' },
      ],
    },
    {
      id: 'm0.d4', tier: 3, concept: 'numbers',
      ask: 'Public Law 117–167 is the CHIPS and Science Act. Which statement must be true?',
      opts: [
        { t: 'It was enacted in the 117th Congress, after Public Law 117–166', ok: true, why: 'Public Law numbers run in order of enactment within each Congress.' },
        { t: 'It was the 167th bill introduced in the 117th Congress overall', why: 'Introductions get bill numbers (H.R., S.), not Public Law numbers.' },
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
        { t: 'No. It is filed in the notes', ok: true, why: 'The note location is a filing decision by the Code editors.', at: [1] },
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
      ask: 'The text is headed "AN ACT" and says "Passed the Senate February 13, 2025" at the end, with no House passage or enrollment attestation. Which printing is it?',
      opts: [
        { t: 'The Senate-passed (engrossed) text', ok: true, why: 'The Senate passage endorsement identifies the engrossed text. The heading also appears on enrolled text.' },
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
        { t: 'The House can pass it in the new Congress and send it to the President', why: 'Senate passage does not carry over. The previous vote counts only in the Congress that took it.' },
        { t: 'It carries over automatically because it passed one chamber', why: 'Passing one chamber does not preserve a bill for the next Congress.' },
        { t: 'It becomes law if the House does not act within 10 days', why: 'The 10-day rule is about the President after presentment, not the other chamber.' },
      ],
    },
    {
      id: "m0.d12", tier: 2, concept: "code", p: "tid-history",
      ask: "The slip law gives a Code locator for section 3. Which placement should you expect the classification tables to confirm?",
      opts: [
        { t: "A note to 47 U.S.C. 223a", ok: true, why: "The locator beside section 3 specifies the note after section 223a. The classification tables can confirm its placement.", at: [2] },
        { t: "The numbered text of 47 U.S.C. 223a", why: "The locator includes “note,” which distinguishes the placement from the section itself." },
        { t: "A note to 47 U.S.C. 223", why: "The slip law gives this locator for section 5, the severability clause.", at: [3] },
        { t: "A note to 47 U.S.C. 609", why: "The slip law gives this locator for section 1, the short title.", at: [1] },
      ],
    },
    {
      id: 'm0.d13', tier: 3, concept: 'history', p: 'tid-history', hl: [5],
      ask: 'In the legislative history, {S. 146 (H.R. 633)} means:',
      opts: [
        { t: 'H.R. 633 was a related House bill', ok: true, why: 'The parenthetical points you to related measures whose documents may be useful.', at: [5] },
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
        { t: 'Title 139, section 55 of the United States Code', why: 'There is no title 139. Stat. is a different publication from the Code.' },
        { t: 'The 139th Congress, 55th law enacted that Congress', why: 'That would be a Public Law number, written 139–55.' },
        { t: 'Statute 139, paragraph 55 of the session laws', why: 'The Statutes at Large are cited by volume and page, not statute and paragraph.' },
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

    {
      id: 'm0.d17', tier: 3, concept: 'measures', p: 'initiative-defs-act', hl: [3],
      ask: "A draft cover memo calls section 5001 a separate bill because it gives Division E its own title. Which correction fits the text?",
      opts: [
        { t: "It names a division within the enacted measure", ok: true, why: "The division can have a short title without being its own legislative vehicle.", at: [3] },
        { t: "It makes Division E a joint resolution", why: "A citation name cannot change an enacted division into a different measure type." },
        { t: "It enrolls Division E for separate presentment", why: "The provision assigns a name, not any procedure." },
        { t: "It creates a new measure of the same Congress", why: "The named division remains part of the public law on the source label." },
      ],
    },
    {
      id: 'm0.d18', tier: 3, concept: 'numbers', p: 'ndaa-redesignation', hl: [1, 2],
      ask: "A colleague says the reference to section 631 identifies another public law. What does it identify here?",
      opts: [
        { t: "An earlier section of the same Act", ok: true, why: "The instruction accounts for an amendment earlier in this Act before directing another.", at: [2] },
        { t: "A public law whose law number is 631", why: "The text uses section with no separate law number or named Act for the reference." },
        { t: "Section 631 of title 10", why: "The Code target is section 1059 of title 10. Section 631 is the earlier amendatory section." },
        { t: "A prior bill version numbered 631", why: "Section numbering does not identify the printing." },
      ],
    },
    {
      id: 'm0.d19', tier: 4, concept: 'code', p: 'initiative-defs-code', hl: [2, 4],
      ask: "What accounts for the Code version’s reference to section 9414(a) rather than the enactment’s section 5104(a)?",
      opts: [
        { t: "The Code reference points to the classified location of the same provision", ok: true, why: "The Code presents the text by subject and substitutes the corresponding Code citation here.", at: [4] },
        { t: "A new bill with a lower number was introduced later", why: "These are two locations for the same provision, not two bills." },
        { t: "The Code reference creates another committee", why: "Both texts refer to the National Advisory Committee." },
        { t: "The Code quotation proves that the underlying division was repealed", why: "A changed locator can reflect classification without repeal." },
      ],
    },
    {
      id: 'm0.d20', tier: 4, concept: 'positive', p: 'ndaa-redesignation', hl: [2, 4],
      ask: "Why is this amendment directed straight at section 1059 of title 10?",
      opts: [
        { t: "Title 10 is positive law and its numbered text is the amendment target", ok: true, why: "The instruction directly names the title and section.", at: [2] },
        { t: "The NDAA makes every defense provision positive law automatically", why: "Positive-law status attaches to enacted Code titles, not the topic of the bill." },
        { t: "Earlier amendments convert a Code title to positive law", why: "The reference to section 631 tells the reader to incorporate an earlier edit first." },
        { t: "The statute places this language in an editorial note", why: "The instruction changes the section’s numbered text." },
      ],
    },
    {
      id: 'm0.d21', tier: 3, concept: 'versions', p: 'tid-history', hl: [7, 8, 9],
      ask: "Which printing would give the Senate text immediately after the February 13 passage identified here?",
      opts: [
        { t: "The ES print of S. 146", ok: true, why: "This is the Senate-engrossed version following that vote.", at: [8] },
        { t: "The RS print of S. 146", why: "Reporting precedes the Senate floor passage in the scenario." },
        { t: "The ENR print of S. 146", why: "Enrollment comes after both chambers agree." },
        { t: "The RH print of H.R. 633", why: "That file concerns a different measure." },
      ],
    },
    {
      id: 'm0.d22', tier: 4, concept: 'history', p: 'tid-history', hl: [6, 7, 8],
      ask: "A House report seems to describe a Senate debate. Which record should you check for attribution of the floor remarks?",
      opts: [
        { t: "The Congressional Record entry for February 13", ok: true, why: "The cited history gives that date for Senate consideration.", at: [8] },
        { t: "The Congressional Record entry for April 28", why: "That is the date of House consideration in the same note.", at: [9] },
        { t: "The House report’s heading alone", why: "A committee report is a separate record from Senate floor remarks.", at: [6] },
        { t: "The Code entry for the Act’s short title", why: "Its filing location does not record who spoke." },
      ],
    },
    {
      id: 'm0.d23', tier: 4, concept: 'code', p: 'chips-nist-authorization', hl: [1, 3],
      ask: "Which source is most direct for verifying the exact amount as enacted, even if a later law amended it?",
      opts: [
        { t: "The § 10211 text in the slip law", ok: true, why: "The excerpt’s enactment source preserves the original authorized amount.", at: [3] },
        { t: "A current Code compilation alone", why: "A current compilation may incorporate later changes." },
        { t: "The latest introduced print referring to § 10211", why: "A later proposal does not preserve the enacted text as its governing version." },
        { t: "An explanatory statement accompanying later appropriations", why: "It addresses another measure and may report a different amount." },
      ],
    },
    {
      id: "m0.d24", tier: 4, concept: "positive",
      ask: "The definition is borrowed from § 1513 of Public Law 117–263. The accompanying Code locator is “10 U.S.C. 4001 note.” Where should you look in the Code?",
      opts: [
        { t: "A statutory note to 10 U.S.C. § 4001", ok: true, why: "The locator places the borrowed text in the notes associated with that section." },
        { t: "The numbered text of 10 U.S.C. § 4001", why: "The citation would lack “note” if it pointed to the numbered section itself." },
        { t: "A note preceding 10 U.S.C. § 4001", why: "A locator for a preceding note would specify that placement." },
        { t: "The numbered text of 10 U.S.C. § 1513", why: "Section 1513 is the section number in the source Act. The accompanying Code locator supplies a different number." },
      ],
    },

    // Gauntlet
    {
      id: 'm0.g1', tier: 3, concept: 'measures',
      ask: 'Suppose the House adopts a simple resolution condemning a foreign government’s SI export policy. What legal effect does it have outside the House?',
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
        { t: 'It locates the section in the Code; the Act itself is what is amended', ok: true, why: 'Title 15 is not positive law, so the FCRA is the law. The cite is a finding aid.' },
        { t: 'It names a second provision, in title 15, that is also amended', why: 'Both cites refer to the same provision, once by Act section and once by Code location.' },
        { t: 'It makes the Code version, rather than the Act, legally controlling', why: 'A finding aid changes nothing about authority.' },
        { t: 'It identifies the agency regulation that implements section 605', why: 'Regulations are cited to the C.F.R., not the U.S.C.' },
      ],
    },
    {
      id: "m0.g3", tier: 5, concept: "versions",
      ask: "An invented file log shows “ENR posted June 3” and “President signed June 10.” Which conclusion follows from the two entries?",
      opts: [
        { t: "The June 3 print shows the agreed text. The June 10 action establishes enactment.", ok: true, why: "Enrollment captures the text agreed to by Congress. The later signature establishes that it became law." },
        { t: "The June 3 print establishes enactment. The June 10 action starts codification.", why: "Enrollment alone leaves presidential action pending." },
        { t: "The June 3 print shows first-chamber agreement. The June 10 action completes enrollment.", why: "An enrolled print follows agreement by both chambers. Signature is a separate event." },
        { t: "The June 3 print shows the agreed text. The June 10 action establishes Code placement.", why: "The signature establishes enactment. The action log does not show classification." },
      ],
    },
    {
      id: 'm0.g4', tier: 2, concept: 'versions',
      ask: 'GovInfo file {BILLS-119s146es} is:',
      opts: [
        { t: 'S. 146 as passed by the Senate (engrossed)', ok: true, why: 'es = engrossed in Senate.' },
        { t: 'S. 146 as enrolled and presented to the President', why: 'Enrolled is enr.' },
        { t: 'S. 146 as reported in the Senate by committee', why: 'Reported in Senate is rs.' },
        { t: 'An executive summary of S. 146 posted on GovInfo', why: 'GovInfo version codes are status codes, not summaries.' },
      ],
    },
    {
      id: "m0.g5", tier: 5, concept: "positive",
      ask: "The Office of the Law Revision Counsel confirms title 10 is positive law. Which target wording is standard when directly amending its existing § 4001?",
      opts: [
        { t: "“Section 4001 of title 10, United States Code”", ok: true, why: "An amendment to a positive-law title ordinarily identifies the numbered Code section directly." },
        { t: "“Section 4001 of the authorizing Act (10 U.S.C. 4001)”", why: "This form targets an underlying Act and uses the Code citation as a locator. The scenario calls for a direct Code amendment." },
        { t: "“The statutory note to section 4001 of title 10”", why: "A note citation targets text associated with the section rather than its numbered text." },
        { t: "“The heading of chapter 301 of title 10”", why: "A chapter-heading amendment does not change the section’s substantive text." },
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
        { t: 'Joint resolution of Congress', why: 'Joint resolutions are for law-making. Adjournment needs only the two chambers.' },
        { t: 'Simple resolution', why: 'A simple resolution cannot bind the other chamber, and the Constitution requires its consent.' },
        { t: 'Bill', why: 'Adjournment is an internal matter of the two chambers, not law.' },
      ],
    },
    {
      id: 'm0.g8', tier: 4, concept: 'history',
      ask: 'A colleague says: "That bill passed the House last Congress, so we just need the Senate to pass it now." What is wrong?',
      opts: [
        { t: 'Bills die when a Congress ends, so it must be reintroduced and pass both again', ok: true, why: 'Every Congress starts fresh. Earlier passage helps politically, not procedurally.' },
        { t: 'Nothing, as long as the Senate acts within the first session of the new Congress', why: 'There is no grace period across Congresses.' },
        { t: 'The Senate can pass it only if the House reaffirms it by unanimous consent first', why: 'There is no reaffirmation procedure. The bill no longer exists.' },
        { t: 'It needs only a new House committee report', why: 'A report does not revive a dead bill.' },
      ],
    },
    {
      id: 'm0.g9', tier: 4, concept: 'history',
      ask: 'How much weight should you give H. Rept. 119–82 when reading the TAKE IT DOWN Act?',
      opts: [
        { t: 'Nonbinding context that should be checked against S. 146', ok: true, why: 'Committee reports are legislative history. Compare the provision in the report with the enacted text before relying on that explanation.' },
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
