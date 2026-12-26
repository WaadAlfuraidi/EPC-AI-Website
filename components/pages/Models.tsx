"use client";
import { ArrowDown, ArrowRight, ArrowLeft } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Note, PageHead, Section } from "../ui";

export default function Models() {
  const { L, lang } = useI18n();
  const Arr = lang === "ar" ? ArrowLeft : ArrowRight;
  const flow = [
    [L("Dataset", "مجموعة البيانات"), L("EDCS, 8,535 simulated records", "EDCS، ‏8,535 سجل محاكاة")],
    [L("Data preprocessing", "المعالجة المسبقة"), L("Per-shape split, 80% train / 20% test; scaling for deep learning", "تقسيم لكل شكل 80% تدريب / 20% اختبار؛ وتطبيع للتعلّم العميق")],
    [L("Feature selection", "اختيار الميزات"), L("Seven architectural inputs; COOLING_LOAD and HEATING_LOAD excluded to avoid leakage", "سبع مدخلات معمارية؛ واستُبعد COOLING_LOAD وHEATING_LOAD لتفادي تسرب البيانات")],
    [L("Model training", "تدريب النماذج"), L("ML and DL models per shape; grid-search tuning", "نماذج ML وDL لكل شكل؛ وضبط بالبحث الشبكي")],
    [L("Model evaluation", "تقييم النماذج"), L("R², MAE, RMSE, MAPE, CV(RMSE), NMBE; Accuracy and macro F1", "R² وMAE وRMSE وMAPE وCV(RMSE) وNMBE؛ والدقة وmacro F1")],
    [L("Comparative analysis", "التحليل المقارن"), L("Models compared on the same test records", "مقارنة النماذج على سجلات الاختبار نفسها")],
  ];
  const groups: { title: string; tag: string; items: [string, string][] }[] = [
    { title: L("Machine-learning regression", "انحدار التعلّم الآلي"), tag: L("Predict TOTAL_LOAD (kWh/m²)", "التنبؤ بـ TOTAL_LOAD (kWh/m²)"), items: [
      ["Linear Regression", L("A transparent baseline that fits one straight-line relationship per shape. It shows how far a simple model gets.", "أساس شفاف يلائم علاقة خطية واحدة لكل شكل. يبيّن مدى ما يبلغه نموذج بسيط.")],
      ["Random Forest", L("Averages many decision trees. Handles non-linear patterns and interactions without feature scaling.", "يأخذ متوسط أشجار قرار كثيرة. يتعامل مع الأنماط غير الخطية والتفاعلات دون تطبيع.")],
      ["XGBoost", L("Builds trees one after another, each correcting the previous errors. Tuned XGBoost was the lowest-error regression model in the study.", "يبني الأشجار تباعًا وكل شجرة تصحح أخطاء سابقتها. وكان XGBoost المضبوط الأقل خطأً بين نماذج الانحدار في الدراسة.")] ] },
    { title: L("Machine-learning classification", "تصنيف التعلّم الآلي"), tag: L("Predict Low / Medium / High", "التنبؤ بمنخفض / متوسط / مرتفع"), items: [
      ["Logistic Regression", L("A linear classifier giving class probabilities; the simple reference classifier.", "مصنِّف خطي يعطي احتمالات الفئات؛ وهو المصنِّف المرجعي البسيط.")],
      ["Random Forest", L("A forest of trees voting on the load category.", "غابة أشجار تصوّت على فئة الحمل.")],
      ["XGBoost", L("Boosted trees for the same three-class task.", "أشجار معزَّزة للمهمة ثلاثية الفئات نفسها.")] ] },
    { title: L("Deep learning", "التعلّم العميق"), tag: L("Neural networks on scaled inputs", "شبكات عصبية على مدخلات مطبّعة"), items: [
      ["Default MLP", L("A multilayer perceptron with two hidden layers (64 and 32 neurons), ReLU, Adam and MSE loss.", "شبكة إدراك متعددة الطبقات بطبقتين مخفيتين (64 و32 عصبونًا) مع ReLU وAdam ودالة خسارة MSE.")],
      ["Tuned MLP", L("The best of six MLP configurations chosen by validation error, with early stopping.", "أفضل ست إعدادات MLP اختيرت بخطأ التحقق، مع إيقاف مبكر.")],
      [L("Exploratory 1D-CNN", "CNN أحادي البعد (استكشافي)"), L("A convolutional network applied to the seven inputs as a sequence. Included to explore the idea, not as a main model.", "شبكة التفافية تعامل المدخلات السبع كتسلسل. أُدرجت لاستكشاف الفكرة وليست نموذجًا رئيسيًا.")] ] },
  ];
  return (
    <>
      <PageHead eyebrow={L("Research and AI models", "البحث ونماذج الذكاء الاصطناعي")} title={L("How the models were built and compared", "كيف بُنيت النماذج وقورنت")} lead={L("Nine model types across regression, classification and deep learning, trained separately for each courtyard shape.", "تسعة أنواع من النماذج في الانحدار والتصنيف والتعلّم العميق، تُدرَّب منفصلةً لكل شكل فناء.")} />
      <Section eyebrow={L("Methodology", "المنهجية")} title={L("From dataset to comparative analysis", "من مجموعة البيانات إلى التحليل المقارن")}>
        <ol className="grid gap-3 md:grid-cols-6">
          {flow.map(([t, d], i) => (
            <li key={i} className="relative rounded-md border border-charcoal/10 bg-ivory-50 p-4">
              <div className="num font-display text-sm text-olive-700">{String(i + 1).padStart(2, "0")}</div>
              <div className="font-display mt-1 text-lg font-semibold leading-tight">{t}</div>
              <p className="mt-2 text-xs leading-relaxed text-charcoal-500">{d}</p>
              {i < flow.length - 1 && <><Arr className="absolute -end-3.5 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-ivory text-olive-700 md:block" size={22} /><ArrowDown className="mx-auto mt-3 text-olive-700 md:hidden" size={18} /></>}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-charcoal-500">{L("Deep-learning results come from one training run with a fixed random seed (42). Hyperparameter-tuning budgets differ between ML and DL.", "نتائج التعلّم العميق من تشغيل تدريب واحد ببذرة عشوائية ثابتة (42). وتختلف ميزانيات ضبط المعاملات بين ML وDL.")}</p>
      </Section>
      {groups.map((g) => (
        <Section key={g.title} eyebrow={g.tag} title={g.title}>
          <div className="grid gap-px overflow-hidden rounded-md border border-charcoal/10 bg-charcoal/10 md:grid-cols-3">
            {g.items.map(([n, d]) => <div key={n} className="bg-ivory p-6"><h3 className="font-display text-xl font-semibold" dir="auto">{n}</h3><p className="mt-3 text-sm leading-relaxed text-charcoal-500">{d}</p></div>)}
          </div>
        </Section>
      ))}
      <Section><Note>{L("Categories (Low / Medium / High) were derived with weighted 1D K-Means on the dataset’s loads, giving the thresholds 46.4076 and 47.6251 kWh/m². They are statistical groupings, not official building energy-efficiency ratings.", "اشتُقّت الفئات (منخفض / متوسط / مرتفع) بـ K-Means أحادي البعد موزون على أحمال البيانات، فنتجت الحدود 46.4076 و47.6251 kWh/m². وهي مجموعات إحصائية وليست تصنيفات رسمية لكفاءة الطاقة في المباني.")}</Note></Section>
    </>
  );
}
