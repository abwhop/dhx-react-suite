import { useState, useEffect } from "react";
import { injectStyles } from "../../styles";
import T from "../../tokens";

export interface TimeValue { h: number; m: number; ampm?: "AM" | "PM"; }

export interface TimepickerProps {
  value?:      TimeValue;
  onChange?:   (value: TimeValue) => void;
  timeFormat?: 12 | 24;
  controls?:   boolean;
  minuteStep?: number;
  style?:      React.CSSProperties;
}

export function Timepicker({ value, onChange, timeFormat = 12, controls = false, minuteStep = 5, style }: TimepickerProps) {
  const [h,       setH]       = useState(value?.h ?? (timeFormat === 24 ? 0 : 12));
  const [m,       setM]       = useState(value?.m ?? 0);
  const [ampm,    setAmpm]    = useState<"AM" | "PM">(value?.ampm ?? "AM");
  const [pending, setPending] = useState<TimeValue | null>(null);
  useEffect(injectStyles, []);

  const hours = timeFormat === 24
    ? Array.from({ length: 24 }, (_, i) => i)
    : Array.from({ length: 12 }, (_, i) => i + 1);
  const mins = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, i) => i * minuteStep);

  const handleChange = (newH: number, newM: number, newAmpm: "AM" | "PM") => {
    const val: TimeValue = timeFormat === 24 ? { h: newH, m: newM } : { h: newH, m: newM, ampm: newAmpm };
    if (controls) setPending(val);
    else onChange?.(val);
  };

  const handleCancel = () => {
    setPending(null);
    setH(value?.h ?? (timeFormat === 24 ? 0 : 12));
    setM(value?.m ?? 0);
    setAmpm(value?.ampm ?? "AM");
  };

  const colStyle = { display: "flex", flexDirection: "column" as const, alignItems: "center" as const, gap: 4 };
  const cellStyle = (active: boolean): React.CSSProperties => ({
    height: 32, display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", fontSize: 13,
    fontWeight: active ? 700 : 400,
    background: active ? T.primaryLt : "transparent",
    color: active ? T.primary : T.text,
  });

  return (
    <div className="dhx" style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.rMd, padding: 16, display: "inline-block", boxShadow: T.shadow, ...style }}>
      <div style={{ display: "flex", gap: 8, alignItems: "stretch" }}>
        <div style={colStyle}>
          <span style={{ fontSize: 11, fontWeight: 600, color: T.textMut }}>Hours</span>
          <div className="dhx-scroll" style={{ height: 160, overflowY: "auto", width: 48, border: `1px solid ${T.border}`, borderRadius: T.r }}>
            {hours.map(v => (
              <div key={v} onClick={() => { setH(v); handleChange(v, m, ampm); }}
                style={cellStyle(h === v)}
                onMouseEnter={e => h !== v && (e.currentTarget.style.background = T.bg)}
                onMouseLeave={e => h !== v && (e.currentTarget.style.background = "transparent")}>
                {String(v).padStart(2, "0")}
              </div>
            ))}
          </div>
        </div>

        <div style={colStyle}>
          <span style={{ fontSize: 11, fontWeight: 600, color: T.textMut }}>Minutes</span>
          <div className="dhx-scroll" style={{ height: 160, overflowY: "auto", width: 48, border: `1px solid ${T.border}`, borderRadius: T.r }}>
            {mins.map(v => (
              <div key={v} onClick={() => { setM(v); handleChange(h, v, ampm); }}
                style={cellStyle(m === v)}
                onMouseEnter={e => m !== v && (e.currentTarget.style.background = T.bg)}
                onMouseLeave={e => m !== v && (e.currentTarget.style.background = "transparent")}>
                {String(v).padStart(2, "0")}
              </div>
            ))}
          </div>
        </div>

        {timeFormat === 12 && (
          <div style={colStyle}>
            <span style={{ fontSize: 11, fontWeight: 600, color: T.textMut }}>AM/PM</span>
            <div style={{ display: "flex", flexDirection: "column", border: `1px solid ${T.border}`, borderRadius: T.r, overflow: "hidden" }}>
              {(["AM", "PM"] as const).map(v => (
                <div key={v} onClick={() => { setAmpm(v); handleChange(h, m, v); }}
                  style={{ height: 40, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: "0 12px", fontSize: 13, fontWeight: ampm === v ? 700 : 400, background: ampm === v ? T.primary : T.surface, color: ampm === v ? "#fff" : T.text }}>
                  {v}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div style={{ textAlign: "center", marginTop: 12, fontSize: 22, fontWeight: 700, color: T.primary, letterSpacing: 2 }}>
        {String(h).padStart(2, "0")}:{String(m).padStart(2, "0")}{timeFormat === 12 ? ` ${ampm}` : ""}
      </div>

      {controls && (
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 12 }}>
          <button className="dhx dhx-btn dhx-btn-secondary" onClick={handleCancel}>Cancel</button>
          <button className="dhx dhx-btn dhx-btn-primary" onClick={() => {
            const val = pending ?? (timeFormat === 24 ? { h, m } : { h, m, ampm });
            onChange?.(val);
          }}>Apply</button>
        </div>
      )}
    </div>
  );
}
