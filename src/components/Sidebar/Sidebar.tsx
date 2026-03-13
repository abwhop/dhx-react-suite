import { useState, useEffect } from "react";
import { injectStyles } from "../../styles";
import T from "../../tokens";

export type SidebarBadgeColor = "danger" | "primary" | "success" | "secondary";

export interface SidebarItem {
  id?:         string;
  type?:       "navItem" | "separator" | "spacer" | "title" | "customHTML";
  value?:      string;
  icon?:       React.ReactNode;
  html?:       string;
  tooltip?:    string;
  count?:      number;
  countColor?: SidebarBadgeColor;
  twoState?:   boolean;
  active?:     boolean;
  group?:      string;
  disabled?:   boolean;
  hidden?:     boolean;
  items?:      SidebarItem[];
  onClick?:    (id: string) => void;
}

export interface SidebarProps {
  items?:            SidebarItem[];
  width?:            number;
  minWidth?:         number;
  header?:           React.ReactNode;
  footer?:           React.ReactNode;
  collapsed?:        boolean;
  defaultCollapsed?: boolean;
  selected?:         string;
  defaultSelected?:  string;
  onSelect?:         (item: SidebarItem) => void;
  onCollapse?:       () => void;
  onExpand?:         () => void;
  onBeforeCollapse?: () => boolean | void;
  onBeforeExpand?:   () => boolean | void;
  onToggleItem?:     (id: string, active: boolean) => void;
  style?:            React.CSSProperties;
}

function badgeBg(c?: SidebarBadgeColor): string {
  if (c === "primary")   return T.primary;
  if (c === "success")   return "#43a047";
  if (c === "secondary") return "#9e9e9e";
  return "#e53935"; // danger (default)
}

function flatGroupIds(items: SidebarItem[], group: string): string[] {
  const ids: string[] = [];
  const visit = (i: SidebarItem) => {
    if (i.id && i.group === group) ids.push(i.id);
    i.items?.forEach(visit);
  };
  items.forEach(visit);
  return ids;
}

function initActiveState(items: SidebarItem[]): Record<string, boolean> {
  const r: Record<string, boolean> = {};
  const visit = (i: SidebarItem) => {
    if (i.id && i.twoState && i.active) r[i.id] = true;
    i.items?.forEach(visit);
  };
  items.forEach(visit);
  return r;
}

