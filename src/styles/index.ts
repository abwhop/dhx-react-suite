import T from "../tokens";

const STYLE_ID = "dhx-react-styles";

/** Injects a single <style> tag into <head>. Safe to call multiple times. */
export function injectStyles(): void {
  if (typeof document === "undefined") return;
  if (document.getElementById(STYLE_ID)) return;
  const s = document.createElement("style");
  s.id = STYLE_ID;
  s.textContent = `
    *,*::before,*::after{box-sizing:border-box}
    .dhx{font-family:${T.font};font-size:14px;color:${T.text}}
    .dhx *{box-sizing:border-box}
    .dhx-scroll::-webkit-scrollbar{width:6px;height:6px}
    .dhx-scroll::-webkit-scrollbar-track{background:${T.bg}}
    .dhx-scroll::-webkit-scrollbar-thumb{background:${T.borderDk};border-radius:3px}
    .dhx-scroll::-webkit-scrollbar-thumb:hover{background:${T.textMut}}
    @keyframes dhx-fade{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}
    @keyframes dhx-spin{to{transform:rotate(360deg)}}
    @keyframes dhx-toast{from{opacity:0;transform:translateX(110%)}to{opacity:1;transform:translateX(0)}}
    @keyframes dhx-pulse{0%,100%{opacity:1}50%{opacity:.5}}
    .dhx-anim-fade{animation:dhx-fade .15s ease}
    .dhx-btn{display:inline-flex;align-items:center;gap:5px;padding:0 12px;height:32px;border-radius:${T.r};border:1px solid transparent;cursor:pointer;font-size:13px;font-family:inherit;font-weight:500;transition:all .15s ease;outline:none;white-space:nowrap;user-select:none}
    .dhx-btn:focus-visible{box-shadow:0 0 0 3px ${T.primary}33}
    .dhx-btn-primary{background:${T.primary};color:#fff;border-color:${T.primary}}
    .dhx-btn-primary:hover{background:${T.primaryDk};border-color:${T.primaryDk}}
    .dhx-btn-secondary{background:${T.surface};color:${T.text};border-color:${T.border}}
    .dhx-btn-secondary:hover{background:${T.bg};border-color:${T.borderDk}}
    .dhx-btn-ghost{background:transparent;color:${T.textSec};border-color:transparent}
    .dhx-btn-ghost:hover{background:${T.bg};color:${T.text}}
    .dhx-btn-danger{background:${T.danger};color:#fff;border-color:${T.danger}}
    .dhx-btn-danger:hover{background:#c62828;border-color:#c62828}
    .dhx-btn:disabled{opacity:.45;cursor:not-allowed}
    .dhx-input{width:100%;height:32px;padding:0 10px;border:1px solid ${T.border};border-radius:${T.r};font-size:13px;font-family:inherit;color:${T.text};background:${T.surface};outline:none;transition:border-color .15s}
    .dhx-input:focus{border-color:${T.primary};box-shadow:0 0 0 3px ${T.primary}22}
    .dhx-input:disabled{background:${T.bg};color:${T.textMut};cursor:not-allowed}
    .dhx-input-wrap{position:relative;width:100%}
    .dhx-input-wrap .dhx-input-icon{position:absolute;left:9px;top:50%;transform:translateY(-50%);color:${T.textMut};pointer-events:none}
    .dhx-input-wrap .dhx-input--with-icon{padding-left:30px}
    .dhx-label{display:block;font-size:12px;font-weight:600;color:${T.textSec};margin-bottom:5px;letter-spacing:.02em}
    .dhx-form-group{margin-bottom:14px}
    .dhx-card{background:${T.surface};border:1px solid ${T.border};border-radius:${T.rMd};box-shadow:${T.shadow}}
    .dhx-card-padded{padding:16px}
    .dhx-divider{border:none;border-top:1px solid ${T.border};margin:0}
    .dhx-tag{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:20px;font-size:11px;font-weight:600}
    .dhx-tag-primary{background:${T.primaryLt};color:${T.primaryDk}}
    .dhx-tag-success{background:#e8f5e9;color:#1b5e20}
    .dhx-tag-danger{background:#ffebee;color:#b71c1c}
    .dhx-tag-warning{background:#fff3e0;color:#e65100}
  `;
  document.head.appendChild(s);
}
