// Original isometric illustrations of the three courtyard configurations (drawn in SVG, no external images).
import type { Shape } from "@/lib/demo";

type Box = { x: number; y: number; w: number; d: number };
// footprints on a 10x10 grid; the courtyard is the empty cell(s)
const BOXES: Record<Shape, Box[]> = {
  L: [{ x: 0, y: 0, w: 4, d: 10 }, { x: 4, y: 6, w: 6, d: 4 }],
  U: [{ x: 0, y: 0, w: 3.5, d: 10 }, { x: 6.5, y: 0, w: 3.5, d: 10 }, { x: 3.5, y: 6.5, w: 3, d: 3.5 }],
  O: [{ x: 0, y: 0, w: 10, d: 3.2 }, { x: 0, y: 6.8, w: 10, d: 3.2 }, { x: 0, y: 3.2, w: 3.2, d: 3.6 }, { x: 6.8, y: 3.2, w: 3.2, d: 3.6 }],
};
const P = (x: number, y: number, z: number, u: number) => [(x - y) * u * 0.866, (x + y) * u * 0.5 - z * u] as const;
const pts = (a: readonly (readonly [number, number])[]) => a.map((p) => p.join(",")).join(" ");

export function IsoCourtyard({ shape, height = 3, className, tone = "forest", label }: { shape: Shape; height?: number; className?: string; tone?: "forest" | "olive" | "light"; label?: string }) {
  const u = 14;
  const fills = tone === "light" ? { top: "#F7F3EA", left: "#D9D2BF", right: "#C4BCA6" } : tone === "olive" ? { top: "#8E9A66", left: "#6F7C4A", right: "#586339" } : { top: "#4A7560", left: "#2E4A3B", right: "#22372C" };
  const boxes = [...BOXES[shape]].sort((a, b) => a.x + a.y - (b.x + b.y));
  const all = boxes.flatMap((b) => [P(b.x, b.y, height, u), P(b.x + b.w, b.y, height, u), P(b.x, b.y + b.d, height, u), P(b.x + b.w, b.y + b.d, 0, u), P(b.x, b.y + b.d, 0, u)]);
  const minX = Math.min(...all.map((p) => p[0])) - 8, maxX = Math.max(...all.map((p) => p[0])) + 8;
  const minY = Math.min(...all.map((p) => p[1])) - 8, maxY = Math.max(...all.map((p) => p[1])) + 8;
  // ground plate
  const g = [P(-1, -1, 0, u), P(11, -1, 0, u), P(11, 11, 0, u), P(-1, 11, 0, u)];
  return (
    <svg viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`} className={className} role="img" aria-label={label ?? `${shape}-shaped courtyard building`}>
      <polygon points={pts(g)} fill={tone === "light" ? "#EEE8DA" : "#E4DDC9"} />
      {boxes.map((b, i) => {
        const top = [P(b.x, b.y, height, u), P(b.x + b.w, b.y, height, u), P(b.x + b.w, b.y + b.d, height, u), P(b.x, b.y + b.d, height, u)];
        const left = [P(b.x, b.y + b.d, height, u), P(b.x + b.w, b.y + b.d, height, u), P(b.x + b.w, b.y + b.d, 0, u), P(b.x, b.y + b.d, 0, u)];
        const right = [P(b.x + b.w, b.y, height, u), P(b.x + b.w, b.y + b.d, height, u), P(b.x + b.w, b.y + b.d, 0, u), P(b.x + b.w, b.y, 0, u)];
        return (
          <g key={i}>
            <polygon points={pts(left)} fill={fills.left} /><polygon points={pts(right)} fill={fills.right} /><polygon points={pts(top)} fill={fills.top} stroke="#F7F3EA" strokeOpacity={0.35} strokeWidth={0.6} />
          </g>
        );
      })}
    </svg>
  );
}

/** Flat plan view with the courtyard dashed, for the explorer. */
export function PlanView({ shape, className }: { shape: Shape; className?: string }) {
  const cy: Record<Shape, Box> = { L: { x: 0, y: 0, w: 0, d: 0 }, U: { x: 3.5, y: 0, w: 3, d: 6.5 }, O: { x: 3.2, y: 3.2, w: 3.6, d: 3.6 } };
  const Lc = { x: 4, y: 0, w: 6, d: 6 };
  const c = shape === "L" ? Lc : cy[shape];
  return (
    <svg viewBox="-1 -1 12 12" className={className} role="img" aria-label={`${shape} plan`}>
      {BOXES[shape].map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={b.d} fill="#2E4A3B" />)}
      <rect x={c.x} y={c.y} width={c.w} height={c.d} fill="#F7F3EA" stroke="#6F7C4A" strokeDasharray="0.4 0.3" strokeWidth={0.12} />
      <rect x={0} y={0} width={10} height={10} fill="none" stroke="#24272B" strokeOpacity={0.25} strokeWidth={0.08} />
    </svg>
  );
}
