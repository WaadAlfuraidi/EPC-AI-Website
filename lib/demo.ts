import { T1, T2 } from "./site";
export type Shape = "L" | "U" | "O";
export const SHAPES: Shape[] = ["L", "U", "O"];
export const GRID = {
  WIDTH: [30, 40, 50, 60], LENGTH: [30, 40, 50, 60], HIGHT: [8, 12, 16],
  ORIENTATION: [0, 45, 90, 135, 180, 225, 270, 315], WINDOWS_RATIO: [0.1, 0.2, 0.3, 0.4],
};
export type Design = { shape: Shape; width: number; length: number; height: number; orientation: number; windows: number };
export const DEFAULT_DESIGN: Design = { shape: "L", width: 40, length: 40, height: 12, orientation: 0, windows: 0.2 };
export type Category = "Low" | "Medium" | "High";
export const categoryOf = (v: number): Category => (v < T1 ? "Low" : v < T2 ? "Medium" : "High");

type Lookup = { shapes: Record<Shape, { records: number; cells: Record<string, number[]>; geometry: Record<string, number[]> }> };
let cache: Promise<Lookup> | null = null;
export const loadLookup = () => (cache ??= import("../data/edcs-lookup.json").then((m) => m.default as unknown as Lookup));

export type DemoResult = {
  design: Design; formFactor: number; svRatio: number;
  value: number; min: number; max: number; records: number; category: Category;
  byWindows: { windows: number; value: number }[];
};
/** Deterministic DEMO value: the mean TOTAL_LOAD of the simulated EDCS record(s) with exactly these inputs.
 *  It is a dataset lookup, NOT the output of a trained model. */
export function demoFor(lk: Lookup, d: Design): DemoResult | null {
  const s = lk.shapes[d.shape];
  const cell = s.cells[`${d.width}|${d.length}|${d.height}|${d.orientation}|${d.windows}`];
  const geo = s.geometry[`${d.width}|${d.length}|${d.height}`];
  if (!cell || !geo) return null;
  const byWindows = GRID.WINDOWS_RATIO.map((w) => ({ windows: w, value: s.cells[`${d.width}|${d.length}|${d.height}|${d.orientation}|${w}`]?.[0] ?? NaN }));
  return { design: d, formFactor: geo[0], svRatio: geo[1], value: cell[0], min: cell[1], max: cell[2], records: cell[3], category: categoryOf(cell[0]), byWindows };
}
export function geometryOf(lk: Lookup, d: Design) {
  const g = lk.shapes[d.shape].geometry[`${d.width}|${d.length}|${d.height}`];
  return g ? { formFactor: g[0], svRatio: g[1] } : null;
}