export function Sidebar({
  items = [],
  width = 240,
  minWidth = 64,
  header,
  footer,
  collapsed,
  defaultCollapsed,
  selected,
  defaultSelected,
  onSelect,
  onCollapse,
  onExpand,
  onBeforeCollapse,
  onBeforeExpand,
  onToggleItem,
  style,
}: SidebarProps) {
  const isCtrlCollapsed = collapsed !== undefined;
  const isCtrlSelected  = selected  !== undefined;

  const [collapsedState, setCollapsedState] = useState(defaultCollapsed ?? false);
  const [selectedState,  setSelectedState]  = useState<string | null>(defaultSelected ?? null);
  const [expanded,       setExpanded]       = useState<Record<string, boolean>>({});
  const [activeState,    setActiveState]    = useState<Record<string, boolean>>(() => initActiveState(items));
  useEffect(injectStyles, []);

  const isCollapsed = isCtrlCollapsed ? collapsed! : collapsedState;
  const currentSel  = isCtrlSelected  ? (selected ?? null) : selectedState;
  const w           = isCollapsed ? minWidth : width;

  const handleToggle = () => {
    if (isCollapsed) {
      if (onBeforeExpand?.() === false) return;
      if (!isCtrlCollapsed) setCollapsedState(false);
      onExpand?.();
    } else {
      if (onBeforeCollapse?.() === false) return;
      if (!isCtrlCollapsed) setCollapsedState(true);
      onCollapse?.();
    }
  };

  const handleSelect = (item: SidebarItem) => {
    if (!isCtrlSelected) setSelectedState(item.id ?? null);
    onSelect?.(item);
    if (item.id && item.onClick) item.onClick(item.id);
  };

  const handleTwoState = (item: SidebarItem) => {
    if (!item.id) return;
    const newActive = !activeState[item.id];
    let next = { ...activeState, [item.id]: newActive };
    if (item.group && newActive) {
      flatGroupIds(items, item.group).forEach(gid => {
        if (gid !== item.id) next[gid] = false;
      });
    }
    setActiveState(next);
    onToggleItem?.(item.id, newActive);
  };

  /* ── Badge ─────────────────────────────────────────────────────────── */
  const renderBadge = (item: SidebarItem, mini: boolean): React.ReactNode => {
    if (item.count === undefined) return null;
    const bg  = badgeBg(item.countColor);
    const txt = item.count > 99 ? "99+" : String(item.count);
    if (mini) return (
      <span style={{
        position: "absolute", top: 1, right: 1,
        background: bg, color: "#fff",
        borderRadius: 8, fontSize: 9, fontWeight: 700,
        padding: "0 3px", minWidth: 14, textAlign: "center", lineHeight: "14px",
        pointerEvents: "none",
      }}>{txt}</span>
    );
    return (
      <span style={{
        background: bg, color: "#fff",
        borderRadius: 10, padding: "1px 6px", fontSize: 11, fontWeight: 700, flexShrink: 0,
      }}>{txt}</span>
    );
  };

  /* ── Item renderer ──────────────────────────────────────────────────── */
  const renderItem = (item: SidebarItem, depth: number, idx: number): React.ReactNode => {
    if (item.hidden) return null;
    const key  = item.id ?? `${item.type ?? "navItem"}-${depth}-${idx}`;
    const type = item.type ?? "navItem";

    if (type === "separator") return (
      <div key={key} style={{ height: 1, background: T.border, margin: "6px 8px", flexShrink: 0 }} />
    );

    if (type === "spacer") return (
      <div key={key} style={{ flex: 1 }} />
    );

    if (type === "title") {
      if (isCollapsed) return null;
      return (
        <div key={key} style={{
          padding: "10px 14px 4px",
          fontSize: 10, fontWeight: 700, textTransform: "uppercase",
          letterSpacing: 1, color: T.textMut, flexShrink: 0,
        }}>{item.value}</div>
      );
    }

    if (type === "customHTML") return (
      <div key={key} dangerouslySetInnerHTML={{ __html: item.html ?? "" }}
        style={{ padding: "8px 12px", flexShrink: 0 }} />
    );

    /* navItem */
    const hasChildren = (item.items?.length ?? 0) > 0;
    const isExp       = !!expanded[item.id ?? ""];
    const isTwoActive = item.twoState ? !!activeState[item.id ?? ""] : false;
    const isSelected  = !item.twoState && currentSel === item.id;
    const isActive    = isSelected || isTwoActive;
    const isDisabled  = !!item.disabled;
    const pl          = isCollapsed ? 0 : (12 + depth * 16);

    const handleClick = () => {
      if (isDisabled) return;
      if (item.twoState) {
        handleTwoState(item);
        handleSelect(item);
      } else {
        if (hasChildren) setExpanded(e => ({ ...e, [item.id ?? ""]: !e[item.id ?? ""] }));
        handleSelect(item);
      }
    };

    return (
      <div key={key} style={{ flexShrink: 0 }}>
        <div
          title={item.tooltip}
          onClick={handleClick}
          style={{
            display: "flex", alignItems: "center",
            gap: isCollapsed ? 0 : 8,
            justifyContent: isCollapsed ? "center" : "flex-start",
            paddingTop: 8, paddingBottom: 8,
            paddingLeft: isCollapsed ? 0 : pl,
            paddingRight: isCollapsed ? 0 : 10,
            borderRadius: T.r,
            margin: "1px 6px",
            cursor: isDisabled ? "not-allowed" : "pointer",
            userSelect: "none",
            transition: "background .15s",
            background: isActive ? T.primaryLt : "transparent",
            color: isDisabled ? T.textMut : isActive ? T.primary : T.text,
            opacity: isDisabled ? 0.55 : 1,
          }}
          onMouseEnter={e => { if (!isActive && !isDisabled) e.currentTarget.style.background = T.bg; }}
          onMouseLeave={e => { if (!isActive && !isDisabled) e.currentTarget.style.background = "transparent"; }}
        >
          {/* Icon with collapsed mini-badge overlay */}
          <span style={{
            position: "relative", minWidth: 22, textAlign: "center",
            fontSize: 18, flexShrink: 0, lineHeight: 1,
          }}>
            {item.icon ?? (item.value && !item.icon ? null : null)}
            {isCollapsed && renderBadge(item, true)}
          </span>

          {/* Label */}
          {!isCollapsed && (
            <span style={{
              flex: 1, fontSize: 13,
              fontWeight: isActive ? 600 : 400,
              overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
            }}>{item.value}</span>
          )}

          {/* Badge (expanded) */}
          {!isCollapsed && renderBadge(item, false)}

          {/* twoState indicator */}
          {!isCollapsed && item.twoState && (
            <span style={{
              width: 14, height: 14, borderRadius: 2,
              border: `2px solid ${isActive ? T.primary : T.borderDk}`,
              background: isActive ? T.primary : "transparent",
              flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {isActive && <span style={{ color: "#fff", fontSize: 8, fontWeight: 700, lineHeight: 1 }}>✓</span>}
            </span>
          )}

          {/* Expand chevron */}
          {!isCollapsed && hasChildren && !item.twoState && (
            <span style={{
              fontSize: 11, color: T.textMut, flexShrink: 0,
              transition: "transform .2s",
              transform: isExp ? "rotate(90deg)" : "rotate(0deg)",
              display: "inline-block",
            }}>▶</span>
          )}
        </div>

        {/* Nested children (accordion) */}
        {hasChildren && isExp && !isCollapsed && (
          <div>{item.items!.map((child, ci) => renderItem(child, depth + 1, ci))}</div>
        )}
      </div>
    );
  };

  /* ── Collapse toggle ────────────────────────────────────────────────── */
  const collapseBtn = (
    <div
      onClick={handleToggle}
      style={{
        display: "flex", alignItems: "center",
        justifyContent: isCollapsed ? "center" : "flex-start",
        gap: 8,
        padding: isCollapsed ? "8px 0" : "8px 14px",
        margin: "4px 6px",
        borderRadius: T.r,
        cursor: "pointer",
        color: T.textMut,
        fontSize: 13,
        userSelect: "none",
        transition: "background .15s",
        flexShrink: 0,
      }}
      onMouseEnter={e => (e.currentTarget.style.background = T.bg)}
      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
    >
      <span style={{ fontSize: 16, fontWeight: 700, lineHeight: 1 }}>
        {isCollapsed ? "›" : "‹"}
      </span>
      {!isCollapsed && <span>Collapse</span>}
    </div>
  );

  return (
    <div
      className="dhx"
      style={{
        width: w, minWidth: w,
        background: T.surface,
        borderRight: `1px solid ${T.border}`,
        display: "flex", flexDirection: "column",
        transition: "width .2s ease, min-width .2s ease",
        overflow: "hidden",
        ...style,
      }}
    >
      {/* Header */}
      {header && (
        <div style={{
          padding: isCollapsed ? "12px 0" : "12px 14px",
          borderBottom: `1px solid ${T.border}`,
          fontWeight: 700, fontSize: 15,
          display: "flex", alignItems: "center",
          justifyContent: isCollapsed ? "center" : "flex-start",
          overflow: "hidden", flexShrink: 0,
        }}>
          {header}
        </div>
      )}

      {/* Nav items */}
      <div
        className="dhx-scroll"
        style={{ flex: 1, overflowY: "auto", overflowX: "hidden", display: "flex", flexDirection: "column" }}
      >
        {items.map((item, i) => renderItem(item, 0, i))}
      </div>

      {/* Collapse toggle */}
      {collapseBtn}

      {/* Footer */}
      {footer && !isCollapsed && (
        <div style={{ padding: "10px 14px", borderTop: `1px solid ${T.border}`, flexShrink: 0 }}>
          {footer}
        </div>
      )}
    </div>
  );
}
