import { nextOf, statusOf, type Status } from '../progress'
import { useStore } from '../store'
import { OUTLINE } from '../content'
import { Hill, type Light } from './Hill'
import { pinAt, type PINS } from './iso'

const UNITS = OUTLINE[1].titles.flatMap((t) => t.items)

// Where each unit lives on the Hill: which building its line points to, and where its label
// sits in the 1360 by 1060 drawing. `from` is where the line leaves the label.
const PLACE: Record<string, { pin: keyof typeof PINS; x: number; y: number; from: [number, number] }> = {
  pa: { pin: 'capitol', x: 735, y: 150, from: [860, 190] },
  pb: { pin: 'committees', x: 1072, y: 316, from: [1110, 380] },
  pc: { pin: 'floor', x: 1082, y: 790, from: [1090, 826] },
  pd: { pin: 'money', x: 30, y: 470, from: [200, 520] },
  pe: { pin: 'agencies', x: 404, y: 214, from: [640, 250] },
}

const lightOf = (s: Status, next: boolean): Light => (s.kind === 'unwritten' ? 'dark' : next || s.kind === 'passed' ? 'lit' : 'dim')

export function Congress({ go }: { go: (h: string) => void }) {
  const s = useStore()
  const next = nextOf(UNITS, s)
  const units = UNITS.map((item) => {
    const status = statusOf(item, s.modules[item.id])
    return { item, letter: item.label.replace('Unit ', ''), status, next: item === next, light: lightOf(status, item === next) }
  })
  const by = (id: string) => units.find((u) => u.item.id === id)?.light ?? 'dark'
  const up = units.find((u) => u.next)
  const brightest = (a: Light, b: Light): Light => (a === 'lit' || b === 'lit' ? 'lit' : a === 'dim' || b === 'dim' ? 'dim' : 'dark')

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
        <Hill capitol={brightest(by('pa'), by('pc'))} committees={by('pb')} money={by('pd')} agencies={by('pe')}>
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
            <button type="button" className="btn hot big" onClick={() => go(`#${up.item.id}`)}>
              {up.status.steps ? 'Continue' : 'Start'} {up.item.label}: {up.item.title}
            </button>
          )}
          <p className="soft">This track is optional. The lights come on as you learn each unit.</p>
        </div>
      </div>
    </main>
  )
}
