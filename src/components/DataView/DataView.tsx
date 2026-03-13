import { useState, useEffect } from "react";
import { injectStyles } from "../../styles";
import T from "../../tokens";

export interface DataViewItem {
  id?:       string | number;
  title?:    string;
  value?:    string;
  subtitle?: string;
  img?:      string;
  [key: string]: unknown;
}

export interface DataViewProps {
  data?:          DataViewItem[];
  template?:      (item: DataViewItem) => string;
  itemsInRow?:    number;
  gap?:           number;
  multiselection?: boolean;
  onSelect?:      (item: DataViewItem) => void;
  style?:         React.CSSProperties;
}

export function DataView({ data = [], template, itemsInRow = 3, gap = 12, multiselection = false, onSelect, style }: DataViewProps) {
  const [selected, setSelected] = useState<Set<string | number>>(new Set());
  useEffect(injectStyles, []);

  const handleClick = (item: DataViewItem) => {
    const id = item.id ?? String(item.title);
    setSelected(s => { const ns = multiselection ? new Set(s) : new Set<string | number>(); ns.has(id) ? ns.delete(id) : ns.add(id); return ns; });
    onSelect?.(item);
  };

  return (
    <div className="dhx" style={{ display: "grid", gridTemplateColumns: `repeat(${itemsInRow}, 1fr)`, gap, padding: gap, ...style }}>
      {data.map((item, i) => {
        const id    = item.id ?? i;
        const isSel = selected.has(id);
        return (
          <div key={String(id)} onClick={() => handleClick(item)}
            style={{ background: T.surface, border: `2px solid ${isSel ? T.primary : T.border}`, borderRadius: T.rMd, overflow: "hidden", cursor: "pointer", transition: "all .15s", boxShadow: isSel ? `0 0 0 3px ${T.primary}33` : T.shadow, transform: isSel ? "translateY(-2px)" : "none" }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = T.shadowLg; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = isSel ? `0 0 0 3px ${T.primary}33` : T.shadow; e.currentTarget.style.transform = isSel ? "translateY(-2px)" : "none"; }}>
            {template ? <div dangerouslySetInnerHTML={{ __html: template(item) }} /> : (
              <div style={{ padding: 16 }}>
                {item.img && <img src={item.img} alt={item.title || ""} style={{ width: "100%", borderRadius: T.r, marginBottom: 8, display: "block" }} />}
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{item.title || item.value}</div>
                {item.subtitle && <div style={{ fontSize: 12, color: T.textSec }}>{item.subtitle}</div>}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
