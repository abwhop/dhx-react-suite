import { useState, useRef, useEffect, useCallback } from "react";
import { injectStyles } from "../../styles";
import { useClickOutside } from "../../hooks";
import T from "../../tokens";

export interface MenuItem {
  id?:       string;
  value?:    string;
  icon?:     React.ReactNode;
  hotkey?:   string;
  disabled?: boolean;
  type?:     "separator";
  items?:    MenuItem[];
}

interface MenuDropdownProps {
  items:    MenuItem[];
  onSelect: (item: MenuItem) => void;
  style?:   React.CSSProperties;
}

export function MenuDropdown({ items, onSelect, style }: MenuDropdownProps) {
  const [hov, setHov] = useState<number | null>(null);
  return (
    <div className="dhx dhx-anim-fade" style={{ position: "absolute", top: "calc(100% + 4px)", left: 0, minWidth: 180, background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.r, boxShadow: T.shadowLg, zIndex: 200, padding: "4px 0", ...style }}>
      {items.map((item, i) => {
        if (item.type === "separator") return <div key={i} style={{ height: 1, background: T.border, margin: "4px 0" }} />;
        const isHov = hov === i;
        return (
          <div key={item.id || i} style={{ position: "relative" }} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
            <div onClick={() => !item.disabled && !item.items?.length && onSelect(item)}
              style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", cursor: item.disabled ? "not-allowed" : "pointer", fontSize: 13, color: item.disabled ? T.textMut : T.text, background: isHov && !item.disabled ? T.bg : "transparent", opacity: item.disabled ? .5 : 1 }}>
              {item.icon && <span style={{ fontSize: 15, width: 18, textAlign: "center" }}>{item.icon}</span>}
              <span style={{ flex: 1 }}>{item.value || item.id}</span>
              {item.hotkey && <span style={{ fontSize: 11, color: T.textMut }}>{item.hotkey}</span>}
              {item.items?.length ? <span style={{ fontSize: 10, color: T.textMut }}>▶</span> : null}
            </div>
            {isHov && item.items?.length ? <MenuDropdown items={item.items} onSelect={onSelect} style={{ position: "absolute", left: "100%", top: -4 }} /> : null}
          </div>
        );
      })}
    </div>
  );
}

export interface MenuProps {
  items?:    MenuItem[];
  label?:    string;
  onSelect?: (item: MenuItem) => void;
  style?:    React.CSSProperties;
}

export function Menu({ items = [], label = "Menu", onSelect, style }: MenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(injectStyles, []);
  useClickOutside(ref, useCallback(() => setOpen(false), []));
  return (
    <div ref={ref} className="dhx" style={{ position: "relative", display: "inline-block", ...style }}>
      <button className="dhx dhx-btn dhx-btn-secondary" onClick={() => setOpen(o => !o)}>
        {label} <span style={{ fontSize: 10 }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && <MenuDropdown items={items} onSelect={(item) => { onSelect?.(item); setOpen(false); }} />}
    </div>
  );
}

export interface ContextMenuProps {
  items?:    MenuItem[];
  onSelect?: (item: MenuItem) => void;
  children:  React.ReactNode;
}

export function ContextMenu({ items = [], onSelect, children }: ContextMenuProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(injectStyles, []);
  useClickOutside(ref, useCallback(() => setPos(null), []));
  const show = (e: React.MouseEvent) => { e.preventDefault(); setPos({ x: e.clientX, y: e.clientY }); };
  return (
    <div ref={ref} onContextMenu={show} style={{ position: "relative", display: "contents" }}>
      {children}
      {pos && (
        <div style={{ position: "fixed", left: pos.x, top: pos.y, zIndex: 9999 }}>
          <MenuDropdown items={items} onSelect={(item) => { onSelect?.(item); setPos(null); }} />
        </div>
      )}
    </div>
  );
}
