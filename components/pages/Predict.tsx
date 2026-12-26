"use client";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { DEFAULT_DESIGN, demoFor, type Design, type DemoResult } from "@/lib/demo";
import { T1, T2, UNIT } from "@/lib/site";
import { useLookup } from "@/lib/useLookup";
import { DesignForm } from "../DesignForm";
import { CatBadge, DemoBadge, Note, PageHead, catColor } from "../ui";

export default function Predict() {
  const { L, num } = useI18n(); const { lk, err } = useLookup();
  const [d, setD] = useState<Design>(DEFAULT_DESIGN); const [res, setRes] = useState<DemoResult | null>(null);
  const run = () => lk && setRes(demoFor(lk, d));
  const catText = (c: "Low" | "Medium" | "High") => ({ Low: L("below 46.4076", "أقل من 46.4076"), Medium: L("from 46.4076 to below 47.6251", "من 46.4076 إلى أقل من 47.6251"), High: L("47.6251 and above", "47.6251 فأكثر") }[c]);
  const shapeName = (s: string) => ({ L: L("L-shaped", "شكل L"), U: L("U-shaped", "شكل U"), O: L("O-shaped", "شكل O") } as Record<string, string>)[s];
  return (
    <>
      <PageHead eyebrow={L("Energy Prediction Studio · Demo", "استوديو التنبؤ بالطاقة · عرض توضيحي")} title={L("Explore a design’s energy load", "استكشف حمل الطاقة لتصميم ما")} lead={L("Choose a courtyard type and the five free inputs. The two geometric indices are filled in from the dataset.", "اختر نوع الفناء والمدخلات الخمسة الحرة. ويُملأ المؤشران الهندسيان من البيانات.")} />
      <div className="container-x pt-10">
        <Note tone="demo" title={L("This is a demonstration, not a running AI model", "هذا عرض توضيحي وليس نموذج ذكاء اصطناعي يعمل")}>
          {L("No trained model runs in this website. The value shown is the mean TOTAL_LOAD of the simulated EDCS record(s) with exactly the inputs you select, so it is deterministic and comes from the dataset. Only values that exist in the dataset can be chosen.", "لا يعمل أي نموذج مدرَّب في هذا الموقع. القيمة المعروضة هي متوسط TOTAL_LOAD لسجلات EDCS المحاكاة التي تطابق مدخلاتك تمامًا، فهي حتمية ومصدرها البيانات. ويمكن اختيار القيم الموجودة في البيانات فقط.")}
        </Note>
        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="rounded-md border border-charcoal/10 bg-ivory-50 p-6">
            <DesignForm d={d} onChange={(x) => { setD(x); setRes(null); }} lk={lk} />
            {err && <p className="mt-4 text-sm text-clay">{L("Could not load the dataset table.", "تعذر تحميل جدول البيانات.")}</p>}
            <button className="btn btn-primary mt-6 w-full" onClick={run} disabled={!lk}><Sparkles size={16} />{L("Predict Energy Load (demo)", "تنبؤ بحمل الطاقة (عرض توضيحي)")}</button>
            <p className="mt-3 text-[11px] leading-relaxed text-charcoal-400">{L("Units of width, length and height, the orientation reference direction and the windows-ratio basis are not specified in the dataset table; values are shown as recorded.", "وحدات العرض والطول والارتفاع واتجاه مرجع الدوران وأساس نسبة النوافذ غير محددة في جدول البيانات؛ وتُعرض القيم كما هي مسجلة.")}</p>
          </div>
          <div aria-live="polite">
            {!res ? (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-md border border-dashed border-charcoal/25 p-8 text-center text-charcoal-500">
                <Sparkles className="text-olive" size={28} /><p className="mt-3 max-w-xs text-sm">{L("Set the inputs and press the button to see the demo result.", "اضبط المدخلات واضغط الزر لعرض النتيجة التوضيحية.")}</p>
              </div>
            ) : (
              <div className="rise rounded-md border border-charcoal/10 bg-ivory-100 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2"><DemoBadge /><span className="text-xs text-charcoal-500">{shapeName(res.design.shape)} · <span dir="ltr">{res.design.shape}</span></span></div>
                <div className="mt-5 flex flex-wrap items-end gap-x-5 gap-y-2">
                  <div className="font-display num text-6xl font-semibold text-forest">{num(res.value)}</div>
                  <div className="pb-2 text-sm text-charcoal-500" dir="ltr">{UNIT} · TOTAL_LOAD</div>
                  <div className="pb-2.5"><CatBadge cat={res.category} /></div>
                </div>
                {res.records > 1 && <p className="mt-2 text-xs text-charcoal-500">{L(`Average of ${res.records} simulated records with these exact inputs; they range from ${num(res.min)} to ${num(res.max)} ${UNIT}. ${res.category !== (res.min < T1 ? "Low" : res.min < T2 ? "Medium" : "High") || res.category !== (res.max < T1 ? "Low" : res.max < T2 ? "Medium" : "High") ? "The records span more than one category." : ""}`, `متوسط ${res.records} سجلات محاكاة بهذه المدخلات تمامًا؛ وتتراوح بين \u2066${num(res.min)}\u2069 و\u2066${num(res.max)} ${UNIT}\u2069.${res.category !== (res.min < T1 ? "Low" : res.min < T2 ? "Medium" : "High") || res.category !== (res.max < T1 ? "Low" : res.max < T2 ? "Medium" : "High") ? " وتمتد السجلات على أكثر من فئة." : ""}`)}</p>}
                <h3 className="mt-6 text-[13px] font-semibold">{L("Same design, different window ratios (simulated reference values)", "التصميم نفسه بنسب نوافذ مختلفة (قيم محاكاة مرجعية)")}</h3>
                <div className="mt-2 h-56" dir="ltr"><ResponsiveContainer><BarChart data={res.byWindows.map((b) => ({ w: b.windows.toFixed(1), v: b.value, sel: b.windows === res.design.windows }))} margin={{ left: 0, right: 8, top: 14 }}>
                  <CartesianGrid vertical={false} stroke="#24272B14" /><XAxis dataKey="w" tick={{ fontSize: 12 }} /><YAxis domain={[44, 49]} tick={{ fontSize: 12 }} width={40} />
                  <Tooltip formatter={(v: number) => [`${v.toFixed(2)} ${UNIT}`, "TOTAL_LOAD"]} /><ReferenceLine y={T1} stroke="#7C8187" strokeDasharray="4 3" label={{ value: "T1", fontSize: 10, position: "insideTopLeft" }} /><ReferenceLine y={T2} stroke="#7C8187" strokeDasharray="4 3" label={{ value: "T2", fontSize: 10, position: "insideTopLeft" }} />
                  <Bar dataKey="v" radius={[3, 3, 0, 0]}>{res.byWindows.map((b) => <Cell key={b.windows} fill={b.windows === res.design.windows ? "#2E4A3B" : "#B9C48F"} />)}</Bar>
                </BarChart></ResponsiveContainer></div>
                <p className="text-[11px] text-charcoal-400">{L("Dashed lines: category thresholds T1 = 46.4076 and T2 = 47.6251. Selected window ratio in dark green.", "الخطان المتقطعان: حدا الفئات (46.4076 و47.6251). نسبة النوافذ المختارة بالأخضر الغامق.")}</p>
                <div className="mt-5 rule pt-4 text-sm leading-relaxed text-charcoal-500"><b className="text-charcoal">{L("What this means. ", "ماذا يعني هذا؟ ")}</b>{L(`For this ${res.design.shape}-shaped configuration the simulated reference load falls in the ${res.category} category (${catText(res.category)}). Categories are statistical groupings from 1D K-Means on the dataset’s loads. They are not official energy-efficiency ratings, and this value does not predict a real building.`, `لهذا التشكيل ${res.design.shape} تقع قيمة الحمل المحاكى المرجعية في فئة ${({ Low: "منخفض", Medium: "متوسط", High: "مرتفع" })[res.category]} (${catText(res.category)}). الفئات مجموعات إحصائية ناتجة عن K-Means أحادي البعد على أحمال البيانات، وليست تصنيفات رسمية لكفاءة الطاقة، ولا تتنبأ هذه القيمة بمبنى حقيقي.`)}</div>
                {res.design.shape === "O" && <div className="mt-4"><Note tone="warn">{L("O-shaped results are the least reliable in the research (best reported R² = 0.3355). Treat any O-shape value as weakly explained by these inputs.", "نتائج الشكل O هي الأقل موثوقية في البحث (أفضل R² منشور = 0.3355). اعتبر أي قيمة للشكل O مفسَّرة بهذه المدخلات تفسيرًا ضعيفًا.")}</Note></div>}
                <details className="mt-5 text-sm"><summary className="cursor-pointer font-medium text-forest">{L("Submitted parameters", "المعاملات المُدخَلة")}</summary>
                  <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-[13px]" dir="ltr">{([["SHAPE", res.design.shape], ["WIDTH", res.design.width], ["LENGTH", res.design.length], ["HIGHT", res.design.height], ["ORIENTATION", `${res.design.orientation}°`], ["WINDOWS_RATIO", res.design.windows], ["FORM_FACTOR", num(res.formFactor, 4)], ["S_V_RATIO", num(res.svRatio, 4)]] as const).map(([k, v]) => <div key={k} className="flex justify-between border-b border-charcoal/10 py-1"><dt className="text-charcoal-500">{k}</dt><dd className="num font-medium">{v}</dd></div>)}</dl>
                </details>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
