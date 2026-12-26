"use client";
import { useState } from "react";
import Link from "next/link";
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useI18n } from "@/lib/i18n";
import { SHAPES, type Shape, GRID } from "@/lib/demo";
import stats from "@/data/edcs-stats.json";
import { IsoCourtyard, PlanView } from "../Iso";
import { Note, PageHead, Section } from "../ui";
import clsx from "clsx";

const S = stats.shapes as Record<Shape, { load: number[]; by_windows: number[]; by_height: number[] }>;

export default function Courtyards() {
  const { L, num } = useI18n(); const [shape, setShape] = useState<Shape>("L"); const [h, setH] = useState(1);
  const info: Record<Shape, { name: string; geo: string; arch: string }> = {
    L: { name: L("L-shaped courtyard", "الفناء بشكل L"), geo: L("Two wings meet at a right angle, leaving the courtyard open on two sides.", "جناحان يلتقيان بزاوية قائمة، فيبقى الفناء مفتوحًا من جهتين."), arch: L("The most open of the three: the courtyard is not enclosed by the building, so the plan can respond to different sun directions and views.", "الأكثر انفتاحًا بين الثلاثة: لا يحيط المبنى بالفناء، فيمكن للمسقط الاستجابة لاتجاهات شمس وإطلالات مختلفة.") },
    U: { name: L("U-shaped courtyard", "الفناء بشكل U"), geo: L("Three wings surround the courtyard on three sides; one side stays open.", "ثلاثة أجنحة تحيط بالفناء من ثلاث جهات وتبقى جهة واحدة مفتوحة."), arch: L("A partly enclosed courtyard: more shelter and shading than an L-shape, with a single opening that faces a chosen direction.", "فناء نصف مغلق: حماية وتظليل أكثر من الشكل L، بفتحة واحدة تواجه اتجاهًا يُختار.") },
    O: { name: L("O-shaped courtyard", "الفناء بشكل O"), geo: L("Four wings fully enclose a central courtyard.", "أربعة أجنحة تطوّق فناءً مركزيًا بالكامل."), arch: L("A fully enclosed, inward-facing courtyard, the classic introverted form. In the dataset it is also the hardest to predict.", "فناء مغلق بالكامل ومتجه للداخل، وهو الشكل الانطوائي الكلاسيكي. وهو أيضًا الأصعب في التنبؤ ضمن البيانات.") },
  };
  const i = info[shape]; const st = S[shape];
  const lineData = GRID.WINDOWS_RATIO.map((w, k) => ({ w: String(w), L: S.L.by_windows[k], U: S.U.by_windows[k], O: S.O.by_windows[k] }));
  return (
    <>
      <PageHead eyebrow={L("Courtyard Design Studio", "استوديو تصميم الأفنية")} title={L("Three ways to hold a courtyard", "ثلاث طرق لاحتضان الفناء")} lead={L("Switch between the three configurations studied in the research and compare their geometry and what the dataset records for each.", "بدّل بين التشكيلات الثلاث المدروسة وقارن هندستها وما تسجّله البيانات لكل منها.")} />
      <Section>
        <div role="tablist" className="mb-8 flex gap-2">
          {SHAPES.map((s) => <button key={s} role="tab" aria-selected={shape === s} onClick={() => setShape(s)} className={clsx("rounded-md border px-6 py-2.5 text-sm font-medium transition", shape === s ? "border-forest bg-forest text-ivory" : "border-charcoal/15 hover:bg-forest/5")}><span dir="ltr">{s}</span></button>)}
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-md border border-charcoal/10 bg-ivory-100 p-6">
            <div className="grid grid-cols-[1fr_140px] items-center gap-4">
              <IsoCourtyard shape={shape} height={[2, 3.5, 5][h]} className="h-72 w-full" />
              <div><PlanView shape={shape} className="w-full" /><p className="mt-2 text-center text-[11px] text-charcoal-400">{L("Plan view · courtyard dashed", "المسقط · الفناء بخط متقطع")}</p></div>
            </div>
            <label className="mt-4 block text-xs text-charcoal-500">{L("Building height in the dataset (illustrative scale)", "ارتفاع المبنى في البيانات (مقياس توضيحي)")}: <b className="num">{GRID.HIGHT[h]}</b>
              <input type="range" min={0} max={2} value={h} onChange={(e) => setH(+e.target.value)} className="mt-2 w-full accent-[#2E4A3B]" />
            </label>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold">{i.name}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-charcoal-500"><b className="text-charcoal">{L("Geometry. ", "الهندسة. ")}</b>{i.geo}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-charcoal-500"><b className="text-charcoal">{L("Architectural character. ", "الطابع المعماري. ")}</b>{i.arch}</p>
            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-charcoal/10 pt-5">
              <div><dt className="text-xs text-charcoal-400">{L("EDCS records", "سجلات EDCS")}</dt><dd className="font-display num mt-1 text-2xl">{num((stats.by_shape as Record<string, number>)[shape], 0)}</dd></div>
              <div><dt className="text-xs text-charcoal-400">{L("Load range (kWh/m²)", "نطاق الحمل (kWh/m²)")}</dt><dd className="font-display num mt-1 text-2xl">{num(st.load[0])}–{num(st.load[2])}</dd></div>
              <div><dt className="text-xs text-charcoal-400">{L("Mean load", "متوسط الحمل")}</dt><dd className="font-display num mt-1 text-2xl">{num(st.load[1])}</dd></div>
            </dl>
            <p className="mt-3 text-xs text-charcoal-400">{L("Computed directly from the EDCS records. These describe the simulated dataset, not real buildings.", "محسوبة مباشرة من سجلات EDCS. وهي تصف مجموعة المحاكاة وليس مباني حقيقية.")}</p>
            <Link href="/predict" className="btn btn-primary mt-6">{L("Open in Prediction Studio", "افتح في استوديو التنبؤ")}</Link>
          </div>
        </div>
      </Section>
      <Section eyebrow={L("Side by side", "جنبًا إلى جنب")} title={L("Mean simulated load by window ratio", "متوسط الحمل المحاكى حسب نسبة النوافذ")}>
        <div className="rounded-md border border-charcoal/10 bg-ivory-50 p-5">
          <div className="h-72" dir="ltr"><ResponsiveContainer><LineChart data={lineData} margin={{ left: 0, right: 16, top: 8 }}>
            <CartesianGrid stroke="#24272B14" vertical={false} /><XAxis dataKey="w" label={{ value: "WINDOWS_RATIO", position: "insideBottom", offset: -4, fontSize: 11 }} tick={{ fontSize: 12 }} /><YAxis domain={[45.5, 48.2]} tick={{ fontSize: 12 }} width={44} /><Tooltip formatter={(v: number) => v.toFixed(2)} /><Legend verticalAlign="top" />
            <Line dataKey="L" stroke="#2E4A3B" strokeWidth={2.5} dot /><Line dataKey="U" stroke="#6F7C4A" strokeWidth={2.5} dot /><Line dataKey="O" stroke="#B5683F" strokeWidth={2.5} dot />
          </LineChart></ResponsiveContainer></div>
          <p className="mt-3 text-xs text-charcoal-500">{L("Averages of TOTAL_LOAD over all EDCS records at each window ratio. In all three shapes the simulated load rises with window ratio; this is a description of the dataset, not a causal claim.", "متوسطات TOTAL_LOAD على كل سجلات EDCS عند كل نسبة نوافذ. في الأشكال الثلاثة يرتفع الحمل المحاكى مع نسبة النوافذ؛ وهذا وصف للبيانات وليس ادعاء سببيًا.")}</p>
        </div>
        <div className="mt-6"><Note>{L("Courtyard orientation is nearly flat in the averages (all within about 0.09 kWh/m²), which matches the near-zero correlation reported for ORIENTATION in the research.", "يكاد الاتجاه يكون ثابتًا في المتوسطات (كلها ضمن نحو 0.09 kWh/m²)، وهذا يتفق مع الارتباط شبه المعدوم المنشور لـ ORIENTATION في البحث.")}</Note></div>
      </Section>
    </>
  );
}
