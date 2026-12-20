import type { OutlineDivision } from '../types'

export const OUTLINE: OutlineDivision[] = [
  {
    title: 'DIVISION A—READING BILL TEXT',
    note: 'The core track. Recommended in order, but every section is open.',
    titles: [
      {
        title: 'TITLE I—ORIENTATION',
        items: [
          { id: 'm0', label: 'Sec. 0', title: 'Where bill text lives', built: true },
          { id: 'm1', label: 'Sec. 1', title: 'Anatomy of a bill', built: true },
          { id: 'm2', label: 'Sec. 2', title: 'Outline and citation', built: true },
        ],
      },
      {
        title: 'TITLE II—WHO MUST DO WHAT',
        items: [
          { id: 'm3', label: 'Sec. 3', title: 'Operative words: shall, may, must, should', built: true },
          { id: 'm4', label: 'Sec. 4', title: 'Actors, agencies, and how they relate', built: true },
          { id: 'm5', label: 'Sec. 5', title: 'Definitions', built: true },
          { id: 'm6', label: 'Sec. 6', title: 'Time', built: true },
          { id: 'm7', label: 'Sec. 7', title: 'Logic and grammar traps', built: true },
          { id: 'm8', label: 'Sec. 8', title: 'Which provision wins', built: true },
          { id: 'm9', label: 'Sec. 9', title: 'Cross-references and citations', built: true },
        ],
      },
      {
        title: 'TITLE III—AMENDING EXISTING LAW',
        items: [
          { id: 'm10', label: 'Sec. 10', title: 'Amendments I: cut-and-bite', built: true },
          { id: 'm11', label: 'Sec. 11', title: 'Amendments II: the boss level', built: true },
        ],
      },
      {
        title: 'TITLE IV—MONEY AND THE EXECUTIVE BRANCH',
        items: [
          { id: 'm12', label: 'Sec. 12', title: 'Money in authorizing bills', built: true },
          { id: 'm13', label: 'Sec. 13', title: 'Appropriations: its own dialect', built: true },
          { id: 'm14', label: 'Sec. 14', title: 'Provisions that direct the executive branch', built: true },
          { id: 'm15', label: 'Sec. 15', title: 'NDAA and defense dialect', built: true },
        ],
      },
      {
        title: 'TITLE V—BEYOND THE BILL TEXT',
        items: [
          { id: 'm16', label: 'Sec. 16', title: 'The documents around a bill', built: true },
          { id: 'm17', label: 'Sec. 17', title: 'Comparing versions', built: true },
          { id: 'm18', label: 'Sec. 18', title: 'Capstone gauntlets: longer real bills', built: true },
        ],
      },
    ],
  },
  {
    title: 'DIVISION B—PROCEDURE',
    note: 'Optional. How bills move, built from the CRS reading list. Skip it freely.',
    titles: [
      {
        title: 'TITLE I—PROCEDURE',
        items: [
          { id: 'pa', label: 'Unit A', title: 'Fundamentals', built: true },
          { id: 'pf', label: 'Unit B', title: 'Members and staff', built: true },
          { id: 'pb', label: 'Unit C', title: 'Referral and jurisdiction', built: true },
          { id: 'pg', label: 'Unit D', title: 'Hearings and markup', built: true },
          { id: 'pc', label: 'Unit E', title: 'The House floor', built: true },
          { id: 'ph', label: 'Unit F', title: 'The Senate floor and final agreement', built: true },
          { id: 'pd', label: 'Unit G', title: 'The budget process', built: true },
          { id: 'pi', label: 'Unit H', title: 'Appropriations and continuing resolutions', built: true },
          { id: 'pe', label: 'Unit I', title: 'Oversight and investigations', built: true },
          { id: 'pj', label: 'Unit J', title: 'Rulemaking and the Congressional Review Act', built: true },
        ],
      },
    ],
  },
]
