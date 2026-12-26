"use client";
import clsx from "clsx";
import { AlertTriangle, Info } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function PageHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <section className="border-b border-charcoal/10 bg-ivory-100">
      <div className="container-x py-14 sm:py-20 rise">
        <div className="eyebrow">{eyebrow}</div>
        <h1 className="font-display mt-3 max-w-3xl text-4xl font-semibold leading-[1.1] text-charcoal sm:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-charcoal-500">{lead}</p>}
      </div>
    </section>
  );
}
export function Section({ eyebrow, title, children, className, id }: { eyebrow?: string; title?: string; children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={clsx("container-x pt-16", className)}>
      {(eyebrow || title) && <header className="mb-8 max-w-2xl">{eyebrow && <div className="eyebrow">{eyebrow}</div>}{title && <h2 className="font-display mt-2 text-3xl font-semibold leading-tight">{title}</h2>}</header>}
      {children}
    </section>
  );
}
export function Note({ tone = "info", title, children }: { tone?: "info" | "warn" | "demo"; title?: string; children: React.ReactNode }) {
  const t = { info: "border-forest/25 bg-forest-50 text-forest-800", warn: "border-clay/40 bg-clay-100 text-[#6b3a1f]", demo: "border-olive/40 bg-olive-100 text-olive-700" }[tone];
  const Icon = tone === "warn" ? AlertTriangle : Info;
  return (
    <div className={clsx("flex gap-3 rounded-md border px-4 py-3 text-sm leading-relaxed", t)} role={tone === "warn" ? "note" : undefined}>
      <Icon size={18} className="mt-0.5 shrink-0" /><div>{title && <div className="font-semibold">{title}</div>}{children}</div>
    </div>
  );
}
export function DemoBadge() {
  const { L } = useI18n();
  return <span className="inline-flex items-center rounded-sm bg-olive px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white" dir="ltr">{L("DEMO · Simulated reference", "عرض توضيحي · قيمة محاكاة مرجعية")}</span>;
}
export function CatBadge({ cat }: { cat: "Low" | "Medium" | "High" }) {
  const { L } = useI18n();
  const m = { Low: ["Low", "منخفض", "bg-forest-50 text-forest-700 border-forest/30"], Medium: ["Medium", "متوسط", "bg-[#F6EBC8] text-[#6D5516] border-[#D9BE6A]"], High: ["High", "مرتفع", "bg-clay-100 text-[#8a4423] border-clay/50"] }[cat];
  return <span className={clsx("inline-block rounded-sm border px-2.5 py-0.5 text-xs font-semibold", m[2])}>{L(m[0], m[1])}</span>;
}
export const catColor = { Low: "#3B5E4A", Medium: "#C9A227", High: "#B5683F" } as const;
export function Stat({ value, label }: { value: string; label: string }) {
  return <div><div className="font-display num text-4xl font-semibold text-forest sm:text-5xl">{value}</div><div className="mt-1 text-sm text-charcoal-500">{label}</div></div>;
}
