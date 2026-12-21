import type { Module } from '../types'

export const m17: Module = {
  id: "m17",
  num: 17,
  title: "Comparing versions",
  blurb: "Track a bill from introduction to enrollment, read a reported substitute against the original, and judge which edits change the law.",
  objectives: ["Name each version of a bill", "Read a reported bill’s cover page", "Read a substitute against the introduced text", "Judge whether an edit matters", "Follow amendments between the Houses", "Trace a real bill’s path"],
  concepts: [
    {
      id: 'stages',
      title: 'Name each version of a bill',
      p: 'ver-stages',
      look: 'Every bill has several printings. Learn the code that tells you which one you’re holding.',
      stops: [
        {
          at: [1, 1], t: 'IH: introduced in the House',
          says: 'The Senate’s is IS. This is what the sponsor wrote.',
        },
        {
          at: [2, 2], t: 'RH: reported in the House',
          says: 'The committee replaced the text with its own. The Senate’s is RS.',
        },
        {
          at: [3, 3], t: 'EH: engrossed in the House',
          says: 'The text as the House passed it. The Senate’s is ES.',
        },
        {
          at: [4, 4], t: 'RFS: sent across',
          says: 'The Senate received the House’s bill and referred it to a committee.',
        },
        {
          at: [5, 5], t: 'EAS: the Senate’s changes',
          says: 'The Senate passed the bill with an amendment, so the two chambers don’t agree yet.',
        },
        {
          at: [6, 6], t: 'ENR: enrolled',
          says: 'The final text, agreed to by both and sent to the President.',
          more: 'Use a summary of the IH print here, and you’d miss the committee’s substitute and the Senate’s amendment.',
        },
      ],
      check: 'm17.c1',
    },
    {
      id: 'cover',
      title: 'Read a reported bill’s cover page',
      p: 'ver-cover',
      look: 'The cover of a reported bill tells you how to read the pages inside.',
      stops: [
        {
          at: [1, 1], t: 'It’s on a calendar',
          says: 'It’s on the Union Calendar, waiting for the House floor.',
        },
        {
          at: [3, 3], t: 'The report that explains it',
          says: 'Look up this number for the committee’s reasons.',
        },
        {
          at: [5, 5], t: 'Reported with an amendment',
          says: 'The committee changed the bill on May 12, 2026.',
        },
        {
          at: [6, 6], t: 'How to read the changes',
          says: 'The committee threw out everything after the enacting clause. The italic text is its new version.',
          more: 'Quote the struck text by mistake, and you’d describe a bill the committee rejected.',
        },
      ],
      check: 'm17.c2',
    },
    {
      id: 'ans',
      title: 'Read a substitute against the introduced text',
      p: 'ver-ans',
      look: 'Brackets come out, italics go in. Ask what each change does to the duty.',
      stops: [
        {
          at: [2, 2], t: 'Fewer models are covered',
          says: 'The old definition took in any public model. The new one adds a computing threshold.',
        },
        {
          at: [4, 4], t: 'The duty disappears',
          says: '{shall} becomes {may}, and the 72-hour deadline is gone. Reporting is now optional and has no clock.',
          change: 'Keep {shall} and drop only the deadline, and developers would still have to report, just with no due date.',
        },
        {
          at: [5, 5], t: 'More to say in a report',
          says: 'It also has to describe the steps taken in response.',
        },
        {
          at: [6, 6], t: 'A new line about lawsuits',
          says: 'It says the section doesn’t let private parties sue.',
        },
      ],
      check: 'm17.c3',
    },
    {
      id: 'weigh',
      title: 'Judge whether an edit matters',
      p: 'ver-weigh',
      look: 'Six small edits. Decide which ones change the law.',
      stops: [
        {
          at: [1, 1], t: 'Closed becomes open',
          says: '{means} limits the term to one thing. {includes} leaves room for more.',
        },
        {
          at: [2, 2], t: 'A deadline becomes a wait',
          says: '“Not later than” sets a last day. “Not earlier than” sets a first day, and no last day at all.',
        },
        {
          at: [3, 3], t: 'More people are exempt',
          says: 'With {and}, you had to be both. With {or}, either one is enough.',
        },
        {
          at: [4, 4], t: 'One more step',
          says: 'The Secretary has to consult the Attorney General, and still decides.',
        },
        {
          at: [5, 5], t: 'Just a typo',
          says: 'Nothing changes.',
        },
        {
          at: [6, 6], t: 'A duty becomes advice',
          says: '{should} doesn’t require electronic filing.',
        },
      ],
      check: 'm17.c4',
    },
    {
      id: 'pingpong',
      title: 'Follow amendments between the Houses',
      p: 'ver-pingpong',
      look: 'Follow the bill back and forth. At the end, ask whether both chambers agree on every word.',
      stops: [
        {
          at: [2, 2], t: 'The Senate passes it, with a change',
          says: 'So the House has to act again.',
        },
        {
          at: [4, 4], t: '“May” back to “shall”',
          says: 'One word makes reporting mandatory again.',
        },
        {
          at: [5, 5], t: 'A new end date',
          says: 'The Senate adds a sunset in 2031.',
        },
        {
          at: [7, 7], t: 'The House says yes, with a change of its own',
          says: 'It accepts the Senate’s amendment but moves the sunset to 2033. Now the Senate has to act.',
          change: '“Resolved, That the House agree to the amendment of the Senate” with nothing after it would finish the job, and the bill could be enrolled.',
        },
      ],
      check: 'm17.c5',
    },
    {
      id: 'real',
      title: 'Trace a real bill’s path',
      p: 'tid-history',
      look: 'A real law’s path, in one note. Work out which bill became law and which one stopped.',
      stops: [
        {
          at: [4, 4], t: 'Signed',
          says: 'The date it became law.',
        },
        {
          at: [5, 5], t: 'Two bills, one law',
          says: '{S. 146} became law. {H.R. 633} was the House companion.',
        },
        {
          at: [6, 6], t: 'The House worked on its own bill first',
          says: 'This report goes with H.R. 633, the companion.',
        },
        {
          at: [8, 8], t: 'The Senate passed S. 146',
          says: 'This is the text that kept moving.',
        },
        {
          at: [9, 9], t: 'The House passed the same bill',
          says: 'It took up S. 146 and made no changes, so the introduced Senate text and the public law read the same.',
          change: 'Had the House amended it, the bill would have gone back to the Senate.',
        },
      ],
      check: 'm17.c6',
    },
  ],
  drill: ["m17.d1", "m17.d2", "m17.d3", "m17.d4", "m17.d5", "m17.d6", "m17.d7", "m17.d8", "m17.d9", "m17.d10", "m17.d11", "m17.d12", "m17.d13", "m17.d14", "m17.d15", "m17.d16", "m17.d17", "m17.d18"],
  gauntlet: ["m17.g1", "m17.g2", "m17.g3", "m17.g4", "m17.g5", "m17.g6", "m17.g7", "m17.g8", "m17.g9", "m17.g10"],
  questions: [
    {
      id: "m17.c1", tier: 3, concept: "stages", p: "ver-stages", hl: [3, 6],
      ask: "You want the text the President actually signed. Which version do you read?",
      opts: [
        { t: "The enrolled bill (ENR)", ok: true, why: "The enrolled bill is the final text presented to the President.", at: [6] },
        { t: "The engrossed House bill (EH)", why: "The Senate amended the bill after that.", at: [3, 5] },
        { t: "The reported bill (RH)", why: "The House and Senate changed it further.", at: [2] },
        { t: "The introduced bill (IH)", why: "That is the starting text.", at: [1] },
      ],
    },
    {
      id: "m17.c2", tier: 3, concept: "cover", p: "ver-cover", hl: [6],
      ask: "Under the legend, which text is the committee’s version of the bill?",
      opts: [
        { t: "The part printed in italic", ok: true, why: "The legend says to insert the italic text after striking the rest.", at: [6] },
        { t: "The part in roman type", why: "The roman text is struck." },
        { t: "Both, combined", why: "The legend replaces everything after the enacting clause." },
        { t: "Neither until the House votes", why: "The italic text is the committee’s version now." },
      ],
    },
    {
      id: "m17.c3", tier: 3, concept: "ans", p: "ver-ans", hl: [4],
      ask: "As reported, must a developer report a safety incident within 72 hours?",
      opts: [
        { t: "No; it is optional, no deadline", ok: true, why: "Shall became may, and the 72-hour clause was struck.", at: [4] },
        { t: "Yes; the 72-hour duty remains", why: "The deadline is in brackets: struck.", at: [4] },
        { t: "Yes, but the deadline is now longer", why: "No new deadline is inserted." },
        { t: "No; reporting is now banned", why: "May permits reporting." },
      ],
    },
    {
      id: "m17.c4", tier: 3, concept: "weigh", p: "ver-weigh", hl: [5],
      ask: "Which edit changes nothing about the law?",
      opts: [
        { t: "Item (5), fixing “Secreatry”", ok: true, why: "A spelling fix has no legal effect.", at: [5] },
        { t: "Item (6), shall to should", why: "That turns a duty into advice.", at: [6] },
        { t: "Item (3), and to or", why: "That widens the exemption.", at: [3] },
        { t: "Item (1), means to includes", why: "That opens a closed definition.", at: [1] },
      ],
    },
    {
      id: "m17.c5", tier: 3, concept: "pingpong", p: "ver-pingpong", hl: [7],
      ask: "After the House acts on November 18, what must happen before enrollment?",
      opts: [
        { t: "The Senate must agree to the House change", ok: true, why: "The House added an amendment, so the Senate must act on it.", at: [7] },
        { t: "Nothing; the House agreed", why: "It agreed with an amendment, which reopens the question.", at: [7] },
        { t: "The President must approve the sunset", why: "Both Houses must agree before the President sees it." },
        { t: "The committee must report it again", why: "Committees do not re-report amendments between the Houses." },
      ],
    },
    {
      id: "m17.c6", tier: 3, concept: "real", p: "tid-history", hl: [5, 9],
      ask: "Which bill number became the TAKE IT DOWN Act?",
      opts: [
        { t: "S. 146", ok: true, why: "The history note lists S. 146 first, with H.R. 633 as its companion.", at: [5] },
        { t: "H.R. 633", why: "H.R. 633 was the House companion.", at: [5, 6] },
        { t: "Both, merged in conference", why: "There was no conference; the House passed S. 146." },
        { t: "Pub. L. 119–82", why: "119–82 is the House report number.", at: [6] },
      ],
    },
    {
      id: "m17.d1", tier: 2, concept: "stages", p: "ver-stages", hl: [3],
      ask: "What does EH mean?",
      opts: [
        { t: "As passed by the House", ok: true, why: "Engrossed text is the version a House passed.", at: [3] },
        { t: "Enrolled in the House", why: "Enrolled is ENR, after both Houses agree.", at: [6] },
        { t: "Entered in the House", why: "No such stage exists." },
        { t: "Explained in the House", why: "No such stage exists." },
      ],
    },
    {
      id: "m17.d2", tier: 3, concept: "stages", p: "ver-stages", hl: [5],
      ask: "What does the Senate’s September 9 action tell you about the engrossed House text?",
      opts: [
        { t: "It is no longer the final text", ok: true, why: "The Senate passed the bill with an amendment.", at: [5] },
        { t: "It became law", why: "Both Houses must agree first." },
        { t: "The Senate accepted it unchanged", why: "The Senate amended it.", at: [5] },
        { t: "The Senate rejected the bill", why: "The Senate passed it.", at: [5] },
      ],
    },
    {
      id: "m17.d3", tier: 3, concept: "stages", p: "ver-stages", hl: [2],
      ask: "On May 12, what did the committee do to the bill’s text?",
      opts: [
        { t: "Swapped in a substitute", ok: true, why: "It reported an amendment in the nature of a substitute.", at: [2] },
        { t: "Passed it", why: "Committees report; the House passes.", at: [3] },
        { t: "Left it unchanged", why: "It reported with an amendment." },
        { t: "Sent it to the Senate", why: "That came after House passage.", at: [4] },
      ],
    },
    {
      id: "m17.d4", tier: 3, concept: "cover", p: "ver-cover", hl: [3],
      ask: "Where would you look for the committee’s explanation of its changes?",
      opts: [
        { t: "House Report 119–410", ok: true, why: "The cover gives the report number.", at: [3] },
        { t: "Union Calendar No. 214", why: "That is the bill’s calendar position.", at: [1] },
        { t: "The long title", why: "The title states purpose only.", at: [4] },
        { t: "The enrolled bill", why: "Enrolled text has no explanations." },
      ],
    },
    {
      id: "m17.d5", tier: 3, concept: "cover", p: "ver-cover", hl: [5],
      ask: "After it was reported, where was the bill sent for floor consideration?",
      opts: [
        { t: "The Committee of the Whole", ok: true, why: "It was committed to the Committee of the Whole on the State of the Union.", at: [5] },
        { t: "The Senate", why: "It had not passed the House yet." },
        { t: "Back to the committee again", why: "It was reported out." },
        { t: "The President", why: "Only enrolled bills go there." },
      ],
    },
    {
      id: "m17.d6", tier: 3, concept: "cover", p: "ver-cover", hl: [6],
      ask: "What does the legend tell you about the roman text after the enacting clause?",
      opts: [
        { t: "The committee would strike it", ok: true, why: "Strike out all after the enacting clause.", at: [6] },
        { t: "The committee kept it", why: "The legend strikes it." },
        { t: "It is the Senate’s text", why: "The Senate has not acted." },
        { t: "It is the report language", why: "It is the introduced text." },
      ],
    },
    {
      id: "m17.d7", tier: 3, concept: "ans", p: "ver-ans", hl: [2],
      ask: "How did the substitute change the definition of “covered model”?",
      opts: [
        { t: "It added a compute threshold", ok: true, why: "Models must now exceed 10²⁶ operations.", at: [2] },
        { t: "It widened it to private models", why: "Public availability is still required." },
        { t: "It removed the definition", why: "The definition remains." },
        { t: "It left it unchanged", why: "Italic text was added." },
      ],
    },
    {
      id: "m17.d8", tier: 2, concept: "ans", p: "ver-ans", hl: [6],
      ask: "Which subsection is entirely new in the reported version?",
      opts: [
        { t: "Subsection (c)", ok: true, why: "All of (c) is in italics.", at: [6] },
        { t: "Subsection (a)", why: "Subsection (a) was edited, not added.", at: [4] },
        { t: "Subsection (b)", why: "Subsection (b) gained a phrase only.", at: [5] },
        { t: "Section 2", why: "Section 2 was edited." },
      ],
    },
    {
      id: "m17.d9", tier: 3, concept: "ans", p: "ver-ans", hl: [5],
      ask: "What must a report now include beyond a description?",
      opts: [
        { t: "Any steps taken in response", ok: true, why: "The italic phrase adds that.", at: [5] },
        { t: "The 72-hour timeline", why: "The deadline was struck.", at: [4] },
        { t: "The model’s compute total", why: "That is in the definition, not the contents." },
        { t: "Nothing more", why: "An italic phrase was added." },
      ],
    },
    {
      id: "m17.d10", tier: 4, concept: "weigh", p: "ver-weigh", hl: [2],
      ask: "What does changing “later” to “earlier” do in item (2)?",
      opts: [
        { t: "Bars issuing guidance before 180 days", ok: true, why: "Not earlier than sets a waiting period, not a deadline.", at: [2] },
        { t: "Moves the deadline sooner", why: "It removes the deadline entirely." },
        { t: "Nothing; it is a typo fix", why: "It reverses the meaning." },
        { t: "Requires guidance within 180 days", why: "That was the old meaning." },
      ],
    },
    {
      id: "m17.d11", tier: 3, concept: "weigh", p: "ver-weigh", hl: [3],
      ask: "A small for-profit developer: exempt under the old text or the new?",
      opts: [
        { t: "Only the new", ok: true, why: "Old: small business and nonprofit. New: either one.", at: [3] },
        { t: "Only the old", why: "The old text needed both traits." },
        { t: "Both", why: "The old text required being a nonprofit too." },
        { t: "Neither", why: "The new text exempts small businesses." },
      ],
    },
    {
      id: "m17.d12", tier: 3, concept: "weigh", p: "ver-weigh", hl: [1],
      ask: "Why does “means” to “includes” matter in item (1)?",
      opts: [
        { t: "It opens the definition", ok: true, why: "Includes signals the listed item is one example.", at: [1] },
        { t: "It narrows the definition", why: "Includes broadens." },
        { t: "It has no effect", why: "It changes a closed list to an open one." },
        { t: "It deletes the definition", why: "The definition stays." },
      ],
    },
    {
      id: "m17.d13", tier: 3, concept: "weigh", p: "ver-weigh", hl: [6],
      ask: "Must reports still be submitted electronically after item (6)?",
      opts: [
        { t: "No; should makes it a recommendation", ok: true, why: "Should is hortatory, not mandatory.", at: [6] },
        { t: "Yes; should means shall", why: "Drafters use should for advice." },
        { t: "Yes, and on paper too", why: "Nothing adds paper filing." },
        { t: "No; electronic filing is banned", why: "Should does not ban anything." },
      ],
    },
    {
      id: "m17.d14", tier: 4, concept: "pingpong", p: "ver-pingpong", hl: [4],
      ask: "How did the Senate amendment change the reporting duty from the House-passed text?",
      opts: [
        { t: "It made reporting mandatory again", ok: true, why: "It strikes may and inserts shall.", at: [4] },
        { t: "It removed reporting", why: "It strengthened reporting." },
        { t: "It added a 72-hour deadline", why: "No deadline is added." },
        { t: "It made no change to that duty", why: "May became shall.", at: [4] },
      ],
    },
    {
      id: "m17.d15", tier: 3, concept: "pingpong", p: "ver-pingpong", hl: [5],
      ask: "What did the Senate add on page 4?",
      opts: [
        { t: "A sunset in 2031", ok: true, why: "New subsection (d) ends the section on September 30, 2031.", at: [5] },
        { t: "A new definition", why: "The insert is a sunset." },
        { t: "A private right of action", why: "Nothing like that is added." },
        { t: "An authorization of funds", why: "No money is added." },
      ],
    },
    {
      id: "m17.d16", tier: 3, concept: "pingpong", p: "ver-pingpong", hl: [7],
      ask: "What did the House change in the Senate’s sunset?",
      opts: [
        { t: "Moved it to 2033", ok: true, why: "It strikes 2031 and inserts 2033.", at: [7] },
        { t: "Removed it", why: "It keeps the sunset with a new year." },
        { t: "Moved it to 2029", why: "It inserts 2033." },
        { t: "Nothing; it agreed outright", why: "It agreed with an amendment.", at: [7] },
      ],
    },
    {
      id: "m17.d17", tier: 3, concept: "real", p: "tid-history", hl: [6],
      ask: "Which bill did the House committee report?",
      opts: [
        { t: "H.R. 633", ok: true, why: "The House report accompanied H.R. 633.", at: [6] },
        { t: "S. 146", why: "The report accompanied the House companion.", at: [6] },
        { t: "Both bills", why: "Only one report is listed." },
        { t: "Neither bill", why: "One report is listed.", at: [6] },
      ],
    },
    {
      id: "m17.d18", tier: 3, concept: "real", p: "tid-history", hl: [8, 9],
      ask: "Which chamber passed the bill first?",
      opts: [
        { t: "The Senate, on February 13", ok: true, why: "The Senate acted on February 13, the House on April 28.", at: [8, 9] },
        { t: "The House, on April 28", why: "That came second.", at: [9] },
        { t: "Both on the same day", why: "The dates differ." },
        { t: "The House, on February 13", why: "The Senate passed it on February 13.", at: [8] },
      ],
    },
    {
      id: "m17.g1", tier: 5, concept: "ans", p: "ver-ans", hl: [2, 4, 5, 6],
      ask: "A press release says the committee “strengthened” the reporting bill. Which change supports that claim?",
      opts: [
        { t: "Requiring response steps", ok: true, why: "Adding required content is the one change that strengthens.", at: [5] },
        { t: "Changing shall to may", why: "That weakens the duty.", at: [4] },
        { t: "Dropping the 72-hour deadline", why: "That weakens it.", at: [4] },
        { t: "Adding the compute threshold", why: "That narrows coverage.", at: [2] },
      ],
    },
    {
      id: "m17.g2", tier: 5, concept: "weigh", p: "ver-weigh", hl: [1, 2, 3, 6],
      ask: "Which item makes the bill easier for the most developers to avoid?",
      opts: [
        { t: "Item (3): and to or", ok: true, why: "It exempts every small business and every nonprofit.", at: [3] },
        { t: "Item (1): means to includes", why: "That widens coverage.", at: [1] },
        { t: "Item (4): consultation added", why: "That adds a step for the Secretary.", at: [4] },
        { t: "Item (5): spelling fix", why: "That changes nothing.", at: [5] },
      ],
    },
    {
      id: "m17.g3", tier: 4, concept: "weigh", p: "ver-weigh", hl: [4],
      ask: "What does item (4) add?",
      opts: [
        { t: "A consultation step for the Secretary", ok: true, why: "The Secretary must consult the Attorney General.", at: [4] },
        { t: "A veto for the Attorney General", why: "Consultation is not a veto." },
        { t: "A transfer of the registry", why: "The Secretary still maintains it." },
        { t: "Nothing of legal effect", why: "It adds a process duty." },
      ],
    },
    {
      id: "m17.g4", tier: 5, concept: "pingpong", p: "ver-pingpong", hl: [4, 5, 7],
      ask: "The Senate concurs in the House amendment. What will the enrolled text say about reporting and the sunset?",
      opts: [
        { t: "Shall report; sunset in 2033", ok: true, why: "Shall from the Senate amendment; 2033 from the House change.", at: [4, 7] },
        { t: "May report; sunset in 2033", why: "The Senate changed may to shall.", at: [4] },
        { t: "Shall report; sunset in 2031", why: "The House moved it to 2033.", at: [7] },
        { t: "May report; no sunset", why: "Both changes stand." },
      ],
    },
    {
      id: "m17.g5", tier: 4, concept: "stages", p: "ver-stages", hl: [1, 3, 6],
      ask: "A colleague cites the introduced bill as “what passed.” Why might that be wrong here?",
      opts: [
        { t: "It changed three times later", ok: true, why: "A substitute, a Senate amendment, and a House reply all changed it.", at: [2, 5] },
        { t: "Introduced bills never pass", why: "Some pass unchanged." },
        { t: "The ENR has a different number", why: "It is still H.R. 2100.", at: [6] },
        { t: "It is right; versions match", why: "This bill changed several times." },
      ],
    },
    {
      id: "m17.g6", tier: 5, concept: "real", p: "tid-history", hl: [5, 8, 9],
      ask: "Why can you read S. 146 as introduced and know the enacted text?",
      opts: [
        { t: "It passed both Houses without amendment", ok: true, why: "No version between introduction and enactment changed the words.", at: [8, 9] },
        { t: "Introduced text always becomes law", why: "Many bills are changed along the way." },
        { t: "The House report reprinted it", why: "A report does not make it law." },
        { t: "H.R. 633 replaced it", why: "S. 146 is the bill that became law.", at: [5] },
      ],
    },
    {
      id: "m17.g7", tier: 4, concept: "cover", p: "ver-cover", hl: [1, 5],
      ask: "What does placement on the Union Calendar suggest?",
      opts: [
        { t: "It awaits floor action", ok: true, why: "Calendars list reported bills waiting for the floor.", at: [1, 5] },
        { t: "It has passed the House", why: "It was only reported." },
        { t: "It was signed", why: "Calendars hold pending bills." },
        { t: "It was tabled", why: "Tabling would end it." },
      ],
    },
    {
      id: "m17.g8", tier: 5, concept: "ans", p: "ver-ans", hl: [4, 6],
      ask: "Under the reported text, can a person sue a developer who never reports an incident?",
      opts: [
        { t: "No; no duty, no private suit", ok: true, why: "May removed the duty, and (c) bars private suits.", at: [4, 6] },
        { t: "Yes, under subsection (a)", why: "Subsection (a) is now permissive." },
        { t: "Yes, after 72 hours", why: "The 72-hour clause was struck." },
        { t: "Only the Secretary may sue", why: "Nothing grants the Secretary a suit." },
      ],
    },
    {
      id: "m17.g9", tier: 4, concept: "pingpong", p: "ver-pingpong", hl: [2],
      ask: "On September 9, did the Senate pass the House bill or its own bill?",
      opts: [
        { t: "The House bill, amended", ok: true, why: "The Senate passed H.R. 2100 with an amendment.", at: [2] },
        { t: "Its own bill", why: "It acted on H.R. 2100." },
        { t: "The House bill, unchanged", why: "It added an amendment." },
        { t: "Neither; it tabled both", why: "It passed the House bill." },
      ],
    },
    {
      id: "m17.g10", tier: 5, concept: "stages", p: "ver-stages", hl: [5, 6],
      ask: "Between September 9 and December 1, what had to happen for the ENR to exist?",
      opts: [
        { t: "The Houses had to agree on one text", ok: true, why: "Enrollment requires identical text from both Houses.", at: [6] },
        { t: "The President had to sign", why: "Presentment follows enrollment." },
        { t: "A committee had to report again", why: "No new report is needed." },
        { t: "Nothing; ENR follows EAS automatically", why: "The Houses must resolve differences first." },
      ],
    },
  ],
}
