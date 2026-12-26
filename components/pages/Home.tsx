"use client";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Database, Layers, SlidersHorizontal, Cpu, FlaskConical, GitCompareArrows, BarChart3 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { IsoCourtyard } from "../Iso";
import { Note, Section, Stat } from "../ui";

export default function Home() {
  const { L, lang, num } = useI18n();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  return (
    <>
      <section className="relative overflow-hidden border-b border-charcoal/10">
        <div className="absolute inset-0 -z-10 opacity-[0.5]" style={{ backgroundImage: "linear-gradient(#24272B14 1px,transparent 1px),linear-gradient(90deg,#24272B14 1px,transparent 1px)", backgroundSize: "56px 56px" }} aria-hidden />
        <div className="container-x grid items-center gap-10 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div className="rise">
            <div className="eyebrow">{L("Graduation research project", "مشروع تخرج بحثي")}</div>
            <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.08] sm:text-6xl">{L("Reading a building’s energy in its courtyard.", "قراءة طاقة المبنى من فنائه.")}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal-500">{L("EPC AI investigates how machine learning can relate a handful of architectural decisions (courtyard shape, proportions, height, orientation and window ratio) to a building’s energy load, early enough for architects to weigh design options.", "يبحث EPC AI في كيفية ربط التعلّم الآلي بين قرارات معمارية قليلة (شكل الفناء ونسبه والارتفاع والاتجاه ونسبة النوافذ) وحمل الطاقة في المبنى، مبكرًا بما يكفي ليوازن المعماري بين خياراته.")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/predict" className="btn btn-primary">{L("Explore the Prediction Tool", "استكشف أداة التنبؤ")}<Arrow size={16} /></Link>
              <Link href="/results" className="btn btn-ghost">{L("Discover the Research", "اطّلع على البحث")}</Link>
            </div>
            <p className="mt-6 max-w-md text-xs leading-relaxed text-charcoal-400">{L("Simulation-based research (Kuala Lumpur, Malaysia). A research prototype, not a certified energy assessment tool.", "بحث قائم على المحاكاة (كوالالمبور، ماليزيا). نموذج أولي بحثي وليس أداة تقييم طاقة معتمدة.")}</p>
          </div>
          <div className="relative rise" style={{ animationDelay: ".15s" }}>
            <div className="aspect-[5/4] w-full rounded-md border border-charcoal/10 bg-ivory-100 p-4 shadow-[0_30px_60px_-30px_rgba(23,38,30,.35)]">
              <div className="grid h-full grid-cols-6 grid-rows-6 gap-2">
                <div className="col-span-4 row-span-4 flex items-center justify-center rounded-sm bg-ivory-50"><IsoCourtyard shape="O" height={3} className="h-full w-full p-2" /></div>
                <div className="col-span-2 row-span-3 flex items-center justify-center rounded-sm bg-ivory-50"><IsoCourtyard shape="U" height={3} tone="olive" className="h-full w-full p-2" /></div>
                <div className="col-span-2 row-span-3 flex items-center justify-center rounded-sm bg-ivory-50"><IsoCourtyard shape="L" height={3} tone="olive" className="h-full w-full p-2" /></div>
                <div className="col-span-4 row-span-2 flex flex-col justify-center rounded-sm bg-forest px-5 text-ivory"><div className="text-[11px] uppercase tracking-wider2 opacity-70" dir="ltr">TOTAL_LOAD · kWh/m²</div><div className="font-display mt-1 text-xl leading-snug">{L("Seven inputs. Three courtyard types. One target.", "سبع مدخلات. ثلاثة أنواع من الأفنية. هدف واحد.")}</div></div>
                <div className="col-span-2 row-span-1 flex items-center justify-center rounded-sm border border-dashed border-olive/50 text-[11px] text-olive-700" dir="ltr">L · U · O</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-charcoal/10 bg-ivory-100">
        <div className="container-x grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          <Stat value={num(8535, 0)} label={L("simulated dataset records (EDCS)", "سجل محاكاة في مجموعة البيانات (EDCS)")} />
          <Stat value="3" label={L("courtyard configurations: L, U, O", "تشكيلات أفنية: L وU وO")} />
          <Stat value="7" label={L("architectural input features", "ميزات معمارية مُدخَلة")} />
          <Stat value="3" label={L("main regression models: Linear Regression, Random Forest, XGBoost", "نماذج انحدار رئيسية: الانحدار الخطي والغابة العشوائية وXGBoost")} />
        </div>
      </section>

      <Section eyebrow={L("What you can do here", "ما الذي يمكنك فعله هنا")} title={L("From research to an interactive exploration", "من البحث إلى استكشاف تفاعلي")}>
        <div className="grid gap-px overflow-hidden rounded-md border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/courtyards", icon: Layers, t: L("Courtyard Studio", "استوديو الأفنية"), d: L("Compare L, U and O geometries and what the dataset shows for each.", "قارن هندسة التشكيلات L وU وO وما تُظهره البيانات لكل منها.") },
            { href: "/predict", icon: SlidersHorizontal, t: L("Prediction Studio", "استوديو التنبؤ"), d: L("Set the seven inputs and see a clearly labelled demo value and category.", "اضبط المدخلات السبع وشاهد قيمة وفئة توضيحيتين موسومتين بوضوح.") },
            { href: "/compare", icon: GitCompareArrows, t: L("Compare designs", "قارن التصاميم"), d: L("Place up to three scenarios side by side with charts and a table.", "ضع حتى ثلاثة سيناريوهات جنبًا إلى جنب مع الرسوم والجدول.") },
            { href: "/results", icon: BarChart3, t: L("Research results", "نتائج البحث"), d: L("The actual reported metrics, feature importance and limits.", "المقاييس المنشورة الفعلية وأهمية الميزات وحدودها.") },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="group bg-ivory p-6 transition hover:bg-ivory-50">
              <c.icon className="text-olive-700" size={22} />
              <h3 className="font-display mt-5 text-xl font-semibold group-hover:text-forest">{c.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-500">{c.d}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow={L("Headline findings", "أبرز النتائج")} title={L("Strong where the data is regular, limited where it is not", "قوية حيث تنتظم البيانات، ومحدودة حيث لا تنتظم")}>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rule pt-4"><Cpu className="text-olive-700" size={20} /><p className="mt-3 text-sm leading-relaxed text-charcoal-500">{L("Tree-based models, with Tuned XGBoost the lowest-error regression model, fit L- and U-shaped courtyards very closely on the held-out test data.", "تطابق النماذج الشجرية، وأقلها خطأً XGBoost المضبوط، الأفنية L وU بدقة عالية على بيانات الاختبار المحجوزة.")}</p></div>
          <div className="rule pt-4"><Database className="text-olive-700" size={20} /><p className="mt-3 text-sm leading-relaxed text-charcoal-500">{L("O-shaped courtyards are far harder: the best reported R² is 0.3355, so the seven inputs explain only part of their variation.", "الأفنية O أصعب بكثير: أفضل R² منشور هو 0.3355، أي أن المدخلات السبع تفسّر جزءًا من تباينها فقط.")}</p></div>
          <div className="rule pt-4"><FlaskConical className="text-olive-700" size={20} /><p className="mt-3 text-sm leading-relaxed text-charcoal-500">{L("All results come from simulated Kuala Lumpur buildings and are not validated on real buildings or Saudi climates.", "كل النتائج من مبانٍ محاكاة في كوالالمبور، ولم تُختبر على مبانٍ حقيقية أو مناخات سعودية.")}</p></div>
        </div>
        <div className="mt-8"><Note tone="demo" title={L("Demo values vs. research results", "القيم التوضيحية مقابل نتائج البحث")}>{L("Interactive values on the prediction and comparison pages are simulated reference values taken from EDCS records and are always marked DEMO. The Results page shows only the actual figures reported in the project.", "القيم التفاعلية في صفحتي التنبؤ والمقارنة هي قيم محاكاة مرجعية من سجلات EDCS وتُوسَم دائمًا بـ DEMO. أما صفحة النتائج فلا تعرض إلا الأرقام الفعلية المنشورة في المشروع.")}</Note></div>
      </Section>
    </>
  );
}
