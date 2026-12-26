"use client";
import { useI18n } from "@/lib/i18n";
import { GRID } from "@/lib/demo";
import stats from "@/data/edcs-stats.json";
import { Note, PageHead, Section } from "../ui";

export default function Dataset() {
  const { L, num } = useI18n();
  const facts: [string, string][] = [
    [L("Source", "المصدر"), "EDCS"], [L("Total records", "إجمالي السجلات"), num(stats.total, 0)],
    [L("Type", "النوع"), L("Simulation-based", "قائم على المحاكاة")], [L("Climate context", "السياق المناخي"), L("Kuala Lumpur, Malaysia", "كوالالمبور، ماليزيا")],
    [L("Courtyard configurations", "تشكيلات الأفنية"), `L ${num((stats.by_shape as Record<string, number>).L, 0)} · U ${num((stats.by_shape as Record<string, number>).U, 0)} · O ${num((stats.by_shape as Record<string, number>).O, 0)}`],
    [L("Target", "الهدف"), "TOTAL_LOAD (kWh/m²)"],
  ];
  const feats: [string, string, string][] = [
    ["WIDTH", L("Footprint width", "عرض المسقط"), GRID.WIDTH.join(", ")], ["LENGTH", L("Footprint length", "طول المسقط"), GRID.LENGTH.join(", ")],
    ["HIGHT", L("Building height", "ارتفاع المبنى"), GRID.HIGHT.join(", ")], ["ORIENTATION", L("Rotation (degrees)", "الدوران (بالدرجات)"), GRID.ORIENTATION.join(", ")],
    ["WINDOWS_RATIO", L("Window share of the facade", "حصة النوافذ من الواجهة"), GRID.WINDOWS_RATIO.join(", ")],
    ["FORM_FACTOR", L("Compactness index", "مؤشر الاكتناز"), L("determined by shape, width, length, height", "تحدده قيم الشكل والعرض والطول والارتفاع")],
    ["S_V_RATIO", L("Surface-to-volume ratio", "نسبة السطح إلى الحجم"), L("determined by shape, width, length, height", "تحدده قيم الشكل والعرض والطول والارتفاع")],
  ];
  const lims = [
    [L("Simulated, not measured", "محاكاة وليست قياسات"), L("Every record comes from an energy simulation. No real building was measured, so real-world behaviour may differ.", "كل سجل ناتج عن محاكاة طاقية. لم يُقَس أي مبنى حقيقي، فقد يختلف السلوك الواقعي.")],
    [L("Climate: Kuala Lumpur, not Saudi Arabia", "المناخ: كوالالمبور وليس السعودية"), L("The results must not be generalised to Saudi Arabian buildings. A hot-dry climate would need its own data and validation.", "يجب ألا تُعمَّم النتائج على المباني في السعودية. فالمناخ الحار الجاف يحتاج بياناته الخاصة والتحقق منه.")],
    [L("No validation on real buildings", "لا تحقق على مبانٍ حقيقية"), L("The models were evaluated on held-out simulated records only.", "قُيّمت النماذج على سجلات محاكاة محجوزة فقط.")],
    [L("A coarse design grid", "شبكة تصميم خشنة"), L("Only 4 widths, 4 lengths, 3 heights, 8 orientations and 4 window ratios appear in the data, so behaviour between those values is untested. This is why the demo pages offer only those values.", "تظهر في البيانات 4 قيم للعرض و4 للطول و3 للارتفاع و8 للاتجاه و4 لنسبة النوافذ فقط، فالسلوك بين هذه القيم غير مختبر. ولهذا تقدّم صفحات العرض هذه القيم فقط.")],
    [L("Weak explanation of O-shaped loads", "تفسير ضعيف لأحمال الشكل O"), L("O-shaped courtyards reach a best R² of only 0.3355: the seven inputs do not sufficiently explain their variation.", "يبلغ أفضل R² للأفنية O نحو 0.3355 فقط: فالمدخلات السبع لا تفسّر تباينها تفسيرًا كافيًا.")],
    [L("Dependent geometric features", "ميزات هندسية معتمدة على بعضها"), L("FORM_FACTOR and S_V_RATIO carry the same information and track HEIGHT closely, which complicates feature-importance interpretation.", "يحمل FORM_FACTOR وS_V_RATIO المعلومات نفسها ويتبعان الارتفاع عن قرب، مما يعقّد تفسير أهمية الميزات.")],
    [L("Single deep-learning run", "تشغيل واحد للتعلّم العميق"), L("Deep-learning results come from one fixed-seed run, so run-to-run variation was not measured.", "نتائج التعلّم العميق من تشغيل واحد ببذرة ثابتة، فلم يُقَس التباين بين التشغيلات.")],
    [L("Statistical categories", "فئات إحصائية"), L("Low / Medium / High come from 1D K-Means on this dataset’s loads and are not official efficiency ratings.", "الفئات منخفض / متوسط / مرتفع ناتجة عن K-Means أحادي البعد على أحمال هذه البيانات وليست تصنيفات كفاءة رسمية.")],
  ];
  return (
    <>
      <PageHead eyebrow={L("About the research data", "عن بيانات البحث")} title={L("The dataset, and where its edges are", "مجموعة البيانات وحدودها")} lead={L("Stating limitations plainly is part of the research. Here is what the data is and what it cannot tell us.", "عرض القيود بوضوح جزء من البحث. هذه هي البيانات وما لا تستطيع أن تخبرنا به.")} />
      <Section eyebrow={L("The EDCS dataset", "مجموعة بيانات EDCS")}>
        <dl className="grid gap-px overflow-hidden rounded-md border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(([k, v]) => <div key={k} className="bg-ivory p-5"><dt className="text-xs text-charcoal-400">{k}</dt><dd className="font-display mt-1 text-xl font-semibold" dir="auto">{v}</dd></div>)}
        </dl>
        <div className="mt-8 overflow-x-auto rounded-md border border-charcoal/10 bg-ivory-50"><table className="w-full min-w-[520px] text-sm"><thead><tr className="border-b border-charcoal/10 text-xs text-charcoal-500"><th className="p-3 text-start font-medium">{L("Feature", "الميزة")}</th><th className="p-3 text-start font-medium">{L("Meaning", "المعنى")}</th><th className="p-3 text-start font-medium">{L("Values in the dataset", "القيم في البيانات")}</th></tr></thead>
          <tbody>{feats.map(([a, b, c]) => <tr key={a} className="border-b border-charcoal/5"><td className="p-3 font-medium" dir="ltr">{a}</td><td className="p-3 text-charcoal-500">{b}</td><td className="num p-3 text-charcoal-500">{c}</td></tr>)}</tbody></table></div>
        <p className="mt-3 text-xs text-charcoal-400">{L("Units of the size features and the orientation reference direction are not specified in the dataset table. Value lists are computed from the EDCS records.", "وحدات ميزات الحجم واتجاه مرجع الدوران غير محددة في جدول البيانات. وقوائم القيم محسوبة من سجلات EDCS.")}</p>
      </Section>
      <Section eyebrow={L("Limitations", "القيود")} title={L("What this research does not claim", "ما لا يدّعيه هذا البحث")}>
        <ol className="grid gap-x-10 md:grid-cols-2">{lims.map(([t, d], i) => <li key={t} className="rule py-5"><div className="flex gap-3"><span className="num font-display text-olive-700">{String(i + 1).padStart(2, "0")}</span><div><h3 className="font-display text-lg font-semibold">{t}</h3><p className="mt-1.5 text-sm leading-relaxed text-charcoal-500">{d}</p></div></div></li>)}</ol>
        <div className="mt-8"><Note tone="warn">{L("Treat everything on this site as research evidence from simulation, not as an engineering assessment of any real or planned building.", "اعتبر كل ما في هذا الموقع دليلًا بحثيًا من المحاكاة، وليس تقييمًا هندسيًا لأي مبنى حقيقي أو مخطط.")}</Note></div>
      </Section>
    </>
  );
}
