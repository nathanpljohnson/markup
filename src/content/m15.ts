import type { Module } from '../types'

export const m15: Module = {
  id: "m15",
  num: 15,
  title: "NDAA and defense dialect",
  blurb: "Navigate the annual defense bill: its divisions, its funding tables, acting-through chains, fences on money, and pilot programs that keep getting extended.",
  objectives: ["Navigate an NDAA’s divisions", "Read a funding table line", "Apply the rules that govern funding tables", "Read acting-through chains and committee terms", "Read a fence on funds", "Read pilot program amendments and extensions"],
  concepts: [
    {
      id: "structure", title: "Navigate an NDAA’s divisions", p: "ndaa-org", hl: [2, 6, 8, 9],
      body: [
        "An NDAA is organized by division. Division A holds the Defense Department’s titles, Division D holds the funding tables, and later divisions often carry whole separate bills, such as a State Department or intelligence authorization.",
        "Section 3 borrows its definition of {congressional defense committees} from title 10. That one term controls who receives most reports in the Act.",
      ],
      notes: [
        { at: 2, t: "Seven divisions" },
        { at: 6, t: "The funding tables" },
        { at: 8, t: "A separate bill riding along" },
        { at: 9, t: "Another separate bill" },
        { at: 11, t: "Definition by reference to title 10" },
      ],
      check: "m15.c1",
    },
    {
      id: "tables", title: "Read a funding table line", p: "ndaa-table", hl: [1, 3, 4, 5, 6],
      body: [
        "Funding tables list amounts in thousands of dollars. Each line shows the budget request and the amount the conference agreed to authorize. A bracketed line under it explains the difference.",
        "Read the two columns against each other: a higher authorized figure is an increase, a lower one a cut, and a dash under the request means a line Congress added.",
      ],
      notes: [
        { at: 1, t: "Request versus authorized" },
        { at: 2, t: "No change from the request" },
        { at: 3, t: "Raised by $5 million" },
        { at: 4, t: "Why the line went up" },
        { at: 5, t: "Cut by $32.9 million" },
        { at: 7, t: "A line Congress added" },
      ],
      check: "m15.c2",
    },
    {
      id: "tablerules", title: "Apply the rules that govern funding tables", p: "ndaa-4001", hl: [2, 3, 6, 8],
      body: [
        "Section 4001 turns table amounts into authorizations, still subject to appropriations. Awards to specific entities based on a table amount must use merit-based or competitive procedures.",
        "Table amounts can be moved under other transfer authority. Moving them does not count against transfer ceilings unless money crosses appropriation accounts.",
      ],
      notes: [
        { at: 2, t: "Table amounts become authorizations", b: "Still subject to the availability of appropriations." },
        { at: 3, t: "Awards must be merit-based" },
        { at: 6, t: "Movable; ceilings apply across accounts" },
        { at: 7, t: "Covers the classified annex too" },
        { at: 8, t: "No side communication overrides this" },
      ],
      check: "m15.c3",
    },
    {
      id: "acting", title: "Read acting-through chains and committee terms", p: "cdao-acting", hl: [7, 8, 10],
      body: [
        "{The Secretary of Defense, acting through} an official names who does the work while keeping the duty with the Secretary. Two duties in one section can run through two different officials.",
        "The congressional defense committees are four committees: Armed Services and Appropriations in each House. A report to them is not a report to Armed Services alone.",
      ],
      notes: [
        { at: 3, t: "Staffing duty reworded" },
        { at: 4, t: "Authority extended to 2029" },
        { at: 7, t: "Plan: through acquisition chief, 30 days" },
        { at: 8, t: "Demonstration: through CDAO, 90 days" },
        { at: 10, t: "Four committees in all" },
      ],
      check: "m15.c4",
    },
    {
      id: "fencing", title: "Read a fence on funds", p: "ndaa-fence", hl: [2, 4],
      body: [
        "A fence withholds part of the money until the Department does something, often submit a report. {Not more than 90 percent may be obligated or expended until} leaves 10 percent locked.",
        "Read the trigger closely: who must act, what they must deliver, and to whom. Here both officials must submit the report before the last 10 percent is free.",
      ],
      notes: [
        { at: 2, t: "The report: joint, 180 days" },
        { at: 4, t: "90 percent usable; 10 percent fenced", b: "The fence lifts when the report is submitted." },
      ],
      check: "m15.c5",
    },
    {
      id: "pilots", title: "Read pilot program amendments and extensions", p: "pilot-ext", hl: [3, 4, 8],
      body: [
        "Pilot programs often live in old NDAAs and are changed by later ones. Expect redesignations, inserted guidance, and a new sunset date.",
        "Find the sunset date and read what changes. Here the pilot’s end date moves from January 2, 2024, to January 2, 2028.",
      ],
      notes: [
        { at: 2, t: "Amends the 2019 NDAA" },
        { at: 3, t: "Old (b), (c) become (c), (d)" },
        { at: 5, t: "New guidance at (b)" },
        { at: 8, t: "Sunset moved four years" },
      ],
      check: "m15.c6",
    },
  ],
  pretest: ["m15.d1", "m15.d4", "m15.d7", "m15.d11", "m15.d15"],
  drill: ["m15.d1", "m15.d2", "m15.d3", "m15.d4", "m15.d5", "m15.d6", "m15.d7", "m15.d8", "m15.d9", "m15.d10", "m15.d11", "m15.d12", "m15.d13", "m15.d14", "m15.d15", "m15.d16", "m15.d17", "m15.d18"],
  gauntlet: ["m15.g1", "m15.g2", "m15.g3", "m15.g4", "m15.g5", "m15.g6", "m15.g7", "m15.g8", "m15.g9", "m15.g10"],
  questions: [
    {
      id: "m15.c1", tier: 3, concept: "structure", p: "ndaa-org", hl: [6],
      ask: "You need the dollar amount authorized for an Army AI research line. Which division do you open?",
      opts: [
        { t: "Division D, the funding tables", ok: true, why: "Line-item amounts live in the funding tables.", at: [6] },
        { t: "Division A, the defense authorizations", why: "Division A holds the policy sections and authorizes by reference to the tables.", at: [3] },
        { t: "Division E, other matters", why: "Division E holds non-defense matters.", at: [7] },
        { t: "Division G, intelligence", why: "Army research lines are not intelligence authorizations.", at: [9] },
      ],
    },
    {
      id: "m15.c2", tier: 3, concept: "tables", p: "ndaa-table", hl: [5, 6],
      ask: "In dollars, how much did the conference cut from the CDAO line 130 request?",
      opts: [
        { t: "$32,900,000", ok: true, why: "The table is in thousands: 32,900 thousand is $32.9 million.", at: [5, 6] },
        { t: "$32,900", why: "That forgets the table is in thousands." },
        { t: "$582,346,000", why: "That is the authorized amount, not the cut.", at: [5] },
        { t: "$3,290,000", why: "That misplaces the thousands." },
      ],
    },
    {
      id: "m15.c3", tier: 3, concept: "tablerules", p: "ndaa-4001", hl: [2],
      ask: "Does a funding table amount give the Department money to spend?",
      opts: [
        { t: "No; it only authorizes", ok: true, why: "Section 4001(a) authorizes obligation, subject to the availability of appropriations.", at: [2] },
        { t: "Yes; the table is an appropriation", why: "An NDAA authorizes. Appropriations Acts provide money." },
        { t: "Yes, if the line was increased", why: "An increase is still an authorization." },
        { t: "Only for lines in the classified annex", why: "Subsection (d) extends the same rules to the annex.", at: [7] },
      ],
    },
    {
      id: "m15.c4", tier: 3, concept: "acting", p: "cdao-acting", hl: [10, 11, 12],
      ask: "A report goes to the Senate and House Armed Services Committees only. Has it reached the congressional defense committees?",
      opts: [
        { t: "No; the Appropriations Committees are left out", ok: true, why: "The defined term covers both Armed Services and both Appropriations Committees.", at: [11, 12] },
        { t: "Yes; Armed Services is the defense committee", why: "The definition adds the Appropriations Committees.", at: [10] },
        { t: "Yes, if it is unclassified", why: "Classification does not change the recipients." },
        { t: "No; it must also go to Intelligence", why: "The Intelligence Committees are not in the definition." },
      ],
    },
    {
      id: "m15.c5", tier: 3, concept: "fencing", p: "ndaa-fence", hl: [4],
      ask: "Before the report, how much of the $100,000,000 for next generation tactical communications may SOCOM obligate?",
      opts: [
        { t: "Up to $90,000,000", ok: true, why: "Not more than 90 percent until the report is submitted.", at: [4] },
        { t: "Up to $10,000,000", why: "Ten percent is the fenced part, not the usable part." },
        { t: "None until the report", why: "Ninety percent is available now." },
        { t: "All of it, if the report is late", why: "Lateness does not lift the fence." },
      ],
    },
    {
      id: "m15.c6", tier: 3, concept: "pilots", p: "pilot-ext", hl: [8],
      ask: "When does the pilot program now end?",
      opts: [
        { t: "January 2, 2028", ok: true, why: "Paragraph (3) replaces January 2, 2024, with January 2, 2028.", at: [8] },
        { t: "January 2, 2024", why: "That is the date struck.", at: [8] },
        { t: "The end of fiscal year 2024", why: "The sunset is a calendar date in subsection (d)." },
        { t: "It has no end date now", why: "A new end date is inserted." },
      ],
    },
    {
      id: "m15.d1", tier: 2, concept: "structure", p: "ndaa-org", hl: [8],
      ask: "Which division carries a State Department authorization?",
      opts: [
        { t: "Division F", ok: true, why: "Division F is the Department of State Authorization Act of 2023.", at: [8] },
        { t: "Division E", why: "Division E is Other Matters.", at: [7] },
        { t: "Division C", why: "Division C covers Energy national security.", at: [5] },
        { t: "Division G", why: "Division G is intelligence.", at: [9] },
      ],
    },
    {
      id: "m15.d2", tier: 3, concept: "structure", p: "ndaa-org", hl: [11],
      ask: "Where would you find the full definition of “congressional defense committees” for this Act?",
      opts: [
        { t: "In title 10, section 101(a)(16)", ok: true, why: "Section 3 adopts the meaning given there.", at: [11] },
        { t: "In section 3 itself", why: "Section 3 points elsewhere for the meaning.", at: [11] },
        { t: "In each title’s definitions", why: "Section 3 sets one meaning for the whole Act." },
        { t: "In Division D", why: "Division D holds funding tables." },
      ],
    },
    {
      id: "m15.d3", tier: 3, concept: "structure", p: "ndaa-org", hl: [9],
      ask: "Why might an intelligence AI provision appear in a defense authorization law?",
      opts: [
        { t: "A separate intelligence bill rides in Division G", ok: true, why: "The Intelligence Authorization Act is carried as Division G.", at: [9] },
        { t: "Intelligence is part of Division A", why: "Division G holds the intelligence authorization.", at: [3, 9] },
        { t: "The tables authorize intelligence policy", why: "Tables carry amounts, not policy." },
        { t: "It must have been a drafting error", why: "Carrying other bills is common practice." },
      ],
    },
    {
      id: "m15.d4", tier: 3, concept: "tables", p: "ndaa-table", hl: [3, 4],
      ask: "Line 030 rose from 13,187 to 18,187. What explains the increase?",
      opts: [
        { t: "Tactical AI and ML", ok: true, why: "The bracketed line shows a 5,000 increase for that purpose.", at: [4] },
        { t: "Insufficient justification", why: "That explains the cut to line 130.", at: [6] },
        { t: "The Joint Fires Network", why: "That explains line 130A.", at: [8] },
        { t: "No reason is given anywhere", why: "The bracketed line gives the reason.", at: [4] },
      ],
    },
    {
      id: "m15.d5", tier: 2, concept: "tables", p: "ndaa-table", hl: [2],
      ask: "What did the conference do to line 005?",
      opts: [
        { t: "Approved the request", ok: true, why: "Both columns show 10,708.", at: [2] },
        { t: "Raised it by 10,708", why: "The columns are equal, so nothing changed." },
        { t: "Cut it to zero dollars", why: "The authorized column shows 10,708." },
        { t: "Moved it to Division A", why: "The tables stay in Division D." },
      ],
    },
    {
      id: "m15.d6", tier: 3, concept: "tables", p: "ndaa-table", hl: [7],
      ask: "What does the dash in the request column of line 130A tell you?",
      opts: [
        { t: "The Department requested nothing there", ok: true, why: "Congress added the line and its 174,000.", at: [7, 8] },
        { t: "The amount is classified", why: "A dash marks no request, not classification." },
        { t: "The line was cut to zero", why: "The authorized column shows 174,000.", at: [7] },
        { t: "The request was the same as authorized", why: "Then the request would show 174,000." },
      ],
    },
    {
      id: "m15.d7", tier: 4, concept: "tables", p: "ndaa-table", hl: [3],
      ask: "In dollars, what is line 030’s authorized amount?",
      opts: [
        { t: "$18,187,000", ok: true, why: "18,187 thousand dollars.", at: [3] },
        { t: "$18,187", why: "That forgets the thousands." },
        { t: "$13,187,000", why: "That is the request.", at: [3] },
        { t: "$181,870,000", why: "That adds a zero too many." },
      ],
    },
    {
      id: "m15.d8", tier: 3, concept: "tablerules", p: "ndaa-4001", hl: [3, 4],
      ask: "A program office wants to award a table-line amount to a named university without competition or merit review. Is that allowed?",
      opts: [
        { t: "No; awards must be merit-based or competitive", ok: true, why: "Subsection (b) requires one of those procedures.", at: [3, 4] },
        { t: "Yes; the table names the purpose", why: "Naming a purpose does not waive the procedures." },
        { t: "Yes, if the amount was a congressional add", why: "Subsection (b) applies to every table amount." },
        { t: "Yes, if the committees agree in writing", why: "Subsection (e) bars communications from overriding it.", at: [8] },
      ],
    },
    {
      id: "m15.d9", tier: 4, concept: "tablerules", p: "ndaa-4001", hl: [6],
      ask: "The Department moves a table amount between two lines in the same appropriation account. Does it count against the section 1001 transfer ceiling?",
      opts: [
        { t: "No; it stays within one account", ok: true, why: "It counts only if funds move between appropriation accounts.", at: [6] },
        { t: "Yes; all transfers count", why: "Subsection (c) exempts moves within an account." },
        { t: "Yes, if the line was increased", why: "Increases do not change the rule." },
        { t: "No; table amounts cannot be moved", why: "They may be moved under other authority.", at: [6] },
      ],
    },
    {
      id: "m15.d10", tier: 3, concept: "tablerules", p: "ndaa-4001", hl: [8],
      ask: "A committee staffer emails that a table amount should go to a particular company. What does subsection (e) say?",
      opts: [
        { t: "The email cannot override section 4001", ok: true, why: "No communication about table amounts supersedes the section.", at: [8] },
        { t: "The email binds the Department", why: "Subsection (e) says the opposite." },
        { t: "The email binds only if in writing", why: "Oral and written alike cannot supersede it." },
        { t: "The email binds for classified lines", why: "Subsection (d) applies the same rules to the annex.", at: [7] },
      ],
    },
    {
      id: "m15.d11", tier: 3, concept: "acting", p: "cdao-acting", hl: [7, 8],
      ask: "Through whom does the Secretary act for the plan, and through whom for the demonstration?",
      opts: [
        { t: "The acquisition chief; then the CDAO", ok: true, why: "Subparagraph (A) names the Under Secretary for acquisition; (B) names the CDAO.", at: [7, 8] },
        { t: "The CDAO for both", why: "The plan runs through the acquisition Under Secretary.", at: [7] },
        { t: "The acquisition chief for both", why: "The demonstration runs through the CDAO.", at: [8] },
        { t: "The defense committees for both", why: "The committees receive; they do not act." },
      ],
    },
    {
      id: "m15.d12", tier: 3, concept: "acting", p: "cdao-acting", hl: [4],
      ask: "After section 1541, in which fiscal years does the authority described in subsection (d) run?",
      opts: [
        { t: "2024 through 2029", ok: true, why: "The new text inserts fiscal years 2024 through 2029.", at: [4] },
        { t: "2021 through 2025", why: "That text is struck.", at: [4] },
        { t: "2021 through 2029", why: "The new range starts in 2024." },
        { t: "Only fiscal year 2024", why: "The range runs to 2029." },
      ],
    },
    {
      id: "m15.d13", tier: 4, concept: "acting", p: "cdao-acting", hl: [3],
      ask: "Why rewrite the staffing duty in paragraph (1)?",
      opts: [
        { t: "To keep 10 staff the whole period", ok: true, why: "The new text requires the staffing at any given time for the period.", at: [3] },
        { t: "To cut staffing below 10", why: "The number stays at least 10." },
        { t: "To move the staff to the CDAO", why: "The text says nothing about moving staff." },
        { t: "To end the staffing duty in 2025", why: "It ties staffing to the subsection (d) period." },
      ],
    },
    {
      id: "m15.d14", tier: 3, concept: "fencing", p: "ndaa-fence", hl: [2, 4],
      ask: "Only the SOCOM Commander signs and submits the report. Is the fence lifted?",
      opts: [
        { t: "No; both officials must submit it", ok: true, why: "The Commander and the Assistant Secretary submit jointly.", at: [2, 4] },
        { t: "Yes; the Commander is enough", why: "The text names both officials." },
        { t: "Yes, after 180 days pass", why: "Time alone does not lift the fence." },
        { t: "No; the committees must approve it", why: "Submission, not approval, lifts it." },
      ],
    },
    {
      id: "m15.d15", tier: 4, concept: "fencing", p: "ndaa-fence", hl: [4],
      ask: "Does the fence reach fiscal year 2024 money for these radios provided outside this Act?",
      opts: [
        { t: "Yes; other funds are covered", ok: true, why: "The fence covers funds authorized by this Act or otherwise made available.", at: [4] },
        { t: "No; it covers only this Act’s funds", why: "The text adds funds otherwise made available." },
        { t: "Only money from fiscal year 2023", why: "It covers fiscal year 2024." },
        { t: "Only money from the classified annex", why: "Nothing limits it to the annex." },
      ],
    },
    {
      id: "m15.d16", tier: 3, concept: "pilots", p: "pilot-ext", hl: [3],
      ask: "After section 841, what letter does the pilot program’s original subsection (c) carry?",
      opts: [
        { t: "(d)", ok: true, why: "Paragraph (1) redesignates (b) and (c) as (c) and (d).", at: [3] },
        { t: "(c)", why: "Old (b) becomes (c).", at: [3] },
        { t: "(b)", why: "New guidance takes (b).", at: [5] },
        { t: "(e)", why: "It moves by one letter." },
      ],
    },
    {
      id: "m15.d17", tier: 3, concept: "pilots", p: "pilot-ext", hl: [6],
      ask: "Under the new guidance, may the pilot favor fixed-price contracts?",
      opts: [
        { t: "No; it may not prefer any contract type", ok: true, why: "Paragraph (1) bars preferences for contract type.", at: [6] },
        { t: "Yes, if the official chooses", why: "The guidance bars that preference.", at: [6] },
        { t: "Yes, for military departments only", why: "The bar applies to the pilot as a whole." },
        { t: "Only with minimal reporting", why: "Reporting is a separate point.", at: [7] },
      ],
    },
    {
      id: "m15.d18", tier: 3, concept: "pilots", p: "pilot-ext", hl: [5],
      ask: "Who must ensure that senior contracting officials have discretion under the pilot?",
      opts: [
        { t: "The Secretary, via the acquisition chief", ok: true, why: "The Secretary, acting through the Under Secretary for acquisition, shall ensure it.", at: [5] },
        { t: "Each senior contracting official", why: "They receive the discretion." },
        { t: "Each military department Secretary", why: "They report to the Under Secretary.", at: [7] },
        { t: "The congressional defense committees", why: "They are not named in subsection (b)." },
      ],
    },
    {
      id: "m15.g1", tier: 5, concept: "tables", p: "ndaa-table", hl: [5, 6, 7, 8],
      ask: "A summary says Congress “boosted CDAO funding by $174 million.” What does the table show?",
      opts: [
        { t: "CDAO was cut; $174M went to JADC2", ok: true, why: "Line 130 is CDAO and was cut. Line 130A is a separate JADC2 line.", at: [5, 6, 7] },
        { t: "A $174 million increase to line 130", why: "Line 130 went down.", at: [5] },
        { t: "A $141.1 million net CDAO increase", why: "That nets two different lines." },
        { t: "No change at all to the CDAO line", why: "Line 130 shows a cut.", at: [6] },
      ],
    },
    {
      id: "m15.g2", tier: 4, concept: "tables", p: "ndaa-table", hl: [2, 3],
      ask: "Across lines 005 and 030, how much did the conference authorize above the request?",
      opts: [
        { t: "$5,000,000", ok: true, why: "Line 005 is unchanged; line 030 rose by 5,000 thousand.", at: [2, 3, 4] },
        { t: "$10,000,000", why: "Only one line increased." },
        { t: "$28,895,000", why: "That is the two authorized amounts added." },
        { t: "$5,000", why: "That forgets the thousands." },
      ],
    },
    {
      id: "m15.g3", tier: 5, concept: "tablerules", p: "ndaa-4001", hl: [2, 3],
      ask: "An appropriations Act gives less than a table line. Must the Department fund the line at the table amount?",
      opts: [
        { t: "No; it depends on appropriations", ok: true, why: "Subsection (a) is subject to the availability of appropriations.", at: [2] },
        { t: "Yes; the table is binding", why: "It authorizes, subject to appropriations." },
        { t: "Yes, by transfers from other lines", why: "Nothing requires transfers to make up the gap." },
        { t: "Yes, after merit review", why: "Merit review governs awards, not totals.", at: [3] },
      ],
    },
    {
      id: "m15.g4", tier: 4, concept: "tablerules", p: "ndaa-4001", hl: [6],
      ask: "The Department moves a table amount from Army research to Army procurement. Does it count against transfer ceilings?",
      opts: [
        { t: "Yes; it crosses accounts", ok: true, why: "Moves between appropriation accounts count against ceilings.", at: [6] },
        { t: "No; table moves never count", why: "The exception ends at account lines.", at: [6] },
        { t: "No, if both are Army lines", why: "The test is accounts, not services." },
        { t: "No; the move is barred entirely", why: "Transfers under other authority are allowed.", at: [6] },
      ],
    },
    {
      id: "m15.g5", tier: 5, concept: "acting", p: "cdao-acting", hl: [7, 8],
      ask: "The CDAO prepares the delegation plan and sends it on day 25. What is wrong?",
      opts: [
        { t: "The plan runs through the acquisition chief", ok: true, why: "Subparagraph (A) names the Under Secretary for acquisition, not the CDAO.", at: [7] },
        { t: "It is late; the plan was due in 90 days", why: "The plan is due in 30 days; 90 days is the demonstration.", at: [7, 8] },
        { t: "The plan must go to Armed Services only", why: "It goes to the congressional defense committees.", at: [7] },
        { t: "Nothing; the CDAO handles both", why: "The CDAO handles the demonstration only.", at: [8] },
      ],
    },
    {
      id: "m15.g6", tier: 5, concept: "fencing", p: "ndaa-fence", hl: [2, 4],
      ask: "The report arrives on day 200, late. What happens to the fenced 10 percent?",
      opts: [
        { t: "It is freed once the report is submitted", ok: true, why: "The fence lasts until submission, even a late one.", at: [4] },
        { t: "It is lost when the deadline passes", why: "Nothing cancels funds for lateness." },
        { t: "It moves to another program", why: "Nothing transfers it." },
        { t: "It stays fenced for the year", why: "Submission lifts the fence.", at: [4] },
      ],
    },
    {
      id: "m15.g7", tier: 4, concept: "fencing", p: "ndaa-fence", hl: [4],
      ask: "Which phrase makes section 1048(c) a fence and not a cut?",
      opts: [
        { t: "“may be obligated or expended until”", ok: true, why: "Until ties the limit to an event, after which the money is free.", at: [4] },
        { t: "“not more than 90 percent”", why: "That sets the size, not the release." },
        { t: "“for fiscal year 2024”", why: "That sets which year’s money." },
        { t: "“next generation tactical communications”", why: "That names the purpose." },
      ],
    },
    {
      id: "m15.g8", tier: 5, concept: "pilots", p: "pilot-ext", hl: [3, 8],
      ask: "Why does paragraph (3) amend subsection (d) and not subsection (c)?",
      opts: [
        { t: "The sunset moved from (c) to (d)", ok: true, why: "Paragraph (1) redesignated old (c) as (d), so the date sits in (d).", at: [3, 8] },
        { t: "The sunset was always in (d)", why: "There was no (d) before the redesignation." },
        { t: "Subsection (c) was repealed", why: "It was redesignated, not repealed." },
        { t: "It is a drafting error", why: "As so redesignated shows it is deliberate.", at: [8] },
      ],
    },
    {
      id: "m15.g9", tier: 4, concept: "structure", p: "ndaa-org", hl: [2, 6],
      ask: "A colleague searches Division A for the Army AI research amount and finds none. Why?",
      opts: [
        { t: "Amounts are in Division D", ok: true, why: "Division A authorizes by reference; the amounts are in the tables.", at: [6] },
        { t: "The amount is classified elsewhere", why: "Line 005 is public." },
        { t: "The Army got no AI money", why: "The tables show Army AI lines." },
        { t: "Amounts are in Division G", why: "Division G is intelligence.", at: [9] },
      ],
    },
    {
      id: "m15.g10", tier: 5, concept: "acting", p: "cdao-acting", hl: [8],
      ask: "The demonstration happens, led by the CDAO. Who is legally responsible for providing it?",
      opts: [
        { t: "The Secretary of Defense", ok: true, why: "The duty is the Secretary’s; the CDAO is the official acted through.", at: [8] },
        { t: "The CDAO alone", why: "Acting through does not move the duty." },
        { t: "The acquisition Under Secretary", why: "That official handles the plan.", at: [7] },
        { t: "The defense committees", why: "They receive the demonstration." },
      ],
    },
  ],
}
