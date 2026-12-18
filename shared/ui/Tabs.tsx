"use client";
import s from "./ui.module.css";

/** 위쪽 탭 줄. 예: <Tabs items={["신청", "신청 현황"]} value={tab} onChange={setTab} /> */
export function Tabs<T extends string>({ items, value, onChange }: { items: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="tablist" className={s.tabs}>
      {items.map((it) => (
        <button key={it} type="button" role="tab" aria-selected={it === value} className={s.tab} onClick={() => onChange(it)}>
          {it}
        </button>
      ))}
    </div>
  );
}
