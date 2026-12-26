"use client";
import { useI18n } from "@/lib/i18n";
import { Note, PageHead, Section } from "../ui";

export default function About() {
  const { L } = useI18n();
  const items = (a: string[]) => <ul className="space-y-2.5">{a.map((x) => <li key={x} className="flex gap-3 text-[15px] leading-relaxed"><span className="mt-2 h-1.5 w-1.5 shrink-0 bg-olive" />{x}</li>)}</ul>;
  const Block = ({ n, t, children }: { n: string; t: string; children: React.ReactNode }) => (
    <div className="rule grid gap-4 py-8 md:grid-cols-[200px_1fr]"><div><div className="num font-display text-sm text-olive-700">{n}</div><h2 className="font-display mt-1 text-2xl font-semibold">{t}</h2></div><div className="max-w-2xl text-[15px] leading-relaxed text-charcoal-500">{children}</div></div>
  );
  return (
    <>
      <PageHead eyebrow={L("About the project", "عن المشروع")} title={L("Energy prediction in buildings based on outdoor courtyards architecture", "التنبؤ بالطاقة في المباني بناءً على عمارة الأفنية الخارجية")} lead={L("A graduation research project on using artificial intelligence to understand the energy implications of courtyard design before construction.", "مشروع تخرج بحثي حول استخدام الذكاء الاصطناعي لفهم الأثر الطاقي لتصميم الأفنية قبل البناء.")} />
      <div className="container-x pt-6">
        <Block n="01" t={L("Background", "الخلفية")}>{L("Buildings use a large share of energy, and many of the decisions that shape it (form, proportions, openings, orientation) are made in the earliest design stages. Courtyards are a long-standing architectural device that changes how a building is exposed to sun, shade and air.", "تستهلك المباني حصة كبيرة من الطاقة، وكثير من القرارات المؤثرة فيها (الشكل والنسب والفتحات والاتجاه) تُتخذ في مراحل التصميم الأولى. والفناء عنصر معماري عريق يغيّر تعرّض المبنى للشمس والظل والهواء.")}</Block>
        <Block n="02" t={L("The problem", "المشكلة")}>{L("Detailed energy simulation is accurate but slow and specialised, so architects often cannot test many alternatives early on. The research asks whether a small set of architectural inputs can be mapped to a building’s energy load quickly enough to support early design exploration.", "المحاكاة الطاقية التفصيلية دقيقة لكنها بطيئة ومتخصصة، فلا يستطيع المعماريون غالبًا اختبار بدائل كثيرة مبكرًا. ويسأل البحث: هل يمكن ربط مجموعة صغيرة من المدخلات المعمارية بحمل الطاقة بسرعة تكفي لدعم الاستكشاف التصميمي المبكر؟")}</Block>
        <Block n="03" t={L("Why early prediction matters", "لماذا يهم التنبؤ المبكر")}>{L("Design changes are cheap on paper and expensive on site. Getting an early, approximate sense of how a design choice relates to energy load lets architects compare options before they are locked in.", "التعديل على الورق رخيص وفي الموقع مكلف. والحصول مبكرًا على إحساس تقريبي بعلاقة قرار تصميمي بحمل الطاقة يتيح المقارنة بين الخيارات قبل تثبيتها.")}</Block>
        <Block n="04" t={L("Research aim", "هدف البحث")}>{L("To predict and classify the total energy load of buildings with L-, U- and O-shaped courtyards from their architectural features, and to study how reliably different machine-learning and deep-learning models do so.", "التنبؤ بحمل الطاقة الكلي للمباني ذات الأفنية L وU وO وتصنيفه اعتمادًا على خصائصها المعمارية، ودراسة مدى موثوقية نماذج التعلّم الآلي والعميق المختلفة في ذلك.")}</Block>
        <Block n="05" t={L("Objectives", "الأهداف")}>{items([
          L("Build regression models that predict TOTAL_LOAD (kWh/m²) for each courtyard shape.", "بناء نماذج انحدار تتنبأ بـ TOTAL_LOAD (kWh/m²) لكل شكل فناء."),
          L("Compare machine-learning (Linear Regression, Random Forest, XGBoost) and deep-learning (MLP, 1D-CNN) models on the same test data.", "مقارنة نماذج التعلّم الآلي (الانحدار الخطي والغابة العشوائية وXGBoost) والعميق (MLP وCNN أحادي البعد) على بيانات الاختبار نفسها."),
          L("Classify the load into Low, Medium and High categories.", "تصنيف الحمل إلى فئات منخفض ومتوسط ومرتفع."),
          L("Analyse which features the models rely on, and where they fall short.", "تحليل الميزات التي تعتمد عليها النماذج وأين تقصّر."),
        ])}</Block>
        <Block n="06" t={L("Proposed solution", "الحل المقترح")}>{L("A data-driven workflow trained on the EDCS simulation dataset: separate models per courtyard shape, evaluated on held-out records with standard error metrics, then explored through this interactive website.", "مسار عمل قائم على البيانات مدرَّب على مجموعة محاكاة EDCS: نماذج منفصلة لكل شكل فناء، تُقيَّم على سجلات محجوزة بمقاييس خطأ معيارية، ثم تُستكشف عبر هذا الموقع التفاعلي.")}</Block>
        <Block n="07" t={L("Expected contribution", "المساهمة المتوقعة")}>{L("A side-by-side, per-shape evaluation of ML and DL models on courtyard energy load, evidence on which design features the models use, and an honest account of where the approach works (L and U) and where it does not yet (O).", "تقييم متجاور لكل شكل لنماذج ML وDL على حمل الطاقة في الأفنية، وأدلة على الميزات التصميمية التي تستخدمها النماذج، وعرض أمين لمواضع نجاح المنهج (L وU) ومواضع قصوره حاليًا (O).")}</Block>
        <div className="rule pt-8"><Note tone="warn">{L("This is a research prototype built on simulated data from Kuala Lumpur, Malaysia. It is not a certified engineering tool and has not been validated for Saudi Arabian buildings.", "هذا نموذج أولي بحثي مبني على بيانات محاكاة من كوالالمبور في ماليزيا. وليس أداة هندسية معتمدة ولم يُتحقق منه للمباني في المملكة العربية السعودية.")}</Note></div>
      </div>
      <div className="pb-4" />
    </>
  );
}
