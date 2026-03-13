import { useState, useRef, useEffect, useCallback } from "react";
import { injectStyles } from "../../styles";
import { useClickOutside } from "../../hooks";
import T from "../../tokens";

export type PopupPlacement = "bottom-start" | "bottom-end" | "top-start";

export interface PopupProps {
  trigger:    React.ReactNode;
  children?:  React.ReactNode;
  placement?: PopupPlacement;
  style?:     React.CSSProperties;
}

export function Popup({ trigger, children, placement = "bottom-start", style }: PopupProps) {
  const [open, setOpen]   = useState(false);
  const [pos,  setPos]    = useState<React.CSSProperties>({ top: "100%", left: 0 });
  const ref     = useRef<HTMLDivElement>(null);
  const trigRef = useRef<HTMLDivElement>(null);
  useEffect(injectStyles, []);
  useClickOutside(ref, useCallback(() => setOpen(false), []));

  const toggle = () => {
    setOpen(o => {
      if (!o && trigRef.current) {
        const r = trigRef.current.getBoundingClientRect();
        const placements: Record<PopupPlacement, React.CSSProperties> = {
          "bottom-start": { top: r.height + 4, left: 0 },
          "bottom-end":   { top: r.height + 4, right: 0, left: "auto" },
          "top-start":    { bottom: r.height + 4, top: "auto", left: 0 },
        };
        setPos(placements[placement] || placements["bottom-start"]);
      }
      return !o;
    });
  };

  return (
    <div ref={ref} className="dhx" style={{ position: "relative", display: "inline-block" }}>
      <div ref={trigRef} onClick={toggle}>{trigger}</div>
      {open && (
        <div className="dhx dhx-anim-fade" style={{ position: "absolute", ...pos, zIndex: 200, background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.rMd, boxShadow: T.shadowLg, ...style }}>
          {children}
        </div>
      )}
    </div>
  );
}
