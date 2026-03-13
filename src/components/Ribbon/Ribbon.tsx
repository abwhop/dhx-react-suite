import { useState, useRef, useEffect, useCallback } from "react";
import { injectStyles } from "../../styles";
import { useClickOutside } from "../../hooks";
import { MenuDropdown, MenuItem } from "../Menu";
import T from "../../tokens";

export type DHXColor      = "danger" | "secondary" | "primary" | "success";
export type RibbonItemSize = "auto" | "medium" | "small";

export interface RibbonSubItem {
  id?:          string;
  type?:        "button" | "navItem" | "imageButton" | "separator" | "sep"
                | "spacer" | "title" | "input" | "selectButton" | "customHTML";
  value?:       string;
  text?:        string;        // alias for value (backward compat)
  html?:        string;        // HTML content alternative to value
  icon?:        React.ReactNode;
  src?:         string;        // imageButton image URL
  size?:        RibbonItemSize;
  color?:       DHXColor;      // button background color variant
  view?:        "flat" | "link";
  circle?:      boolean;       // circular button shape
  loading?:     boolean;       // show spinner instead of icon
  active?:      boolean;
  twoState?:    boolean;
  group?:       string;
  disabled?:    boolean;
  hidden?:      boolean;
  tooltip?:     string;
  hotkey?:      string;        // keyboard shortcut hint shown in tooltip
  label?:       string;        // prefix label for input fields
  placeholder?: string;
  width?:       number;
  count?:       number;
  countColor?:  DHXColor;
  items?:       MenuItem[];    // dropdown menu items
  css?:         string | string[];
  onClick?:     (item: RibbonSubItem) => void;
  onChange?:    (value: string) => void;
  onBlur?:      (value: string) => void;
  onFocus?:     (value: string) => void;
}

export interface RibbonBlock {
  type:       "block";
  id?:        string;
  title?:     string;
  label?:     string;   // alias for title (backward compat)
  direction?: "col" | "row";
  css?:       string | string[];
  disabled?:  boolean;
  hidden?:    boolean;
  items?:     (RibbonSubItem | RibbonBlock)[];
}

export type RibbonItem = RibbonSubItem | RibbonBlock;

export interface RibbonProps {
  items?:         RibbonItem[];
  css?:           string;
  menuCss?:       string;
  style?:         React.CSSProperties;
  onAction?:      (id: string, item: RibbonSubItem) => void;
  onInputChange?: (id: string, value: string) => void;
  onInputBlur?:   (id: string, value: string) => void;
  onInputFocus?:  (id: string, value: string) => void;
  onOpenMenu?:    (id: string) => void;
}

/* ── Helpers ──────────────────────────────────────────────────────────── */

function collectAll(items: (RibbonSubItem | RibbonBlock)[]): RibbonSubItem[] {
  const result: RibbonSubItem[] = [];
  for (const item of items) {
    if (item.type === "block") {
      result.push(...collectAll((item as RibbonBlock).items || []));
    } else {
      result.push(item as RibbonSubItem);
    }
  }
  return result;
}

function badgeBg(c?: DHXColor): string {
  if (c === "primary")   return T.primary;
  if (c === "success")   return T.success;
  if (c === "secondary") return T.borderDk;
  return T.danger; // default
}

function btnColorStyle(color?: DHXColor, isActive?: boolean): React.CSSProperties {
  switch (color) {
    case "primary":   return { background: T.primary,  color: "#fff", borderColor: T.primary };
    case "danger":    return { background: T.danger,   color: "#fff", borderColor: T.danger  };
    case "success":   return { background: T.success,  color: "#fff", borderColor: T.success };
    case "secondary": return { background: T.bg,       color: T.text, borderColor: T.border  };
    default: return isActive ? { background: T.primaryLt, color: T.primary } : {};
  }
}

/* ── Component ─────────────────────────────────────────────────────────── */

