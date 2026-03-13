import { useState, useEffect } from "react";
import { injectStyles } from "../../styles";
import T from "../../tokens";

type HSL = [number, number, number];

const PALETTE = ["#f44336","#e91e63","#9c27b0","#673ab7","#3f51b5","#2196f3","#03a9f4","#00bcd4","#009688","#4caf50","#8bc34a","#cddc39","#ffeb3b","#ffc107","#ff9800","#ff5722","#795548","#607d8b","#9e9e9e","#000000","#ffffff","#0288d1","#01579b","#43a047","#e53935","#f57c00"];

function hexToHsl(hex: string): HSL {
  const r = parseInt(hex.slice(1,3),16)/255, g = parseInt(hex.slice(3,5),16)/255, b = parseInt(hex.slice(5,7),16)/255;
  const max = Math.max(r,g,b), min = Math.min(r,g,b); let h = 0, s = 0; const l = (max+min)/2;
  if (max !== min) { const d = max-min; s = l > .5 ? d/(2-max-min) : d/(max+min); h = max === r ? ((g-b)/d + (g<b?6:0))/6 : max === g ? ((b-r)/d+2)/6 : ((r-g)/d+4)/6; }
  return [Math.round(h*360), Math.round(s*100), Math.round(l*100)];
}
function hslToHex(h: number, s: number, l: number): string {
  s /= 100; l /= 100;
  const a = s * Math.min(l, 1-l);
  const f = (n: number) => { const k = (n+h/30)%12; const c = l - a*Math.max(Math.min(k-3, 9-k, 1), -1); return Math.round(255*c).toString(16).padStart(2,"0"); };
  return "#" + f(0) + f(8) + f(4);
}

export interface ColorpickerProps {
  value?:    string;
  onChange?: (hex: string) => void;
  style?:    React.CSSProperties;
}

export function Colorpicker({ value = "#0288d1", onChange, style }: ColorpickerProps) {
  const [hsl, setHsl] = useState<HSL>(() => hexToHsl(value));
  const hex = hslToHex(...hsl);
  useEffect(injectStyles, []);
  const set = (h: HSL) => { setHsl(h); onChange?.(hslToHex(...h)); };

  return (
    <div className="dhx" style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.rMd, padding: 16, display: "inline-block", boxShadow: T.shadow, ...style }}>
      <div style={{ width: 200, height: 120, borderRadius: T.r, marginBottom: 12, background: `linear-gradient(to bottom, transparent, black), linear-gradient(to right, white, hsl(${hsl[0]},100%,50%))`, cursor: "crosshair" }} />
      {([["Hue", 0, 360, hsl[0]], ["Saturation", 0, 100, hsl[1]], ["Lightness", 0, 100, hsl[2]]] as [string, number, number, number][]).map(([lbl, mn, mx, val], idx) => (
        <div key={lbl} style={{ marginBottom: idx < 2 ? 8 : 12 }}>
          <div className="dhx dhx-label">{lbl}{idx > 0 ? ` (${val}%)` : ""}</div>
          <input type="range" min={mn} max={mx} value={val} onChange={e => { const nv = [...hsl] as HSL; nv[idx] = +e.target.value; set(nv); }} style={{ width: "100%", accentColor: T.primary }} />
        </div>
      ))}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: T.r, background: hex, border: `1px solid ${T.border}`, flexShrink: 0 }} />
        <input className="dhx dhx-input" style={{ flex: 1, fontFamily: "monospace", fontSize: 12 }} value={hex}
          onChange={e => { try { set(hexToHsl(e.target.value)); onChange?.(e.target.value); } catch { /* invalid hex */ } }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(13, 1fr)", gap: 3 }}>
        {PALETTE.map(c => (
          <div key={c} onClick={() => { setHsl(hexToHsl(c)); onChange?.(c); }}
            style={{ width: 14, height: 14, borderRadius: 2, background: c, cursor: "pointer", border: hex === c ? `2px solid ${T.text}` : "1px solid rgba(0,0,0,.15)", transition: "transform .1s" }}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.3)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")} />
        ))}
      </div>
    </div>
  );
}
