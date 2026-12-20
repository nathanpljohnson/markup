import type { ReactNode } from 'react'
import type { Status } from '../progress'
import type { OutlineItem } from '../types'

export type Stone = { item: OutlineItem; n: number; status: Status; next: boolean }

// Short names cut into the stone. The full title is in each link's label and in the list.
const SHORT: Record<string, string> = {
  m3: 'Operative words',
  m4: 'Actors, agencies',
  m5: 'Definitions',
  m6: 'Time',
  m7: 'Logic traps',
  m8: 'Which provision wins',
  m9: 'Cross-references',
  m10: 'Amendments I',
  m11: 'Amendments II',
  m12: 'Money in bills',
  m13: 'Appropriations',
  m14: 'Directing agencies',
  m15: 'Defense dialect',
  m16: 'Around a bill',
  m17: 'Versions',
  m18: 'Capstone',
}
const CX = 470
const short = (s: Stone) => SHORT[s.item.id] ?? s.item.title

function Part({ s, children }: { s: Stone; children: ReactNode }) {
  const cls = `stone k-${s.next ? 'next' : s.status.kind} steps-${s.status.steps}`
  if (!s.item.built) return <g className={cls}>{children}</g>
  return (
    <a href={`#${s.item.id}`} className={cls} aria-label={`Section ${s.n}, ${s.item.title}. ${s.next ? 'Next. ' : ''}${s.status.text}`}>
      {children}
    </a>
  )
}

// A dome panel between two ribs, as fractions of the radius.
function gore(a: number, b: number) {
  const [R, H, y] = [285, 300, 562]
  const up = a ? `A${Math.abs(a) * R} ${H} 0 0 ${a < 0 ? 1 : 0} ${CX} ${y - H}` : `L${CX} ${y - H}`
  const down = b ? `A${Math.abs(b) * R} ${H} 0 0 ${b < 0 ? 0 : 1} ${CX + b * R} ${y}` : `L${CX} ${y}`
  return `M${CX + a * R} ${y}${up}${down}z`
}

// The course as the Capitol dome, bottom to top: Sections 0–2 are the steps, 3–9 the columns,
// 10–11 the entablature, 12–15 the dome, 16–18 the lantern and statue.
export function Dome({ stones }: { stones: Stone[] }) {
  const at = (n: number) => stones[n]
  return (
    <svg className="dome" viewBox="0 0 980 1110" role="group" aria-label="The course, drawn as the Capitol dome">
      <defs>
        <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="10" height="10" className="h0" />
          <rect width="4.5" height="10" className="h1" />
        </pattern>
        {[1, 2, 3].map((n) => (
          <linearGradient key={n} id={`fill${n}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset={n / 4} className="f1" />
            <stop offset={n / 4} className="f0" />
          </linearGradient>
        ))}
      </defs>
      <g className="plan" aria-hidden="true">
        {[150, 235, 320, 405].map((r) => (
          <circle key={r} cx={CX} cy="560" r={r} />
        ))}
        <path d={`M${CX - 310} 20V1100M${CX} 20V1100M${CX + 310} 20V1100`} className="dash" />
        <path d="M20 250H940M20 560H940M20 640H940M20 890H940" />
      </g>

      {[
        { w: 880, y: 1032 },
        { w: 800, y: 972 },
        { w: 720, y: 912 },
      ].map(({ w, y }, n) => (
        <Part key={n} s={at(n)}>
          <rect x={CX - w / 2} y={y} width={w} height="54" rx="3" />
          <text x={CX - w / 2 + 34} y={y + 38} className="num">
            {n}
          </text>
          <text x={CX - w / 2 + 64} y={y + 35} className="name start">
            {at(n).item.title}
          </text>
          <text x={CX + w / 2 - 24} y={y + 34} className="small end">
            {at(n).status.short}
          </text>
        </Part>
      ))}

      {[0, 1, 2, 3, 4, 5, 6].map((j) => {
        const s = at(3 + j)
        const x = CX + (j - 3) * 96
        return (
          <Part key={j} s={s}>
            <path d={`M${x - 38} 648h76v10l-8 10h-60l-8-10zM${x - 27} 668h54l4 206h-62zM${x - 38} 874h76v22h-76z`} />
            <path d={`M${x - 16} 688V850M${x + 16} 688V850`} className="flute" />
            <text x={x} y="862" className="num s">
              {s.n}
            </text>
            <text transform={`translate(${x + 5} 832) rotate(-90)`} className="name up start">
              {short(s)}
            </text>
          </Part>
        )
      })}

      {[0, 1].map((k) => {
        const s = at(10 + k)
        const x = CX - 350 + k * 352
        return (
          <Part key={k} s={s}>
            <path d={`M${x} 572h348v14h-348zM${x + 10} 586h328v54h-328z`} />
            <text x={x + 40} y="624" className="num">
              {s.n}
            </text>
            <text x={x + 74} y="622" className="name start">
              {short(s)}
            </text>
          </Part>
        )
      })}

      {[0, 1, 2, 3].map((k) => {
        const s = at(12 + k)
        return (
          <Part key={k} s={s}>
            <path d={gore(-1 + k / 2, -0.5 + k / 2)} />
            <text x={CX + [-200, -68, 68, 200][k]} y="490" className="num l">
              {s.n}
            </text>
          </Part>
        )
      })}

      <Part s={at(16)}>
        <path d={`M${CX - 62} 250h124v12h-124zM${CX - 50} 186h100v64h-100z`} />
        <path d={`M${CX - 25} 188v60M${CX + 25} 188v60`} className="flute" />
        <text x={CX} y="229" className="num s">
          16
        </text>
      </Part>
      <Part s={at(17)}>
        <path d={`M${CX - 58} 178h116v8h-116zM${CX - 42} 178c0-34 20-50 42-50s42 16 42 50z`} />
        <text x={CX} y="169" className="num xs">
          17
        </text>
      </Part>
      <Part s={at(18)}>
        <path d={`M${CX - 14} 128l4-34-12-18 12-24 4-4a7 8 0 1 1 12 0l4 4 12 24-12 18 4 34z`} />
      </Part>

      <g className="call" aria-hidden="true">
        <path d={`M628 76H${CX + 26}V82`} />
        <circle cx={CX + 26} cy="82" r="4" />
        <text x="640" y="82" className="head">
          Beyond the bill text
        </text>
        <text x="640" y="106">
          {[16, 17].map((n) => `${n} ${short(at(n))}`).join(', ')},
        </text>
        <text x="640" y="129">
          18 {short(at(18))}
        </text>
        <path d="M764 294H660V352" />
        <circle cx="660" cy="352" r="4" />
        <text x="776" y="300" className="head">
          Money
        </text>
        {[12, 13, 14, 15].map((n, i) => (
          <text key={n} x="776" y={324 + i * 23}>
            {n} {short(at(n))}
          </text>
        ))}
      </g>
    </svg>
  )
}
