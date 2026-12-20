import { activeOf, nextOf, statusOf, type Status } from '../progress'
import { useStore } from '../store'
import { OUTLINE } from '../content/outline'
import { Hill, type Light } from './Hill'
import { pinAt, type PINS } from './iso'

const UNITS = OUTLINE[1].titles.flatMap((t) => t.items)

// Where each unit lives on the Hill: which building its line points to, and where its label
// sits in the 1360 by 1060 drawing. `from` is where the line leaves the label.
const PLACE: Record<string, { pin: keyof typeof PINS; x: number; y: number; from: [number, number] }> = {
  pa: { pin: 'capitol', x: 735, y: 120, from: [860, 160] },
  pf: { pin: 'committees', x: 1072, y: 200, from: [1110, 240] },
  pb: { pin: 'committees', x: 1072, y: 316, from: [1110, 380] },
  pg: { pin: 'committees', x: 1072, y: 432, from: [1110, 470] },
  pc: { pin: 'floor', x: 1082, y: 760, from: [1090, 796] },
  ph: { pin: 'floor', x: 1082, y: 876, from: [1090, 912] },
  pd: { pin: 'money', x: 30, y: 470, from: [200, 520] },
  pi: { pin: 'money', x: 30, y: 586, from: [200, 620] },
  pe: { pin: 'agencies', x: 404, y: 214, from: [640, 250] },
  pj: { pin: 'agencies', x: 404, y: 330, from: [640, 360] },
}

const lightOf = (s: Status, next: boolean): Light => (s.kind === 'unwritten' ? 'dark' : next || s.kind === 'passed' ? 'lit' : 'dim')

export function Congress({ go }: { go: (h: string) => void }) {
  const s = useStore()
  const unfinished = activeOf(UNITS, s)
  const next = unfinished ?? nextOf(UNITS, s)
  const units = UNITS.map((item) => {
    const status = statusOf(item, s.modules[item.id])
    return { item, letter: item.label.replace('Unit ', ''), status, next: item === next, light: lightOf(status, item === next) }
  })
  const by = (id: string) => units.find((u) => u.item.id === id)?.light ?? 'dark'
  const up = units.find((u) => u.next)
  const brightest = (...ids: string[]): Light => {
    const l = ids.map(by)
    return l.includes('lit') ? 'lit' : l.includes('dim') ? 'dim' : 'dark'
  }

  const label = (u: (typeof units)[number]) => {
    const inner = (
      <>
        <b className="letter">{u.letter}</b>
        <span>
          <b>{u.item.title}</b>
          <span>{u.status.text}</span>
        </span>
      </>
    )
    const cls = `unit ${u.next ? 'is-next' : ''} ${u.item.built ? '' : 'is-off'}`
    return u.item.built ? (
      <a className={cls} href={`#${u.item.id}`}>
        {inner}
      </a>
    ) : (
      <span className={cls}>{inner}</span>
    )
  }

  return (
    <main className="congress fill">
      <div className="scene">
        <Hill
          capitol={brightest('pa', 'pc', 'ph')}
          committees={brightest('pf', 'pb', 'pg')}
          money={brightest('pd', 'pi')}
          agencies={brightest('pe', 'pj')}
        >
          {units.map((u) => {
            const at = PLACE[u.item.id]
            const p = pinAt(at.pin)
            return (
              <g key={u.item.id} className={`pin ${u.next ? 'is-next' : ''}`}>
                <path d={`M${p.x} ${p.y}L${at.from[0]} ${at.from[1]}`} />
                <circle cx={p.x} cy={p.y} r="6" />
              </g>
            )
          })}
        </Hill>
        <ul className="units">
          {units.map((u) => (
            <li key={u.item.id} style={{ '--x': PLACE[u.item.id].x / 1360, '--y': PLACE[u.item.id].y / 1060 } as React.CSSProperties}>
              {label(u)}
            </li>
          ))}
        </ul>
        <div className="scene-head">
          <h1>
            Follow{' '}
            <br />
            the bill
          </h1>
        </div>
        <div className="scene-foot">
          <p>It leaves a House committee, crosses the Capitol, and ends at the White House. A model, not to scale.</p>
          {up && (
            <button type="button" className="btn hot big" onClick={() => go(`#${up.item.id}${unfinished ? '/resume' : ''}`)}>
              {unfinished ? 'Resume' : up.status.steps ? 'Continue' : 'Start'} {up.item.label}: {up.item.title}
            </button>
          )}
          <p className="soft">This track is optional. The lights come on as you learn each unit.</p>
        </div>
      </div>
    </main>
  )
}
