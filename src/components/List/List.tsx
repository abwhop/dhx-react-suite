import { useState, useEffect } from "react";
import { injectStyles } from "../../styles";
import T from "../../tokens";

export interface ListItem {
  id?:    string | number;
  value?: string;
  [key: string]: unknown;
}

export interface ListProps {
  data?:          ListItem[];
  template?:      (item: ListItem) => string;
  keyNavigation?: boolean;
  multiselection?: boolean;
  editable?:      boolean;
  height?:        number | string;
  onSelect?:      (item: ListItem) => void;
  onEdit?:        (item: ListItem, index: number) => void;
  style?:         React.CSSProperties;
}

export function List({ data = [], template, keyNavigation = true, multiselection = false, editable = false, height = 400, onSelect, onEdit, style }: ListProps) {
  const [selected, setSelected] = useState<Set<string | number>>(new Set());
  const [editing,  setEditing]  = useState<number | null>(null);
  const [editVal,  setEditVal]  = useState("");
  const [focused,  setFocused]  = useState<number | null>(null);
  useEffect(injectStyles, []);

  const handleClick = (item: ListItem, i: number) => {
    const id = item.id ?? i;
    setSelected(s => { const ns = multiselection ? new Set(s) : new Set<string | number>(); ns.has(id) ? ns.delete(id) : ns.add(id); return ns; });
    setFocused(i); onSelect?.(item);
  };
  const commitEdit = (item: ListItem, i: number) => { onEdit?.({ ...item, value: editVal }, i); setEditing(null); };

  return (
    <div className="dhx dhx-scroll" style={{ height, overflowY: "auto", border: `1px solid ${T.border}`, borderRadius: T.r, background: T.surface, ...style }}
      tabIndex={0}
      onKeyDown={e => {
        if (!keyNavigation) return;
        if (e.key === "ArrowDown") setFocused(f => Math.min((f ?? -1) + 1, data.length - 1));
        if (e.key === "ArrowUp")   setFocused(f => Math.max((f ?? 1) - 1, 0));
      }}>
      {data.map((item, i) => {
        const id    = item.id ?? i;
        const isSel = selected.has(id);
        const isFoc = focused === i;
        return (
          <div key={String(id)} onClick={() => handleClick(item, i)} onDoubleClick={() => editable && (setEditing(i), setEditVal(String(item.value || "")))}
            style={{ display: "flex", alignItems: "center", padding: "0 12px", height: 40, cursor: "pointer", fontSize: 13, borderBottom: `1px solid ${T.border}`, background: isSel ? T.primaryLt : isFoc ? T.bg : T.surface, color: isSel ? T.primary : T.text, outline: isFoc ? `2px solid ${T.primary}44` : "none", transition: "background .1s" }}>
            {editing === i ? (
              <input autoFocus className="dhx dhx-input" style={{ height: 28, flex: 1 }} value={editVal} onChange={e => setEditVal(e.target.value)}
                onBlur={() => commitEdit(item, i)} onKeyDown={e => { if (e.key === "Enter") commitEdit(item, i); if (e.key === "Escape") setEditing(null); }} onClick={e => e.stopPropagation()} />
            ) : template ? (
              <div dangerouslySetInnerHTML={{ __html: template(item) }} style={{ flex: 1 }} />
            ) : (
              <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{String(item.value ?? "")}</span>
            )}
          </div>
        );
      })}
      {data.length === 0 && <div style={{ padding: 24, textAlign: "center", color: T.textMut }}>No items</div>}
    </div>
  );
}