export function Ribbon({
  items = [], css: cssProp, menuCss, style,
  onAction, onInputChange, onInputBlur, onInputFocus, onOpenMenu,
}: RibbonProps) {
  useEffect(injectStyles, []);

  const [activeMap,     setActiveMap]     = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    for (const si of collectAll(items)) {
      if (si.id) map[si.id] = !!si.active;
    }
    return map;
  });
  const [openDropdown, setOpenDropdown]  = useState<string | null>(null);
  const [selectValues, setSelectValues]  = useState<Record<string, string>>(() => {
    const vals: Record<string, string> = {};
    for (const si of collectAll(items)) {
      if ((si.type === "selectButton") && si.id && si.value) vals[si.id] = si.value;
    }
    return vals;
  });

  const allItems = collectAll(items);
  const ref = useRef<HTMLDivElement>(null);
  useClickOutside(ref as React.RefObject<HTMLDivElement>, useCallback(() => setOpenDropdown(null), []));

  const handleClick = (si: RibbonSubItem) => {
    if (si.disabled) return;
    if (si.id) {
      if (si.group) {
        const sameGroup = allItems.filter(s => s.group === si.group && s.id);
        setActiveMap(prev => {
          const next = { ...prev };
          for (const s of sameGroup) next[s.id!] = false;
          next[si.id!] = true;
          return next;
        });
      } else if (si.twoState) {
        setActiveMap(prev => ({ ...prev, [si.id!]: !prev[si.id!] }));
      }
      if (si.items?.length) {
        const key = si.id;
        setOpenDropdown(prev => prev === key ? null : key);
        onOpenMenu?.(si.id);
        return;
      }
    }
    si.onClick?.(si);
    if (si.id) onAction?.(si.id, si);
  };

  /* ── Badge ─────────────────────────────────────────────────────────── */
  const Badge = ({ count, color }: { count: number; color?: DHXColor }) => (
    <span style={{
      position: "absolute", top: 2, right: 2,
      minWidth: 14, height: 14,
      background: badgeBg(color), color: "#fff",
      borderRadius: 7, fontSize: 9, fontWeight: 700,
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "0 2px", pointerEvents: "none",
    }}>
      {count > 99 ? "99+" : count}
    </span>
  );

  /* ── Button / NavItem ──────────────────────────────────────────────── */
  const renderButton = (si: RibbonSubItem, key: string | number): React.ReactNode => {
    const isActive    = si.id !== undefined ? (activeMap[si.id] ?? !!si.active) : !!si.active;
    const label       = si.value ?? si.text;
    const sizeLevel   = si.size ?? "medium";
    const isLarge     = sizeLevel === "auto";
    const isSmall     = sizeLevel === "small";
    const hasDropdown = !!(si.items?.length);
    const isOpen      = si.id !== undefined && openDropdown === si.id;
    const colorStyle  = btnColorStyle(si.color, isActive && !si.color);

    const h   = isLarge ? undefined : isSmall ? 26 : 32;
    const ico = isLarge ? 22 : isSmall ? 13 : 16;

    const tooltipText = [si.tooltip, si.hotkey ? `(${si.hotkey})` : ""].filter(Boolean).join(" ");

    const circleStyle: React.CSSProperties = si.circle
      ? { borderRadius: "50%", padding: isLarge ? "8px" : "0", aspectRatio: "1", justifyContent: "center" }
      : {};

    const viewStyle: React.CSSProperties = si.view === "link"
      ? { background: "transparent", border: "none", textDecoration: "underline", padding: "0 4px" }
      : si.view === "flat"
      ? { borderRadius: 0 }
      : {};

    return (
      <div key={key} style={{ position: "relative", display: "flex" }}>
        <button
          title={tooltipText || undefined}
          disabled={si.disabled}
          className="dhx dhx-btn dhx-btn-ghost"
          style={{
            flexDirection:  isLarge ? "column" : "row",
            alignSelf:      isLarge ? "stretch" : "center",
            justifyContent: "center",
            minHeight:      isLarge ? 56 : h,
            height:         isLarge ? undefined : h,
            padding:        isLarge ? "6px 10px" : isSmall ? "0 6px" : "0 8px",
            gap:            isLarge ? 4 : 4,
            position:       "relative",
            background:     isActive && !si.color ? T.primaryLt : "transparent",
            color:          isActive && !si.color ? T.primary : si.disabled ? T.textMut : T.text,
            opacity:        si.disabled ? 0.55 : 1,
            cursor:         si.disabled ? "not-allowed" : "pointer",
            borderColor:    isOpen ? T.primary : undefined,
            ...colorStyle,
            ...circleStyle,
            ...viewStyle,
          }}
          onClick={() => handleClick(si)}
        >
          {/* Spinner for loading state */}
          {si.loading ? (
            <span style={{
              fontSize: ico, lineHeight: 1, flexShrink: 0,
              display: "inline-block",
              animation: "dhx-spin 1s linear infinite",
            }}>⟳</span>
          ) : si.icon && (
            <span style={{ fontSize: ico, lineHeight: 1, flexShrink: 0 }}>{si.icon}</span>
          )}

          {/* Label */}
          {label && !si.html && (
            <span style={{
              fontSize:   isLarge ? 10 : isSmall ? 11 : 12,
              maxWidth:   isLarge ? 64 : undefined,
              textAlign:  isLarge ? "center" : "left",
              lineHeight: isLarge ? 1.2 : 1,
              whiteSpace: isLarge ? "normal" : "nowrap",
            }}>{label}</span>
          )}

          {/* HTML content */}
          {si.html && <span dangerouslySetInnerHTML={{ __html: si.html }} />}

          {/* Dropdown arrow */}
          {hasDropdown && (
            <span style={{ fontSize: 8, opacity: 0.6, marginLeft: 1 }}>▼</span>
          )}

          {/* Hotkey hint (large buttons only) */}
          {si.hotkey && isLarge && (
            <span style={{ fontSize: 9, color: T.textMut, lineHeight: 1 }}>{si.hotkey}</span>
          )}

          {/* Badge */}
          {si.count !== undefined && <Badge count={si.count} color={si.countColor} />}
        </button>

        {/* Dropdown */}
        {hasDropdown && isOpen && (
          <MenuDropdown
            items={si.items!}
            onSelect={(mi) => {
              setOpenDropdown(null);
              if (mi.id) onAction?.(String(mi.id), si);
            }}
            style={{ top: "100%", left: 0, minWidth: 160 }}
          />
        )}
      </div>
    );
  };

  /* ── ImageButton ────────────────────────────────────────────────────── */
  const renderImageButton = (si: RibbonSubItem, key: string | number): React.ReactNode => {
    const sizeLevel = si.size ?? "medium";
    const sz = sizeLevel === "auto" ? 48 : sizeLevel === "small" ? 28 : 36;
    const isActive = si.id !== undefined ? (activeMap[si.id] ?? !!si.active) : !!si.active;
    return (
      <div key={key} style={{ position: "relative", display: "flex", alignSelf: "center" }}>
        <button
          title={si.tooltip}
          disabled={si.disabled}
          style={{
            width: sz, height: sz, padding: 2,
            border: isActive ? `2px solid ${T.primary}` : "2px solid transparent",
            borderRadius: "50%", overflow: "hidden",
            cursor: si.disabled ? "not-allowed" : "pointer",
            background: "transparent", flexShrink: 0,
            opacity: si.disabled ? 0.55 : 1,
          }}
          onClick={() => handleClick(si)}
        >
          {si.src && (
            <img src={si.src} alt={si.value || ""}
              style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />
          )}
          {si.count !== undefined && <Badge count={si.count} color={si.countColor} />}
        </button>
      </div>
    );
  };

  /* ── SelectButton ───────────────────────────────────────────────────── */
  const renderSelectButton = (si: RibbonSubItem, key: string | number): React.ReactNode => {
    const isOpen = si.id !== undefined && openDropdown === (`sel:${si.id}`);
    const currentVal = (si.id && selectValues[si.id]) ?? si.value ?? si.items?.[0]?.value ?? "";
    const menuItems: MenuItem[] = (si.items ?? []).map(o => ({
      id: o.value, value: o.value, icon: o.icon,
    }));
    return (
      <div key={key} style={{ position: "relative", alignSelf: "center" }}>
        <button
          title={si.tooltip}
          disabled={si.disabled}
          className="dhx dhx-btn dhx-btn-ghost"
          style={{
            height: 28, gap: 4, padding: "0 8px",
            opacity: si.disabled ? 0.55 : 1,
            cursor:  si.disabled ? "not-allowed" : "pointer",
            borderColor: isOpen ? T.primary : undefined,
          }}
          onClick={() => {
            if (si.disabled) return;
            if (!si.id) return;
            const k = `sel:${si.id}`;
            setOpenDropdown(prev => prev === k ? null : k);
          }}
        >
          {si.icon && <span style={{ fontSize: 14 }}>{si.icon}</span>}
          <span style={{ fontSize: 12 }}>{currentVal}</span>
          <span style={{ fontSize: 8, opacity: 0.6 }}>▼</span>
        </button>
        {isOpen && (
          <MenuDropdown
            items={menuItems}
            onSelect={(mi) => {
              const val = String(mi.value ?? mi.id ?? "");
              if (si.id) setSelectValues(prev => ({ ...prev, [si.id!]: val }));
              setOpenDropdown(null);
              si.onChange?.(val);
              if (si.id) onAction?.(si.id, si);
            }}
            style={{ top: "100%", left: 0, minWidth: 100 }}
          />
        )}
      </div>
    );
  };

  /* ── Input ──────────────────────────────────────────────────────────── */
  const renderInput = (si: RibbonSubItem, key: string | number): React.ReactNode => (
    <div key={key} style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", padding: "2px 4px", gap: 2 }}>
      {si.label && <span style={{ fontSize: 10, color: T.textMut }}>{si.label}</span>}
      <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
        {si.icon && (
          <span style={{ position: "absolute", left: 6, fontSize: 13, color: T.textMut, pointerEvents: "none", zIndex: 1 }}>
            {si.icon}
          </span>
        )}
        <input
          className="dhx dhx-input"
          disabled={si.disabled}
          style={{ width: si.width || 110, height: 26, fontSize: 12, paddingLeft: si.icon ? 24 : undefined }}
          placeholder={si.placeholder}
          defaultValue={si.value}
          onChange={e => {
            si.onChange?.(e.target.value);
            if (si.id) onInputChange?.(si.id, e.target.value);
          }}
          onBlur={e => {
            si.onBlur?.(e.target.value);
            if (si.id) onInputBlur?.(si.id, e.target.value);
          }}
          onFocus={e => {
            si.onFocus?.(e.target.value);
            if (si.id) onInputFocus?.(si.id, e.target.value);
          }}
        />
      </div>
    </div>
  );

  /* ── Title ──────────────────────────────────────────────────────────── */
  const renderTitle = (si: RibbonSubItem, key: string | number): React.ReactNode => {
    if (si.hidden) return null;
    return (
      <div key={key} title={si.tooltip} style={{
        padding: "2px 6px", fontSize: 11,
        color: si.disabled ? T.textMut : T.textSec,
        display: "flex", alignItems: "center", alignSelf: "center",
        userSelect: "none",
        opacity: si.disabled ? 0.5 : 1,
      }}>
        {si.html
          ? <span dangerouslySetInnerHTML={{ __html: si.html }} />
          : si.value
        }
      </div>
    );
  };

  /* ── CustomHTML ─────────────────────────────────────────────────────── */
  const renderCustomHTML = (si: RibbonSubItem, key: string | number): React.ReactNode => {
    if (si.hidden) return null;
    return (
      <div key={key} style={{ display: "flex", alignItems: "center", alignSelf: "center", padding: "0 4px" }}
        dangerouslySetInnerHTML={{ __html: si.html ?? "" }} />
    );
  };

  /* ── Leaf item dispatcher ───────────────────────────────────────────── */
  const renderSubItem = (si: RibbonSubItem, key: string | number): React.ReactNode => {
    if (si.hidden) return null;

    if (si.type === "separator" || si.type === "sep") return (
      <div key={key} style={{ width: 1, background: T.border, margin: "4px 2px", alignSelf: "stretch" }} />
    );
    if (si.type === "spacer")      return <div key={key} style={{ flex: 1 }} />;
    if (si.type === "title")       return renderTitle(si, key);
    if (si.type === "customHTML")  return renderCustomHTML(si, key);
    if (si.type === "imageButton") return renderImageButton(si, key);
    if (si.type === "input")       return renderInput(si, key);
    if (si.type === "selectButton")return renderSelectButton(si, key);

    // "button" | "navItem" | undefined
    return renderButton(si, key);
  };

  /* ── Inner layout block ─────────────────────────────────────────────── */
  const renderInnerBlock = (block: RibbonBlock, key: string | number, parentDisabled?: boolean): React.ReactNode => {
    if (block.hidden) return null;
    const isDisabled = parentDisabled || block.disabled;
    return (
      <div key={key} style={{
        display: "flex",
        flexDirection: block.direction === "col" ? "column" : "row",
        alignItems:    block.direction === "col" ? "flex-start" : "center",
        gap: 2,
        opacity: block.disabled && !parentDisabled ? 0.55 : 1,
        pointerEvents: isDisabled ? "none" : undefined,
      }}>
        {block.items?.map((sub, j) =>
          sub.type === "block"
            ? renderInnerBlock(sub as RibbonBlock, `${key}-${j}`, isDisabled)
            : renderSubItem(sub as RibbonSubItem, `${key}-${j}`)
        )}
      </div>
    );
  };

  /* ── Top-level section block ────────────────────────────────────────── */
  const renderSection = (block: RibbonBlock, key: number): React.ReactNode => {
    if (block.hidden) return null;
    const title = block.title || block.label;
    return (
      <div key={key} style={{
        display: "flex", flexDirection: "column", alignItems: "stretch",
        borderRight: `1px solid ${T.border}`,
        padding: "4px 6px 0",
        minWidth: 40,
        opacity: block.disabled ? 0.55 : 1,
        pointerEvents: block.disabled ? "none" : undefined,
      }}>
        {/* items area */}
        <div style={{
          display: "flex",
          flexDirection: block.direction === "col" ? "column" : "row",
          alignItems:    block.direction === "col" ? "stretch" : "center",
          gap: 2,
          flex: 1,
        }}>
          {block.items?.map((sub, j) =>
            sub.type === "block"
              ? renderInnerBlock(sub as RibbonBlock, j, block.disabled)
              : renderSubItem(sub as RibbonSubItem, j)
          )}
        </div>

        {/* section title at bottom */}
        {title && (
          <div style={{
            fontSize: 10, color: T.textMut, textAlign: "center",
            padding: "3px 0 4px", marginTop: 2,
            borderTop: `1px solid ${T.border}`,
          }}>
            {title}
          </div>
        )}
      </div>
    );
  };

  const renderItem = (item: RibbonItem, i: number): React.ReactNode => {
    if (item.type === "block") return renderSection(item as RibbonBlock, i);
    return renderSubItem(item as RibbonSubItem, i);
  };

  return (
    <div
      ref={ref}
      className={["dhx", cssProp].filter(Boolean).join(" ")}
      style={{
        display: "flex", alignItems: "stretch",
        background: T.surface,
        borderBottom: `1px solid ${T.border}`,
        overflowX: "auto",
        gap: 0,
        minHeight: 72,
        ...style,
      }}
    >
      {items.map(renderItem)}
    </div>
  );
}
