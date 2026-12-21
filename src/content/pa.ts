import type { Module } from '../types'

export const pa: Module = {
  id: 'pa',
  num: 0,
  title: 'Fundamentals',
  blurb: 'Use legislative records to explain where a measure stands, what it can do, and which document answers the next question.',
  objectives: ["Explain bill status and measure types from the record", "Trace agreement, presentment, and enactment", "Find bill text, legislative history, and Senate executive business"],
  reads: [
    { t: 'Introduction to the Legislative Process in the U.S. Congress', by: 'CRS R42843', url: 'https://www.congress.gov/crs-product/R42843' },
    { t: 'House and Senate Rules of Procedure: A Comparison', by: 'CRS RL30945', url: 'https://www.congress.gov/crs-product/RL30945' },
    { t: 'Bills, Resolutions, Nominations, and Treaties: Characteristics and Examples of Use', by: 'CRS R46603', url: 'https://www.congress.gov/crs-product/R46603' },
    { t: 'Federal Legislative History: A Research Guide for Congressional Staff', by: 'CRS R48533', url: 'https://www.congress.gov/crs-product/R48533' },
    { t: 'How Our Laws Are Made', by: 'H. Doc. 110–49', url: 'https://www.govinfo.gov/app/details/CDOC-110hdoc49' },
  ],
  concepts: [
    {
      id: 'status',
      title: 'Read the latest action',
      p: 'tid-is-head',
      look: 'Try to tell from this page where the bill stands today. You can’t, and that’s the point.',
      stops: [
        {
          at: [1, 3], head: true, t: 'Which bill',
          says: 'You need the Congress and the number to look up its status.',
        },
        {
          at: [5, 6], head: true, t: 'One date',
          says: 'The day it was introduced. Everything since then is somewhere else.',
        },
        {
          at: [7, 7], head: true, t: 'Where it started',
          says: 'The original sponsors and the first committee.',
        },
        {
          at: [8, 8], head: true, t: 'Introduced, not passed',
          says: '{A BILL} is the heading on an introduced print. For current status, find the latest dated action.',
          more: 'A committee vote to report a bill, the printed reported version, and passage on the floor are three different milestones. Don’t call one by another’s name.',
        },
        {
          at: [3, 3], t: 'The short title doesn’t help',
          says: 'It gives a name, not a status.',
        },
      ],
      check: 'pa.c1',
    },
    {
      id: 'measures',
      title: 'The designation sets the procedural path',
      p: 'four-forms',
      look: 'Read the first words of each. They tell you who has to agree.',
      stops: [
        {
          at: [1, 2], t: 'A bill',
          says: 'Both chambers, then the President. It can become law.',
        },
        {
          at: [3, 4], t: 'A joint resolution',
          says: 'The same path as a bill. One exception: a constitutional amendment proposed under Article V goes to the states, not to the President.',
        },
        {
          at: [5, 6], t: 'A concurrent resolution',
          says: '{the Senate concurring}: both chambers, no President. It isn’t law.',
        },
        {
          at: [7, 8], t: 'A simple resolution',
          says: 'One chamber, for its own business.',
        },
      ],
      check: 'pa.c2',
    },
    {
      id: 'agreement',
      title: 'Follow the vehicle and its text',
      p: 'ver-pingpong',
      look: 'Two chambers, one bill number. Check whether the words match yet.',
      stops: [
        {
          at: [2, 2], t: 'Follow the number',
          says: 'The Senate passes H.R. 2100, the House’s own bill. That’s the **vehicle**.',
        },
        {
          at: [4, 5], t: 'The words don’t match yet',
          says: 'The Senate changed one word and added a sunset.',
        },
        {
          at: [7, 7], t: 'Still not done',
          says: 'The House agrees but edits the sunset, so the Senate has to answer.',
          more: 'Before a bill goes to the President, both chambers must pass the same measure with the same words. They get there by trading amendments like this, or with a conference report.',
        },
      ],
      check: 'pa.c3',
    },
    {
      id: 'presentment',
      title: 'Find evidence of enactment',
      p: 'tid-history',
      look: 'Look for proof that this became law.',
      stops: [
        {
          at: [4, 4], t: 'It was signed',
          says: 'The approval date settles it. A bill can also become law by a veto override, or if the President does nothing for 10 days, not counting Sundays.',
          more: 'If adjournment keeps the President from returning it and the President doesn’t sign, the bill dies.',
        },
        {
          at: [8, 8], t: 'The Senate passed it',
          says: 'On this date.',
        },
        {
          at: [9, 9], t: 'The House passed the same bill',
          says: 'With both chambers on one text, it could be enrolled and presented.',
        },
      ],
      check: 'pa.c4',
    },
    {
      id: 'executive',
      title: 'Recognize Senate executive business',
      p: 'const-executive',
      look: 'The Senate has jobs the House doesn’t. Find them in the Constitution.',
      stops: [
        {
          at: [1, 1], t: 'Treaties: two-thirds of those present',
          says: 'The Senate votes on a resolution of ratification. Ratifying the treaty is a later step, and the President takes it.',
          change: '“Two thirds of the Senators” would count everyone, there or not. {present} makes it a share of who shows up.',
        },
        {
          at: [2, 2], t: 'Appointments: advice and consent',
          says: 'The President nominates, and the Senate confirms. On Congress.gov, a number that starts with PN is a presidential nomination.',
        },
        {
          at: [3, 3], t: 'Some offices can skip the Senate',
          says: 'Congress can pass a law letting the President, a court, or a department head fill lower offices.',
        },
      ],
      check: 'pa.c5',
    },
    {
      id: 'documents',
      title: 'Choose a source suited to the question',
      p: 'tid-history',
      look: 'Each line points to a different source. Match the source to your question.',
      stops: [
        {
          at: [4, 4], t: '“Is it law?”',
          says: 'An action record or this note. For the enacted words, use the slip law.',
        },
        {
          at: [5, 5], t: '“What did it say back then?”',
          says: 'Find the bill, then the version from that stage.',
        },
        {
          at: [6, 6], t: '“Why did the committee do it?”',
          says: 'The report. Check which bill it goes with. This one explains H.R. 633, so compare the text before you quote it.',
        },
        {
          at: [7, 7], t: '“What was said on the floor?”',
          says: 'The Congressional Record.',
        },
      ],
      check: 'pa.c6',
    },
  ],
  drill: ["pa.d1", "pa.d2", "pa.d3", "pa.d4", "pa.d5", "pa.d6", "pa.d7", "pa.d8", "pa.d9", "pa.d10", "pa.d11", "pa.d12", "pa.d13", "pa.d14", "pa.d15", "pa.d16", "pa.d17", "pa.d18"],
  gauntlet: ["pa.g1", "pa.g2", "pa.g3", "pa.g4", "pa.g5", "pa.g6", "pa.g7", "pa.g8", "pa.g9", "pa.g10"],
  questions: [
    {
      id: "pa.c1", tier: 3, concept: "status", p: "tid-is-head",
      ask: "What status does the introduction sentence establish for S. 146?",
      opts: [
        { t: "Introduced and referred to a Senate committee", ok: true, why: "The sentence records introduction, readings, and referral." },
        { t: "Reported by a Senate committee", why: "Referral sends the bill to the committee and does not announce a report." },
        { t: "Passed by the Senate with committee amendments", why: "A reading and referral do not establish passage." },
        { t: "Received by the House from the Senate", why: "The header describes a Senate introduction." },
      ],
    },
    {
      id: "pa.c2", tier: 3, concept: "measures",
      ask: "A briefing describes H.Con.Res. 14 as a budget resolution. What should the staffer check before saying it changed appropriations law?",
      opts: [
        { t: "Find an enacted appropriations measure", ok: true, why: "The concurrent resolution establishes a congressional budget framework and supplies no appropriation itself." },
        { t: "Find the signature on H.Con.Res. 14", why: "Concurrent resolutions are not presented to the President." },
        { t: "Find which committee reported it in the Senate", why: "A committee report does not make the resolution an appropriation." },
        { t: "Find its enrolled concurrent-resolution text", why: "Agreement to the concurrent resolution does not turn it into law." },
      ],
    },
    {
      id: "pa.c3", tier: 3, concept: "agreement",
      ask: "The House passed H.R. 8001 and the Senate passed a different version of H.R. 8001. What is still required before presentment?",
      opts: [
        { t: "Both chambers must agree to identical text", ok: true, why: "They have acted on the same vehicle but their texts still differ." },
        { t: "The Senate must introduce a separate bill with the House text", why: "A new vehicle is unnecessary and does not resolve the difference." },
        { t: "The House must adopt a simple resolution explaining its text", why: "An explanatory resolution would leave the differing versions untouched." },
        { t: "The President must select one version for enrollment", why: "Congress resolves the differences before presentment." },
      ],
    },
    {
      id: "pa.c4", tier: 3, concept: "presentment", p: "tid-history", hl: [4, 5, 7, 8, 9],
      ask: "A timeline lists Senate passage, House passage, and the final dated entry shown in the passage. Which establishes that the measure became law?",
      opts: [
        { t: "The May 19 entry", ok: true, why: "“Approved” in the enacted slip law records the presidential action that made the measure law.", at: [4] },
        { t: "The April 28 entry", why: "It records final chamber passage. A separate presentment outcome still matters.", at: [9] },
        { t: "The February 13 entry", why: "A single chamber’s passage is insufficient to establish enactment.", at: [8] },
        { t: "The report accompanying H.R. 633", why: "That is a committee document for the companion bill rather than an enactment action on S. 146.", at: [6] },
      ],
    },
    {
      id: "pa.c5", tier: 3, concept: "executive",
      ask: "A Senate record identifies a proceeding by a PN number. What kind of item should the staffer look for?",
      opts: [
        { t: "A presidential nomination", ok: true, why: "PN identifies a presidential nomination sent to the Senate." },
        { t: "A treaty document awaiting consent", why: "Treaties received by the Senate have Treaty Document identifiers." },
        { t: "A public law waiting for codification", why: "Public laws use a Congress and law number." },
        { t: "A joint resolution proposing an amendment", why: "Joint resolutions use the H.J.Res. or S.J.Res. designation." },
      ],
    },
    {
      id: "pa.c6", tier: 3, concept: "documents", p: "tid-history", hl: [7, 8, 9],
      ask: "Which record should you open to read House floor remarks associated with the passage action shown here?",
      opts: [
        { t: "Congressional Record, volume 171, for April 28, 2025", ok: true, why: "The excerpt pairs the House action with April 28 and identifies volume 171.", at: [9] },
        { t: "Congressional Record, volume 171, for February 13, 2025", why: "This is the Senate’s passage date in the excerpt.", at: [8] },
        { t: "Congressional Record, volume 171, for May 19, 2025", why: "May 19 is the signature date rather than the date of House floor debate.", at: [4] },
        { t: "The House report with the April 28 action date", why: "The report is a separate committee document. The debate belongs in the Congressional Record.", at: [6] },
      ],
    },
    {
      id: "pa.d1", tier: 2, concept: "status",
      ask: "What does the suffix RH on a GovInfo bill package identify?",
      opts: [
        { t: "Reported in the House", ok: true, why: "RH identifies a reported printing." },
        { t: "Referred to a House committee", why: "GovInfo has a separate referred-to-committee version." },
        { t: "Received in the House", why: "Receipt in a chamber has a different version designation." },
        { t: "Returned to the House after presentment", why: "RH does not refer to presidential action." },
      ],
    },
    {
      id: "pa.d2", tier: 2, concept: "measures",
      ask: "A bill tracker labels a measure H.Res. and says the House agreed to it. What kind of action is recorded?",
      opts: [
        { t: "Agreement to a House simple resolution", ok: true, why: "H.Res. is a one-chamber measure." },
        { t: "Passage of a House joint resolution", why: "A House joint resolution uses H.J.Res." },
        { t: "Adoption of a House concurrent resolution", why: "A House concurrent resolution uses H.Con.Res." },
        { t: "House passage of a Senate bill", why: "A Senate bill keeps its S. designation." },
      ],
    },
    {
      id: "pa.d3", tier: 3, concept: "agreement", p: "tid-history",
      ask: "Which vehicle did the House and Senate both pass?",
      opts: [
        { t: "S. 146", ok: true, why: "Both floor entries refer to the principal Senate vehicle in the history heading.", at: [5, 8, 9] },
        { t: "H.R. 633", why: "The House report accompanies this related measure." },
        { t: "H. Rept. 119–82", why: "This number identifies a committee report." },
        { t: "S. 146 and H.R. 633 together", why: "The parentheses identify the companion, without showing both were passed." },
      ],
    },
    {
      id: "pa.d4", tier: 3, concept: "presentment",
      ask: "The President returns a bill without approval to the chamber where it originated. What can Congress do under Article I?",
      opts: [
        { t: "Reconsider it and override with two-thirds in each chamber", ok: true, why: "Both chambers must agree by the required margin for the vetoed bill to become law." },
        { t: "Override with two-thirds only in the originating chamber", why: "The first chamber’s override sends the bill for reconsideration in the other." },
        { t: "Override by simple majorities and enroll the original bill again", why: "A simple majority does not override a veto." },
        { t: "Wait ten days after the return for the bill to take effect", why: "Timely return prevents enactment by presidential inaction." },
      ],
    },
    {
      id: "pa.d5", tier: 3, concept: "executive",
      ask: "What does a successful Senate resolution of advice and consent to ratification do?",
      opts: [
        { t: "It permits the President to ratify the treaty", ok: true, why: "The Senate consents. Ratification is a separate executive step." },
        { t: "It automatically ratifies the treaty on behalf of the President", why: "Consent and ratification are separate acts." },
        { t: "It sends the treaty to the House for an identical vote", why: "The Constitution assigns this advice and consent role to the Senate." },
        { t: "It enrolls the treaty for signature as an Act of Congress", why: "The treaty process is distinct from bill presentment." },
      ],
    },
    {
      id: "pa.d6", tier: 3, concept: "documents",
      ask: "You need the text as formally introduced in the Senate and can see both IS and RS. Which version do you open?",
      opts: [
        { t: "IS", ok: true, why: "It was printed as introduced in the Senate." },
        { t: "RS", why: "It shows the version as reported in the Senate." },
        { t: "ES", why: "It is the engrossed Senate text." },
        { t: "ENR", why: "It is the final text prepared after both chambers agreed." },
      ],
    },
    {
      id: "pa.d7", tier: 3, concept: "status",
      ask: "The record shows a committee ordered the bill reported, but the latest published version still says IH. What can the staffer state with confidence?",
      opts: [
        { t: "The committee ordered it reported; IH is still the available print", ok: true, why: "The status action and publication of a later printing are separate events." },
        { t: "The existing IH file now incorporates all committee amendments", why: "An older file retains its introduced text." },
        { t: "The full House has passed the bill as amended by committee", why: "Committee action does not establish floor passage." },
        { t: "The committee must have voted against reporting the bill", why: "The reported printing can follow the recorded vote." },
      ],
    },
    {
      id: "pa.d8", tier: 3, concept: "measures",
      ask: "The two chambers adopt a joint resolution to propose a constitutional amendment. Where does the proposal go?",
      opts: [
        { t: "To the states for ratification", ok: true, why: "Article V places ratification with the states under the specified method." },
        { t: "To the President for signature before state ratification", why: "The President has no presentment role for an Article V proposal." },
        { t: "To the states after the House passes a matching simple resolution", why: "No additional simple resolution is required." },
        { t: "To the President for a decision on the ratification threshold", why: "Article V sets the process." },
      ],
    },
    {
      id: "pa.d9", tier: 4, concept: "agreement",
      ask: "The House and Senate passed companion bills containing identical words. Can one now be presented solely because the wording matches?",
      opts: [
        { t: "No. Both chambers must act on the same legislative vehicle", ok: true, why: "Matching separate bills do not meet the same-vehicle requirement." },
        { t: "Yes. Identical text is sufficient across different bill numbers", why: "Both chambers must agree to the same bill in addition to the same text." },
        { t: "Yes, if the House bill was introduced first", why: "Order of introduction does not combine the two vehicles." },
        { t: "No, unless the Rules Committee issues a new version code", why: "Neither a version code nor a committee action substitutes for chamber agreement." },
      ],
    },
    {
      id: "pa.d10", tier: 4, concept: "presentment",
      ask: "Ten days, excluding Sundays, pass after presentment. The President neither signs nor returns the bill, and adjournment did not prevent return. What follows?",
      opts: [
        { t: "The bill becomes law without signature", ok: true, why: "Article I gives the bill effect under those facts." },
        { t: "It is vetoed by inaction", why: "That outcome depends on adjournment preventing return." },
        { t: "It is sent back for another vote automatically", why: "The constitutional clock does not require a new vote here." },
        { t: "It stays enrolled until signed", why: "The Constitution gives effect without a signature in this situation." },
      ],
    },
    {
      id: "pa.d11", tier: 3, concept: "executive",
      ask: "Congress.gov shows a nomination is confirmed. Which procedural action has occurred?",
      opts: [
        { t: "The Senate gave its advice and consent", ok: true, why: "Confirmation is the Senate’s action on the nomination." },
        { t: "The relevant committee alone made the appointment", why: "A committee recommendation does not constitute Senate consent or appointment." },
        { t: "The Senate passed a bill creating the office", why: "Confirmation concerns an individual nomination." },
        { t: "The House and Senate passed matching confirmation resolutions", why: "The Senate acts in its advice and consent capacity." },
      ],
    },
    {
      id: "pa.d12", tier: 3, concept: "documents", p: "tid-history", hl: [5, 6, 7, 8],
      ask: "The history lists S. 146 as the measure that became law and H.R. 633 in parentheses. Which attribution for H. Rept. 119–82 follows from the entries?",
      opts: [
        { t: "The House report accompanied H.R. 633. February 13 records Senate floor action on S. 146.", ok: true, why: "The report line names the House vehicle. The Senate date appears under the separate Congressional Record heading.", at: [6, 8] },
        { t: "The House report accompanied S. 146. February 13 records Senate floor action on H.R. 633.", why: "The report line expressly names H.R. 633, and the floor action is part of the history of S. 146." },
        { t: "The House report accompanied both measures. February 13 is its date of issue.", why: "Parenthetical companion status does not change the report’s attribution. The date marks Senate floor action." },
        { t: "The House report accompanied S. 146. February 13 is the date of the House report.", why: "The report line names H.R. 633. February 13 appears under the Congressional Record history." },
      ],
    },
    {
      id: "pa.d13", tier: 4, concept: "status",
      ask: "A House committee reported a bill favorably, and GovInfo published the reported bill text. Which briefing claim goes beyond those facts?",
      opts: [
        { t: "The full House passed the bill.", ok: true, why: "The committee action and the reported print establish the committee stage. Neither establishes a floor vote." },
        { t: "The committee recommended that the House act on the bill.", why: "Favorable reporting establishes the committee’s recommendation." },
        { t: "A House-reported version of the bill is available.", why: "Publication of the reported text establishes that the version is available." },
        { t: "The reported bill is available for House floor consideration.", why: "A reported bill is available for consideration under House procedures. Actual consideration or passage requires further House action." },
      ],
    },
    {
      id: "pa.d14", tier: 4, concept: "measures",
      ask: "An invented House special rule says its adoption makes Amendment A to a bill considered adopted. The House agrees to the rule and has taken no final-passage vote. What is the bill’s status?",
      opts: [
        { t: "Amendment A is adopted, and the bill still awaits final passage.", ok: true, why: "The rule supplies the amendment decision. The underlying measure has not passed." },
        { t: "Amendment A and the bill have both passed.", why: "The rule deems only the amendment adopted." },
        { t: "The bill has passed, but Amendment A awaits a separate vote.", why: "The action in the record is adoption of the rule, which deems the amendment adopted." },
        { t: "Both the bill and Amendment A await separate votes.", why: "The rule’s self-executing provision already adopts Amendment A." },
      ],
    },
    {
      id: "pa.d15", tier: 4, concept: "agreement",
      ask: "The Senate passes a House bill with an amendment. The House then concurs in that Senate amendment without change. What has Congress accomplished?",
      opts: [
        { t: "Both chambers have agreed to the same vehicle and text", ok: true, why: "Concurrence accepts the Senate change on the original vehicle." },
        { t: "Only the House has passed the amended text", why: "The Senate first adopted the amendment and passed the bill as amended." },
        { t: "The House has rejected the amendment and requested a conference", why: "Concurrence is agreement to the change." },
        { t: "The Senate must introduce an identical companion before enrollment", why: "Both chambers have already acted on the same vehicle." },
      ],
    },
    {
      id: "pa.d16", tier: 4, concept: "documents",
      ask: "A staffer needs a 102nd-Congress bill’s introduced text. Which publication fact matters?",
      opts: [
        { t: "Congress.gov has partial modern bill-text coverage for that Congress", ok: true, why: "Check that the desired version is available for the particular measure." },
        { t: "GovInfo guarantees all published bill versions for that Congress", why: "Its modern comprehensive bill-text collection starts with the 103rd." },
        { t: "Congress.gov has only law text for that Congress", why: "Some bill versions for the 101st and 102nd are available." },
        { t: "A current Code title reproduces the introduced version", why: "The Code organizes enacted law, not introduced legislative text." },
      ],
    },
    {
      id: "pa.d17", tier: 4, concept: "status",
      ask: "A House print has a Senate bill number and an RH suffix. What do the two clues tell you?",
      opts: [
        { t: "A Senate-origin measure was reported in the House", ok: true, why: "The number records its origin. RH describes the reporting chamber." },
        { t: "The measure has become a new House-origin bill", why: "Reporting in the House does not rename the Senate vehicle." },
        { t: "The Senate committee reported it to the House directly", why: "The suffix refers to reporting in the House." },
        { t: "The Senate bill failed and was returned to a House committee", why: "The package designation records reporting, without stating failure." },
      ],
    },
    {
      id: "pa.d18", tier: 4, concept: "measures",
      ask: "A concurrent resolution is agreed to in both chambers and a joint resolution containing regular legislative provisions is passed by both. Which goes to the President?",
      opts: [
        { t: "The joint resolution", ok: true, why: "An ordinary lawmaking joint resolution is presented like a bill." },
        { t: "The concurrent resolution", why: "A concurrent resolution can be agreed to without presidential action." },
        { t: "Both resolutions", why: "Agreement by both chambers does not put these different measures on the same path." },
        { t: "Neither resolution", why: "The ordinary joint resolution follows the lawmaking path." },
      ],
    },
    {
      id: "pa.g1", tier: 5, concept: "agreement",
      ask: "A status page shows a conference report filed. Is that enough to say the differences are resolved for presentment?",
      opts: [
        { t: "No. Verify both chambers agreed to the conference report", ok: true, why: "Filing presents a proposed resolution. Chamber agreement completes that step." },
        { t: "Yes. Filing the report itself binds both chambers", why: "Conferees propose an agreement for chamber action." },
        { t: "Yes. Filing by the chamber of origin counts as both approvals", why: "The originating chamber’s filing does not stand for the other chamber’s vote." },
        { t: "No. A new bill number must first be assigned", why: "The conference process can resolve differences on the existing vehicle." },
      ],
    },
    {
      id: "pa.g2", tier: 5, concept: "presentment",
      ask: "An enrolled PDF predates a later entry stating the President vetoed the measure. Which source determines your current status statement?",
      opts: [
        { t: "The later action record, checked for any override", ok: true, why: "The enrolled print shows the agreed text. The veto and subsequent actions determine enactment." },
        { t: "The enrolled print, because both chambers agreed before the veto", why: "Enrollment establishes agreement before the later presidential action." },
        { t: "The most recent committee report on the bill", why: "The committee report cannot establish the outcome of a veto." },
        { t: "The first chamber’s engrossed text, checked for amendment marks", why: "That print predates presentment and cannot decide current status." },
      ],
    },
    {
      id: "pa.g3", tier: 4, concept: "executive",
      ask: "You find a Treaty Document and a resolution of ratification. Which should you open to see the conditions the Senate attached?",
      opts: [
        { t: "The resolution of ratification", ok: true, why: "Senate conditions on its advice and consent are stated in the resolution." },
        { t: "The Treaty Document’s cover page", why: "It identifies the transmitted treaty and date." },
        { t: "The nomination record for the negotiating official", why: "That record addresses an appointment." },
        { t: "The chronological list of treaties received", why: "A list of receipts cannot supply the terms of Senate consent." },
      ],
    },
    {
      id: "pa.g4", tier: 4, concept: "documents",
      ask: "A package name says ENR and the slip law has an approval date. Which source would you cite for the enacted text?",
      opts: [
        { t: "The slip law", ok: true, why: "It is the separate publication of the law as enacted." },
        { t: "ENR without the law number", why: "Enrollment identifies the final legislative text before enactment status is established." },
        { t: "The Senate engrossed version", why: "It represents one chamber’s action." },
        { t: "The committee report on the legislation", why: "The report can explain parts of a measure but it is not the enacted text." },
      ],
    },
    {
      id: "pa.g5", tier: 5, concept: "status",
      ask: "The House passed a Senate bill with an amendment. What can you say from that single status entry?",
      opts: [
        { t: "The House passed a changed version, and Senate agreement still needs verification", ok: true, why: "House passage with an amendment signals that the Senate must agree to that text before presentment." },
        { t: "The bill is ready for presentment because both chambers passed it", why: "The text must match, in addition to both chambers acting." },
        { t: "The Senate agreed to the House amendment when it passed the original", why: "The earlier passage cannot establish agreement to a later change." },
        { t: "The House bill number replaced the Senate number at passage", why: "The vehicle retains its Senate designation." },
      ],
    },
    {
      id: "pa.g6", tier: 5, concept: "measures",
      ask: "A staff memo calls an agreed-to Senate simple resolution a new binding duty on an executive agency. Which correction fits the measure type?",
      opts: [
        { t: "It records a Senate action. Look for enacted authority for a duty imposed on the agency", ok: true, why: "One-chamber action of this kind has no general legislative effect." },
        { t: "The House can make it binding by agreeing to the same simple resolution", why: "A simple resolution is a measure of one chamber." },
        { t: "The President can make it law by signing it upon receipt", why: "Simple resolutions are not presented as bills or ordinary joint resolutions." },
        { t: "The duty attaches when the simple resolution receives a public law number", why: "A Senate simple resolution does not enter that public-law process." },
      ],
    },
    {
      id: "pa.g7", tier: 5, concept: "agreement",
      ask: "The House passes its bill. The Senate passes it with Amendment A. The House agrees to A with Amendment B, and the Senate has taken no further action. Which action would complete agreement on the text now before the chambers?",
      opts: [
        { t: "The Senate concurs in House Amendment B without further change.", ok: true, why: "The House has adopted A as modified by B. Senate concurrence in B aligns the texts." },
        { t: "The House passes its original text again.", why: "That would not establish Senate agreement to the current House amendment." },
        { t: "The House concurs in its own Amendment B a second time.", why: "The outstanding agreement belongs to the Senate." },
        { t: "The Senate files Amendment A again without acting on B.", why: "This leaves the latest House change unresolved." },
      ],
    },
    {
      id: "pa.g8", tier: 5, concept: "presentment",
      ask: "Ten days excluding Sundays have elapsed after presentment with no signature or return. Congress adjourned during that interval, but the record does not say whether the adjournment prevented return. What can you conclude?",
      opts: [
        { t: "The outcome depends on whether the adjournment prevented return.", ok: true, why: "The Constitution’s exception turns on prevention of return, rather than the bare fact of adjournment." },
        { t: "The bill became law because the ten-day clock expired.", why: "This assumes the adjournment did not prevent return, a fact not established in the record." },
        { t: "The bill failed because Congress adjourned at some point.", why: "Adjournment alone does not establish that return was prevented." },
        { t: "The bill failed because every unsigned bill requires an override vote.", why: "If return was not prevented, an unsigned bill can become law after the prescribed interval without an override." },
      ],
    },
    {
      id: "pa.g9", tier: 4, concept: "executive",
      ask: "A briefing says the Senate consented to treaty ratification with two-thirds of Senators chosen and sworn. What threshold does Article II specify?",
      opts: [
        { t: "Two-thirds of Senators present", ok: true, why: "The denominator in the treaty clause is the Senators present." },
        { t: "Two-thirds of Senators chosen and sworn", why: "That is a different denominator found in other Senate procedures." },
        { t: "A majority of Senators present", why: "Treaty consent has an express supermajority requirement." },
        { t: "A majority of Senators chosen and sworn", why: "The treaty clause specifies two-thirds and measures presence." },
      ],
    },
    {
      id: "pa.g10", tier: 5, concept: "documents", p: "tid-history", hl: [5, 6],
      ask: "Which comparison best tests whether the House committee’s explanation of its companion bill describes the legal text that ultimately took effect?",
      opts: [
        { t: "Compare the report’s account of H.R. 633 with the enacted text originating as S. 146.", ok: true, why: "The report concerns the House vehicle. The enacted text is the baseline for what took effect.", at: [5, 6] },
        { t: "Compare the report’s account of H.R. 633 with S. 146 as introduced.", why: "This checks the starting Senate proposal, which may differ from the enacted language." },
        { t: "Compare the report’s account of H.R. 633 with S. 146 as engrossed by the Senate.", why: "This checks the Senate-passed stage rather than the final law." },
        { t: "Compare the report’s account of H.R. 633 with the reported House companion alone.", why: "This verifies the report against its own vehicle, but does not test whether the language survived enactment." },
      ],
    },
  ],
}
