import type { Module } from '../types'

export const m6: Module = {
  id: "m6",
  num: 6,
  title: "Time",
  blurb: "Identify the event that starts the clock, the units it counts, the events covered by the rule, and the authority that ends.",
  objectives: ["Find the clock’s anchor", "Check the counting unit", "Read inclusive and exclusive boundaries", "Separate effective date and application", "Check a contingency and a sunset", "Read recurring schedules"],
  concepts: [
    {
      id: 'anchor',
      title: 'Find the clock’s anchor',
      p: 'chips-nist-report',
      look: 'Find the deadline, then the event that starts the clock.',
      stops: [
        {
          at: [2, 2], t: '“Not later than”: the outer limit',
          says: 'Six months at most, counted from {the date of the enactment of this Act}. Look for the event named right after the number. Earlier is fine.',
          change: '“Within 6 months after enactment” means the same. “Within 6 months of enactment” is murkier, because it could mean either side of the date.',
        },
        {
          at: [3, 4], t: 'No clock here',
          says: 'These say what goes in the report. They set no dates of their own.',
        },
      ],
      check: 'm6.c1',
    },
    {
      id: 'units',
      title: 'Check the counting unit',
      p: 'time-pilot',
      look: 'Three deadlines count three different kinds of days.',
      stops: [
        {
          at: [1, 1], t: 'Calendar days',
          says: 'Every day counts, weekends and holidays included.',
        },
        {
          at: [2, 2], t: 'Business days',
          says: 'The line defines them: Monday through Friday, minus federal holidays. Look for a definition before you count.',
          change: '“Within 5 days” would count the weekend and come due sooner.',
        },
        {
          at: [10, 10], t: 'Days of continuous session',
          says: 'Days when either chamber is away for more than 3 days drop out. So 15 days can take much longer on a calendar.',
        },
      ],
      check: 'm6.c2',
    },
    {
      id: 'bounds',
      title: 'Read inclusive and exclusive boundaries',
      p: 'time-pilot',
      look: 'Check whether each date is in or out.',
      stops: [
        {
          at: [3, 3], t: '“Beginning on” is in. “Before” is out.',
          says: 'Requests count from October 1, 2027. September 30, 2029 is the last day. “On or after” would include its date too.',
          change: '“Through October 1, 2029” would add one more day.',
        },
        {
          at: [4, 4], t: 'Fiscal year 2028 starts in 2027',
          says: 'Federal fiscal years end on September 30 of the year they’re named for. So this one runs from October 1, 2027 through September 30, 2028.',
        },
      ],
      check: 'm6.c3',
    },
    {
      id: 'apply',
      title: 'Separate effective date and application',
      p: 'time-pilot',
      look: 'A law can start on one day and cover things from another.',
      stops: [
        {
          at: [5, 5], t: 'Two dates, two jobs',
          says: 'The change takes effect January 1, 2028. It covers applications filed on or after April 1, 2028. An application filed in February still gets the old rule.',
        },
        {
          at: [11, 11], t: 'A savings rule',
          says: 'The notice rule starts on enactment, but transfers already agreed to {remain subject to the prior rule}.',
          why: 'People made those deals under the old rule. A savings rule keeps the new one from reaching back to them.',
        },
      ],
      check: 'm6.c4',
    },
    {
      id: 'trigger',
      title: 'Check a contingency and a sunset',
      p: 'time-pilot',
      look: 'One line switches something on, and the next switches something off. Name exactly what.',
      stops: [
        {
          at: [6, 6], t: 'No date, just an event',
          says: 'The new process starts when the Director certifies it’s ready. If that never happens, it never starts.',
        },
        {
          at: [7, 7], t: 'Only the waiver power ends',
          says: 'On September 30, 2030, the Director loses the power to waive. The 5-day deadline itself goes on.',
          change: '“This section shall terminate” would end the deadline too.',
        },
      ],
      check: 'm6.c5',
    },
    {
      id: 'cycles',
      title: 'Read recurring schedules',
      p: 'time-pilot',
      look: 'Find the first date, then the rhythm.',
      stops: [
        {
          at: [8, 8], t: 'Every March 1',
          says: 'The first report is due March 1, 2028, then one by the same date each year.',
        },
        {
          at: [9, 9], t: 'At least every 2 years',
          says: '{not less frequently than} sets a minimum. The Inspector General can review more often.',
          change: '“Once every 2 years” would set the pace instead of a minimum.',
        },
      ],
      check: 'm6.c6',
    },
  ],
  drill: ["m6.d1", "m6.d2", "m6.d3", "m6.d4", "m6.d5", "m6.d6", "m6.d7", "m6.d8", "m6.d9", "m6.d10", "m6.d11", "m6.d12", "m6.d13", "m6.d14", "m6.d15", "m6.d16", "m6.d17", "m6.d18"],
  gauntlet: ["m6.g1", "m6.g2", "m6.g3", "m6.g4", "m6.g5", "m6.g6", "m6.g7", "m6.g8", "m6.g9", "m6.g10"],
  questions: [
    {
      id: "m6.c1", tier: 3, concept: "anchor", p: "chips-nist-report", hl: [2],
      ask: "For this exercise, assume enactment on March 12, an implementation memo on April 12, and a circulated draft on May 12. What is the statutory deadline for submission?",
      opts: [
        { t: "September 12", ok: true, why: "The six-month window starts at enactment, March 12.", at: [2] },
        { t: "October 12", why: "This is six months from the implementation memo, which is not the specified trigger." },
        { t: "November 12", why: "Circulating a draft does not restart the statutory window." },
        { t: "August 12", why: "Only five months have elapsed since enactment." },
      ],
    },
    {
      id: "m6.c2", tier: 3, concept: "units", p: "time-pilot", hl: [1, 2],
      ask: "Which clock expressly skips a Saturday?",
      opts: [
        { t: "The confirmation clock", ok: true, why: "It uses business days defined as weekdays excluding holidays.", at: [2] },
        { t: "The plan issuance clock", why: "Calendar days include Saturdays.", at: [1] },
        { t: "Both clocks", why: "Only the confirmation clock excludes Saturdays." },
        { t: "Neither clock", why: "The confirmation definition expressly excludes Saturdays." },
      ],
    },
    {
      id: "m6.c3", tier: 3, concept: "bounds", p: "time-pilot", hl: [3],
      ask: "Can a request received on October 1, 2029 be accepted under this authority?",
      opts: [
        { t: "No; the authority runs before that date", ok: true, why: "Before excludes the named closing date.", at: [3] },
        { t: "Yes; the end date is included", why: "The text uses before rather than through." },
        { t: "Yes, if received at the start of that day", why: "The exclusion applies to the entire day." },
        { t: "No, because the authority ended on October 1, 2027", why: "That date opens the window." },
      ],
    },
    {
      id: "m6.c4", tier: 3, concept: "apply", p: "time-pilot", hl: [5],
      ask: "An application was filed February 1, 2028. Do the amendments apply?",
      opts: [
        { t: "No; the application is before April 1", ok: true, why: "Effectiveness on January 1 precedes coverage.", at: [5] },
        { t: "Yes; the amendments are already effective", why: "That is separate from the application condition." },
        { t: "Yes, if an agency reviews it after April 1", why: "The text uses filing rather than review." },
        { t: "No; the amendments do not yet exist legally", why: "They became effective January 1." },
      ],
    },
    {
      id: "m6.c5", tier: 3, concept: "trigger", p: "time-pilot", hl: [6],
      ask: "An engineering team reports readiness on May 2. The Director certifies readiness on May 9. What is the status on May 5?",
      opts: [
        { t: "The alternative process has not taken effect.", ok: true, why: "The assessment is complete, but subsection (f) attaches effectiveness to the Director’s later certification.", at: [6] },
        { t: "The alternative process took effect on May 2.", why: "An engineering finding is not the Director’s certification specified in the text." },
        { t: "The process took effect for requests filed after May 2 only.", why: "Subsection (f) does not split requests by filing date." },
        { t: "The Director’s later certification makes the process effective on May 2.", why: "The clause takes effect upon certification. It supplies no relation-back provision." },
      ],
    },
    {
      id: "m6.c6", tier: 3, concept: "cycles", p: "time-pilot", hl: [8, 9],
      ask: "Which schedule expressly names a fixed recurring day of the year?",
      opts: [
        { t: "The Director’s report", ok: true, why: "It repeats on the same March date.", at: [8] },
        { t: "The Inspector General’s review", why: "It sets a minimum frequency without the same annual due date.", at: [9] },
        { t: "Both", why: "Only the report uses the same named date annually." },
        { t: "Neither", why: "The report states the initial date and repeats it." },
      ],
    },
    {
      id: "m6.d1", tier: 3, concept: "anchor", p: "tid-notice", hl: [4, 9],
      ask: "How do the two excerpted deadlines differ in their anchors?",
      opts: [
        { t: "One runs from enactment, one from receiving a valid request", ok: true, why: "The trigger is distinct for establishing the process and responding.", at: [4, 9] },
        { t: "Both run from enactment", why: "The later deadline runs from receipt." },
        { t: "Both run from receiving a request", why: "The establishment clock begins at enactment." },
        { t: "One runs from agency guidance and the other from removal", why: "Neither anchor appears in those lines." },
      ],
    },
    {
      id: "m6.d2", tier: 3, concept: "units", p: "time-pilot", hl: [2],
      ask: "A complete notice arrives Friday. Counting after receipt with no holidays, when is day five?",
      opts: [
        { t: "The following Friday", ok: true, why: "Monday through Friday are five business days after receipt.", at: [2] },
        { t: "The following Wednesday", why: "That counts calendar days including the weekend." },
        { t: "The following Thursday", why: "Thursday is the fourth business day." },
        { t: "The following Monday", why: "Monday is day one." },
      ],
    },
    {
      id: "m6.d3", tier: 3, concept: "bounds", p: "time-pilot", hl: [4],
      ask: "Does the listed grant authority cover September 30, 2027 as part of FY2028?",
      opts: [
        { t: "No; FY2028 begins October 1, 2027", ok: true, why: "September 30 closes FY2027.", at: [4] },
        { t: "Yes; FY2028 begins on the previous September 30", why: "The fiscal year begins in October." },
        { t: "Yes; the first award year is FY2027", why: "The displayed authority begins with FY2028." },
        { t: "No; FY2028 begins January 1, 2028", why: "The federal fiscal year starts October 1." },
      ],
    },
    {
      id: "m6.d4", tier: 3, concept: "apply", p: "time-pilot", hl: [11],
      ask: "A transfer was agreed to the day before enactment and notice is filed after enactment. Which rule applies?",
      opts: [
        { t: "The prior notice rule", ok: true, why: "The savings clause keys off the agreement date.", at: [11] },
        { t: "The new rule because filing followed enactment", why: "Filing date does not displace the express savings clause." },
        { t: "The new rule only if notice is filed within five business days", why: "The transfer clause has no such exception." },
        { t: "Neither rule because the agreement preceded enactment", why: "The prior rule expressly remains applicable." },
      ],
    },
    {
      id: "m6.d5", tier: 3, concept: "trigger", p: "time-transition", hl: [3, 4],
      ask: "Which event ends audit authority?",
      opts: [
        { t: "Certification of the transfer", ok: true, why: "The audit authority lasts until this event.", at: [4] },
        { t: "September 30, 2029", why: "That date ends the separate reporting requirement.", at: [3] },
        { t: "Publication of a summary", why: "The summary requirement has a separate schedule.", at: [5] },
        { t: "Filing the first new-rule request", why: "That request triggers processing rules rather than an audit sunset.", at: [2] },
      ],
    },
    {
      id: "m6.d6", tier: 3, concept: "cycles", p: "time-pilot", hl: [9],
      ask: "Would an annual Inspector General review meet the minimum frequency?",
      opts: [
        { t: "Yes, the annual schedule meets the minimum.", ok: true, why: "The rule sets the longest allowed gap between reviews at two years. Annual review keeps each gap to one year, and the text allows more frequent review.", at: [9] },
        { t: "No; exactly two years must elapse", why: "The text sets a minimum frequency." },
        { t: "Yes, but only for the first two years", why: "No such time limit is stated." },
        { t: "No; two reviews each year are required", why: "Once every two years is the stated minimum." },
      ],
    },
    {
      id: "m6.d7", tier: 4, concept: "anchor", p: "time-transition", hl: [1],
      ask: "The audit occurred on May 1. What does subsection (a) leave unclear about the waiver period?",
      opts: [
        { t: "Whether the period falls before May 1, after it, or on both sides", ok: true, why: "The audit anchors the 20-day period, but “of” leaves its direction unstated.", at: [1] },
        { t: "Whether the period starts on May 1 or on the date of the waiver request", why: "The provision names the audit as its anchor and does not mention a waiver request." },
        { t: "Whether the period is 20 days or a full calendar month", why: "The provision specifies 20 days as the length of the period." },
        { t: "Whether the period runs only before May 1 or ends on that date", why: "The phrase does not confine the period to dates before the audit." },
      ],
    },
    {
      id: "m6.d8", tier: 4, concept: "units", p: "time-pilot", hl: [1, 2],
      ask: "The Act is enacted and a complete notice is received on Monday. Wednesday of that week is a federal holiday. How do the two clocks count Wednesday?",
      opts: [
        { t: "The plan counts it. Confirmation skips it.", ok: true, why: "Wednesday counts toward the 30 calendar days in (a). The business-day definition in (b) excludes federal holidays.", at: [1, 2] },
        { t: "Both clocks skip it.", why: "The holiday exclusion in (b) applies to business days. The plan clock in (a) uses calendar days." },
        { t: "Both clocks count it.", why: "Wednesday is a calendar day, but the holiday excludes it from the confirmation clock." },
        { t: "The plan skips it. Confirmation counts it.", why: "The plan counts calendar days. Confirmation counts business days, which exclude the holiday." },
      ],
    },
    {
      id: "m6.d9", tier: 4, concept: "bounds", p: "time-transition", hl: [2],
      ask: "A request arrives exactly May 1. Which rule follows from subsection (b)?",
      opts: [
        { t: "The new rule is not triggered by that receipt date", ok: true, why: "After May 1 excludes May 1.", at: [2] },
        { t: "The new rule applies because May 1 is included", why: "The text says after rather than on or after." },
        { t: "The new rule applies if the request is processed after May 1", why: "The clause keys to receipt." },
        { t: "Neither rule can ever apply to May 1 receipts", why: "The clause resolves the new condition only." },
      ],
    },
    {
      id: "m6.d10", tier: 4, concept: "apply",
      ask: "An invented amendment takes effect January 1 and applies to applications originally filed on or after April 1. A correction does not change the original filing date unless the applicant withdraws and refiles. An application filed December 15 is corrected April 8 without withdrawal. Which rule applies?",
      opts: [
        { t: "The earlier rule, based on the December 15 original filing.", ok: true, why: "The amendment is effective by April 8, but its applicability clause still uses the original filing date." },
        { t: "The amended rule, based on the April 8 correction.", why: "A correction without withdrawal leaves the original date intact." },
        { t: "The amended rule, based on the January 1 effective date alone.", why: "Effectiveness does not erase the separate April 1 applicability threshold." },
        { t: "The earlier rule, but only if review ended before April 1.", why: "The controlling event is filing, rather than completion of review." },
      ],
    },
    {
      id: "m6.d11", tier: 4, concept: "trigger", p: "time-pilot", hl: [6, 7, 8],
      ask: "After the waiver authority expires, what specifically remains required under the displayed section?",
      opts: [
        { t: "The annual reporting duty", ok: true, why: "The sunset names the waiver authority only.", at: [8] },
        { t: "Continued use of the waiver until the annual report is filed", why: "The report does not extend the waiver.", at: [7] },
        { t: "No reporting or waiver action", why: "The sunset has limited scope." },
        { t: "Termination of the reporting duty on the same day", why: "The two clauses have separate operation." },
      ],
    },
    {
      id: "m6.d12", tier: 4, concept: "cycles", p: "time-pilot", hl: [8, 9],
      ask: "Which pair is consistent with the recurring rules after 2028?",
      opts: [
        { t: "Annual March reports and reviews at least biennially", ok: true, why: "Both match the qualifiers in the two subsections.", at: [8, 9] },
        { t: "Reports every two years and one review only", why: "This weakens both frequencies." },
        { t: "Reports every March 1 and review every three years", why: "The review falls short of its minimum frequency." },
        { t: "Reports every second March 1 and review annually", why: "The review would qualify, but the report must be annual." },
      ],
    },
    {
      id: "m6.d13", tier: 4, concept: "anchor", p: "tid-notice", hl: [9, 10, 11],
      ask: "Can a platform adopt 48 hours as its standard wait even when immediate compliance is possible?",
      opts: [
        { t: "No; as soon as possible qualifies the 48-hour cap", ok: true, why: "The text requires prompt action subject to the outer limit.", at: [9] },
        { t: "Yes; the cap replaces any earlier expectation", why: "The promptness language remains operative." },
        { t: "Yes; promptness applies only to establishment", why: "The phrase appears in the removal provision." },
        { t: "No; the cap applies only to the initial process setup", why: "The cap is anchored to receipt of a valid request." },
      ],
    },
    {
      id: "m6.d14", tier: 4, concept: "units", p: "time-pilot", hl: [10],
      ask: "Which records would let you apply the counting rule for the review period?",
      opts: [
        { t: "The House and Senate adjournment records", ok: true, why: "The rule excludes certain adjournments of either chamber, so both chambers’ records matter.", at: [10] },
        { t: "The House and Senate roll-call records", why: "Vote dates alone do not show the length and character of every qualifying adjournment." },
        { t: "The federal and State holiday calendars", why: "The review rule is based on session and adjournment rather than holidays." },
        { t: "The two chambers’ committee hearing calendars", why: "A committee hearing schedule does not establish whether its chamber adjourned." },
      ],
    },
    {
      id: "m6.d15", tier: 4, concept: "bounds", p: "time-transition", hl: [5],
      ask: "Does December 2027 fall in the first fiscal year or a later one under subsection (e)?",
      opts: [
        { t: "A later one, FY2028", ok: true, why: "FY2027 ended September 30, 2027.", at: [5] },
        { t: "The first one, FY2027", why: "The fiscal year does not end in December." },
        { t: "A later one, FY2029", why: "December 2027 falls in FY2028." },
        { t: "Neither, because the schedule starts in FY2029", why: "The first year specified is FY2027." },
      ],
    },
    {
      id: "m6.d16", tier: 4, concept: "apply", p: "time-pilot", hl: [5, 11],
      ask: "Which date controls an application under the amendment and a saved transfer under the notice rule?",
      opts: [
        { t: "Application filing and transfer agreement, respectively", ok: true, why: "Each provision expressly selects its own event.", at: [5, 11] },
        { t: "Agency review and notice filing dates, respectively", why: "Neither is the stated event in the corresponding clause." },
        { t: "Application approval and transfer completion, respectively", why: "These are different milestones from those named." },
        { t: "Enactment for both", why: "Enactment alone cannot resolve either given scenario." },
      ],
    },
    {
      id: "m6.d17", tier: 4, concept: "trigger",
      ask: "An invented transition rule says the alternative process takes effect upon certification of readiness, but no earlier than July 1. The Director certifies on June 20. No further condition applies. When does the process take effect?",
      opts: [
        { t: "July 1", ok: true, why: "Certification has occurred, but the express date floor postpones effectiveness until July 1." },
        { t: "June 20", why: "Certification satisfies one condition. The date floor still applies." },
        { t: "The next day after July 1", why: "“No earlier than July 1” allows effectiveness on that date." },
        { t: "Only after the Director recertifies on or after July 1", why: "The date floor limits when the process takes effect. It does not require a new certification." },
      ],
    },
    {
      id: "m6.d18", tier: 4, concept: "cycles", p: "time-transition", hl: [3, 5],
      ask: "After September 30, 2029, which recurrent obligation is still in the text?",
      opts: [
        { t: "The annual fiscal-year summaries", ok: true, why: "The sunset applies only to subsection (c)’s report.", at: [5] },
        { t: "Only the subsection (c) report", why: "That is the obligation expressly ending.", at: [3] },
        { t: "Neither duty", why: "The summary paragraph has no shared sunset here." },
        { t: "Both obligations indefinitely", why: "Subsection (c) ends on the date specified." },
      ],
    },
    {
      id: "m6.g1", tier: 5, concept: "anchor", p: "time-pilot", hl: [1, 2],
      ask: "The Act is enacted Monday. A complete notice arrives Thursday. Which is day one for each clock with no holidays?",
      opts: [
        { t: "Tuesday for the plan and Friday for confirmation", ok: true, why: "Each interval is measured after its own event.", at: [1, 2] },
        { t: "Monday for the plan and Thursday for confirmation", why: "These are the triggering days, not the first days after them." },
        { t: "Tuesday for both", why: "Confirmation begins after the notice arrives." },
        { t: "Friday for both", why: "The plan clock began after Monday’s enactment." },
      ],
    },
    {
      id: "m6.g2", tier: 5, concept: "units", p: "time-pilot", hl: [1, 2, 10],
      ask: "Which circumstance can make both other clocks skip a Friday that the plan clock counts?",
      opts: [
        { t: "Friday is a federal holiday within a qualifying chamber adjournment", ok: true, why: "Those circumstances separately exclude it from the business-day and continuous-session clocks.", at: [2, 10] },
        { t: "Friday is a holiday but both chambers remain in session", why: "Only the business-day exclusion follows from the facts." },
        { t: "Friday is an ordinary weekday that falls in a qualifying chamber adjournment", why: "Only the continuous-session exclusion follows." },
        { t: "Friday is a holiday but the plan has not yet been enacted", why: "The plan clock could not be counting that Friday." },
      ],
    },
    {
      id: "m6.g3", tier: 5, concept: "bounds", p: "time-pilot", hl: [3, 4],
      ask: "On October 1, 2029, what is the difference between the request window and the grant year clause?",
      opts: [
        { t: "The request window excludes that day; the grant clause reaches FY2030", ok: true, why: "Before closes the first authority and each later fiscal year keeps the second running.", at: [3, 4] },
        { t: "Both expire that day", why: "The grant clause continues each fiscal year." },
        { t: "Both include that day because it begins a new fiscal year", why: "The request window has an independent end boundary." },
        { t: "The request window includes it, while the grants end in FY2029", why: "This reverses both conditions." },
      ],
    },
    {
      id: "m6.g4", tier: 5, concept: "apply", p: "time-pilot", hl: [5, 6],
      ask: "Does the readiness certification change the applicability date for the amendments in subsection (e)?",
      opts: [
        { t: "No; certification activates only the alternative review process", ok: true, why: "Applicability of the amendments is stated separately.", at: [6] },
        { t: "Yes; the amendments apply only to post-certification applications", why: "The amendment has a stated filing-date test." },
        { t: "Yes; certification replaces the January and April dates", why: "The clauses concern distinct rules." },
        { t: "No; the amendments apply from enactment to every filing", why: "The practice text supplies two explicit dates." },
      ],
    },
    {
      id: "m6.g5", tier: 5, concept: "trigger", p: "time-transition", hl: [3, 4, 5],
      ask: "What if the transfer is certified before the reporting sunset?",
      opts: [
        { t: "Audit authority ends at certification; the report keeps its own sunset", ok: true, why: "The contingency and date apply to different provisions.", at: [3, 4] },
        { t: "Both duties end on certification, ahead of the reporting sunset", why: "Only audit authority names certification." },
        { t: "Both continue until the reporting sunset, regardless of any certification", why: "Certification can end audit authority earlier." },
        { t: "The fiscal-year summaries stop when audit authority ends", why: "The summaries have their own continuing schedule.", at: [5] },
      ],
    },
    {
      id: "m6.g6", tier: 5, concept: "cycles", p: "time-pilot", hl: [8, 9],
      ask: "The Director files the first annual report on time in 2028 and the next on March 1, 2030. The Inspector General reviews on January 1 of 2028, 2029, and 2032. Which duties were missed?",
      opts: [
        { t: "Both duties", ok: true, why: "The 2029 annual report is missing, and the review interval from 2029 to 2032 exceeds two years.", at: [8, 9] },
        { t: "Only the annual reporting duty", why: "The intervening annual report is missing, and the later three-year gap also misses the review standard." },
        { t: "Only the Inspector General’s review duty", why: "The later review gap is too long. Reporting in 2028 and 2030 does not satisfy the annual 2029 deadline." },
        { t: "Neither duty", why: "A later filing or review does not cure the omitted annual deadline or the interval beyond the maximum." },
      ],
    },
    {
      id: "m6.g7", tier: 4, concept: "anchor", p: "chips-nist-report", hl: [2, 3, 4],
      ask: "If a draft report is circulated five months after enactment and officially submitted seven months after enactment, what is late?",
      opts: [
        { t: "Submission to the specified committees", ok: true, why: "The deadline governs the act of submitting the report.", at: [2] },
        { t: "Drafting the report", why: "The displayed clock is for submission rather than drafting." },
        { t: "Only the assessment component", why: "The clock governs the report as a whole.", at: [3] },
        { t: "Nothing, because circulation is always submission", why: "The facts distinguish draft circulation from official submission." },
      ],
    },
    {
      id: "m6.g8", tier: 5, concept: "apply", p: "time-pilot", hl: [5, 11],
      ask: "A saved transfer and a pre-April application are both processed in April. Which event alone fails to make either covered by the new rule?",
      opts: [
        { t: "Processing in April", ok: true, why: "The savings rule uses agreement and the amendment uses application filing.", at: [5, 11] },
        { t: "Transfer agreement before enactment", why: "That fact is decisive for the saved transfer, not both matters." },
        { t: "Application filing before April", why: "That fact is decisive for the application, not both matters." },
        { t: "Certification of readiness", why: "It activates a separate process rather than controlling these two rules." },
      ],
    },
    {
      id: "m6.g9", tier: 4, concept: "units", p: "tid-notice", hl: [9],
      ask: "Can the platform treat the deadline as two business days because 48 hours is two ordinary days?",
      opts: [
        { t: "No; the provision counts hours after receiving the request", ok: true, why: "Nothing converts those hours to business days.", at: [9] },
        { t: "Yes; any time period of less than three days uses business days", why: "The text specifies hours without that proviso." },
        { t: "Yes, if receipt falls on a weekend", why: "The provision gives no weekend exception." },
        { t: "No; the 48 hours runs from enactment", why: "The anchor is receiving the valid request." },
      ],
    },
    {
      id: "m6.g10", tier: 5, concept: "trigger", p: "time-pilot", hl: [6, 7, 8, 9],
      ask: "Which reading keeps all three relevant timing devices distinct?",
      opts: [
        { t: "Certification starts review, the waiver sunsets, and reports keep recurring", ok: true, why: "Each clock has a different subject.", at: [6, 7, 8] },
        { t: "Certification starts the waiver sunset and also ends the recurring reporting", why: "The sunset supplies its own date." },
        { t: "The annual report starts review and renews the waiver for another term", why: "The text does not attach those effects to reporting." },
        { t: "The waiver sunset cancels both review and the two-year review interval", why: "The sunset is confined to waiver authority." },
      ],
    },
  ],
}
