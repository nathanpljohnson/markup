import type { Module } from '../types'

export const pc: Module = {
  id: 'pc',
  num: 2,
  title: 'The floor and strategy',
  blurb: 'Read a special rule, a cloture motion and a consent agreement, and know which path a bill can take to a vote in each chamber.',
  objectives: ["Know when suspension fits", "Read a special rule", "Know the House’s other paths", "Read cloture and consent in the Senate", "Know how the chambers settle differences", "Follow the NDAA’s floor path"],
  concepts: [
    {
      id: "suspension", title: "Know when suspension fits",
      body: [
        "Most House bills pass under suspension of the rules: 40 minutes of debate, no floor amendments, and a two-thirds vote of those present and voting.",
        "Suspension suits bills with broad support. A bill that fails under suspension can come back under a special rule, where a simple majority passes it.",
      ],
      check: 'pc.c1',
    },
    {
      id: "rule", title: "Read a special rule", p: "special-rule", hl: [2, 3, 4, 5, 6],
      body: [
        "A special rule is a House resolution from the Rules Committee that sets the terms for one bill: debate time, waivers, which amendments are in order, and how the vote ends.",
        "A structured rule allows only amendments printed in the Rules Committee report. An open rule allows any germane amendment; a closed rule allows none.",
      ],
      notes: [
        { at: 2, t: "Committee of the Whole" },
        { at: 3, t: "Waivers and one hour of debate" },
        { at: 4, t: "Self-executing substitute" },
        { at: 5, t: "Structured: only printed amendments" },
        { at: 6, t: "Previous question: straight to passage" },
      ],
      check: 'pc.c2',
    },
    {
      id: "houseother", title: "Know the House’s other paths",
      body: [
        "A discharge petition with 218 signatures can pull a bill out of a committee that has held it for 30 legislative days. The House floor also requires germane amendments.",
        "Voting down the previous question on a rule lets the minority offer its own amendment to the rule. The motion to recommit is the minority’s last chance before passage.",
      ],
      check: 'pc.c3',
    },
    {
      id: "senate", title: "Read cloture and consent in the Senate", p: "senate-floor", hl: [2, 5],
      body: [
        "Senate debate ends only by consent or cloture. Cloture on most bills takes three-fifths of Senators duly chosen and sworn, usually 60; once invoked, up to 30 more hours of consideration follow.",
        "Much Senate business moves by unanimous consent agreements that set amendments, vote thresholds, and debate time. One Senator can object, which is why holds matter.",
      ],
      notes: [
        { at: 2, t: "Cloture on the motion to proceed" },
        { at: 5, t: "Consent sets the whole path", b: "Two amendments, 60-vote thresholds, 2 hours, then passage." },
      ],
      check: 'pc.c4',
    },
    {
      id: "differences", title: "Know how the chambers settle differences",
      body: [
        "Both chambers must pass identical text. They can trade amendments back and forth (ping-pong) or go to a conference committee.",
        "A conference report cannot be amended on the floor; each chamber takes it or leaves it. The chamber that acts second on a conference report has no conference to return to.",
      ],
      check: 'pc.c5',
    },
    {
      id: "ndaa", title: "Follow the NDAA’s floor path",
      body: [
        "The NDAA starts with markups in House and Senate Armed Services. In the House, Members file floor amendments with the Rules Committee, which makes some in order, often in large en bloc packages.",
        "The final text is usually negotiated between the committees and passed as a new vehicle or an amendment exchange, not always through a formal conference.",
      ],
      check: 'pc.c6',
    },
  ],
  pretest: ["pc.d1", "pc.d4", "pc.d7", "pc.d10", "pc.d13"],
  drill: ["pc.d1", "pc.d2", "pc.d3", "pc.d4", "pc.d5", "pc.d6", "pc.d7", "pc.d8", "pc.d9", "pc.d10", "pc.d11", "pc.d12", "pc.d13", "pc.d14", "pc.d15", "pc.d16", "pc.d17", "pc.d18"],
  gauntlet: ["pc.g1", "pc.g2", "pc.g3", "pc.g4", "pc.g5", "pc.g6", "pc.g7", "pc.g8", "pc.g9", "pc.g10"],
  questions: [
    {
      id: "pc.c1", tier: 3, concept: "suspension",
      ask: "A bill gets 280 yeas and 150 nays under suspension. Does it pass?",
      opts: [
        { t: "No; short of two-thirds", ok: true, why: "Two-thirds of 430 voting is 287." },
        { t: "Yes; it has a majority", why: "Suspension needs two-thirds." },
        { t: "Yes; 280 exceeds 218", why: "218 is a majority of the full House." },
        { t: "It goes to conference", why: "A failed vote goes nowhere by itself." },
      ],
    },
    {
      id: "pc.c2", tier: 3, concept: "rule", p: "special-rule", hl: [5],
      ask: "A Member wants to offer an amendment not printed in the Rules report. Is it in order?",
      opts: [
        { t: "No; only printed amendments are", ok: true, why: "The rule makes only printed amendments in order.", at: [5] },
        { t: "Yes, if germane", why: "That is an open rule." },
        { t: "Yes, by majority vote", why: "The rule bars it." },
        { t: "Only in the House, not the Committee", why: "The limit covers both." },
      ],
    },
    {
      id: "pc.c3", tier: 3, concept: "houseother",
      ask: "How many signatures does a House discharge petition need?",
      opts: [
        { t: "218", ok: true, why: "A majority of the full House." },
        { t: "290", why: "That is two-thirds." },
        { t: "100", why: "That is the Committee of the Whole quorum." },
        { t: "60", why: "That is the Senate cloture number." },
      ],
    },
    {
      id: "pc.c4", tier: 3, concept: "senate", p: "senate-floor", hl: [2],
      ask: "What does the cloture motion seek to end?",
      opts: [
        { t: "Debate on the motion to proceed", ok: true, why: "It targets the motion to proceed, not the bill.", at: [2] },
        { t: "Debate on the bill itself", why: "The bill is not yet pending.", at: [2] },
        { t: "A committee’s hold on the bill", why: "S. 880 is already on the calendar." },
        { t: "Amendments to the bill", why: "Cloture ends debate." },
      ],
    },
    {
      id: "pc.c5", tier: 3, concept: "differences",
      ask: "May a Senator amend a conference report on the floor?",
      opts: [
        { t: "No; it is up or down", ok: true, why: "Conference reports are not amendable." },
        { t: "Yes, by majority vote", why: "Amendments are not in order." },
        { t: "Yes, after cloture", why: "Cloture does not make it amendable." },
        { t: "Only germane amendments", why: "No amendments are in order." },
      ],
    },
    {
      id: "pc.c6", tier: 3, concept: "ndaa",
      ask: "Where does a House Member file an NDAA floor amendment?",
      opts: [
        { t: "With the Rules Committee", ok: true, why: "Rules decides which amendments are made in order." },
        { t: "With Armed Services", why: "Armed Services reports the bill." },
        { t: "With the Clerk, on the day of debate", why: "NDAA floor amendments go through Rules." },
        { t: "With the Senate", why: "Each chamber handles its own amendments." },
      ],
    },
    {
      id: "pc.d1", tier: 2, concept: "suspension",
      ask: "How long is debate on a motion to suspend the rules?",
      opts: [
        { t: "40 minutes", ok: true, why: "Equally divided." },
        { t: "One hour", why: "That is the usual debate on a special rule." },
        { t: "30 hours", why: "That is post-cloture time in the Senate." },
        { t: "Unlimited", why: "Debate is fixed." },
      ],
    },
    {
      id: "pc.d2", tier: 3, concept: "suspension",
      ask: "Can a Member offer a floor amendment to a bill under suspension?",
      opts: [
        { t: "No", ok: true, why: "Suspension bars floor amendments." },
        { t: "Yes, if germane", why: "No amendments are in order." },
        { t: "Yes, with 40 minutes", why: "The 40 minutes is for the motion." },
        { t: "Only the minority", why: "No one may offer one." },
      ],
    },
    {
      id: "pc.d3", tier: 4, concept: "suspension",
      ask: "A bill fails under suspension with a large majority in favor. What is the usual next step?",
      opts: [
        { t: "Bring it back under a special rule", ok: true, why: "Under a rule, a simple majority passes it." },
        { t: "Nothing; it is dead for the Congress", why: "It can come back." },
        { t: "Send it to conference", why: "No Senate version is at issue." },
        { t: "File a discharge petition", why: "The bill is already out of committee." },
      ],
    },
    {
      id: "pc.d4", tier: 3, concept: "rule", p: "special-rule", hl: [3],
      ask: "How much general debate does the rule allow?",
      opts: [
        { t: "One hour", ok: true, why: "Equally divided between the chair and ranking member.", at: [3] },
        { t: "40 minutes", why: "That is suspension." },
        { t: "Two hours", why: "The rule says one hour." },
        { t: "No limit", why: "The rule sets a limit.", at: [3] },
      ],
    },
    {
      id: "pc.d5", tier: 3, concept: "rule", p: "special-rule", hl: [4],
      ask: "How does the Rules Committee Print become the text of the bill?",
      opts: [
        { t: "Adopting the rule adopts it", ok: true, why: "It is considered as adopted: a self-executing rule.", at: [4] },
        { t: "A separate amendment vote", why: "No vote is needed.", at: [4] },
        { t: "Conference", why: "This is still in the House." },
        { t: "The committee report", why: "The rule does it.", at: [4] },
      ],
    },
    {
      id: "pc.d6", tier: 3, concept: "rule", p: "special-rule", hl: [3],
      ask: "What does “all points of order against consideration … are waived” do?",
      opts: [
        { t: "Blocks rules objections", ok: true, why: "Waivers block objections that would stop consideration.", at: [3] },
        { t: "Ends all debate on the bill", why: "Debate is set separately." },
        { t: "Bars every floor amendment", why: "Amendments are dealt with in the next lines.", at: [5] },
        { t: "Passes the bill", why: "Passage takes its own vote." },
      ],
    },
    {
      id: "pc.d7", tier: 3, concept: "houseother",
      ask: "How long must a bill sit in committee before a discharge petition can be filed?",
      opts: [
        { t: "30 legislative days", ok: true, why: "Clause 2 of rule XV sets that wait." },
        { t: "7 calendar days after referral", why: "The wait is 30 legislative days." },
        { t: "One year", why: "Far shorter." },
        { t: "No wait", why: "A wait applies." },
      ],
    },
    {
      id: "pc.d8", tier: 4, concept: "houseother",
      ask: "Why does the minority try to defeat the previous question on a rule?",
      opts: [
        { t: "To amend the rule", ok: true, why: "If it fails, the minority can propose an alternative." },
        { t: "To kill the bill outright", why: "Defeating it does not kill the bill." },
        { t: "To send the bill to the Senate", why: "No such effect." },
        { t: "To extend debate by 30 hours", why: "That is the Senate." },
      ],
    },
    {
      id: "pc.d9", tier: 3, concept: "houseother",
      ask: "Must a House floor amendment be germane?",
      opts: [
        { t: "Yes", ok: true, why: "House rules require germaneness, unless a rule waives it." },
        { t: "No", why: "The House has a germaneness rule." },
        { t: "Only in the Senate", why: "The Senate generally does not require it." },
        { t: "Only under suspension", why: "Suspension allows no amendments." },
      ],
    },
    {
      id: "pc.d10", tier: 3, concept: "senate",
      ask: "How many votes does cloture on most legislation take, with no vacancies?",
      opts: [
        { t: "60", ok: true, why: "Three-fifths of Senators duly chosen and sworn." },
        { t: "51", why: "That is a majority." },
        { t: "67", why: "That is for changing the rules." },
        { t: "50", why: "That is a tie." },
      ],
    },
    {
      id: "pc.d11", tier: 3, concept: "senate", p: "senate-floor", hl: [5],
      ask: "Under the consent agreement, what does the Peters amendment need to be adopted?",
      opts: [
        { t: "60 yeas", ok: true, why: "A 60-affirmative-vote threshold.", at: [5] },
        { t: "A simple majority", why: "The agreement sets 60." },
        { t: "Two-thirds", why: "The agreement sets 60." },
        { t: "Unanimous consent", why: "It gets a vote.", at: [5] },
      ],
    },
    {
      id: "pc.d12", tier: 4, concept: "senate",
      ask: "What vote does cloture on a nomination take today?",
      opts: [
        { t: "A simple majority", ok: true, why: "Senate precedents set in 2013 and 2017 lowered it." },
        { t: "60", why: "That is for legislation." },
        { t: "67", why: "That is for rules changes." },
        { t: "None; nominations cannot be filibustered", why: "Cloture is still filed." },
      ],
    },
    {
      id: "pc.d13", tier: 3, concept: "differences",
      ask: "What is “ping-pong”?",
      opts: [
        { t: "Trading amendments", ok: true, why: "Each chamber amends the other’s version until they agree." },
        { t: "A conference committee", why: "That is the other route." },
        { t: "A veto override", why: "Unrelated." },
        { t: "Cloture votes", why: "Unrelated." },
      ],
    },
    {
      id: "pc.d14", tier: 3, concept: "differences",
      ask: "What must both chambers pass before a bill goes to the President?",
      opts: [
        { t: "The same text", ok: true, why: "Identical text is required." },
        { t: "Similar bills", why: "Similar is not enough." },
        { t: "Bills with the same title", why: "Titles do not matter." },
        { t: "Any version by majority", why: "The versions must match." },
      ],
    },
    {
      id: "pc.d15", tier: 4, concept: "differences",
      ask: "The House adopts a conference report. The Senate rejects it. What happens?",
      opts: [
        { t: "The bill is not cleared", ok: true, why: "Both chambers must agree; negotiations would start again." },
        { t: "The House version goes to the President", why: "Both must agree." },
        { t: "The Senate may amend the report", why: "Reports are not amendable." },
        { t: "The Vice President breaks the tie", why: "Only on tied votes." },
      ],
    },
    {
      id: "pc.d16", tier: 3, concept: "ndaa",
      ask: "Which committees mark up the NDAA?",
      opts: [
        { t: "House and Senate Armed Services", ok: true, why: "They write the authorization." },
        { t: "The Appropriations Committees", why: "They write defense appropriations." },
        { t: "Foreign Affairs and Foreign Relations", why: "Not the NDAA committees." },
        { t: "The Budget Committees", why: "Not the NDAA committees." },
      ],
    },
    {
      id: "pc.d17", tier: 4, concept: "ndaa",
      ask: "What is an “en bloc” amendment?",
      opts: [
        { t: "Many amendments, one vote", ok: true, why: "Many amendments are packaged and adopted together." },
        { t: "An amendment by one party", why: "Packages are often bipartisan." },
        { t: "An amendment to strike a title", why: "That is not the term." },
        { t: "A Senate-only motion", why: "Common in the House NDAA." },
      ],
    },
    {
      id: "pc.d18", tier: 4, concept: "ndaa",
      ask: "How is the final NDAA usually reached?",
      opts: [
        { t: "Negotiated text passed by both", ok: true, why: "Committee leaders negotiate a compromise both chambers pass." },
        { t: "The House version, unchanged", why: "Both chambers shape it." },
        { t: "The Senate version, unchanged", why: "Both chambers shape it." },
        { t: "An executive order", why: "Congress legislates it." },
      ],
    },
    {
      id: "pc.g1", tier: 5, concept: "rule", p: "special-rule", hl: [5, 6],
      ask: "Your boss’s amendment is made in order. What can opponents do to it on the floor?",
      opts: [
        { t: "Debate it and vote it down", ok: true, why: "It is debatable for set time and not subject to amendment.", at: [5] },
        { t: "Amend it", why: "Printed amendments are not subject to amendment.", at: [5] },
        { t: "Filibuster it", why: "The House has no filibuster." },
        { t: "Move to table the rule", why: "The rule is already adopted." },
      ],
    },
    {
      id: "pc.g2", tier: 5, concept: "senate", p: "senate-floor", hl: [2, 5],
      ask: "Why might leadership file cloture and seek a consent agreement on the same bill?",
      opts: [
        { t: "Consent is faster if no one objects", ok: true, why: "Cloture is the fallback; consent skips its waiting periods.", at: [2, 5] },
        { t: "Both are required by Rule XXII", why: "Only one is needed." },
        { t: "Consent needs 60 votes first", why: "Consent needs no objection." },
        { t: "Cloture sets the amendments", why: "The agreement sets them.", at: [5] },
      ],
    },
    {
      id: "pc.g3", tier: 5, concept: "suspension",
      ask: "A bipartisan AI bill has 300 supporters and no controversy. Which House path is likeliest?",
      opts: [
        { t: "Suspension of the rules", ok: true, why: "Broad support clears two-thirds without needing a rule." },
        { t: "A closed rule", why: "Unneeded for an uncontroversial bill." },
        { t: "A discharge petition", why: "Leadership supports it." },
        { t: "Cloture", why: "That is the Senate." },
      ],
    },
    {
      id: "pc.g4", tier: 5, concept: "houseother",
      ask: "Leadership refuses to take up a bill with 220 supporters. What can supporters do?",
      opts: [
        { t: "File a discharge petition", ok: true, why: "218 signatures after 30 legislative days." },
        { t: "Move to suspend the rules", why: "Only those leadership recognizes can move to suspend." },
        { t: "File cloture", why: "That is the Senate." },
        { t: "Ask the Parliamentarian to schedule it", why: "The Parliamentarian advises; it does not schedule." },
      ],
    },
    {
      id: "pc.g5", tier: 5, concept: "differences",
      ask: "The House and Senate pass different AI bills. Leadership wants to avoid a conference. What do they use?",
      opts: [
        { t: "An amendment exchange", ok: true, why: "Ping-pong resolves differences without conference." },
        { t: "A discharge petition", why: "That pulls bills out of committee." },
        { t: "A special rule in the Senate", why: "Special rules are House tools." },
        { t: "Suspension in the Senate", why: "Suspension is a House procedure." },
      ],
    },
    {
      id: "pc.g6", tier: 4, concept: "senate",
      ask: "A Senator places a hold on S. 880. What does that really signal?",
      opts: [
        { t: "An intent to object to consent", ok: true, why: "A hold warns that a Senator will object." },
        { t: "A formal vote against the bill", why: "Holds are not votes." },
        { t: "A referral back to committee", why: "Holds do not refer bills." },
        { t: "A ban on cloture", why: "Cloture can still be filed." },
      ],
    },
    {
      id: "pc.g7", tier: 5, concept: "senate",
      ask: "Must Senate floor amendments generally be germane?",
      opts: [
        { t: "No, with some exceptions", ok: true, why: "Germaneness applies post-cloture and on some budget measures." },
        { t: "Yes, always", why: "The Senate has no general germaneness rule." },
        { t: "Yes, after the motion to proceed", why: "Not generally." },
        { t: "Only to tax bills", why: "Not the rule." },
      ],
    },
    {
      id: "pc.g8", tier: 5, concept: "ndaa",
      ask: "Your boss wants an AI provision in the NDAA but missed the HASC markup. What is the next opening?",
      opts: [
        { t: "A floor amendment via Rules", ok: true, why: "Rules decides which floor amendments are in order." },
        { t: "A motion to recommit", why: "That is a minority tool, not a route for a provision." },
        { t: "A conference report amendment", why: "Members do not amend conference reports." },
        { t: "A suspension vote", why: "The NDAA is not taken up under suspension." },
      ],
    },
    {
      id: "pc.g9", tier: 4, concept: "rule", p: "special-rule", hl: [6],
      ask: "What procedural chance does the rule leave the minority before passage?",
      opts: [
        { t: "One motion to recommit", ok: true, why: "The rule preserves it.", at: [6] },
        { t: "Unlimited amendments", why: "The rule is structured.", at: [5] },
        { t: "A filibuster", why: "The House has none." },
        { t: "None at all", why: "The motion to recommit remains.", at: [6] },
      ],
    },
    {
      id: "pc.g10", tier: 5, concept: "senate", p: "senate-floor", hl: [5],
      ask: "Under the consent agreement, can another Senator offer a third amendment?",
      opts: [
        { t: "No; only two are in order", ok: true, why: "The agreement lists the only amendments in order.", at: [5] },
        { t: "Yes, if germane", why: "The agreement closes the list." },
        { t: "Yes, by majority vote", why: "Changing the agreement takes consent." },
        { t: "Only after passage", why: "After passage nothing is pending." },
      ],
    },
  ],
}
