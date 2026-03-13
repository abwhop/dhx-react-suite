import { useState, useEffect } from "react";
import { injectStyles } from "../../styles";
import T from "../../tokens";

export interface SliderProps {
  min?:      number;
  max?:      number;
  step?:     number;
  value?:    number | [number, number];
  range?:    boolean;
  label?:    string;
  tick?:     boolean;
  disabled?: boolean;
  onChange?: (value: number | [number, number]) => void;
  style?:    React.CSSProperties;
}

export function Slider({ min = 0, max = 100, step = 1, value: valueProp, range = false, label, tick, disabled = false, onChange, style }: SliderProps) {
  const [value, setValue] = useState<number | [number, number]>(valueProp ?? (range ? [min, max] : min));
  useEffect(injectStyles, []);

  const update = (i: number, v: number) => {
    if (disabled) return;
    if (range) {
      const nv = [...(value as [number, number])] as [number, number];
      nv[i] = v; setValue(nv); onChange?.(nv);
    } else { setValue(v); onChange?.(v); }
  };

  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  const arr  = range ? (value as [number, number]) : [value as number];
  const trackFill: React.CSSProperties = range
    ? { left: `${pct(arr[0])}%`, width: `${pct(arr[1]) - pct(arr[0])}%` }
    : { left: 0, width: `${pct(arr[0])}%` };

  const trackColor = disabled ? T.border : T.primary;

  return (
    <div className="dhx" style={{ width: "100%", opacity: disabled ? 0.5 : 1, ...style }}>
      {label && <label className="dhx dhx-label">{label}</label>}
      <div style={{ position: "relative", height: 36, display: "flex", alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, height: 4, background: T.border, borderRadius: 2 }}>
          <div style={{ position: "absolute", ...trackFill, height: "100%", background: trackColor, borderRadius: 2 }} />
          {arr.map((v, i) => (
            <input key={i} type="range" min={min} max={max} step={step} value={v} disabled={disabled}
              onChange={e => { const nv = +e.target.value; if (range && i === 0 && nv >= (value as [number,number])[1]) return; if (range && i === 1 && nv <= (value as [number,number])[0]) return; update(i, nv); }}
              style={{ position: "absolute", width: "100%", height: "100%", opacity: 0, cursor: disabled ? "not-allowed" : "pointer", top: 0, left: 0, margin: 0 }} />
          ))}
          {arr.map((v, i) => (
            <div key={i} style={{ position: "absolute", left: `${pct(v)}%`, top: "50%", transform: "translate(-50%, -50%)", width: 16, height: 16, borderRadius: "50%", background: T.surface, border: `2px solid ${trackColor}`, boxShadow: "0 1px 4px rgba(0,0,0,.2)", pointerEvents: "none" }}>
              <div style={{ position: "absolute", bottom: "calc(100% + 6px)", left: "50%", transform: "translateX(-50%)", background: disabled ? T.textMut : T.primaryDk, color: "#fff", padding: "2px 6px", borderRadius: T.r, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
      {tick && <div style={{ display: "flex", justifyContent: "space-between", marginTop: 2 }}>{[min, Math.round((max+min)/2), max].map(v => <span key={v} style={{ fontSize: 10, color: T.textMut }}>{v}</span>)}</div>}
    </div>
  );
}
