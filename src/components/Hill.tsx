import { memo, type ReactNode } from 'react'
import { g, type P3 } from './iso'

// Capitol Hill as an isometric model. Not to scale. North is up and to the right.
// Windows light up with progress: dark until a unit is written, bright once it is next or passed.
export type Light = 'dark' | 'dim' | 'lit'
export type Lights = { capitol: Light; committees: Light; money: Light; agencies: Light }

const pts = (ps: P3[]) => ps.map((p) => g(...p).map((n) => n.toFixed(1)).join(',')).join(' ')
const SHARE: Record<Light, number> = { dark: 0.06, dim: 0.4, lit: 0.82 }

// Small seeded generator, so the same windows are lit on every render.
function rng(seed: number) {
  let t = seed * 7919 + 13
  return () => {
    t = (t + 0x6d2b79f5) | 0
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

const Poly = ({ p, fill, opacity }: { p: P3[]; fill: string; opacity?: number }) => (
  <polygon points={pts(p)} style={{ fill }} opacity={opacity} />
)
const shade = (c: string, pct: number) => `color-mix(in srgb, ${c} ${pct}%, #000)`

function Block({ x, y, w, d, h, c, light, seed }: { x: number; y: number; w: number; d: number; h: number; c: string; light: Light; seed: number }) {
  const r = rng(seed)
  // Each wall's windows become two paths: lit and dark.
  let on = ''
  let off = ''
  for (const side of [0, 1]) {
    const len = side ? d : w
    const cols = Math.floor(len / 15)
    const rows = Math.floor((h - 8) / 16)
    for (let j = 0; j < rows; j++)
      for (let k = 0; k < cols; k++) {
        const a = ((k + 0.28) * len) / cols
        const b = ((k + 0.72) * len) / cols
        const z = 8 + j * 16
        const q: P3[] = side
          ? [[x + w, y + d - a, z], [x + w, y + d - b, z], [x + w, y + d - b, z + 9], [x + w, y + d - a, z + 9]]
          : [[x + a, y + d, z], [x + b, y + d, z], [x + b, y + d, z + 9], [x + a, y + d, z + 9]]
        const path = `M${q.map((p) => g(...p).map((n) => n.toFixed(1)).join(' ')).join('L')}z`
        if (r() < SHARE[light]) on += path
        else off += path
      }
  }
  return (
    <g>
      <Poly p={[[x, y + d, 0], [x + w, y + d, 0], [x + w, y + d, h], [x, y + d, h]]} fill={shade(c, 78)} />
      <Poly p={[[x + w, y, 0], [x + w, y + d, 0], [x + w, y + d, h], [x + w, y, h]]} fill={shade(c, 56)} />
      <Poly p={[[x, y, h], [x + w, y, h], [x + w, y + d, h], [x, y + d, h]]} fill={c} />
      <Poly p={[[x + 7, y + 7, h], [x + w - 7, y + 7, h], [x + w - 7, y + d - 7, h], [x + 7, y + d - 7, h]]} fill={shade(c, 88)} />
      <path d={off} fill="#000" opacity="0.28" />
      <path d={on} fill="#FFD98A" />
    </g>
  )
}

function Drum({ z, r, h, light }: { z: number; r: number; h: number; light?: Light }) {
  const [a, b] = g(602, 396, z)
  const rx = r * 1.2247
  const ry = r * 0.707
  return (
    <g>
      <path d={`M${a - rx} ${b - h}V${b}A${rx} ${ry} 0 0 0 ${a + rx} ${b}V${b - h}z`} fill="url(#hill-drum)" />
      <ellipse cx={a} cy={b - h} rx={rx} ry={ry} fill="#F3EEF8" />
      {light &&
        Array.from({ length: 11 }, (_, k) => {
          const th = (Math.PI * (k + 0.5)) / 11
          const x = a - rx * Math.cos(th)
          const y = b + ry * Math.sin(th)
          return (
            <path
              key={k}
              d={`M${x} ${y - 5}V${y - h + 6}`}
              stroke={light === 'dark' ? '#9688AC' : '#FFD98A'}
              strokeWidth={1.2 + 2.6 * Math.sin(th)}
            />
          )
        })}
    </g>
  )
}

function Capitol({ light }: { light: Light }) {
  const [a, b] = g(602, 396, 134)
  return (
    <g>
      <Block x={560} y={286} w={84} d={74} h={62} c="#FFFFFF" light={light} seed={41} />
      <Block x={548} y={350} w={108} d={92} h={78} c="#FFFFFF" light={light} seed={42} />
      <Block x={560} y={432} w={84} d={74} h={62} c="#FFFFFF" light={light} seed={43} />
      <Drum z={78} r={40} h={16} />
      <Drum z={94} r={33} h={40} light={light} />
      <path d={`M${a - 40} ${b}C${a - 40} ${b - 66} ${a + 40} ${b - 66} ${a + 40} ${b}A40 23 0 0 1 ${a - 40} ${b}z`} fill="url(#hill-dome)" />
      {[-0.75, -0.35, 0.05, 0.45, 0.8].map((q) => (
        <path
          key={q}
          d={`M${a + q * 40} ${b + 23 * Math.sqrt(1 - q * q)}C${a + q * 40} ${b - 40} ${a + q * 14} ${b - 48} ${a} ${b - 50}`}
          fill="none"
          stroke="rgba(90,70,110,0.35)"
          strokeWidth="1.6"
        />
      ))}
      <path d={`M${a - 9} ${b - 48}v-18a9 5 0 0 1 18 0v18z`} fill="#F3EEF8" />
      <path d={`M${a - 5} ${b - 66}c0-9 10-9 10 0zM${a} ${b - 72}v-16`} fill="#FF70B4" stroke="#FF70B4" strokeWidth="3" />
    </g>
  )
}

function Tree({ x, y, s }: { x: number; y: number; s: number }) {
  const [a, b] = g(x, y)
  return (
    <g>
      <ellipse cx={a} cy={b} rx={9 * s} ry={4.5 * s} fill="#000" opacity="0.3" />
      <ellipse cx={a} cy={b - 11 * s} rx={9 * s} ry={12 * s} fill="#2C6B57" />
      <ellipse cx={a - 2.5 * s} cy={b - 14 * s} rx={5 * s} ry={7 * s} fill="#3E8A70" />
    </g>
  )
}

// The lawn's trees, split so the ones behind the Capitol are drawn first.
const TREES = (() => {
  const r = rng(4)
  const out: { x: number; y: number; s: number }[] = []
  while (out.length < 30) {
    const x = r() < 0.5 ? 395 + r() * 140 : 675 + r() * 160
    const y = 272 + r() * 246
    if (Math.abs(y - 395) < 24 && x < 560) continue
    out.push({ x, y, s: 0.8 + r() * 0.35 })
  }
  return out.sort((a, b) => a.x + a.y - b.x - b.y)
})()

const STARS = (() => {
  const r = rng(9)
  return Array.from({ length: 70 }, () => ({ x: r() * 1360, y: r() * 340, r: 0.8 + r() * 1.2, o: 0.25 + r() * 0.55 }))
})()

const along = (ps: [number, number][]) => 'M' + ps.map(([x, y]) => g(x, y).map((n) => n.toFixed(0)).join(' ')).join('L')
const ROUTES = [
  along([[458, 593], [349, 593], [349, 395], [349, 190], [458, 190]]),
  along([[545, 395], [349, 395], [349, 232], [130, 232], [130, 146]]),
]

export const Hill = memo(function Hill({ capitol, committees, money, agencies, children }: Lights & { children?: ReactNode }) {
  const behind = TREES.filter((t) => t.x + t.y < 998 && t.x < 640)
  const front = TREES.filter((t) => !behind.includes(t))
  return (
    <svg className="hill" viewBox="0 0 1360 1060" role="img" aria-label="A model of Capitol Hill at night, with a bill's path drawn from a House committee through the Capitol to the White House">
      <defs>
        <linearGradient id="hill-drum">
          <stop offset="0" stopColor="#D9D2E2" />
          <stop offset=".45" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#9688AC" />
        </linearGradient>
        <radialGradient id="hill-dome" cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".6" stopColor="#DCD3E8" />
          <stop offset="1" stopColor="#8D7FA5" />
        </radialGradient>
      </defs>
      {STARS.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FFFFFF" opacity={s.o} />
      ))}
      <g transform="translate(95 60) scale(.86)">
        <Poly p={[[0, 760, 0], [860, 760, 0], [860, 760, -26], [0, 760, -26]]} fill="#2A2036" />
        <Poly p={[[860, 0, 0], [860, 760, 0], [860, 760, -26], [860, 0, -26]]} fill="#1C1526" />
        <Poly p={[[0, 0, 0], [860, 0, 0], [860, 760, 0], [0, 760, 0]]} fill="#3A2E4A" />
        <Poly p={[[330, 0, 0], [368, 0, 0], [368, 760, 0], [330, 760, 0]]} fill="#4C3F5F" />
        <Poly p={[[0, 215, 0], [860, 215, 0], [860, 250, 0], [0, 250, 0]]} fill="#4C3F5F" />
        <Poly p={[[0, 540, 0], [860, 540, 0], [860, 575, 0], [0, 575, 0]]} fill="#4C3F5F" />
        <Poly p={[[388, 266, 0], [842, 266, 0], [842, 524, 0], [388, 524, 0]]} fill="#285447" />
        <Poly p={[[20, 330, 0], [312, 330, 0], [312, 460, 0], [20, 460, 0]]} fill="#285447" />
        <Poly p={[[20, 372, 0], [312, 372, 0], [312, 418, 0], [20, 418, 0]]} fill="#5FA7C7" opacity={0.55} />
        <Poly p={[[388, 382, 0.5], [470, 382, 0.5], [470, 408, 0.5], [388, 408, 0.5]]} fill="#6A5B80" />
        {ROUTES.map((d) => (
          <g key={d} fill="none" strokeLinejoin="round">
            <path d={d} stroke="#FF70B4" strokeWidth="12" opacity="0.25" />
            <path d={d} className="route" stroke="#FF9CCB" strokeWidth="5" strokeLinecap="round" />
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
          <Tree key={k} x={34 + k * 32} y={340} s={1} />
        ))}
        <Block x={70} y={70} w={120} d={70} h={50} c="#F3EEF8" light={agencies} seed={31} />
        <Block x={230} y={80} w={76} d={70} h={66} c="#8C7FA0" light={agencies} seed={33} />
        {[400, 540, 690].map((x, j) => (
          <Block key={x} x={x} y={70} w={112} d={96} h={74 - 6 * j} c="#E0217F" light={committees} seed={10 + j} />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
          <Tree key={k} x={34 + k * 32} y={452} s={1} />
        ))}
        {behind.map((t, i) => (
          <Tree key={i} {...t} />
        ))}
        <Capitol light={capitol} />
        {front.map((t, i) => (
          <Tree key={i} {...t} />
        ))}
        <Block x={120} y={620} w={130} d={92} h={60} c="#D2A44C" light={money} seed={35} />
        {[400, 545, 690].map((x, j) => (
          <Block key={x} x={x} y={612} w={116} d={100} h={76 - 4 * j} c="#E0217F" light={committees} seed={20 + j} />
        ))}
      </g>
      {children}
    </svg>
  )
})
