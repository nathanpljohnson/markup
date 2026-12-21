import type { Module } from '../types'

export const pc: Module = {
  id: 'pc',
  num: 4,
  title: 'The House floor',
  blurb: 'Know when suspension fits, read a special rule, follow an amendment through Rules and the Committee of the Whole, and know the minority’s tools.',
  objectives: ["Read the suspension rule", "Read a special rule", "Get an amendment made in order", "Know the Committee of the Whole", "Know the previous question and recommittal", "Read the discharge rule"],
  reads: [
    { t: 'The Legislative Process on the House Floor: An Introduction', by: 'CRS 95-563', url: 'https://www.congress.gov/crs-product/95-563' },
    { t: 'Special Rules in the House of Representatives: Purpose and Content', by: 'CRS R48308', url: 'https://www.congress.gov/crs-product/R48308' },
    { t: 'Offering an Amendment on the House Floor Under a Structured Rule: Current Practice', by: 'CRS R47314', url: 'https://www.congress.gov/crs-product/R47314' },
    { t: 'Discharge Procedure in the House', by: 'CRS R45920', url: 'https://www.congress.gov/crs-product/R45920' },
    { t: 'Rules of the House of Representatives, 119th Congress (Rules XV, XVIII, XIX)', by: 'Clerk of the House', url: 'https://clerk.house.gov/legislative/house-rules.pdf' },
  ],
  concepts: [
    {
      id: 'suspension',
      title: 'Read the suspension rule',
      p: 'hrule-xv',
      look: 'This is how most House bills pass. Find the vote it takes and the time it allows.',
      stops: [
        {
          at: [2, 2], t: 'Two-thirds, on three days a week',
          says: 'It’s two-thirds {of the Members voting}, not of the whole House. A special rule can add other days.',
          more: 'A bill that fails here isn’t dead. It can come back under a special rule, where a simple majority passes it.',
        },
        {
          at: [4, 4], t: '40 minutes',
          says: 'Split evenly, and no floor amendments. That suits bills with broad support.',
        },
      ],
      check: 'pc.c1',
    },
    {
      id: 'rule',
      title: 'Read a special rule',
      p: 'special-rule',
      look: 'This resolution sets the terms of debate for one bill. Go line by line.',
      stops: [
        {
          at: [2, 2], t: 'Which bill, and where',
          says: 'The House will work on H.R. 2100 in the Committee of the Whole.',
        },
        {
          at: [3, 3], t: 'Objections waived, one hour of debate',
          says: '{All points of order} against taking up the bill are off the table.',
        },
        {
          at: [4, 4], t: 'The text changes without a vote',
          says: '{considered as adopted} swaps in the committee print with no separate vote.',
        },
        {
          at: [5, 5], t: 'Only listed amendments',
          says: 'That makes it a **structured rule**.',
          change: 'An **open rule** would allow any germane amendment. A **closed rule** would allow none.',
        },
        {
          at: [6, 6], t: 'Straight to the final vote',
          says: '{The previous question shall be considered as ordered} cuts off anything else, {except one motion to recommit}.',
          more: 'The Rules Committee writes the rule, and the House adopts it by majority vote before it takes up the bill.',
        },
      ],
      check: 'pc.c2',
    },
    {
      id: 'amend',
      title: 'Get an amendment made in order',
      p: 'special-rule',
      look: 'Your boss wants an amendment on the floor. Find what it takes.',
      stops: [
        {
          at: [5, 5], t: 'It has to be in the report',
          says: 'The Rules Committee’s report lists each amendment allowed, who offers it, and how long it gets.',
          more: 'To get listed, a Member submits the amendment to Rules by the deadline in its Dear Colleague letter. Rules favors amendments filed on time that follow House rules and have at least 20 Members from each party behind them. On big bills like the NDAA, many get packed into **en bloc** amendments and adopted in one vote.',
        },
      ],
      check: 'pc.c3',
    },
    {
      id: 'cow',
      title: 'Know the Committee of the Whole',
      p: 'hrule-cow',
      look: 'The whole House becomes one giant committee. Find what gets easier.',
      stops: [
        {
          at: [2, 2], t: 'Five minutes for, five against',
          says: 'That’s all the debate an amendment gets under this rule.',
        },
        {
          at: [3, 3], t: 'A quorum of 100',
          says: 'The House itself needs 218.',
          more: 'When amending ends, the Committee **rises** and reports the bill to the House, which votes on the amendments it adopted and then on passage.',
        },
      ],
      check: 'pc.c4',
    },
    {
      id: 'recommit',
      title: 'Know the previous question and recommittal',
      p: 'hrule-cow',
      look: 'The House is about to vote. What can the other side still do?',
      stops: [
        {
          at: [6, 6], t: 'Debate is over',
          says: 'The **previous question** cuts off debate and forces a vote. On a special rule, the minority tries to defeat it so it can offer its own change.',
        },
        {
          at: [7, 7], t: 'One last motion',
          says: 'Someone opposed to the bill can move to send it back to committee. {without instructions} means the motion can’t amend the bill.',
          change: 'With instructions, a motion to recommit could carry an amendment. The current rule doesn’t allow that.',
        },
        {
          at: [8, 8], t: 'And no debate on it',
          says: 'The previous question is already ordered.',
        },
      ],
      check: 'pc.c5',
    },
    {
      id: 'discharge',
      title: 'Read the discharge rule',
      p: 'hrule-xv',
      look: 'A committee is sitting on a bill. Count the steps to get it out.',
      stops: [
        {
          at: [6, 6], t: 'Wait 30 legislative days',
          says: 'Then any Member can file a discharge petition on the bill.',
        },
        {
          at: [7, 7], t: 'Or go after a special rule',
          says: 'Only seven legislative days in the Rules Committee. Supporters often do this, because the rule lets them set their own terms for debate.',
        },
        {
          at: [9, 9], t: 'Get 218 signatures',
          says: '{a majority of the total membership}. A signer can back out until the 218th signs.',
        },
        {
          at: [10, 10], t: 'Seven days, then two more',
          says: 'After seven legislative days on the calendar, a signer announces it. The Speaker then has to schedule it within two legislative days.',
        },
      ],
      check: 'pc.c6',
    },
  ],
  drill: ["pc.d1", "pc.d2", "pc.d3", "pc.d4", "pc.d5", "pc.d6", "pc.d7", "pc.d8", "pc.d9", "pc.d10", "pc.d11", "pc.d12", "pc.d13", "pc.d14", "pc.d15", "pc.d16", "pc.d17", "pc.d18"],
  gauntlet: ["pc.g1", "pc.g2", "pc.g3", "pc.g4", "pc.g5", "pc.g6", "pc.g7", "pc.g8", "pc.g9", "pc.g10"],
  questions: [
    {
      id: "pc.c1", tier: 3, concept: "suspension", p: "hrule-xv", hl: [2],
      ask: "A bill gets 280 yeas and 150 nays under suspension. Does it pass?",
      opts: [
        { t: "No; short of two-thirds", ok: true, why: "Two-thirds of 430 voting is 287.", at: [2] },
        { t: "Yes; it has a majority", why: "Suspension needs two-thirds.", at: [2] },
        { t: "Yes; 280 exceeds 218", why: "218 is a majority of the full House." },
        { t: "It goes to conference", why: "A failed vote goes nowhere by itself." },
      ],
    },
    {
      id: "pc.c2", tier: 3, concept: "rule", p: "special-rule", hl: [5],
      ask: "A Member wants to offer an amendment not printed in the Rules report. Is it in order?",
      opts: [
        { t: "No; only printed ones are", ok: true, why: "The rule makes only printed amendments in order.", at: [5] },
        { t: "Yes, if germane", why: "That is an open rule." },
        { t: "Yes, by majority vote", why: "The rule bars it." },
        { t: "Only in the House, not the Committee", why: "The limit covers both." },
      ],
    },
    {
      id: "pc.c3", tier: 3, concept: "amend",
      ask: "Your boss wants a floor amendment made in order. What helps most?",
      opts: [
        { t: "Filing on time, with bipartisan backers", ok: true, why: "Rules prefers timely, compliant amendments with 20+ from each party." },
        { t: "Offering it from the floor", why: "Under a structured rule, only amendments in the report are in order." },
        { t: "Filing it with the Clerk", why: "Amendments go to the Rules Committee." },
        { t: "Testifying at the Rules hearing first", why: "Testimony is optional, per CRS R47314." },
      ],
    },
    {
      id: "pc.c4", tier: 3, concept: "cow", p: "hrule-cow", hl: [3],
      ask: "What is the quorum in the Committee of the Whole?",
      opts: [
        { t: "100", ok: true, why: "Rule XVIII, clause 6(a).", at: [3] },
        { t: "218", why: "That is the House quorum with no vacancies." },
        { t: "51", why: "That is the Senate." },
        { t: "290", why: "That is two-thirds." },
      ],
    },
    {
      id: "pc.c5", tier: 3, concept: "recommit", p: "hrule-cow", hl: [7],
      ask: "The minority moves to recommit H.R. 2100. Can the motion change the bill’s text?",
      opts: [
        { t: "No; it has no instructions", ok: true, why: "It only sends the bill back to committee.", at: [7] },
        { t: "Yes, with an amendment", why: "Instructions are not allowed.", at: [7] },
        { t: "Yes, after 10 minutes of debate", why: "It is not debatable and has no instructions.", at: [7, 8] },
        { t: "Only with unanimous consent", why: "The rule bars instructions.", at: [7] },
      ],
    },
    {
      id: "pc.c6", tier: 3, concept: "discharge", p: "hrule-xv", hl: [9],
      ask: "How many signatures does a House discharge petition need?",
      opts: [
        { t: "218", ok: true, why: "A majority of the total membership.", at: [9] },
        { t: "290", why: "That is two-thirds." },
        { t: "100", why: "That is the Committee of the Whole quorum." },
        { t: "60", why: "That is the Senate cloture number." },
      ],
    },
    {
      id: "pc.d1", tier: 2, concept: "suspension", p: "hrule-xv", hl: [4],
      ask: "How long is debate on a motion to suspend the rules?",
      opts: [
        { t: "40 minutes", ok: true, why: "Split evenly for and against.", at: [4] },
        { t: "One hour", why: "That is the usual debate on a special rule." },
        { t: "30 hours", why: "That is post-cloture time in the Senate." },
        { t: "Unlimited", why: "Debate is fixed.", at: [4] },
      ],
    },
    {
      id: "pc.d2", tier: 3, concept: "suspension", p: "hrule-xv", hl: [2],
      ask: "On which day can the Speaker entertain a suspension under the standing rule?",
      opts: [
        { t: "Tuesday", ok: true, why: "Mondays, Tuesdays, and Wednesdays.", at: [2] },
        { t: "Thursday", why: "Not a suspension day without a rule.", at: [2] },
        { t: "Friday", why: "Not a suspension day without a rule.", at: [2] },
        { t: "Any day", why: "The rule limits the days.", at: [2] },
      ],
    },
    {
      id: "pc.d3", tier: 3, concept: "suspension",
      ask: "Can a Member offer a floor amendment to a bill under suspension?",
      opts: [
        { t: "No", ok: true, why: "Suspension bars floor amendments." },
        { t: "Yes, if germane", why: "No amendments are in order." },
        { t: "Yes, within the 40 minutes", why: "The 40 minutes is for the motion." },
        { t: "Only the minority", why: "No one may offer one." },
      ],
    },
    {
      id: "pc.d4", tier: 3, concept: "rule", p: "special-rule", hl: [3],
      ask: "How much general debate does the rule allow?",
      opts: [
        { t: "One hour", ok: true, why: "Equally divided between the chair and ranking member.", at: [3] },
        { t: "40 minutes", why: "That is suspension." },
        { t: "Two hours", why: "The rule says one hour.", at: [3] },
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
        { t: "Bars every floor amendment", why: "Amendments are dealt with later.", at: [5] },
        { t: "Passes the bill", why: "Passage takes its own vote." },
      ],
    },
    {
      id: "pc.d7", tier: 3, concept: "amend",
      ask: "Where does a House Member file an NDAA floor amendment?",
      opts: [
        { t: "With the Rules Committee", ok: true, why: "Rules decides which amendments are made in order." },
        { t: "With Armed Services", why: "Armed Services reports the bill." },
        { t: "With the Clerk, on the day", why: "Floor amendments go through Rules." },
        { t: "With the Senate", why: "Each chamber handles its own amendments." },
      ],
    },
    {
      id: "pc.d8", tier: 4, concept: "amend",
      ask: "What is an “en bloc” amendment?",
      opts: [
        { t: "Many amendments, one vote", ok: true, why: "Several amendments are packaged and disposed of together." },
        { t: "An amendment by one party", why: "Packages are often bipartisan." },
        { t: "An amendment striking a title", why: "That is not the term." },
        { t: "A Senate-only motion", why: "Common in the House NDAA." },
      ],
    },
    {
      id: "pc.d9", tier: 3, concept: "amend", p: "special-rule", hl: [5],
      ask: "Who may offer an amendment made in order by the rule?",
      opts: [
        { t: "The designated Member", ok: true, why: "Only by a Member designated in the report.", at: [5] },
        { t: "Any Member", why: "The report names the Member.", at: [5] },
        { t: "The committee chair", why: "The report names the Member.", at: [5] },
        { t: "The Speaker", why: "The report names the Member.", at: [5] },
      ],
    },
    {
      id: "pc.d10", tier: 2, concept: "cow", p: "hrule-cow", hl: [2],
      ask: "How long does the sponsor of an amendment get under the five-minute rule?",
      opts: [
        { t: "Five minutes", ok: true, why: "Then five for the first opponent.", at: [2] },
        { t: "Ten minutes", why: "Five for, five against.", at: [2] },
        { t: "One hour", why: "That is general debate on a rule." },
        { t: "40 minutes", why: "That is suspension." },
      ],
    },
    {
      id: "pc.d11", tier: 3, concept: "cow", p: "special-rule", hl: [6],
      ask: "What happens when amending ends in the Committee of the Whole?",
      opts: [
        { t: "It rises and reports to the House", ok: true, why: "The House then votes on passage.", at: [6] },
        { t: "The bill passes automatically", why: "The House still votes." },
        { t: "The bill goes to the Senate", why: "The House must pass it first." },
        { t: "It returns to the committee", why: "Only on a successful motion to recommit." },
      ],
    },
    {
      id: "pc.d12", tier: 4, concept: "cow",
      ask: "Why use the Committee of the Whole for big bills?",
      opts: [
        { t: "A smaller quorum, quicker debate", ok: true, why: "A 100-member quorum and the five-minute rule, per CRS 95-563." },
        { t: "It needs no majority to pass", why: "The House still passes it by majority." },
        { t: "The minority is excluded", why: "All Members take part." },
        { t: "Senators can attend", why: "It is a House forum only." },
      ],
    },
    {
      id: "pc.d13", tier: 3, concept: "recommit", p: "hrule-cow", hl: [6],
      ask: "What does ordering the previous question do?",
      opts: [
        { t: "Ends debate", ok: true, why: "Rule XIX, clause 1(a).", at: [6] },
        { t: "Reopens amendments", why: "It cuts off debate.", at: [6] },
        { t: "Recommits the bill", why: "That is a separate motion.", at: [7] },
        { t: "Adjourns the House", why: "Unrelated." },
      ],
    },
    {
      id: "pc.d14", tier: 4, concept: "recommit",
      ask: "Why does the minority try to defeat the previous question on a rule?",
      opts: [
        { t: "To amend the rule", ok: true, why: "If it fails, the minority can offer an alternative." },
        { t: "To kill the bill outright", why: "Defeating it does not kill the bill." },
        { t: "To send the bill to the Senate", why: "No such effect." },
        { t: "To get 30 more hours", why: "That is the Senate." },
      ],
    },
    {
      id: "pc.d15", tier: 3, concept: "recommit", p: "hrule-cow", hl: [7],
      ask: "Who gets preference to move to recommit?",
      opts: [
        { t: "An opponent of the bill", ok: true, why: "Clause 2(a).", at: [7] },
        { t: "The bill’s sponsor", why: "Preference goes to an opponent.", at: [7] },
        { t: "The committee chair", why: "Preference goes to an opponent.", at: [7] },
        { t: "The Majority Leader’s designee", why: "Preference goes to an opponent.", at: [7] },
      ],
    },
    {
      id: "pc.d16", tier: 3, concept: "discharge", p: "hrule-xv", hl: [6],
      ask: "How long must a bill sit in committee before a discharge petition can be filed?",
      opts: [
        { t: "30 legislative days", ok: true, why: "Clause 2(a)(1)(A).", at: [6] },
        { t: "7 legislative days", why: "That is for a special rule in Rules.", at: [7] },
        { t: "30 calendar days", why: "Legislative days.", at: [6] },
        { t: "No wait", why: "A wait applies.", at: [6] },
      ],
    },
    {
      id: "pc.d17", tier: 3, concept: "discharge", p: "hrule-xv", hl: [9],
      ask: "Can a Member take their name off a discharge petition?",
      opts: [
        { t: "Yes, until it has 218", ok: true, why: "Until the motion is entered on the Journal.", at: [9] },
        { t: "No, never", why: "Withdrawal is allowed.", at: [9] },
        { t: "Yes, at any time", why: "Not after it is entered.", at: [9] },
        { t: "Only with the Speaker’s consent", why: "In writing; no consent needed.", at: [9] },
      ],
    },
    {
      id: "pc.d18", tier: 4, concept: "discharge", p: "hrule-xv", hl: [7],
      ask: "Why do petitions often target a special rule instead of the bill?",
      opts: [
        { t: "To set terms for debate", ok: true, why: "The rule can control amendments and debate.", at: [7] },
        { t: "Rules need fewer signatures", why: "Both need 218.", at: [9] },
        { t: "Bills can’t be discharged", why: "Bills can be.", at: [6] },
        { t: "To skip the Senate", why: "No effect on the Senate." },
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
      id: "pc.g2", tier: 5, concept: "suspension", p: "hrule-xv", hl: [2],
      ask: "A bipartisan AI bill has 300 supporters and no controversy. Which House path is likeliest?",
      opts: [
        { t: "Suspension of the rules", ok: true, why: "Broad support clears two-thirds without a rule.", at: [2] },
        { t: "A closed rule", why: "Unneeded for an uncontroversial bill." },
        { t: "A discharge petition", why: "Leadership supports it." },
        { t: "Cloture", why: "That is the Senate." },
      ],
    },
    {
      id: "pc.g3", tier: 5, concept: "suspension",
      ask: "A bill fails under suspension with a large majority in favor. What is the usual next step?",
      opts: [
        { t: "Return under a special rule", ok: true, why: "Under a rule, a simple majority passes it." },
        { t: "Nothing; it is dead", why: "It can come back." },
        { t: "Send it to conference", why: "No Senate version is at issue." },
        { t: "File a discharge petition", why: "The bill is already out of committee." },
      ],
    },
    {
      id: "pc.g4", tier: 5, concept: "discharge", p: "hrule-xv", hl: [6, 9],
      ask: "Leadership won’t take up a bill with 220 supporters. It has sat in committee for months. What can supporters do?",
      opts: [
        { t: "File a discharge petition", ok: true, why: "Past 30 legislative days; 218 signatures follow.", at: [6, 9] },
        { t: "Move to suspend the rules", why: "Only Members the Speaker recognizes can." },
        { t: "File cloture", why: "That is the Senate." },
        { t: "Ask the Parliamentarian", why: "The Parliamentarian advises; it does not schedule." },
      ],
    },
    {
      id: "pc.g5", tier: 5, concept: "discharge", p: "hrule-xv", hl: [10],
      ask: "A petition hit 218 today. When is the earliest a signer can force a vote?",
      opts: [
        { t: "After seven legislative days", ok: true, why: "Then notice, and the Speaker schedules it within two days.", at: [10] },
        { t: "Immediately", why: "It must sit on the calendar.", at: [10] },
        { t: "After 30 legislative days", why: "That is the committee wait.", at: [6] },
        { t: "Only on a suspension day", why: "Discharge has its own timing.", at: [10] },
      ],
    },
    {
      id: "pc.g6", tier: 5, concept: "recommit", p: "hrule-cow", hl: [7, 8],
      ask: "A staffer drafts minority “instructions” to add to a motion to recommit. What is wrong?",
      opts: [
        { t: "Recommittal takes no instructions", ok: true, why: "The motion is without instructions.", at: [7] },
        { t: "Instructions need 10 minutes", why: "There are no instructions or debate.", at: [7, 8] },
        { t: "Only the majority can recommit", why: "Preference goes to an opponent.", at: [7] },
        { t: "Nothing", why: "The rule bars instructions.", at: [7] },
      ],
    },
    {
      id: "pc.g7", tier: 5, concept: "amend",
      ask: "Your boss missed the HASC markup but wants an AI provision in the NDAA. What is the next opening?",
      opts: [
        { t: "A floor amendment via Rules", ok: true, why: "Rules decides which floor amendments are in order." },
        { t: "A motion to recommit", why: "It carries no amendments." },
        { t: "Amending the conference report", why: "Conference reports are not amendable." },
        { t: "A suspension vote", why: "Suspension allows no amendments, so it offers no opening." },
      ],
    },
    {
      id: "pc.g8", tier: 5, concept: "cow", p: "hrule-cow", hl: [2],
      ask: "Under Rule XVIII alone, the sponsor and one opponent have each spoken five minutes on an amendment. How does a third Member get time?",
      opts: [
        { t: "Offer a pro forma amendment", ok: true, why: "Moving to strike the last word buys five minutes, per CRS 95-563.", at: [2] },
        { t: "Ask for an hour", why: "That is general debate.", at: [2] },
        { t: "None; debate is closed", why: "Pro forma amendments get around “no further debate.”", at: [2] },
        { t: "Move the previous question", why: "That ends debate." },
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
      id: "pc.g10", tier: 5, concept: "amend",
      ask: "Must a House floor amendment be germane?",
      opts: [
        { t: "Yes, unless waived", ok: true, why: "The House has a germaneness rule; special rules can waive it." },
        { t: "No", why: "The House requires it." },
        { t: "Only in the Senate", why: "The Senate generally does not require it." },
        { t: "Only under suspension", why: "Suspension allows no amendments." },
      ],
    },
  ],
}
