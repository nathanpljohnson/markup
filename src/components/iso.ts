// The isometric projection the Hill is drawn in: x runs east, y south, z up.
export type P3 = [number, number, number]
export const g = (x: number, y: number, z = 0) => [700 + (x - y) * 0.866, 250 + (x + y) * 0.5 - z]

// Where each unit's label line lands, in the 1360 by 1060 drawing.
export const PINS = {
  agencies: [130, 105, 50],
  committees: [746, 118, 72],
  floor: [620, 486, 62],
  capitol: [602, 396, 226],
  money: [150, 666, 60],
} satisfies Record<string, P3>
export const pinAt = (k: keyof typeof PINS) => {
  const [x, y] = g(...(PINS[k] as P3))
  return { x: 95 + x * 0.86, y: 60 + y * 0.86 }
}
