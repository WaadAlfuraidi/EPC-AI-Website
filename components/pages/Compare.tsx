"use client";
import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Plus, Trash2, Trophy } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { DEFAULT_DESIGN, demoFor, type Design } from "@/lib/demo";
import { T1, T2, UNIT } from "@/lib/site";
import { useLookup } from "@/lib/useLookup";
import { DesignForm } from "../DesignForm";
import { CatBadge, DemoBadge, Note, PageHead, catColor } from "../ui";

const START: Design[] = [
  { ...DEFAULT_DESIGN, shape: "L", windows: 0.1 },
  { ...DEFAULT_DESIGN, shape: "U", windows: 0.3 },
  { ...DEFAULT_DESIGN, shape: "O", windows: 0.4 },
];
export default function Compare() {
  const { L, num } = useI18n(); const { lk } = useLookup();
  const [sc, setSc] = useState<Design[]>(START.slice(0, 2));
  const names = ["A", "B", "C"];
  const res = useMemo(() => (lk ? sc.map((d) => demoFor(lk, d)) : []), [lk, sc]);
  const ok = res.length === sc.length && res.every(Boolean);
  const best = ok ? res.reduce((m, r, i) => (r!.value < res[m]!.value ? i : m), 0) : -1;
  const data = ok ? res.map((r, i) => ({ n: names[i], v: r!.value, cat: r!.category })) : [];
  const rows: [string, (d: Design, i: number) => string][] = [
    [L("Courtyard", "الفناء"), (d) => d.shape], ["WIDTH", (d) => String(d.width)], ["LENGTH", (d) => String(d.length)], ["HIGHT", (d) => String(d.height)],
    ["ORIENTATION", (d) => `${d.orientation}°`], ["WINDOWS_RATIO", (d) => d.windows.toFixed(1)],
  ];
  return (
    <>
      <PageHead eyebrow={L("Design Comparison Studio · Demo", "استوديو مقارنة التصاميم · عرض توضيحي")} title={L("Put design options side by side", "ضع خيارات التصميم جنبًا إلى جنب")} lead={L("Compare up to three scenarios. Edit any of them, add one, or remove one.", "قارن حتى ثلاثة سيناريوهات. عدّل أيًا منها أو أضف سيناريو أو احذفه.")} />
      <div className="container-x pt-10">
        <Note tone="demo" title={L("Simulated reference values, not proof of savings", "قيم محاكاة مرجعية وليست دليلًا على وفورات")}>{L("Each scenario shows the mean simulated EDCS TOTAL_LOAD for exactly its inputs (Kuala Lumpur simulation). Differences between scenarios describe the dataset only; they do not demonstrate real energy savings in a real building.", "يعرض كل سيناريو متوسط TOTAL_LOAD المحاكى في EDCS لمدخلاته تمامًا (محاكاة كوالالمبور). والفروق بين السيناريوهات تصف البيانات فقط ولا تثبت وفورات طاقة حقيقية في مبنى حقيقي.")}</Note>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {sc.map((d, i) => (
            <div key={i} className={`rounded-md border bg-ivory-50 p-5 ${best === i && sc.length > 1 ? "border-forest ring-1 ring-forest" : "border-charcoal/10"}`}>
              <div className="mb-4 flex items-center justify-between"><h2 className="font-display text-xl font-semibold">{L("Scenario", "السيناريو")} {names[i]}</h2>
                {sc.length > 1 && <button onClick={() => setSc(sc.filter((_, k) => k !== i))} className="rounded p-1.5 text-charcoal-400 hover:bg-clay-100 hover:text-clay" aria-label={L(`Remove scenario ${names[i]}`, `حذف السيناريو ${names[i]}`)}><Trash2 size={16} /></button>}</div>
              <DesignForm compact d={d} onChange={(x) => setSc(sc.map((s, k) => (k === i ? x : s)))} lk={lk} />
              {res[i] && <div className="mt-5 rule pt-4"><div className="flex items-end justify-between"><div><div className="font-display num text-3xl font-semibold text-forest">{num(res[i]!.value)}</div><div className="text-[11px] text-charcoal-500" dir="ltr">{UNIT}</div></div><CatBadge cat={res[i]!.category} /></div>{best === i && sc.length > 1 && <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-forest"><Trophy size={14} />{L("Lowest simulated value here", "الأدنى قيمةً محاكاة هنا")}</div>}</div>}
            </div>
          ))}
          {sc.length < 3 && (
            <button onClick={() => setSc([...sc, { ...START[sc.length] }])} className="flex min-h-[200px] flex-col items-center justify-center gap-2 rounded-md border border-dashed border-charcoal/30 text-charcoal-500 transition hover:border-forest hover:bg-forest/5 hover:text-forest"><Plus /><span className="text-sm font-medium">{L("Add scenario", "إضافة سيناريو")}</span></button>
          )}
        </div>
        {ok && (
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            <div className="rounded-md border border-charcoal/10 bg-ivory-100 p-6">
              <div className="mb-3 flex items-center justify-between"><h3 className="font-display text-xl font-semibold">{L("Simulated TOTAL_LOAD", "حمل الطاقة الكلي المحاكى")}</h3><DemoBadge /></div>
              <div className="h-64" dir="ltr"><ResponsiveContainer><BarChart data={data} margin={{ top: 14, left: 0, right: 8 }}><CartesianGrid vertical={false} stroke="#24272B14" /><XAxis dataKey="n" /><YAxis domain={[44, 49]} width={40} tick={{ fontSize: 12 }} /><Tooltip formatter={(v: number) => [`${v.toFixed(2)} ${UNIT}`, "TOTAL_LOAD"]} />
                <ReferenceLine y={T1} stroke="#7C8187" strokeDasharray="4 3" label={{ value: "T1", fontSize: 10, position: "insideTopLeft" }} /><ReferenceLine y={T2} stroke="#7C8187" strokeDasharray="4 3" label={{ value: "T2", fontSize: 10, position: "insideTopLeft" }} />
                <Bar dataKey="v" radius={[3, 3, 0, 0]}>{data.map((x) => <Cell key={x.n} fill={catColor[x.cat]} />)}</Bar></BarChart></ResponsiveContainer></div>
              <p className="mt-2 text-[11px] text-charcoal-500">{L("Bar colour = category (green Low, amber Medium, terracotta High). Dashed lines: T1 = 46.4076, T2 = 47.6251.", "لون العمود = الفئة (أخضر منخفض، كهرماني متوسط، طيني مرتفع). الخطان المتقطعان: حدا الفئات 46.4076 و47.6251.")}</p>
            </div>
            <div className="overflow-x-auto rounded-md border border-charcoal/10 bg-ivory-50">
              <table className="w-full min-w-[420px] text-sm"><thead><tr className="border-b border-charcoal/10 text-xs text-charcoal-500"><th className="p-3 text-start font-medium">&nbsp;</th>{sc.map((_, i) => <th key={i} className="p-3 text-center font-semibold text-charcoal">{names[i]}</th>)}</tr></thead>
                <tbody>
                  {rows.map(([k, f]) => <tr key={k} className="border-b border-charcoal/5"><th className="p-3 text-start text-[13px] font-normal text-charcoal-500" dir="ltr">{k}</th>{sc.map((d, i) => <td key={i} className="num p-3 text-center">{f(d, i)}</td>)}</tr>)}
                  <tr className="border-b border-charcoal/5"><th className="p-3 text-start text-[13px] font-semibold">{L("Simulated load", "الحمل المحاكى")}</th>{res.map((r, i) => <td key={i} className="num p-3 text-center font-semibold">{num(r!.value)}</td>)}</tr>
                  <tr className="border-b border-charcoal/5"><th className="p-3 text-start text-[13px] font-semibold">{L("Category", "الفئة")}</th>{res.map((r, i) => <td key={i} className="p-3 text-center"><CatBadge cat={r!.category} /></td>)}</tr>
                  <tr><th className="p-3 text-start text-[13px] font-semibold">{L("Difference vs. A", "الفرق عن A")}</th>{res.map((r, i) => <td key={i} className="num p-3 text-center">{i === 0 ? "—" : `${r!.value - res[0]!.value >= 0 ? "+" : ""}${num(r!.value - res[0]!.value)} (${num(((r!.value - res[0]!.value) / res[0]!.value) * 100)}%)`}</td>)}</tr>
                </tbody></table>
            </div>
          </div>
        )}
        {ok && sc.length > 1 && <p className="mt-6 max-w-3xl text-sm leading-relaxed text-charcoal-500"><b className="text-charcoal">{L("Reading the comparison. ", "قراءة المقارنة. ")}</b>{L(`Scenario ${names[best]} has the lowest simulated reference value among those shown (${num(res[best]!.value)} ${UNIT}). The spread across all scenarios is ${num(Math.max(...res.map((r) => r!.value)) - Math.min(...res.map((r) => r!.value)))} ${UNIT}. These are differences between simulated dataset records, not predicted savings.`, `للسيناريو ${names[best]} أدنى قيمة محاكاة مرجعية بين المعروضة (\u2066${num(res[best]!.value)} ${UNIT}\u2069). والفارق بين أعلى وأدنى سيناريو \u2066${num(Math.max(...res.map((r) => r!.value)) - Math.min(...res.map((r) => r!.value)))} ${UNIT}\u2069. هذه فروق بين سجلات محاكاة في البيانات وليست وفورات متوقعة.`)}</p>}
      </div>
    </>
  );
}
