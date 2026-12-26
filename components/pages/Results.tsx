"use client";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import clsx from "clsx";
import { useI18n } from "@/lib/i18n";
import raw from "@/data/results.json";
import { Note, PageHead } from "../ui";
import type { Shape } from "@/lib/demo";

type Reg = { shape: string; approach: string; name: string; R2: number; MAE: number; RMSE: number; MAPE: number; CV_RMSE: number; NMBE: number; RMSE_4dp?: number };
const reg = raw.regression as Reg[];
const order = ["Linear Regression", "Default Random Forest", "Tuned Random Forest", "Default XGBoost", "Tuned XGBoost", "Default MLP", "Tuned MLP", "1D-CNN"];
const FEAT = ["WIDTH", "LENGTH", "HIGHT", "ORIENTATION", "WINDOWS_RATIO", "FORM_FACTOR", "S_V_RATIO"];

export default function Results() {
  const { L, num } = useI18n(); const [shape, setShape] = useState<Shape>("L"); const [tab, setTab] = useState<"reg" | "cls" | "feat">("reg");
  const rows = order.map((n) => reg.find((m) => m.shape === shape && m.name === n)).filter(Boolean) as Reg[];
  const bestR2 = Math.max(...rows.map((r) => r.R2)); const bestErr = (k: "MAE" | "RMSE" | "MAPE" | "CV_RMSE") => Math.min(...rows.map((r) => r[k]));
  const cls = (raw.classification as { shape: string; model: string; accuracy: number; precision: number; recall: number; f1: number }[]).filter((c) => c.shape === shape);
  const dist = (raw.class_distribution as { shape: string; cls: string; train: number; test: number }[]).filter((x) => x.shape === shape);
  const rank = (raw.feature_ranking as { shape: string; model: string; ranks: string[] }[]).filter((r) => r.shape === shape);
  const shuf = raw.mlp_shuffle_increase as Record<string, Record<string, number>>;
  const rel = raw.feature_relationships as Record<string, Record<string, string>>;
  const sd = shuf["Standard deviation of TOTAL_LOAD (for reference)"][shape];
  const xgb = (["L", "U", "O"] as const).map((s) => reg.find((m) => m.shape === s && m.name === "Tuned XGBoost")!);
  const C = (v: number, best: boolean) => <td className={clsx("num p-2.5 text-center", best && "bg-forest-50 font-semibold text-forest-700")}>{num(v)}</td>;
  const tabs = [["reg", L("Regression", "الانحدار")], ["cls", L("Classification", "التصنيف")], ["feat", L("Feature importance", "أهمية الميزات")]] as const;
  return (
    <>
      <PageHead eyebrow={L("Research Results Dashboard", "لوحة نتائج البحث")} title={L("What the research actually found", "ما وجده البحث فعليًا")} lead={L("Every figure here is copied from the project’s experiments on held-out test data. Nothing on this page is a demo value.", "كل رقم هنا منسوخ من تجارب المشروع على بيانات اختبار محجوزة. ولا شيء في هذه الصفحة قيمة توضيحية.")} />
      <div className="container-x pt-10">
        <Note tone="warn" title={L("Key limitation: O-shaped courtyards", "قيد رئيسي: الأفنية بشكل O")}>{L("O-shaped results were substantially weaker than L and U. The best reported O-shape R² is 0.3355 against about 0.9999 for L and U, which suggests the seven input features do not sufficiently explain the variation in O-shaped energy loads. None of these models is validated for real buildings.", "كانت نتائج الشكل O أضعف بكثير من L وU. فأفضل R² منشور للشكل O هو 0.3355 مقابل نحو 0.9999 لـ L وU، مما يوحي بأن الميزات السبع لا تفسّر تباين أحمال الأفنية O تفسيرًا كافيًا. ولم يُتحقق من أي من هذه النماذج على مبانٍ حقيقية.")}</Note>
        <div className="mt-8 rounded-md border border-charcoal/10 bg-ivory-100 p-6">
          <h2 className="font-display text-xl font-semibold">{L("Courtyard-specific results: Tuned XGBoost RMSE (kWh/m²)", "نتائج خاصة بكل فناء: RMSE لـ XGBoost المضبوط (kWh/m²)")}</h2>
          <div className="mt-3 h-56" dir="ltr"><ResponsiveContainer><BarChart data={xgb.map((x) => ({ s: x.shape + "-shape", v: x.RMSE_4dp ?? x.RMSE }))} margin={{ left: 0, right: 8, top: 8 }}><CartesianGrid vertical={false} stroke="#24272B14" /><XAxis dataKey="s" /><YAxis width={40} tick={{ fontSize: 12 }} /><Tooltip formatter={(v: number) => v.toFixed(4)} /><Bar dataKey="v" radius={[3, 3, 0, 0]}>{xgb.map((x) => <Cell key={x.shape} fill={x.shape === "O" ? "#B5683F" : "#2E4A3B"} />)}</Bar></BarChart></ResponsiveContainer></div>
          <p className="mt-2 text-xs text-charcoal-500">{L("Lower is better. The gap for O is the main finding of the courtyard comparison.", "الأقل أفضل. فجوة الشكل O هي النتيجة الرئيسية في مقارنة الأفنية.")}</p>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <div role="tablist" className="flex gap-1 rounded-md bg-ivory-200 p-1">{tabs.map(([k, t]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={clsx("rounded px-4 py-2 text-sm transition", tab === k ? "bg-forest text-ivory" : "hover:bg-ivory-100")}>{t}</button>)}</div>
          <div className="ms-auto flex gap-1">{(["L", "U", "O"] as const).map((s) => <button key={s} onClick={() => setShape(s)} aria-pressed={shape === s} className={clsx("rounded-md border px-5 py-2 text-sm font-medium", shape === s ? "border-forest bg-forest text-ivory" : "border-charcoal/15 hover:bg-forest/5")}><span dir="ltr">{s}</span></button>)}</div>
        </div>

        {tab === "reg" && (<div className="mt-6 space-y-6">
          <div className="overflow-x-auto rounded-md border border-charcoal/10 bg-ivory-50"><table className="w-full min-w-[760px] text-sm"><thead><tr className="border-b border-charcoal/10 text-xs text-charcoal-500"><th className="p-2.5 text-start font-medium">{L("Model", "النموذج")}</th><th className="p-2.5">{L("Type", "النوع")}</th><th>R²</th><th>MAE</th><th>RMSE</th><th>MAPE %</th><th>CV(RMSE) %</th><th>NMBE %</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.name} className="border-b border-charcoal/5"><td className="p-2.5 font-medium" dir="ltr">{r.name}</td><td className="text-center text-xs text-charcoal-500">{r.approach}</td>{C(r.R2, r.R2 === bestR2)}{C(r.MAE, r.MAE === bestErr("MAE"))}{C(r.RMSE, r.RMSE === bestErr("RMSE"))}{C(r.MAPE, r.MAPE === bestErr("MAPE"))}{C(r.CV_RMSE, r.CV_RMSE === bestErr("CV_RMSE"))}<td className="num p-2.5 text-center">{num(r.NMBE)}</td></tr>)}</tbody></table></div>
          <p className="text-xs leading-relaxed text-charcoal-500">{L("Test set: 20% hold-out of each shape. Green = best value in the column (ties are possible at two decimals). Positive NMBE = over-prediction. Linear Regression is shown at the precision printed in the report.", "مجموعة الاختبار: 20% محجوزة من كل شكل. الأخضر = أفضل قيمة في العمود (وقد تتساوى القيم بخانتين عشريتين). NMBE الموجب = تنبؤ أعلى من الفعلي. ويُعرض الانحدار الخطي بالدقة المطبوعة في التقرير.")}</p>
          <div className="rounded-md border border-charcoal/10 bg-ivory-100 p-5"><h3 className="text-sm font-semibold">RMSE · {shape}</h3><div className="mt-2 h-60" dir="ltr"><ResponsiveContainer><BarChart data={rows.map((r) => ({ n: r.name.replace("Default", "Def.").replace("Tuned", "Tun."), v: r.RMSE_4dp ?? r.RMSE, a: r.approach }))}><CartesianGrid vertical={false} stroke="#24272B14" /><XAxis dataKey="n" tick={{ fontSize: 10 }} interval={0} angle={-20} textAnchor="end" height={56} /><YAxis width={40} tick={{ fontSize: 11 }} /><Tooltip /><Bar dataKey="v" radius={[3, 3, 0, 0]}>{rows.map((r) => <Cell key={r.name} fill={r.approach === "ML" ? "#2E4A3B" : "#6F7C4A"} />)}</Bar></BarChart></ResponsiveContainer></div><p className="text-xs text-charcoal-500">{L("Dark green: machine learning. Olive: deep learning.", "الأخضر الغامق: تعلّم آلي. الزيتوني: تعلّم عميق.")}</p></div>
        </div>)}

        {tab === "cls" && (<div className="mt-6 space-y-6">
          <div className="overflow-x-auto rounded-md border border-charcoal/10 bg-ivory-50"><table className="w-full min-w-[520px] text-sm"><thead><tr className="border-b border-charcoal/10 text-xs text-charcoal-500"><th className="p-2.5 text-start font-medium">{L("Model", "النموذج")}</th><th>Accuracy %</th><th>Macro Precision %</th><th>Macro Recall %</th><th>Macro F1 %</th></tr></thead>
            <tbody>{cls.map((c) => { const bf = Math.max(...cls.map((x) => x.f1)); return <tr key={c.model} className="border-b border-charcoal/5"><td className="p-2.5 font-medium" dir="ltr">{c.model}</td>{[c.accuracy, c.precision, c.recall, c.f1].map((v, i) => <td key={i} className={clsx("num p-2.5 text-center", i === 3 && v === bf && "bg-forest-50 font-semibold text-forest-700")}>{num(v)}</td>)}</tr>; })}</tbody></table></div>
          <p className="text-xs text-charcoal-500">{L("Classes: Low < 46.4076 ≤ Medium < 47.6251 ≤ High. Test records per class: ", "الفئات: منخفض < 46.4076 ≤ متوسط < 47.6251 ≤ مرتفع. سجلات الاختبار لكل فئة: ")}{dist.map((d) => `${d.cls} ${d.test}`).join(" · ")}</p>
          <div className="rounded-md border border-charcoal/10 bg-ivory-100 p-5"><h3 className="text-sm font-semibold">{L("Confusion matrices (figure from the project report)", "مصفوفات الارتباك (شكل من تقرير المشروع)")}</h3>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={`/report/confusion_${shape}.png`} alt={L(`Confusion matrices for the ${shape}-shaped courtyard`, `مصفوفات الارتباك للفناء ${shape}`)} className="mt-3 w-full max-w-3xl rounded border border-charcoal/10 bg-white" loading="lazy" /></div>
          {shape === "O" && <Note tone="warn">{L("O-shaped classification is also limited: the best model reaches about 59% accuracy.", "تصنيف الشكل O محدود أيضًا: أفضل نموذج يبلغ نحو 59% دقة.")}</Note>}
        </div>)}

        {tab === "feat" && (<div className="mt-6 space-y-6">
          <Note title={L("Two model families, two rankings", "عائلتان من النماذج وترتيبان مختلفان")}>{L("Tree-based models rank WINDOWS_RATIO first. The MLPs rank HEIGHT first, but HEIGHT, FORM_FACTOR and S_V_RATIO are almost fully dependent on each other, so shuffling one of them breaks their relationship and inflates the error. That ranking should not be read as HEIGHT being the most important design lever. Importance describes what a model uses, not what causes energy use.", "تضع النماذج الشجرية WINDOWS_RATIO أولًا. بينما تضع شبكات MLP الارتفاع أولًا، لكن الارتفاع وFORM_FACTOR وS_V_RATIO تعتمد على بعضها تقريبًا كليًا، فخلط أحدها يكسر علاقتها ويضخّم الخطأ. فلا يجوز قراءة هذا الترتيب على أن الارتفاع أهم رافعة تصميمية. فالأهمية تصف ما يستخدمه النموذج وليس سبب استهلاك الطاقة.")}</Note>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="overflow-x-auto rounded-md border border-charcoal/10 bg-ivory-50 p-5"><h3 className="text-sm font-semibold">{L("Top-3 features by model", "أعلى 3 ميزات حسب النموذج")}</h3><table className="mt-3 w-full text-xs"><tbody>{rank.map((r) => <tr key={r.model} className="border-t border-charcoal/10"><td className="py-2 pe-2 font-medium" dir="ltr">{r.model}</td>{r.ranks.map((x, i) => <td key={i} className="py-2 pe-2" dir="ltr"><span className={clsx("rounded-sm px-1.5 py-0.5", x === "WINDOWS_RATIO" ? "bg-forest text-ivory" : "bg-ivory-200")}>{x}</span></td>)}</tr>)}</tbody></table></div>
            <div className="rounded-md border border-charcoal/10 bg-ivory-50 p-5"><h3 className="text-sm font-semibold">{L("Tuned MLP: RMSE increase when a feature is shuffled", "MLP المضبوط: زيادة RMSE عند خلط الميزة")}</h3><div className="mt-2 h-56" dir="ltr"><ResponsiveContainer><BarChart layout="vertical" data={FEAT.map((f) => ({ f, v: shuf[f][shape] }))} margin={{ left: 30 }}><CartesianGrid horizontal={false} stroke="#24272B14" /><XAxis type="number" tick={{ fontSize: 11 }} /><YAxis type="category" dataKey="f" tick={{ fontSize: 10 }} width={100} /><Tooltip /><Bar dataKey="v" fill="#6F7C4A" radius={[0, 3, 3, 0]} /></BarChart></ResponsiveContainer></div><p className="text-[11px] text-charcoal-500">{L(`For scale, the standard deviation of TOTAL_LOAD in ${shape} is ${sd}.`, `للمقارنة، الانحراف المعياري لـ TOTAL_LOAD في ${shape} هو ${sd}.`)}</p></div>
          </div>
          <div className="overflow-x-auto rounded-md border border-charcoal/10 bg-ivory-50 p-5"><h3 className="text-sm font-semibold">{L("Correlation with TOTAL_LOAD (training rows)", "الارتباط مع TOTAL_LOAD (صفوف التدريب)")}</h3><div className="mt-3 grid grid-cols-2 gap-x-8 gap-y-1 text-sm sm:grid-cols-4" dir="ltr">{FEAT.map((f) => <div key={f} className="flex justify-between border-b border-charcoal/10 py-1"><span className="text-charcoal-500">{f}</span><span className="num font-medium">{rel[`Correlation of ${f} with TOTAL_LOAD`]?.[shape]}</span></div>)}</div></div>
        </div>)}
        <p className="mt-8 text-xs text-charcoal-400">{L("Source: the project’s experimental results (report Tables 5.1–5.3, 5.7, 5.11–5.13). Values are reproduced, not recomputed.", "المصدر: نتائج تجارب المشروع (جداول التقرير 5.1–5.3 و5.7 و5.11–5.13). القيم منقولة وليست معاد حسابها.")}</p>
      </div>
    </>
  );
}
