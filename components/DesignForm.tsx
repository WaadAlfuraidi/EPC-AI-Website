"use client";
import { useState } from "react";
import { Info } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/lib/i18n";
import { GRID, SHAPES, geometryOf, type Design } from "@/lib/demo";
import { IsoCourtyard } from "./Iso";
import type { useLookup } from "@/lib/useLookup";

function Tip({ text }: { text: string }) {
  const [o, setO] = useState(false);
  return (
    <span className="relative inline-flex">
      <button type="button" onMouseEnter={() => setO(true)} onMouseLeave={() => setO(false)} onFocus={() => setO(true)} onBlur={() => setO(false)} aria-label={text} className="text-charcoal-400 hover:text-forest"><Info size={14} /></button>
      {o && <span role="tooltip" className="absolute bottom-full start-1/2 z-20 mb-2 w-60 -translate-x-1/2 rounded-md bg-charcoal px-3 py-2 text-xs font-normal leading-relaxed text-ivory shadow-lg rtl:translate-x-1/2">{text}</span>}
    </span>
  );
}

export function DesignForm({ d, onChange, lk, compact = false }: { d: Design; onChange: (d: Design) => void; lk: ReturnType<typeof useLookup>["lk"]; compact?: boolean }) {
  const { L, num } = useI18n();
  const geo = lk ? geometryOf(lk, d) : null;
  const set = <K extends keyof Design>(k: K, v: Design[K]) => onChange({ ...d, [k]: v });
  const Sel = ({ id, label, tip, value, opts, onSet, fmt }: { id: string; label: string; tip: string; value: number; opts: number[]; onSet: (v: number) => void; fmt?: (v: number) => string }) => (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-center gap-1.5 text-[13px] font-medium"><span dir="ltr">{label}</span><Tip text={tip} /></label>
      <select id={id} className="field" value={value} onChange={(e) => onSet(Number(e.target.value))}>{opts.map((o) => <option key={o} value={o}>{fmt ? fmt(o) : o}</option>)}</select>
    </div>
  );
  const p = compact ? "c" : "m";
  return (
    <div>
      <fieldset>
        <legend className="mb-2 text-[13px] font-medium">{L("Courtyard type", "نوع الفناء")}</legend>
        <div className={clsx("grid grid-cols-3 gap-2")}>
          {SHAPES.map((s) => (
            <button type="button" key={s} onClick={() => set("shape", s)} aria-pressed={d.shape === s} className={clsx("rounded-md border p-2 text-center transition", d.shape === s ? "border-forest bg-forest-50 ring-1 ring-forest" : "border-charcoal/15 hover:bg-forest/5")}>
              <IsoCourtyard shape={s} height={2.5} className={compact ? "mx-auto h-12 w-full" : "mx-auto h-16 w-full sm:h-20"} />
              <span className="mt-1 block text-xs font-semibold" dir="ltr">{s}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <div className={clsx("mt-5 grid gap-4", compact ? "grid-cols-2" : "sm:grid-cols-2")}>
        <Sel id={`${p}-w`} label="WIDTH" tip={L("Building footprint width. Only values present in the EDCS dataset are offered. Units are not stated in the dataset table.", "عرض مسقط المبنى. تُعرض فقط القيم الموجودة في EDCS. الوحدات غير مذكورة في جدول البيانات.")} value={d.width} opts={GRID.WIDTH} onSet={(v) => set("width", v)} />
        <Sel id={`${p}-l`} label="LENGTH" tip={L("Building footprint length. Only values present in EDCS are offered.", "طول مسقط المبنى. تُعرض فقط القيم الموجودة في EDCS.")} value={d.length} opts={GRID.LENGTH} onSet={(v) => set("length", v)} />
        <Sel id={`${p}-h`} label="HEIGHT" tip={L("Building height (HIGHT in the dataset). Only 3 values exist in EDCS.", "ارتفاع المبنى (HIGHT في البيانات). توجد 3 قيم فقط في EDCS.")} value={d.height} opts={GRID.HIGHT} onSet={(v) => set("height", v)} />
        <Sel id={`${p}-o`} label="ORIENTATION" tip={L("Building rotation in 45° steps. The reference direction is not documented in the dataset.", "دوران المبنى بخطوات 45°. اتجاه المرجع غير موثّق في البيانات.")} value={d.orientation} opts={GRID.ORIENTATION} onSet={(v) => set("orientation", v)} fmt={(v) => `${v}°`} />
        <Sel id={`${p}-r`} label="WINDOWS_RATIO" tip={L("Share of the facade that is windows (0.1 = 10%).", "نسبة النوافذ من الواجهة (0.1 = 10%).")} value={d.windows} opts={GRID.WINDOWS_RATIO} onSet={(v) => set("windows", v)} fmt={(v) => v.toFixed(1)} />
        <div className="contents">
          {([["FORM_FACTOR", geo?.formFactor, L("Compactness index. In EDCS it is fixed by shape, width, length and height, so it is filled in automatically.", "مؤشر الاكتناز. في EDCS تحدده قيم الشكل والعرض والطول والارتفاع، لذا يُملأ تلقائيًا.")], ["S_V_RATIO", geo?.svRatio, L("Surface-to-volume ratio. Filled in automatically from the dataset for the chosen shape and dimensions.", "نسبة السطح إلى الحجم. تُملأ تلقائيًا من البيانات للشكل والأبعاد المختارة.")]] as const).map(([n, v, tip]) => (
            <div key={n}><div className="mb-1.5 flex items-center gap-1.5 text-[13px] font-medium"><span dir="ltr">{n}</span><Tip text={tip} /></div><div className="field num bg-ivory-200 text-charcoal-500" aria-readonly>{v != null ? num(v, 4) : "…"}</div></div>
          ))}
        </div>
      </div>
    </div>
  );
}
