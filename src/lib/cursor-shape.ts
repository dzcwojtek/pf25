/** The pointer is one outline with four corners. It morphs from a triangle to a pill, and its tip stays at 0,0. */
type Corner = { x: number; y: number; r: number };
/** p: 0 is the triangle, 1 is the pill. ox and oy move the pill to the other side of the tip near the screen edges. */
export type Shape = { p: number; w: number; ox: number; oy: number };

export const PILL_HEIGHT = 34;
const ROUND = 17;
const SHARP = 4;

// Tip, right, middle of the long side, bottom
const TRIANGLE: Corner[] = [
  { x: 0, y: 0, r: 1.2 },
  { x: 17, y: 7, r: 2.4 },
  { x: 12, y: 12, r: 0 },
  { x: 7, y: 17, r: 2.4 },
];

function pill({ w, ox, oy }: Shape): Corner[] {
  const box = [[0, 0], [w, 0], [w, PILL_HEIGHT], [0, PILL_HEIGHT]].map(([x, y]) => ({ x: x + ox, y: y + oy }));
  // The corner that sits on the pointer is the sharp one
  const nearest = box.reduce((best, c, i) => (Math.hypot(c.x, c.y) < Math.hypot(box[best].x, box[best].y) ? i : best), 0);
  return box.map((c, i) => ({ ...c, r: i === nearest ? SHARP : ROUND }));
}

/** SVG path of the outline */
export function outline(shape: Shape) {
  const mix = (a: number, b: number) => a + (b - a) * shape.p;
  const to = pill(shape);
  const c = TRIANGLE.map((a, i) => ({ x: mix(a.x, to[i].x), y: mix(a.y, to[i].y), r: Math.max(0, mix(a.r, to[i].r)) }));
  const parts = c.map((at, i) => {
    const prev = c[(i + 3) % 4];
    const next = c[(i + 1) % 4];
    const [ax, ay, bx, by] = [prev.x - at.x, prev.y - at.y, next.x - at.x, next.y - at.y];
    const a = Math.hypot(ax, ay) || 1;
    const b = Math.hypot(bx, by) || 1;
    const half = Math.acos(Math.max(-1, Math.min(1, (ax * bx + ay * by) / (a * b)))) / 2;
    // How far from the corner the curve starts, never past the middle of a side
    const cut = Math.min(at.r / Math.tan(half), a / 2, b / 2);
    const n = (v: number) => v.toFixed(2);
    const r = n(cut * Math.tan(half));
    return `${n(at.x + (ax / a) * cut)} ${n(at.y + (ay / a) * cut)}A${r} ${r} 0 0 1 ${n(at.x + (bx / b) * cut)} ${n(at.y + (by / b) * cut)}`;
  });
  return `M${parts.join("L")}Z`;
}
