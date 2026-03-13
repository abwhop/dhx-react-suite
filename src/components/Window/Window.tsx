import { useState, useEffect, useCallback } from "react";
import { injectStyles } from "../../styles";
import { useDrag } from "../../hooks";
import T from "../../tokens";

export interface WindowProps {
  title?:       string;
  children?:    React.ReactNode;
  width?:       number | string;
  height?:      number | string;
  closable?:    boolean;
  movable?:     boolean;
  modal?:       boolean;
  defaultOpen?: boolean;
  footer?:      React.ReactNode;
  onClose?:     () => void;
  style?:       React.CSSProperties;
}

export function Window({ title, children, width = 480, height, closable = true, movable = true, modal = false, defaultOpen = true, footer, onClose, style }: WindowProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [pos,  setPos]  = useState({ x: 0, y: 0 });
  useEffect(injectStyles, []);

  const drag = useDrag(useCallback((x: number, y: number) => movable && setPos({ x, y }), [movable]));
  const handleClose = () => { setOpen(false); onClose?.(); };

  if (!open) return null;
  return (
    <>
      {modal && <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", zIndex: 900 }} onClick={closable ? handleClose : undefined} />}
      <div className="dhx" style={{ position: modal ? "fixed" : "absolute", left: "50%", top: "50%", transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`, width, ...(height ? { height } : {}), background: T.surface, borderRadius: T.rMd, boxShadow: T.shadowLg, zIndex: 901, display: "flex", flexDirection: "column", overflow: "hidden", ...style }}>
        <div onMouseDown={e => drag(e, pos.x, pos.y)} style={{ display: "flex", alignItems: "center", padding: "12px 16px", borderBottom: `1px solid ${T.border}`, cursor: movable ? "grab" : "default", background: T.bg, gap: 8, userSelect: "none" }}>
          <span style={{ flex: 1, fontWeight: 700, fontSize: 15 }}>{title}</span>
          {closable && <button onClick={handleClose} style={{ background: "none", border: "none", cursor: "pointer", width: 28, height: 28, borderRadius: T.r, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: T.textSec }}
            onMouseEnter={e => (e.currentTarget.style.background = T.border)} onMouseLeave={e => (e.currentTarget.style.background = "none")}>×</button>}
        </div>
        <div className="dhx-scroll" style={{ flex: 1, minHeight: 0, padding: 20, overflowY: "auto" }}>{children}</div>
        {footer && <div style={{ padding: "12px 16px", borderTop: `1px solid ${T.border}`, display: "flex", justifyContent: "flex-end", gap: 8, background: T.bg }}>{footer}</div>}
      </div>
    </>
  );
}
