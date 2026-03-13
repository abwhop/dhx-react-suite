import { useState, useRef, useEffect, useCallback } from "react";
import { injectStyles } from "../../styles";
import { useClickOutside } from "../../hooks";
import { MenuDropdown, MenuItem } from "../Menu";
import T from "../../tokens";

export type NavbarColor = "danger" | "secondary" | "primary" | "success";

export interface NavbarItem {
  id?:          string;
  type?:        "navItem" | "separator" | "spacer" | "input" | "imageButton"
                | "selectButton" | "customHTML" | "title";
  value?:       string;
  text?:        string;        // alias for value
  html?:        string;        // for customHTML type
  icon?:        React.ReactNode;
  src?:         string;        // imageButton image URL
  label?:       string;        // prefix label for input
  items?:       MenuItem[];
  width?:       number;
  placeholder?: string;
  tooltip?:     string;
  twoState?:    boolean;
  active?:      boolean;
  disabled?:    boolean;
  hidden?:      boolean;
  count?:       number;
  countColor?:  NavbarColor;   // badge color
  color?:       NavbarColor;   // button color variant
  view?:        "flat" | "link";
  circle?:      boolean;
  loading?:     boolean;
  hotkey?:      string;        // keyboard shortcut hint
  group?:       string;        // radio-group id
  css?:         string | string[];
  onClick?:     (id: string) => void;
  onChange?:    (value: string) => void;
  onBlur?:      (value: string) => void;
  onFocus?:     (value: string) => void;
}

export interface NavbarProps {
  logo?:          React.ReactNode;
  items?:         NavbarItem[];
  vertical?:      boolean;
  css?:           string;
  menuCss?:       string;
  onAction?:      (id: string) => void;
  onInputChange?: (id: string, value: string) => void;
  onInputBlur?:   (id: string, value: string) => void;
  onInputFocus?:  (id: string, value: string) => void;
  style?:         React.CSSProperties;
}

/* ── Helpers ──────────────────────────────────────────────────────────────── */

function badgeBg(c?: NavbarColor): string {
  if (c === "primary")   return T.primary;
  if (c === "success")   return T.success;
  if (c === "secondary") return T.borderDk;
  return T.danger; // default
}

function btnColorStyle(color?: NavbarColor, view?: "flat" | "link", isActive?: boolean): React.CSSProperties {
  if (!color && !view) return isActive ? { background: T.primaryLt, color: T.primary } : {};
  const accent =
    color === "primary"   ? T.primary
    : color === "danger"  ? T.danger
    : color === "success" ? T.success
    : T.borderDk; // secondary
  if (view === "link") return { background: "transparent", color: accent, border: "none", boxShadow: "none" };
  if (view === "flat") return { background: accent, color: "#fff", border: "none", boxShadow: "none" };
  return { color: accent };
}

/* ── Badge ────────────────────────────────────────────────────────────────── */

function Badge({ count, bg }: { count: number; bg?: string }) {
  return (
    <span style={{
      position: "absolute", top: 3, right: 3,
      minWidth: 16, height: 16,
      background: bg ?? T.danger, color: "#fff",
      borderRadius: 8, fontSize: 10, fontWeight: 700,
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "0 3px", lineHeight: 1, pointerEvents: "none",
    }}>
      {count}
    </span>
  );
}

/* ── Component ────────────────────────────────────────────────────────────── */

