import type { Module, Question } from '../types'
import { m0 } from './m0'
import { m1 } from './m1'
import { m2 } from './m2'
import { m3 } from './m3'
import { pa } from './pa'
import { pf } from './pf'
import { pg } from './pg'
import { ph } from './ph'
import { pi } from './pi'
import { pb } from './pb'
import { pc } from './pc'
import { pd } from './pd'
import { pe } from './pe'
import { pj } from './pj'
import { m4 } from './m4'
import { m5 } from './m5'
import { m6 } from './m6'
import { m7 } from './m7'
import { m8 } from './m8'
import { m9 } from './m9'
import { m10 } from './m10'
import { m11 } from './m11'
import { m12 } from './m12'
import { m13 } from './m13'
import { m14 } from './m14'
import { m15 } from './m15'
import { m16 } from './m16'
import { m17 } from './m17'
import { m18 } from './m18'

export { PASSAGES } from './passages'

export const BUILT: Module[] = [m0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, m14, m15, m16, m17, m18]
export const MODULES = BUILT
export const TRACK2: Module[] = [pa, pf, pb, pg, pc, ph, pd, pi, pe, pj]
// Every section that can be opened, across both tracks.
export const ALL: Module[] = [...BUILT, ...TRACK2]

export const QUESTIONS: Record<string, Question> = Object.fromEntries(
  ALL.flatMap((m) => m.questions.map((q) => [q.id, q])),
)

export const MODULE_OF: Record<string, Module> = Object.fromEntries(
  ALL.flatMap((m) => m.questions.map((q) => [q.id, m])),
)

export { OUTLINE } from './outline'
