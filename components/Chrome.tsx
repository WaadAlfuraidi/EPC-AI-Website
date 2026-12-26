"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Languages } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/lib/i18n";

export function useLinks() {
  const { L } = useI18n();
  return [
    { href: "/about", label: L("About", "عن المشروع") },
    { href: "/courtyards", label: L("Courtyards", "الأفنية") },
    { href: "/predict", label: L("Prediction Studio", "استوديو التنبؤ") },
    { href: "/compare", label: L("Compare", "المقارنة") },
    { href: "/models", label: L("AI Models", "النماذج") },
    { href: "/results", label: L("Results", "النتائج") },
    { href: "/dataset", label: L("Dataset & Limits", "البيانات والحدود") },
  ];
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden><rect width="64" height="64" rx="10" fill={light ? "#F7F3EA" : "#2E4A3B"} /><path d="M14 16h14v32h22v-10h-8v-8h16v26H14z" fill={light ? "#2E4A3B" : "#F7F3EA"} /><rect x="30" y="16" width="20" height="14" fill="none" stroke={light ? "#6F7C4A" : "#B9C48F"} strokeWidth="2.5" strokeDasharray="4 3" /></svg>
      <span className="font-display text-xl font-semibold tracking-tight" dir="ltr">EPC <span className="text-olive">AI</span></span>
    </span>
  );
}

export function Nav() {
  const { lang, setLang, L } = useI18n();
  const links = useLinks(); const path = usePathname(); const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-ivory/90 backdrop-blur">
      <div className="container-x flex h-16 items-center gap-6">
        <Link href="/" aria-label="EPC AI" onClick={() => setOpen(false)}><Logo /></Link>
        <nav className="ms-4 hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={clsx("rounded px-3 py-2 text-[13px] transition hover:text-forest", path === l.href ? "font-semibold text-forest underline decoration-olive decoration-2 underline-offset-[10px]" : "text-charcoal-500")}>{l.label}</Link>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-2">
          <button onClick={() => setLang(lang === "ar" ? "en" : "ar")} className="inline-flex items-center gap-1.5 rounded-md border border-charcoal/15 px-3 py-2 text-[13px] hover:bg-forest/5" aria-label={L("Switch to Arabic", "التبديل إلى الإنجليزية")}>
            <Languages size={15} />{lang === "ar" ? "English" : "العربية"}
          </button>
          <Link href="/predict" className="btn btn-primary hidden !py-2 sm:inline-flex">{L("Try the demo", "جرّب العرض")}</Link>
          <button className="rounded-md p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {open && (
        <nav className="container-x flex flex-col border-t border-charcoal/10 pb-4 lg:hidden" aria-label="Mobile">
          {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={clsx("border-b border-charcoal/5 py-3 text-sm", path === l.href && "font-semibold text-forest")}>{l.label}</Link>)}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { L } = useI18n(); const links = useLinks();
  return (
    <footer className="mt-24 bg-forest-900 text-ivory-200">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr]">
        <div>
          <Link href="/" aria-label="EPC AI"><Logo light /></Link>
          <p className="mt-4 text-sm font-medium text-ivory">Energy Prediction in Buildings Based on Outdoor Courtyards Architecture</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory-200/75">{L("A graduation research project using machine learning and deep learning to explore how architectural design features relate to building energy load.", "مشروع تخرج بحثي يستخدم التعلّم الآلي والعميق لاستكشاف علاقة الخصائص المعمارية بحمل الطاقة في المباني.")}</p>
        </div>
        <div>
          <div className="eyebrow !text-olive-100/70 mb-3">{L("Explore", "استكشف")}</div>
          <ul className="space-y-2 text-sm">{links.map((l) => <li key={l.href}><Link href={l.href} className="text-ivory-200/80 hover:text-white">{l.label}</Link></li>)}</ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-x py-5 text-xs leading-relaxed text-ivory-200/65">{L("Academic graduation project and research prototype. Not a certified engineering energy assessment tool. The dataset is simulated for Kuala Lumpur, Malaysia; results are not validated for Saudi Arabian buildings. Interactive values on this site are labelled demonstration values.", "مشروع تخرج أكاديمي ونموذج أولي بحثي، وليس أداة معتمدة لتقييم الطاقة الهندسي. البيانات محاكاة لمدينة كوالالمبور في ماليزيا، ولم يُتحقق من النتائج للمباني في المملكة العربية السعودية. القيم التفاعلية في هذا الموقع قيم عرض توضيحية موسومة بذلك.")}</p>
      </div>
    </footer>
  );
}
