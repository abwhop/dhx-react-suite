import { useState, useRef, useEffect, useCallback } from "react";
import { injectStyles } from "../../styles";
import { useClickOutside } from "../../hooks";
import { MenuDropdown, MenuItem } from "../Menu";
import T from "../../tokens";

export interface ToolbarItem {
  id?:          string;
  type?:        "navItem" | "separator" | "spacer" | "input" | "select" | "imageButton";
  value?:       string;
  text?:        string;        // alias for value (backward compat)
  icon?:        React.ReactNode;
  src?:         string;        // imageButton avatar
  items?:       MenuItem[];    // dropdown
  width?:       number;
  placeholder?: string;
  tooltip?:     string;
  twoState?:    boolean;
  active?:      boolean;
  group?:       string;        // radio-group id
  disabled?:    boolean;
  hidden?:      boolean;
  count?:       number;        // notification badge
  label?:       string;        // prefix label for input/select
  options?:     { value: string; label: string }[];
  onClick?:     (id: string) => void;
  onChange?:    (value: string) => void;
}

export interface ToolbarProps {
  items?:     ToolbarItem[];
  onAction?:  (id: string) => void;
  style?:     React.CSSProperties;
}

function Badge({ count }: { count: number }) {
  return (
    <span style={{
      position: "absolute", top: 2, right: 2,
      minWidth: 16, height: 16,
      background: T.danger, color: "#fff",
      borderRadius: 8, fontSize: 10, fontWeight: 700,
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "0 3px", lineHeight: 1, pointerEvents: "none",
    }}>
      {count}
    </span>
  );
}

export function Toolbar({ items = [], onAction, style }: ToolbarProps) {
  const [openMenu,    setOpenMenu]    = useState<number | null>(null);
  const [activeItems, setActiveItems] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    items.forEach(item => {
      if (item.id && (item.twoState || item.group) && item.active) init[item.id] = true;
    });
    return init;
  });
  const ref = useRef<HTMLDivElement>(null);
  useEffect(injectStyles, []);
  useClickOutside(ref as React.RefObject<HTMLDivElement>, useCallback(() => setOpenMenu(null), []));

  const handleClick = (item: ToolbarItem, i: number) => {
    if (item.disabled) return;

    // twoState toggle
    if (item.twoState && item.id) {
      setActiveItems(s => ({ ...s, [item.id!]: !s[item.id!] }));
    }

    // radio group
    if (item.group && item.id) {
      setActiveItems(s => {
        const ns = { ...s };
        items.forEach(it => { if (it.group === item.group && it.id) ns[it.id] = false; });
        ns[item.id!] = true;
        return ns;
      });
    }

    // dropdown
    if (item.items?.length) {
      setOpenMenu(prev => prev === i ? null : i);
      return;
    }

    item.onClick?.(item.id || "");
    onAction?.(item.id || "");
  };

  const renderItem = (item: ToolbarItem, i: number): React.ReactNode => {
    if (item.hidden) return null;

    /* ── separator ── */
    if (item.type === "separator") return (
      <div key={i} style={{ width: 1, background: T.border, margin: "6px 4px", alignSelf: "stretch" }} />
    );

    /* ── spacer ── */
    if (item.type === "spacer") return <div key={i} style={{ flex: 1 }} />;

    /* ── input ── */
    if (item.type === "input") return (
      <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {item.label && <span style={{ fontSize: 12, color: T.textSec, fontWeight: 500 }}>{item.label}</span>}
        <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
          {item.icon && (
            <span style={{ position: "absolute", left: 8, color: T.textMut, fontSize: 15, pointerEvents: "none", zIndex: 1 }}>
              {item.icon}
            </span>
          )}
          <input
            className="dhx dhx-input"
            style={{ width: item.width || 140, height: 28, paddingLeft: item.icon ? 30 : undefined }}
            placeholder={item.placeholder}
            defaultValue={item.value}
            onChange={e => item.onChange?.(e.target.value)}
          />
        </div>
      </div>
    );

    /* ── select ── */
    if (item.type === "select") return (
      <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {item.label && <span style={{ fontSize: 12, color: T.textSec, fontWeight: 500 }}>{item.label}</span>}
        <select
          className="dhx dhx-input"
          style={{ width: item.width || 100, height: 28, cursor: "pointer" }}
          defaultValue={item.value}
          onChange={e => item.onChange?.(e.target.value)}
        >
          {item.options?.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>
    );

    /* ── imageButton ── */
    if (item.type === "imageButton") return (
      <button
        key={i}
        title={item.tooltip}
        disabled={item.disabled}
        style={{
          position: "relative", width: 32, height: 32, padding: 2,
          border: "none", borderRadius: "50%", overflow: "hidden",
          cursor: item.disabled ? "not-allowed" : "pointer",
          background: "transparent", flexShrink: 0,
        }}
        onClick={() => handleClick(item, i)}
      >
        {item.src && <img src={item.src} alt={item.value || ""} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />}
        {item.count !== undefined && <Badge count={item.count} />}
      </button>
    );

    /* ── navItem (default) ── */
    const isActive   = !!(item.id && activeItems[item.id]);
    const label      = item.value ?? item.text;
    const hasDropdown = !!(item.items?.length);

    return (
      <div key={i} style={{ position: "relative" }}>
        <button
          className="dhx dhx-btn dhx-btn-ghost"
          title={item.tooltip}
          disabled={item.disabled}
          style={{
            height: 32, gap: 4,
            position: "relative",
            background: isActive ? T.primaryLt : "transparent",
            color: isActive ? T.primary : item.disabled ? T.textMut : T.text,
            opacity: item.disabled ? 0.55 : 1,
            cursor: item.disabled ? "not-allowed" : "pointer",
          }}
          onClick={() => handleClick(item, i)}
        >
          {item.icon && <span style={{ fontSize: 16 }}>{item.icon}</span>}
          {label && <span style={{ fontSize: 13 }}>{label}</span>}
          {hasDropdown && <span style={{ fontSize: 9, opacity: 0.55, marginLeft: 2 }}>▼</span>}
          {item.count !== undefined && <Badge count={item.count} />}
        </button>

        {hasDropdown && openMenu === i && (
          <MenuDropdown
            items={item.items!}
            onSelect={() => setOpenMenu(null)}
            style={{ top: "100%", left: 0 }}
          />
        )}
      </div>
    );
  };

  return (
    <div
      ref={ref}
      className="dhx"
      style={{
        display: "flex", alignItems: "center", gap: 2,
        padding: "4px 8px", background: T.surface,
        borderBottom: `1px solid ${T.border}`,
        minHeight: 44, flexWrap: "wrap",
        ...style,
      }}
    >
      {items.map(renderItem)}
    </div>
  );
}
