import { useState, useEffect } from "react";
import { injectStyles } from "../../styles";
import T from "../../tokens";

export interface TabView {
  id:       string;
  tab:      string;
  icon?:    React.ReactNode;
  content?: React.ReactNode;
  html?:    string;
}

export interface TabbarProps {
  views?:         TabView[];
  mode?:          "top" | "bottom" | "left" | "right";
  tabAlign?:      "left" | "center" | "right";
  closable?:      string[];
  disabled?:      string[];
  defaultActive?: string;
  onBeforeChange?: (id: string) => boolean | void;
  onChange?:      (id: string) => void;
  style?:         React.CSSProperties;
}

export function Tabbar({ views = [], mode = "top", tabAlign = "left", closable = [], disabled = [], defaultActive, onBeforeChange, onChange, style }: TabbarProps) {
  const [active,    setActive]    = useState(defaultActive || views[0]?.id);
  const [openTabs,  setOpenTabs]  = useState(views.map(v => v.id));
  useEffect(injectStyles, []);

  const handleClose = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setOpenTabs(t => t.filter(x => x !== id));
    if (active === id) setActive(openTabs.find(t => t !== id) ?? "");
  };
  const handleChange = (id: string) => {
    if (disabled.includes(id)) return;
    if (onBeforeChange && onBeforeChange(id) === false) return;
    setActive(id); onChange?.(id);
  };

  const isVertical   = mode === "left" || mode === "right";
  const visibleViews = views.filter(v => openTabs.includes(v.id));

  const tabBar = (
    <div style={{ display: "flex", flexDirection: isVertical ? "column" : "row", justifyContent: tabAlign === "center" ? "center" : tabAlign === "right" ? "flex-end" : "flex-start", background: T.surface, borderBottom: !isVertical && mode !== "bottom" ? `2px solid ${T.border}` : "none", borderTop: mode === "bottom" ? `2px solid ${T.border}` : "none", borderRight: mode === "left" ? `2px solid ${T.border}` : "none", borderLeft: mode === "right" ? `2px solid ${T.border}` : "none", overflowX: "auto", flexShrink: 0 }}>
      {visibleViews.map(v => {
        const isActive = active === v.id;
        const isDis    = disabled.includes(v.id);
        const activeStyle: React.CSSProperties = mode === "bottom"
          ? { borderTop: `2px solid ${T.primary}`, color: T.primary, fontWeight: 600 }
          : isVertical
          ? { color: T.primary, fontWeight: 600, background: T.primaryLt, [mode === "left" ? "borderRight" : "borderLeft"]: `2px solid ${T.primary}` }
          : { borderBottom: `2px solid ${T.primary}`, color: T.primary, fontWeight: 600 };
        return (
          <div key={v.id} onClick={() => handleChange(v.id)}
            style={{ display: "flex", alignItems: "center", gap: 6, padding: "10px 16px", cursor: isDis ? "not-allowed" : "pointer", whiteSpace: "nowrap", fontSize: 13, transition: "color .15s", userSelect: "none", minWidth: isVertical ? 120 : "auto", ...(isActive ? activeStyle : { color: isDis ? T.textMut : T.textSec }) }}>
            {v.icon && <span style={{ fontSize: 16 }}>{v.icon}</span>}
            <span>{v.tab}</span>
            {closable.includes(v.id) && <span onClick={e => handleClose(e, v.id)} style={{ marginLeft: 4, opacity: .6, fontSize: 12, cursor: "pointer" }}>✕</span>}
          </div>
        );
      })}
    </div>
  );

  const activeView = visibleViews.find(v => v.id === active);
  const content = (
    <div className="dhx-scroll" style={{ flex: 1, overflow: "auto" }}>
      {activeView?.content}
      {activeView?.html && <div dangerouslySetInnerHTML={{ __html: activeView.html }} style={{ padding: 16 }} />}
    </div>
  );

  return (
    <div className="dhx" style={{ display: "flex", flexDirection: mode === "top" ? "column" : mode === "bottom" ? "column-reverse" : mode === "left" ? "row" : "row-reverse", width: "100%", height: "100%", background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.r, overflow: "hidden", ...style }}>
      {tabBar}
      {content}
    </div>
  );
}
