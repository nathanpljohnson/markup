import { Fragment, useEffect } from 'react'
import { inline, MARKS } from '../marks'
import type { Mark } from '../types'
import { ProgressBackup } from './ProgressBackup'

const SECTIONS: { id: string; title: string; rows: [string, string][] }[] = [
  {
    id: 'levels',
    title: 'Outline levels',
    rows: [
      ['Division / Title / Subtitle / Part', 'Groupings above the section. Sections number through the whole Act.'],
      ['Sec. 101', 'Section'],
      ['(a)', 'Subsection'],
      ['(1)', 'Paragraph'],
      ['(A)', 'Subparagraph'],
      ['(i)', 'Clause'],
      ['(I)', 'Subclause'],
      ['(aa)', 'Item'],
      ['Short references', '"paragraph (2)" = within the same subsection; "subsection (b)" = within the same section.'],
      ['Connectors', '"and" / "or" sits on the second-to-last item and governs that whole list.'],
      ['Flush text', 'An unnumbered line back at an outer margin applies to every item at that level.'],
    ],
  },
  {
    id: 'measures',
    title: 'Measures',
    rows: [
      ['H.R. / S.', 'Bill. Becomes law if passed by both chambers and signed.'],
      ['H.J.Res. / S.J.Res.', 'Joint resolution. Same legal force as a bill (CRs, CRA disapprovals). Constitutional amendments skip the President.'],
      ['H.Con.Res. / S.Con.Res.', 'Concurrent resolution. Both chambers, never law: budget resolution, adjournment.'],
      ['H.Res. / S.Res.', 'Simple resolution. One chamber only: special rules, chamber rules.'],
    ],
  },
  {
    id: 'versions',
    title: 'Versions (GovInfo codes)',
    rows: [
      ['IH / IS', 'Introduced. Headed "A BILL".'],
      ['RH / RS', 'Reported by committee, often with amendments.'],
      ['EH / ES', 'Engrossed: passed the first chamber. Headed "AN ACT".'],
      ['RFS / RFH', 'Referred in the other chamber.'],
      ['ENR', 'Enrolled: final text sent to the President. Not yet law.'],
      ['File names', '{BILLS-119s146is} = 119th Congress, S. 146, introduced in Senate.'],
    ],
  },
  {
    id: 'where',
    title: 'Where law lives',
    rows: [
      ['Public Law 119–12', '12th law enacted by the 119th Congress.'],
      ['139 Stat. 55', 'Statutes at Large, volume 139, page 55. Frozen at enactment.'],
      ['47 U.S.C. 223', 'U.S. Code: current law by subject, updated as laws change.'],
      ['47 U.S.C. 223a note', 'Freestanding provision filed in the notes. Can still be binding law.'],
      ['Positive-law title', 'The Code is the law (e.g., titles 5, 10, 18, 31, 44, 51). Bills amend "section X of title 18, United States Code".'],
      ['Non-positive-law title', 'The Act is the law; the Code is prima facie evidence (e.g., titles 15, 42, 47, 50). Bills amend "section X of the [Act] (15 U.S.C. …)".'],
    ],
  },
  {
    id: 'words',
    title: 'Words in the header and front matter',
    rows: [
      ['Sponsor', 'The name before "(for himself / herself …)".'],
      ['Original cosponsors', 'Names inside the parentheses on the introduced print.'],
      ['"and in addition to"', 'House additional referral; the first committee named is primary.'],
      ['Enacting clause', '"Be it enacted by the Senate and House…". Required. Striking it kills the bill.'],
      ['Findings / Sense of Congress', 'Nonbinding. Look for "should".'],
      ['Authorization of appropriations', 'Permits funding; provides no money.'],
      ['Severability', 'If one provision falls, the rest stands.'],
    ],
  },
]

// The seven levels that get drawn as a ladder instead of table rows.
const LADDER = ['Sec. 101', '(a)', '(1)', '(A)', '(i)', '(I)', '(aa)']

function jump(id: string) {
  // The app routes on the hash, so in-page links scroll without touching it.
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const el = document.getElementById(id)
  el?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
  el?.focus({ preventScroll: true })
}

export function Reference({ showProgress }: { showProgress?: boolean }) {
  useEffect(() => { if (showProgress) jump('progress') }, [showProgress])
  const toc = [{ id: 'key', title: 'Annotation key' }, ...SECTIONS, { id: 'progress', title: 'Progress backup' }]
  return (
    <main className="reference fill">
      <nav className="ref-toc" aria-label="On this page">
        {toc.map((s) => (
          <button key={s.id} type="button" onClick={() => jump(s.id)}>
            {s.title}
          </button>
        ))}
      </nav>
      <div className="ref-main">
        <h1>Quick reference</h1>
        <h2 id="key" tabIndex={-1}>
          Annotation key
        </h2>
        <p>Lessons mark everything. Drills fade the marks. Gauntlets and review show plain text.</p>
        <dl className="ref-rows">
          {(Object.keys(MARKS) as Mark[]).map((m) => (
            <div key={m}>
              <dt>
                <span className={`mk mk-${m}`}>{MARKS[m].name}</span>
              </dt>
              <dd>{MARKS[m].tip}</dd>
            </div>
          ))}
        </dl>
        {SECTIONS.map((s) => {
          const steps = s.rows.filter(([k]) => LADDER.includes(k))
          return (
            <Fragment key={s.id}>
              <h2 id={s.id} tabIndex={-1}>
                {s.title}
              </h2>
              {steps.length > 0 && (
                <ol className="ladder">
                  {steps.map(([k, v], i) => (
                    <li key={k} style={{ '--i': i } as React.CSSProperties}>
                      <b>{k}</b>
                      <span>{v}</span>
                    </li>
                  ))}
                </ol>
              )}
              <dl className="ref-rows">
                {s.rows
                  .filter(([k]) => !LADDER.includes(k))
                  .map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{inline(v)}</dd>
                    </div>
                  ))}
              </dl>
            </Fragment>
          )
        })}
        <ProgressBackup />
      </div>
    </main>
  )
}