export function Navbar({
  logo, items = [], vertical = false,
  css: cssProp, menuCss,
  onAction, onInputChange, onInputBlur, onInputFocus,
  style,
}: NavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const [activeMap, setActiveMap] = useState<Record<string, boolean>>(() => {
    const m: Record<string, boolean> = {};
    items.forEach(it => {
      if (it.id && (it.twoState || it.group) && it.active) m[it.id] = true;
    });
    return m;
  });

  const [selectValues, setSelectValues] = useState<Record<string, string>>(() => {
    const m: Record<string, string> = {};
    items.forEach(it => {
      if (it.type === "selectButton" && it.id && it.value) m[it.id] = it.value;
    });
    return m;
  });

  const ref = useRef<HTMLElement>(null);
  useEffect(injectStyles, []);
  useClickOutside(ref as React.RefObject<HTMLElement>, useCallback(() => setOpenDropdown(null), []));

  const handleClick = (item: NavbarItem) => {
    if (item.disabled) return;

    // twoState toggle
    if (item.twoState && item.id)
      setActiveMap(s => ({ ...s, [item.id!]: !s[item.id!] }));

    // radio group
    if (item.group && item.id)
      setActiveMap(s => {
        const ns = { ...s };
        items.forEach(it => { if (it.group === item.group && it.id) ns[it.id] = false; });
        ns[item.id!] = true;
        return ns;
      });

    // dropdown (navItem with items OR selectButton)
    if (item.items?.length || item.type === "selectButton") {
      const key = item.id!;
      setOpenDropdown(p => p === key ? null : key);
      return;
    }

    item.onClick?.(item.id || "");
    onAction?.(item.id || "");
  };

  /* ── render helpers ─────────────────────────────────────────────────── */

  const renderTitle = (item: NavbarItem, i: number) => (
    <span key={item.id ?? i} style={{
      fontSize: 12, color: T.textSec, padding: "0 8px",
      fontWeight: 500, whiteSpace: "nowrap", alignSelf: "center",
    }}>
      {item.value ?? item.text}
    </span>
  );

  const renderCustomHTML = (item: NavbarItem, i: number) => (
    <div key={item.id ?? i} dangerouslySetInnerHTML={{ __html: item.html ?? "" }} />
  );

  const renderInput = (item: NavbarItem, i: number) => (
    <div key={item.id ?? i} style={{ position: "relative", display: "flex", alignItems: "center", margin: "0 4px", gap: 4 }}>
      {item.label && (
        <span style={{ fontSize: 12, color: T.textSec, whiteSpace: "nowrap" }}>{item.label}</span>
      )}
      <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
        {item.icon && (
          <span style={{ position: "absolute", left: 8, color: T.textMut, fontSize: 15, pointerEvents: "none", zIndex: 1 }}>
            {item.icon}
          </span>
        )}
        <input
          className="dhx dhx-input"
          style={{ width: item.width || 200, height: 28, paddingLeft: item.icon ? 30 : undefined }}
          placeholder={item.placeholder}
          defaultValue={item.value}
          onChange={e => {
            item.onChange?.(e.target.value);
            onInputChange?.(item.id || "", e.target.value);
          }}
          onBlur={e => {
            item.onBlur?.(e.target.value);
            onInputBlur?.(item.id || "", e.target.value);
          }}
          onFocus={e => {
            item.onFocus?.(e.target.value);
            onInputFocus?.(item.id || "", e.target.value);
          }}
        />
      </div>
    </div>
  );

  const renderImageButton = (item: NavbarItem, i: number) => (
    <button
      key={item.id ?? i}
      title={item.tooltip}
      disabled={item.disabled}
      style={{
        position: "relative", width: 36, height: 36, padding: 2,
        border: "none", borderRadius: "50%", overflow: "hidden",
        cursor: item.disabled ? "not-allowed" : "pointer",
        background: "transparent", flexShrink: 0,
      }}
      onClick={() => handleClick(item)}
    >
      {item.src && <img src={item.src} alt={item.value || ""} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} />}
      {item.count !== undefined && <Badge count={item.count} bg={badgeBg(item.countColor)} />}
    </button>
  );

  const renderSelectButton = (item: NavbarItem, i: number) => {
    const isOpen = openDropdown === item.id;
    return (
      <div key={item.id ?? i} style={{ position: "relative" }}>
        <button
          className="dhx dhx-btn dhx-btn-ghost"
          title={item.tooltip}
          disabled={item.disabled}
          style={{
            position: "relative",
            height: vertical ? 40 : 36,
            gap: 4,
            cursor: item.disabled ? "not-allowed" : "pointer",
            ...(vertical ? { width: "100%", justifyContent: "flex-start", padding: "0 16px", borderRadius: 0 } : {}),
          }}
          onClick={() => handleClick(item)}
        >
          {item.icon && <span style={{ fontSize: 16, flexShrink: 0 }}>{item.icon}</span>}
          <span style={{ fontSize: 13 }}>{selectValues[item.id!] ?? item.value ?? item.text}</span>
          <span style={{ fontSize: 9, opacity: 0.55 }}>▼</span>
          {item.count !== undefined && <Badge count={item.count} bg={badgeBg(item.countColor)} />}
        </button>
        {isOpen && item.items?.length && (
          <MenuDropdown
            items={item.items}
            onSelect={mi => {
              setOpenDropdown(null);
              if (mi.id !== undefined) {
                const v = String(mi.value ?? mi.id);
                setSelectValues(s => ({ ...s, [item.id!]: v }));
                item.onChange?.(v);
                onInputChange?.(item.id!, v);
              }
            }}
            style={vertical ? { left: "100%", top: 0 } : { top: "100%", left: 0 }}
          />
        )}
      </div>
    );
  };

  const renderNavItem = (item: NavbarItem, i: number) => {
    const isActive   = !!(item.id && (item.twoState || item.group) && activeMap[item.id]);
    const hasDropdown = !!(item.items?.length);
    const isCircle   = !!item.circle;
    const isLoading  = !!item.loading;

    const colorStyles = btnColorStyle(item.color, item.view, isActive);

    const btnStyle: React.CSSProperties = {
      position: "relative",
      height: vertical ? 40 : 36,
      gap: 6,
      background: isActive ? T.primaryLt : "transparent",
      color: isActive ? T.primary : item.disabled ? T.textMut : T.text,
      opacity: item.disabled ? 0.55 : 1,
      cursor: item.disabled ? "not-allowed" : "pointer",
      ...(vertical ? {
        width: "100%", justifyContent: "flex-start",
        padding: "0 16px", borderRadius: 0,
      } : {}),
      ...(isCircle ? {
        borderRadius: "50%", width: 36, height: 36,
        padding: 0, minWidth: 0, justifyContent: "center",
      } : {}),
      ...colorStyles,
    };

    const label = item.value ?? item.text;

    return (
      <div key={item.id ?? i} style={{ position: "relative" }}>
        <button
          className="dhx dhx-btn dhx-btn-ghost"
          title={item.tooltip}
          disabled={item.disabled}
          style={btnStyle}
          onClick={() => handleClick(item)}
        >
          {isLoading
            ? <span style={{ fontSize: 16, animation: "dhx-spin 1s linear infinite", display: "inline-block" }}>⟳</span>
            : item.icon && <span style={{ fontSize: 16, flexShrink: 0 }}>{item.icon}</span>
          }
          {!isCircle && label && <span style={{ fontSize: 13 }}>{label}</span>}
          {!isCircle && item.hotkey && (
            <span style={{ fontSize: 10, opacity: 0.45, marginLeft: 4 }}>{item.hotkey}</span>
          )}
          {hasDropdown && !isCircle && <span style={{ fontSize: 9, opacity: 0.55, marginLeft: 2 }}>▼</span>}
          {item.count !== undefined && <Badge count={item.count} bg={badgeBg(item.countColor)} />}
        </button>

        {hasDropdown && openDropdown === item.id && (
          <MenuDropdown
            items={item.items!}
            onSelect={(mi) => {
              setOpenDropdown(null);
              if (mi.id) { item.onClick?.(mi.id); onAction?.(mi.id); }
            }}
            style={vertical ? { left: "100%", top: 0 } : { top: "100%" }}
          />
        )}
      </div>
    );
  };

  const renderItem = (item: NavbarItem, i: number): React.ReactNode => {
    if (item.hidden) return null;

    if (item.type === "separator") return (
      <div key={item.id ?? i} style={{
        [vertical ? "height" : "width"]: 1,
        background: T.border,
        margin: vertical ? "4px 8px" : "0 6px",
        alignSelf: "stretch",
      }} />
    );

    if (item.type === "spacer")      return <div key={item.id ?? i} style={{ flex: 1 }} />;
    if (item.type === "title")       return renderTitle(item, i);
    if (item.type === "customHTML")  return renderCustomHTML(item, i);
    if (item.type === "input")       return renderInput(item, i);
    if (item.type === "selectButton") return renderSelectButton(item, i);
    if (item.type === "imageButton") return renderImageButton(item, i);
    return renderNavItem(item, i);  // default: "navItem" or no type
  };

  return (
    <nav
      ref={ref}
      className={["dhx", cssProp].filter(Boolean).join(" ")}
      style={{
        display: "flex",
        flexDirection: vertical ? "column" : "row",
        alignItems: vertical ? "stretch" : "center",
        background: T.surface,
        borderBottom: vertical ? "none" : `1px solid ${T.border}`,
        borderRight: vertical ? `1px solid ${T.border}` : "none",
        padding: vertical ? "8px 0" : "0 12px",
        minHeight: vertical ? undefined : 48,
        gap: 2,
        ...style,
      }}
    >
      {logo && (
        <div style={{
          color: T.text, fontWeight: 800, fontSize: 16,
          padding: vertical ? "8px 16px 12px" : "0 12px 0 4px",
          borderBottom: vertical ? `1px solid ${T.border}` : "none",
          borderRight: vertical ? "none" : `1px solid ${T.border}`,
          marginRight: vertical ? 0 : 8,
          marginBottom: vertical ? 4 : 0,
          flexShrink: 0,
        }}>
          {logo}
        </div>
      )}
      {items.map(renderItem)}
    </nav>
  );
}
