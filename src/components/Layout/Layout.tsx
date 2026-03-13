import { useState, useEffect } from "react";
import { injectStyles } from "../../styles";
import T from "../../tokens";

export interface LayoutCellConfig {
  id?:         string;
  width?:      string | number;
  height?:     string | number;
  header?:     string;
  collapsable?: boolean;
  padding?:    string | number;
  html?:       string;
  content?:    React.ReactNode;
  rows?:       LayoutCellConfig[];
  cols?:       LayoutCellConfig[];
}

export interface LayoutProps {
  rows?:     LayoutCellConfig[];
  cols?:     LayoutCellConfig[];
  type?:     "line" | "space" | "wide";
  style?:    React.CSSProperties;
  children?: React.ReactNode;
}

function LayoutCell({ config }: { config: LayoutCellConfig }) {
  const [collapsed, setCollapsed] = useState(false);
  const style: React.CSSProperties = {
    position: "relative", background: T.surface,
    border: `1px solid ${T.border}`, borderRadius: T.r, overflow: "hidden",
    ...(config.width ? { width: config.width, minWidth: config.width } : { flex: 1 }),
    ...(config.height ? { height: config.height, minHeight: config.height } : { minHeight: 40 }),
    ...(collapsed ? { flex: "0 0 auto" } : {}),
  };
  return (
    <div style={style}>
      {config.header && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 12px", background: T.bg, borderBottom: `1px solid ${T.border}`, fontSize: 12, fontWeight: 600, color: T.textSec, userSelect: "none" }}>
          <span>{config.header}</span>
          {config.collapsable && <button onClick={() => setCollapsed(c => !c)} style={{ background: "none", border: "none", cursor: "pointer", color: T.textMut, fontSize: 16, lineHeight: 1 }}>{collapsed ? "▼" : "▲"}</button>}
        </div>
      )}
      {!collapsed && (
        <div style={{ padding: config.padding || 0, height: config.header ? "calc(100% - 33px)" : "100%", overflow: "auto" }}>
          {config.html ? <div dangerouslySetInnerHTML={{ __html: config.html }} /> : config.content}
          {(config.rows || config.cols) && <Layout rows={config.rows} cols={config.cols} style={{ height: "100%" }} />}
        </div>
      )}
    </div>
  );
}

export function Layout({ rows, cols, type = "line", style, children }: LayoutProps) {
  useEffect(injectStyles, []);
  const gap   = type === "space" ? 12 : type === "wide" ? 8 : 1;
  const cells = rows || cols;
  const isRow = !!rows;
  if (!cells) return <div className="dhx" style={{ width: "100%", height: "100%", ...style }}>{children}</div>;
  return (
    <div className="dhx" style={{ display: "flex", flexDirection: isRow ? "column" : "row", gap, width: "100%", height: "100%", ...style }}>
      {cells.map((cell, i) => <LayoutCell key={cell.id || i} config={cell} />)}
    </div>
  );
}
