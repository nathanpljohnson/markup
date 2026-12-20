import type { Module } from '../types'

export const pb: Module = {
  id: 'pb',
  num: 1,
  title: 'Committees and jurisdiction',
  blurb: 'Predict where a bill is referred, read what happened at markup, and know what hearings and sponsorship can and cannot do.',
  objectives: ["Read a House referral", "Read a Senate referral", "Read a markup summary", "Map AI topics to committees", "Know what hearings do", "Read sponsorship correctly"],
  concepts: [
    {
      id: "houseref", title: "Read a House referral", p: "ref-record", hl: [2],
      body: [
        "House Rule X sets each committee’s jurisdiction. The Speaker, advised by the Parliamentarian, refers a bill to every committee with jurisdiction over part of it and names one as primary.",
        "Additional committees get the bill {for a period to be subsequently determined by the Speaker}, each for the provisions within its jurisdiction.",
      ],
      notes: [
        { at: 2, t: "Primary committee, then an additional one", b: "Each considers only its own provisions." },
        { at: 3, t: "A single referral" },
      ],
      check: 'pb.c1',
    },
    {
      id: "senateref", title: "Read a Senate referral", p: "ref-record", hl: [5, 6],
      body: [
        "Senate Rule XVII sends a bill to the one committee whose jurisdiction covers the subject that predominates. Rule XXV lists each committee’s subjects.",
        "Multiple referral is unusual in the Senate and is normally arranged by unanimous consent. Tax provisions go to Finance.",
      ],
      notes: [
        { at: 5, t: "Agency AI use: HSGAC" },
        { at: 6, t: "A tax credit: Finance" },
      ],
      check: 'pb.c2',
    },
    {
      id: "markup", title: "Read a markup summary", p: "markup-summary", hl: [3, 4, 5, 7],
      body: [
        "At markup, a committee often adopts a substitute as its base text, votes on amendments to it, and then votes to order the bill reported. The bill is formally reported when the committee files its report.",
        "Subcommittees cannot report bills to the House. They forward them to the full committee, which must act again.",
      ],
      notes: [
        { at: 3, t: "Substitute adopted" },
        { at: 4, t: "Amendment rejected" },
        { at: 5, t: "Ordered reported, not yet reported" },
        { at: 7, t: "Forwarded, not reported" },
      ],
      check: 'pb.c3',
    },
    {
      id: "map", title: "Map AI topics to committees",
      body: [
        "AI bills cut across jurisdictions. In the House: Energy and Commerce (consumer protection, commerce), Science, Space, and Technology (research, NIST, NSF), Judiciary (intellectual property), Oversight (Federal IT), Armed Services (defense), and Homeland Security.",
        "In the Senate: Commerce, Science, and Transportation; Homeland Security and Governmental Affairs; Judiciary; Armed Services; and the Select Committee on Intelligence. A select committee without legislative jurisdiction cannot report bills.",
      ],
      check: 'pb.c4',
    },
    {
      id: "hearings", title: "Know what hearings do",
      body: [
        "Hearings gather information: invited witnesses submit written testimony, testify, and answer questions. A hearing does not change a bill’s text; markup does.",
        "In the House, the minority can demand a day of hearings for its own witnesses on the same subject.",
      ],
      check: 'pb.c5',
    },
    {
      id: "sponsors", title: "Read sponsorship correctly",
      body: [
        "Each bill has one sponsor. Original cosponsors join at introduction; others sign on later.",
        "Cosponsorship signals support. It does not control referral or scheduling, and it is not a vote.",
      ],
      check: 'pb.c6',
    },
  ],
  pretest: ["pb.d1", "pb.d4", "pb.d7", "pb.d10", "pb.d14"],
  drill: ["pb.d1", "pb.d2", "pb.d3", "pb.d4", "pb.d5", "pb.d6", "pb.d7", "pb.d8", "pb.d9", "pb.d10", "pb.d11", "pb.d12", "pb.d13", "pb.d14", "pb.d15", "pb.d16", "pb.d17", "pb.d18"],
  gauntlet: ["pb.g1", "pb.g2", "pb.g3", "pb.g4", "pb.g5", "pb.g6", "pb.g7", "pb.g8", "pb.g9", "pb.g10"],
  questions: [
    {
      id: "pb.c1", tier: 3, concept: "houseref", p: "ref-record", hl: [2],
      ask: "Which committee is primary for H.R. 2100?",
      opts: [
        { t: "Energy and Commerce", ok: true, why: "It is named first; Science is added for a period set by the Speaker.", at: [2] },
        { t: "Science, Space, and Technology", why: "Science is the additional committee.", at: [2] },
        { t: "Both equally", why: "One is named first; the other is in addition." },
        { t: "The Rules Committee", why: "Rules does not take introduced bills like this." },
      ],
    },
    {
      id: "pb.c2", tier: 3, concept: "senateref", p: "ref-record", hl: [6],
      ask: "Why does S. 881 go to Finance and not Commerce?",
      opts: [
        { t: "It amends the tax code", ok: true, why: "Revenue measures fall in Finance’s jurisdiction.", at: [6] },
        { t: "It mentions AI safety", why: "Subject words do not decide referral; the tax credit predominates." },
        { t: "Its sponsor sits on Finance", why: "Referral follows jurisdiction, not sponsor." },
        { t: "Commerce declined it", why: "Committees do not decline referrals." },
      ],
    },
    {
      id: "pb.c3", tier: 3, concept: "markup", p: "markup-summary", hl: [5],
      ask: "After the markup, has H.R. 2100 been reported to the House?",
      opts: [
        { t: "Not until the report is filed", ok: true, why: "It was ordered reported; filing the report completes it.", at: [5] },
        { t: "Yes; the vote reported it", why: "The vote orders it reported." },
        { t: "Yes, once the subcommittee acts", why: "The full committee acted already." },
        { t: "No; it needs a floor vote first", why: "Reporting comes before the floor." },
      ],
    },
    {
      id: "pb.c4", tier: 3, concept: "map",
      ask: "A bill rewrites NIST’s AI standards work. Which House committee is most likely primary?",
      opts: [
        { t: "Science, Space, and Technology", ok: true, why: "NIST falls under the Science Committee." },
        { t: "Judiciary", why: "Judiciary handles IP and courts." },
        { t: "Armed Services", why: "NIST is civilian." },
        { t: "Select Committee on the CCP", why: "It has no legislative jurisdiction." },
      ],
    },
    {
      id: "pb.c5", tier: 3, concept: "hearings",
      ask: "After a hearing on H.R. 2100, has the bill’s text changed?",
      opts: [
        { t: "No; only markup changes text", ok: true, why: "Hearings gather information." },
        { t: "Yes, to reflect testimony", why: "Testimony does not amend a bill." },
        { t: "Yes, if the chair agrees", why: "Changes come through amendments at markup." },
        { t: "Only the title changes", why: "Nothing changes at a hearing." },
      ],
    },
    {
      id: "pb.c6", tier: 3, concept: "sponsors",
      ask: "A bill gains 200 cosponsors. What procedural effect does that have?",
      opts: [
        { t: "None by itself", ok: true, why: "Cosponsorship shows support but forces no action." },
        { t: "It must get a floor vote", why: "Floor time is set by leadership and rules." },
        { t: "It is discharged from committee", why: "Discharge needs a petition with 218 signatures." },
        { t: "It skips committee", why: "Referral still applies." },
      ],
    },
    {
      id: "pb.d1", tier: 2, concept: "houseref", p: "ref-record", hl: [3],
      ask: "How many committees received H.R. 2102?",
      opts: [
        { t: "One", ok: true, why: "Only Armed Services is named.", at: [3] },
        { t: "Two", why: "No additional committee is listed." },
        { t: "Three", why: "Only one is listed." },
        { t: "None", why: "It went to Armed Services.", at: [3] },
      ],
    },
    {
      id: "pb.d2", tier: 3, concept: "houseref", p: "ref-record", hl: [2],
      ask: "How long does Science have to consider H.R. 2100?",
      opts: [
        { t: "A period the Speaker sets later", ok: true, why: "For a period to be subsequently determined by the Speaker.", at: [2] },
        { t: "30 legislative days", why: "That is the discharge petition threshold." },
        { t: "Unlimited time", why: "The Speaker sets a period." },
        { t: "Until Energy and Commerce reports", why: "The Speaker decides the period." },
      ],
    },
    {
      id: "pb.d3", tier: 3, concept: "houseref", p: "ref-record", hl: [2],
      ask: "May Science amend the whole of H.R. 2100?",
      opts: [
        { t: "Only its own provisions", ok: true, why: "Each committee considers provisions within its jurisdiction.", at: [2] },
        { t: "Yes, the whole bill", why: "The referral limits each committee." },
        { t: "No; it can only hold hearings", why: "It may consider its provisions." },
        { t: "Only the title", why: "The limit is jurisdiction, not the title." },
      ],
    },
    {
      id: "pb.d4", tier: 3, concept: "senateref", p: "ref-record", hl: [5],
      ask: "S. 880 sets rules for agency AI use. Why HSGAC?",
      opts: [
        { t: "It governs Federal agency operations", ok: true, why: "Government operations fall to Homeland Security and Governmental Affairs.", at: [5] },
        { t: "It regulates private companies", why: "It covers Federal agencies." },
        { t: "It concerns tax", why: "No tax provision appears." },
        { t: "It concerns intellectual property", why: "That would be Judiciary." },
      ],
    },
    {
      id: "pb.d5", tier: 3, concept: "senateref",
      ask: "A Senate bill has a large commerce title and a small tax section. Where is it likely referred?",
      opts: [
        { t: "Commerce, if commerce predominates", ok: true, why: "Rule XVII sends it to the committee whose subject predominates." },
        { t: "Both automatically", why: "Senate multiple referral is unusual and needs consent." },
        { t: "Finance, because tax always wins", why: "Predominance decides." },
        { t: "The Rules Committee", why: "Rules handles Senate administration." },
      ],
    },
    {
      id: "pb.d6", tier: 4, concept: "senateref",
      ask: "How is a Senate bill usually sent to two committees?",
      opts: [
        { t: "By unanimous consent", ok: true, why: "Senate multiple referral normally needs consent." },
        { t: "By the presiding officer alone", why: "That is not the usual path." },
        { t: "By a majority of the committee", why: "Committees do not decide referral." },
        { t: "Automatically for long bills", why: "Length does not trigger it." },
      ],
    },
    {
      id: "pb.d7", tier: 3, concept: "markup", p: "markup-summary", hl: [3],
      ask: "What became the text the committee amended further?",
      opts: [
        { t: "The Chair’s substitute", ok: true, why: "The substitute was adopted and became the base text.", at: [3] },
        { t: "The introduced bill", why: "The substitute replaced it.", at: [3] },
        { t: "The Ranking Member’s draft", why: "That amendment failed.", at: [4] },
        { t: "The subcommittee version", why: "H.R. 2100 had no subcommittee version shown." },
      ],
    },
    {
      id: "pb.d8", tier: 3, concept: "markup", p: "markup-summary", hl: [4],
      ask: "Did the 72-hour deadline return to the bill?",
      opts: [
        { t: "No; it failed 22–30", ok: true, why: "It was not agreed to.", at: [4] },
        { t: "Yes, by voice vote", why: "It failed on a recorded vote.", at: [4] },
        { t: "Yes, in the substitute", why: "The substitute dropped it; the amendment failed." },
        { t: "It is pending", why: "The vote was taken.", at: [4] },
      ],
    },
    {
      id: "pb.d9", tier: 3, concept: "markup", p: "markup-summary", hl: [7],
      ask: "What is the status of H.R. 2099?",
      opts: [
        { t: "Forwarded, not reported", ok: true, why: "Subcommittees forward; the full committee must act.", at: [7] },
        { t: "Reported to the House", why: "Subcommittees cannot report to the House." },
        { t: "Passed the House", why: "It has not reached the floor." },
        { t: "Killed in the subcommittee", why: "It was forwarded.", at: [7] },
      ],
    },
    {
      id: "pb.d10", tier: 3, concept: "map",
      ask: "An AI bill on copyright and training data is introduced in the House. Where does it most likely go?",
      opts: [
        { t: "Judiciary", ok: true, why: "Intellectual property is a Judiciary subject." },
        { t: "Energy and Commerce", why: "Copyright is a Judiciary subject." },
        { t: "Science, Space, and Technology", why: "Science handles research, not copyright." },
        { t: "Financial Services", why: "Not a financial subject." },
      ],
    },
    {
      id: "pb.d11", tier: 3, concept: "map",
      ask: "Which Senate committee handles a bill on FTC enforcement against deceptive AI chatbots?",
      opts: [
        { t: "Commerce", ok: true, why: "Consumer protection and the FTC fall to Commerce." },
        { t: "Judiciary", why: "FTC consumer protection is a Commerce subject." },
        { t: "Banking, Housing, and Urban Affairs", why: "Not a banking subject." },
        { t: "Armed Services", why: "Not a defense subject." },
      ],
    },
    {
      id: "pb.d12", tier: 4, concept: "map",
      ask: "Can the House Select Committee on the CCP report an AI export control bill?",
      opts: [
        { t: "No; it lacks legislative jurisdiction", ok: true, why: "A select committee without legislative jurisdiction cannot report bills." },
        { t: "Yes, on China-related bills", why: "Subject matter does not give it jurisdiction." },
        { t: "Yes, jointly with Foreign Affairs", why: "It still cannot report bills." },
        { t: "Only with the Speaker’s consent", why: "Consent does not supply jurisdiction." },
      ],
    },
    {
      id: "pb.d13", tier: 3, concept: "hearings",
      ask: "What is the main product of a legislative hearing?",
      opts: [
        { t: "A hearing record", ok: true, why: "Hearings build a record for the committee." },
        { t: "An amended bill", why: "Amendments come at markup." },
        { t: "A floor schedule", why: "Leadership sets the floor." },
        { t: "A committee vote", why: "Votes on bills happen at markup." },
      ],
    },
    {
      id: "pb.d14", tier: 4, concept: "hearings",
      ask: "The House minority wants its own witnesses on the subject of a hearing. What can it do?",
      opts: [
        { t: "Demand a day of hearings for them", ok: true, why: "House rules let the minority demand a day for its witnesses." },
        { t: "Nothing; the chair controls witnesses", why: "The minority has this right." },
        { t: "Hold its own official hearing", why: "Only the committee holds official hearings." },
        { t: "Subpoena the majority’s witnesses", why: "That is not a minority right." },
      ],
    },
    {
      id: "pb.d15", tier: 3, concept: "hearings",
      ask: "What do invited witnesses usually submit before testifying?",
      opts: [
        { t: "Written testimony", ok: true, why: "Committees ask for written statements in advance." },
        { t: "Draft bill text", why: "Witnesses are not required to draft bills." },
        { t: "A cost estimate", why: "CBO estimates costs." },
        { t: "A floor amendment", why: "Witnesses do not offer amendments." },
      ],
    },
    {
      id: "pb.d16", tier: 2, concept: "sponsors",
      ask: "How many sponsors does a bill have?",
      opts: [
        { t: "One", ok: true, why: "A bill has a single sponsor." },
        { t: "As many as sign on", why: "Those are cosponsors." },
        { t: "Two, one per party", why: "No such rule exists." },
        { t: "None until reported", why: "The sponsor introduces it." },
      ],
    },
    {
      id: "pb.d17", tier: 3, concept: "sponsors",
      ask: "What makes a cosponsor “original”?",
      opts: [
        { t: "Joining at introduction", ok: true, why: "Original cosponsors are listed when the bill is introduced." },
        { t: "Drafting the text", why: "Drafting is not the test." },
        { t: "Sitting on the committee", why: "Committee seats are irrelevant." },
        { t: "Being from the sponsor’s party", why: "Party is irrelevant." },
      ],
    },
    {
      id: "pb.d18", tier: 3, concept: "sponsors",
      ask: "A Member cosponsors a bill but votes against it on the floor. Is that a procedural problem?",
      opts: [
        { t: "No; cosponsorship is not a vote", ok: true, why: "Cosponsorship binds no one’s vote." },
        { t: "Yes; cosponsors must vote yes", why: "There is no such rule." },
        { t: "Yes; the name is struck", why: "Votes do not strike names." },
        { t: "Only in the Senate", why: "Neither chamber binds cosponsors." },
      ],
    },
    {
      id: "pb.g1", tier: 5, concept: "houseref", p: "ref-record", hl: [2],
      ask: "Energy and Commerce reports H.R. 2100. Can the bill go to the floor while Science still holds it?",
      opts: [
        { t: "Not until Science acts or is discharged", ok: true, why: "Each committee with a referral must finish or be discharged.", at: [2] },
        { t: "Yes; only the primary committee matters", why: "The additional referral still applies." },
        { t: "Yes, after 24 hours", why: "No such rule ends a referral." },
        { t: "No; Science must vote to pass it", why: "Committees report; they do not pass bills." },
      ],
    },
    {
      id: "pb.g2", tier: 5, concept: "senateref", p: "ref-record", hl: [5, 6],
      ask: "Combine S. 880 and S. 881 into one Senate bill. Where is it likely referred?",
      opts: [
        { t: "Whichever part predominates", ok: true, why: "Rule XVII uses predominance; dual referral needs consent.", at: [5, 6] },
        { t: "Both committees automatically", why: "The Senate does not refer to both automatically." },
        { t: "Finance, always", why: "Predominance decides." },
        { t: "The Judiciary Committee", why: "Neither part is a Judiciary subject." },
      ],
    },
    {
      id: "pb.g3", tier: 5, concept: "markup", p: "markup-summary", hl: [3, 4, 5],
      ask: "A press release says the committee “unanimously approved” H.R. 2100. What do the minutes show?",
      opts: [
        { t: "A split 30–22 vote", ok: true, why: "The reporting vote was 30–22.", at: [5] },
        { t: "A voice vote to report", why: "The voice vote adopted the substitute.", at: [3] },
        { t: "Unanimous approval", why: "Twenty-two voted no.", at: [5] },
        { t: "No vote yet", why: "It was ordered reported.", at: [5] },
      ],
    },
    {
      id: "pb.g4", tier: 4, concept: "markup", p: "markup-summary", hl: [7],
      ask: "Can H.R. 2099 go to the House floor based on the subcommittee’s action?",
      opts: [
        { t: "No; full committee must report", ok: true, why: "Subcommittees cannot report to the House.", at: [7] },
        { t: "Yes; the vote was unanimous", why: "Voice votes do not change the rule." },
        { t: "Yes, under suspension of the rules", why: "Suspension needs no report, but the subcommittee did not report it." },
        { t: "Yes, after a hearing", why: "A hearing is not a report." },
      ],
    },
    {
      id: "pb.g5", tier: 5, concept: "map",
      ask: "An AI bill covers DoD procurement, NIST standards, and FTC enforcement. Which House committees likely get it?",
      opts: [
        { t: "Armed Services, Science, E&C", ok: true, why: "Each covers one part." },
        { t: "Only Energy and Commerce, as primary", why: "The other parts fall elsewhere." },
        { t: "Judiciary, Rules, Oversight", why: "None covers those parts." },
        { t: "The CCP Select Committee", why: "It has no legislative jurisdiction." },
      ],
    },
    {
      id: "pb.g6", tier: 4, concept: "hearings",
      ask: "Your boss wants to change a bill based on a witness’s point. When can that happen?",
      opts: [
        { t: "At markup, by amendment", ok: true, why: "Text changes come through amendments at markup." },
        { t: "During the hearing", why: "Hearings do not amend bills." },
        { t: "In the hearing transcript", why: "Transcripts record; they do not amend." },
        { t: "Only on the floor", why: "Markup is the earlier chance." },
      ],
    },
    {
      id: "pb.g7", tier: 5, concept: "markup", p: "markup-summary", hl: [3, 4],
      ask: "Why might the Ranking Member’s amendment fail even though the original bill had the 72-hour deadline?",
      opts: [
        { t: "The base text was now the substitute", ok: true, why: "The substitute removed it; restoring it needed a majority.", at: [3, 4] },
        { t: "Amendments cannot restore text", why: "They can, with a majority." },
        { t: "Ranking Members cannot offer amendments", why: "Any member may offer one." },
        { t: "Voice votes override recorded votes", why: "No such rule." },
      ],
    },
    {
      id: "pb.g8", tier: 4, concept: "sponsors",
      ask: "A colleague says “the bill has 60 cosponsors, so it will pass the Senate.” Why is that unsafe?",
      opts: [
        { t: "Cosponsors are not votes", ok: true, why: "Support signals do not bind votes or schedule time." },
        { t: "The Senate has no cosponsors", why: "Senate bills have cosponsors." },
        { t: "Cosponsors cannot vote", why: "They vote like any Senator." },
        { t: "60 is a minority", why: "Sixty is the cloture number, but cosponsors still decide nothing." },
      ],
    },
    {
      id: "pb.g9", tier: 4, concept: "houseref", p: "ref-record", hl: [2, 3],
      ask: "Which House bill has a single referral?",
      opts: [
        { t: "H.R. 2102", ok: true, why: "Only Armed Services is named.", at: [3] },
        { t: "H.R. 2100", why: "It went to two committees.", at: [2] },
        { t: "Both", why: "H.R. 2100 has two." },
        { t: "Neither", why: "H.R. 2102 has one." },
      ],
    },
    {
      id: "pb.g10", tier: 5, concept: "map",
      ask: "An AI bill on intelligence community analytic tools is introduced in the Senate. Which committee likely gets it?",
      opts: [
        { t: "Intelligence", ok: true, why: "Senate Intelligence has legislative jurisdiction over the intelligence community." },
        { t: "Commerce", why: "Intelligence activities are not Commerce subjects." },
        { t: "Health, Education, Labor, and Pensions", why: "Not a HELP subject." },
        { t: "Finance", why: "No tax subject." },
      ],
    },
  ],
}
