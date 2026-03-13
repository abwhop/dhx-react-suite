import { useState, useEffect } from "react";
import { injectStyles } from "../../styles";
import T from "../../tokens";

export interface CalendarProps {
  value?:      Date | [Date, Date] | null;
  range?:      boolean;
  timepicker?: boolean;
  onChange?:   (value: Date | [Date, Date]) => void;
  style?:      React.CSSProperties;
}

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS   = ["Su","Mo","Tu","We","Th","Fr","Sa"];

export function Calendar({ value, range = false, timepicker = false, onChange, style }: CalendarProps) {
  const today   = new Date();
  const initDate = value ? new Date(Array.isArray(value) ? value[0] : value) : today;
  const [view,     setView]     = useState(initDate);
  const [selected, setSelected] = useState<Date | [Date | null, Date | null] | null>(value ?? (range ? [null, null] : null));
  const [hovDate,  setHovDate]  = useState<Date | null>(null);
  const [time,     setTime]     = useState({ h: 0, m: 0 });
  useEffect(injectStyles, []);

  const year = view.getFullYear(); const month = view.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  const isToday    = (d: Date) => d.toDateString() === today.toDateString();
  const isSelected = (d: Date) => {
    if (!selected) return false;
    if (range && Array.isArray(selected)) {
      const [s, e] = selected as [Date | null, Date | null];
      if (!s) return false;
      const dv = d.getTime();
      if (!e) return d.toDateString() === s.toDateString();
      return dv >= s.getTime() && dv <= e.getTime();
    }
    return d.toDateString() === (selected as Date).toDateString();
  };

  const handleDay = (d: Date) => {
    if (range) {
      const [s, e] = Array.isArray(selected) ? (selected as [Date | null, Date | null]) : [null, null];
      if (!s || e) { setSelected([d, null]); }
      else {
        const sorted: [Date, Date] = d < s ? [d, s] : [s, d];
        setSelected(sorted); onChange?.(sorted);
      }
    } else { setSelected(d); onChange?.(d); }
  };

  return (
    <div className="dhx" style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.rMd, padding: 16, display: "inline-block", boxShadow: T.shadow, ...style }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <button onClick={() => setView(v => new Date(v.getFullYear(), v.getMonth() - 1, 1))} className="dhx dhx-btn dhx-btn-ghost" style={{ height: 28, padding: "0 8px", fontSize: 16 }}>‹</button>
        <div style={{ fontWeight: 700, fontSize: 14 }}>{MONTHS[month]} {year}</div>
        <button onClick={() => setView(v => new Date(v.getFullYear(), v.getMonth() + 1, 1))} className="dhx dhx-btn dhx-btn-ghost" style={{ height: 28, padding: "0 8px", fontSize: 16 }}>›</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 32px)", gap: 2 }}>
        {DAYS.map(d => <div key={d} style={{ textAlign: "center", fontSize: 11, fontWeight: 600, color: T.textMut, paddingBottom: 4 }}>{d}</div>)}
        {cells.map((d, i) => {
          const sel  = d ? isSelected(d) : false;
          const isHov = d && hovDate && d.toDateString() === hovDate.toDateString();
          return (
            <div key={i} onClick={() => d && handleDay(d)} onMouseEnter={() => d && setHovDate(d)} onMouseLeave={() => setHovDate(null)}
              style={{ width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: T.r, cursor: d ? "pointer" : "default", fontSize: 12, fontWeight: d && isToday(d) ? 700 : 400, background: sel ? T.primary : isHov ? T.bg : "transparent", color: sel ? "#fff" : d && isToday(d) ? T.primary : d ? T.text : "transparent", border: d && isToday(d) && !sel ? `1px solid ${T.primary}` : "1px solid transparent", transition: "all .1s" }}>
              {d?.getDate()}
            </div>
          );
        })}
      </div>
      {timepicker && (
        <div style={{ borderTop: `1px solid ${T.border}`, marginTop: 12, paddingTop: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <input type="number" min={0} max={23} value={time.h} onChange={e => setTime(t => ({ ...t, h: +e.target.value }))} className="dhx dhx-input" style={{ width: 50, textAlign: "center" }} />
          <span style={{ fontWeight: 700, color: T.textSec }}>:</span>
          <input type="number" min={0} max={59} value={time.m} onChange={e => setTime(t => ({ ...t, m: +e.target.value }))} className="dhx dhx-input" style={{ width: 50, textAlign: "center" }} />
        </div>
      )}
    </div>
  );
}
