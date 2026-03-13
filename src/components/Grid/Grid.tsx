import { useState, useEffect, useRef, useMemo } from "react";
import { injectStyles } from "../../styles";
import T from "../../tokens";

export interface GridColumnHeader {
  text?:       string;
  align?:      "left" | "center" | "right";
  htmlEnable?: boolean;
  content?:    "inputFilter" | "selectFilter" | "comboFilter";
}

export interface GridColumnFooter {
  text?:    string | ((s: { sum: number; avg: number; count: number; min: number; max: number }) => string);
  summary?: "sum" | "avg" | "count" | "min" | "max";
}

export interface GridColumn {
  id:          string;
  header?:     GridColumnHeader[] | string;
  footer?:     GridColumnFooter[];
  width?:      number;
  minWidth?:   number;
  sortable?:   boolean;
  filterable?: boolean;
  filterType?: "input" | "select";
  resizable?:  boolean;
  editable?:   boolean;
  editorType?: "input" | "select" | "combobox";
  options?:    string[];
  hidden?:     boolean;
  type?:       "string" | "number" | "date" | "boolean";
  htmlEnable?: boolean;
  summary?:    "sum" | "avg" | "count" | "min" | "max";
  align?:      "left" | "center" | "right";
  template?:   (value: unknown, row: Record<string, unknown>) => React.ReactNode;
}

export interface GridProps {
  columns:          GridColumn[];
  data?:            Record<string, unknown>[];
  height?:          string | number;
  rowHeight?:       number;
  headerRowHeight?: number;
  footerRowHeight?: number;
  sortable?:        boolean;
  resizable?:       boolean;
  editable?:        boolean;
  stripe?:          boolean;
  autoWidth?:       boolean;
  keyNavigation?:   boolean;
  selection?:       "row" | "cell";
  multiselect?:     boolean;
  leftSplit?:       number;
  onSelect?:        (row: Record<string, unknown>) => void;
  onChange?:        (row: Record<string, unknown>, colId: string, value: unknown) => void;
  style?:           React.CSSProperties;
}

const B = `1px solid ${T.border}`;

/* ── SortArrows ── */
function SortArrows({ active, dir }: { active: boolean; dir: "asc" | "desc" }) {
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", gap: 1, flexShrink: 0, marginLeft: 4 }}>
      <svg width="7" height="4" viewBox="0 0 7 4">
        <path d="M3.5 0L7 4H0z" fill={active && dir === "asc"  ? T.primary : T.borderDk} />
      </svg>
      <svg width="7" height="4" viewBox="0 0 7 4">
        <path d="M3.5 4L0 0H7z" fill={active && dir === "desc" ? T.primary : T.borderDk} />
      </svg>
    </span>
  );
}

/* ── InlineCellCombobox — lightweight dropdown editor for cells ── */
function InlineCellCombobox({ options, value, onChange, onCommit, onCancel }: {
  options:  string[];
  value:    string;
  onChange: (v: string) => void;
  onCommit: () => void;
  onCancel: () => void;
}) {
  const [query, setQuery] = useState(value);
  const [open,  setOpen]  = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onCommit();
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [onCommit]);

  const filtered = options.filter(o => !query || o.toLowerCase().includes(query.toLowerCase()));

  return (
    <div ref={ref} style={{ width: "100%", position: "relative" }}>
      <input
        autoFocus
        value={query}
        onChange={e => { setQuery(e.target.value); onChange(e.target.value); setOpen(true); }}
        onKeyDown={e => { if (e.key === "Enter") onCommit(); if (e.key === "Escape") onCancel(); }}
        onClick={e => e.stopPropagation()}
        style={{ width: "100%", border: "none", outline: `2px solid ${T.primary}`, borderRadius: 2, fontSize: 13, padding: "2px 4px", background: T.surface, color: T.text }}
      />
      {open && filtered.length > 0 && (
        <div style={{ position: "absolute", top: "100%", left: 0, right: 0, zIndex: 50, background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.r, boxShadow: T.shadowLg, maxHeight: 160, overflowY: "auto" }}>
          {filtered.map(o => (
            <div key={o}
              onMouseDown={e => { e.preventDefault(); onChange(o); setQuery(o); setOpen(false); onCommit(); }}
              style={{ padding: "6px 10px", cursor: "pointer", fontSize: 13, color: T.text }}
              onMouseEnter={e => (e.currentTarget.style.background = T.bg)}
              onMouseLeave={e => (e.currentTarget.style.background = T.surface)}>
              {o}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Helpers ── */
function formatByType(val: unknown, type: GridColumn["type"]): string {
  if (val == null) return "";
  if (type === "number") return typeof val === "number" ? val.toLocaleString() : String(val);
  if (type === "date") {
    const d = val instanceof Date ? val : new Date(String(val));
    return isNaN(d.getTime()) ? String(val) : d.toLocaleDateString();
  }
  return String(val);
}

function compareValues(a: unknown, b: unknown, type: GridColumn["type"]): number {
  if (a == null) return 1;
  if (b == null) return -1;
  if (type === "date")   return new Date(String(a)).getTime() - new Date(String(b)).getTime();
  if (type === "number") return Number(a) - Number(b);
  return String(a) < String(b) ? -1 : String(a) > String(b) ? 1 : 0;
}

function getFilterWidget(col: GridColumn): "inputFilter" | "selectFilter" | "comboFilter" | null {
  if (Array.isArray(col.header) && col.header[1]?.content != null) return col.header[1].content;
  if (col.filterable) return col.filterType === "select" ? "selectFilter" : "inputFilter";
  return null;
}

function renderEditor(
  col: GridColumn,
  editValue: string,
  setEditValue: (v: string) => void,
  commit: () => void,
  cancel: () => void,
): React.ReactNode {
  const base: React.CSSProperties = {
    width: "100%", border: "none", outline: `2px solid ${T.primary}`,
    borderRadius: 2, fontSize: 13, padding: "2px 4px", background: T.surface, color: T.text,
  };

  const et = col.editorType ?? "input";

  if (et === "select") return (
    <select autoFocus value={editValue}
      onChange={e => setEditValue(e.target.value)}
      onBlur={commit}
      onKeyDown={e => { if (e.key === "Enter") commit(); if (e.key === "Escape") cancel(); }}
      onClick={e => e.stopPropagation()}
      style={{ ...base, cursor: "pointer" }}>
      {(col.options ?? []).map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  );

  if (et === "combobox") return (
    <InlineCellCombobox options={col.options ?? []} value={editValue}
      onChange={setEditValue} onCommit={commit} onCancel={cancel} />
  );

  const inputType = col.type === "number" ? "number" : col.type === "date" ? "date" : "text";
  return (
    <input autoFocus type={inputType} value={editValue}
      onChange={e => setEditValue(e.target.value)}
      onBlur={commit}
      onKeyDown={e => { if (e.key === "Enter") commit(); if (e.key === "Escape") cancel(); }}
      onClick={e => e.stopPropagation()}
      style={base}
    />
  );
}

/* ── Grid ── */
export function Grid({
  columns, data = [], height = 400, rowHeight = 40,
  headerRowHeight = 40, footerRowHeight = 40,
  sortable = true, resizable = true, editable = false,
  stripe = false, autoWidth = false, keyNavigation = false,
  selection, multiselect, leftSplit = 0,
  onSelect, onChange, style,
}: GridProps) {
  const [sortKey,   setSortKey]   = useState<string | null>(null);
  const [sortDir,   setSortDir]   = useState<"asc" | "desc">("asc");
  const [filter,    setFilter]    = useState<Record<string, string>>({});
  const [selected,  setSelected]  = useState<Set<string | number>>(new Set());
  const [focusRow,  setFocusRow]  = useState(-1);
  const [colWidths, setColWidths] = useState<Record<string, number>>(
    () => Object.fromEntries(columns.map(c => [c.id, c.width ?? c.minWidth ?? 150])),
  );
  const [editCell,  setEditCell]  = useState<{ key: string | number; colId: string } | null>(null);
  const [editValue, setEditValue] = useState("");
  const [edits,     setEdits]     = useState<Record<string, Record<string, unknown>>>({});
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerW, setContainerW] = useState(0);
  useEffect(injectStyles, []);

  useEffect(() => {
    if (!autoWidth || !containerRef.current) return;
    const ro = new ResizeObserver(() => setContainerW(containerRef.current?.offsetWidth ?? 0));
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [autoWidth]);

  /* promote col.summary shorthand → footer[0].summary */
  const normalizedColumns = useMemo(() =>
    columns.map(col =>
      col.summary && (!col.footer || col.footer.length === 0)
        ? { ...col, footer: [{ summary: col.summary }] }
        : col,
    ),
  [columns]);

  /* visible (non-hidden) columns */
  const visibleColumns = useMemo(() =>
    normalizedColumns.filter(c => !c.hidden),
  [normalizedColumns]);

  /* effective widths (autoWidth distributes leftover) */
  const widths = useMemo<Record<string, number>>(() => {
    if (!autoWidth || containerW === 0) return colWidths;
    const total = visibleColumns.reduce((a, c) => a + (colWidths[c.id] ?? 150), 0);
    if (containerW <= total) return colWidths;
    const extra = (containerW - total) / visibleColumns.length;
    return Object.fromEntries(visibleColumns.map(c => [c.id, (colWidths[c.id] ?? 150) + extra]));
  }, [autoWidth, containerW, colWidths, visibleColumns]);

  /* sorted + filtered rows */
  const sorted = useMemo(() => {
    let rows = data
      .map((row, i) => {
        const key = String((row.id as string | number) ?? i);
        return edits[key] ? { ...row, ...edits[key] } : row;
      })
      .filter(row =>
        Object.entries(filter).every(([k, v]) =>
          !v || String(row[k] ?? "").toLowerCase().includes(v.toLowerCase()),
        ),
      );
    if (sortKey) {
      const col = normalizedColumns.find(c => c.id === sortKey);
      rows = [...rows].sort((a, b) => {
        const cmp = compareValues(a[sortKey], b[sortKey], col?.type);
        return sortDir === "asc" ? cmp : -cmp;
      });
    }
    return rows;
  }, [data, sortKey, sortDir, filter, edits, normalizedColumns]);

  /* footer aggregation */
  const colStats = useMemo(() => {
    const s: Record<string, { sum: number; avg: number; count: number; min: number; max: number }> = {};
    normalizedColumns.forEach(col => {
      if (col.footer?.some(f => f.summary)) {
        const nums = sorted.map(r => Number(r[col.id])).filter(n => !isNaN(n));
        const sum  = nums.reduce((a, b) => a + b, 0);
        s[col.id]  = { sum, avg: nums.length ? sum / nums.length : 0, count: sorted.length, min: nums.length ? Math.min(...nums) : 0, max: nums.length ? Math.max(...nums) : 0 };
      }
    });
    return s;
  }, [sorted, normalizedColumns]);

  /* select filter options */
  const selectOpts = useMemo(() => {
    const o: Record<string, string[]> = {};
    visibleColumns
      .filter(c => { const w = getFilterWidget(c); return w === "selectFilter" || w === "comboFilter"; })
      .forEach(col => { o[col.id] = [...new Set(data.map(r => String(r[col.id] ?? "")))].sort(); });
    return o;
  }, [data, visibleColumns]);

  const hasFilterRow = visibleColumns.some(c => getFilterWidget(c) !== null);
  const hasFooter    = normalizedColumns.some(c => c.footer?.length);
  const totalW       = visibleColumns.reduce((a, c) => a + (widths[c.id] ?? 150), 0);

  /* sticky left offsets */
  const stickyLefts = useMemo<Record<string, number>>(() => {
    if (!leftSplit) return {};
    let acc = 0;
    const offsets: Record<string, number> = {};
    visibleColumns.forEach((col, i) => {
      if (i < leftSplit) { offsets[col.id] = acc; acc += widths[col.id] ?? 150; }
    });
    return offsets;
  }, [leftSplit, visibleColumns, widths]);

  const lastStickyId = leftSplit > 0 ? visibleColumns[leftSplit - 1]?.id : null;

  const rowKey = (row: Record<string, unknown>, ri: number): string | number =>
    (row.id as string | number) ?? ri;

  const handleSort = (col: GridColumn) => {
    if (!sortable || col.sortable === false) return;
    setSortDir(d => sortKey === col.id ? (d === "asc" ? "desc" : "asc") : "asc");
    setSortKey(col.id);
  };

  const selectRow = (row: Record<string, unknown>, ri: number) => {
    if (!selection) return;
    const rk = rowKey(row, ri);
    setFocusRow(ri);
    setSelected(s => {
      const ns = multiselect ? new Set(s) : new Set<string | number>();
      ns.has(rk) ? ns.delete(rk) : ns.add(rk);
      return ns;
    });
    onSelect?.(row);
  };

  const commitEdit = () => {
    if (!editCell) return;
    const { key, colId } = editCell;
    setEdits(e => ({ ...e, [String(key)]: { ...(e[String(key)] || {}), [colId]: editValue } }));
    const row = sorted.find((r, i) => rowKey(r, i) === key);
    if (row) onChange?.(row, colId, editValue);
    setEditCell(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (editCell && e.key === "Escape") { setEditCell(null); return; }
    if (!keyNavigation || !selection) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.min(focusRow + 1, sorted.length - 1);
      if (next >= 0) selectRow(sorted[next], next);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = Math.max(focusRow - 1, 0);
      if (prev >= 0) selectRow(sorted[prev], prev);
    }
  };

  const startResize = (e: React.MouseEvent, colId: string) => {
    e.preventDefault(); e.stopPropagation();
    const startX = e.clientX, startW = colWidths[colId] ?? 150;
    const col = columns.find(c => c.id === colId);
    const move = (me: MouseEvent) => setColWidths(ws => ({
      ...ws, [colId]: Math.max(col?.minWidth || 50, startW + me.clientX - startX),
    }));
    const up = () => { document.removeEventListener("mousemove", move); document.removeEventListener("mouseup", up); };
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", up);
  };

  /* cell style — includes sticky positioning for left-split columns */
  const cs = (colId: string, w: number, align: GridColumn["align"], first: boolean, h: number, overflow: "hidden" | "visible" = "hidden"): React.CSSProperties => {
    const sticky = colId in stickyLefts;
    return {
      width: w, minWidth: w, flexShrink: 0, boxSizing: "border-box",
      padding: "0 12px", height: h, display: "flex", alignItems: "center",
      overflow, textOverflow: "ellipsis", whiteSpace: "nowrap",
      fontSize: 13, textAlign: align,
      justifyContent: align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start",
      borderLeft: first ? "none" : B,
      position: sticky ? "sticky" : "relative",
      ...(sticky ? {
        left: stickyLefts[colId],
        zIndex: 1,
        boxShadow: colId === lastStickyId ? "2px 0 6px rgba(0,0,0,0.1)" : undefined,
      } : {}),
    };
  };

  return (
    <div
      ref={containerRef}
      className="dhx"
      tabIndex={keyNavigation ? 0 : undefined}
      onKeyDown={handleKeyDown}
      style={{ width: "100%", height, display: "flex", flexDirection: "column", border: B, borderRadius: T.r, overflow: "hidden", outline: "none", ...style }}
    >
      <div className="dhx-scroll" style={{ overflow: "auto", flex: 1 }}>
        <div style={{ minWidth: totalW, display: "flex", flexDirection: "column", minHeight: "100%" }}>

          {/* ── Header ── */}
          <div style={{ display: "flex", background: T.bg, borderBottom: B, flexShrink: 0, position: "sticky", top: 0, zIndex: 3 }}>
            {visibleColumns.map((col, i) => {
              const h0        = Array.isArray(col.header) ? col.header[0] : null;
              const hText     = h0?.text ?? (typeof col.header === "string" ? col.header : col.id);
              const hAlign    = h0?.align ?? col.align;
              const w         = widths[col.id] ?? 150;
              const isStickyCl = col.id in stickyLefts;
              return (
                <div key={col.id}
                  onClick={() => handleSort(col)}
                  style={{
                    ...cs(col.id, w, hAlign, i === 0, headerRowHeight),
                    fontWeight: 500, color: T.text, background: T.bg,
                    cursor: sortable && col.sortable !== false ? "pointer" : "default",
                    userSelect: "none",
                    ...(isStickyCl ? { zIndex: 4 } : {}),
                  }}>
                  {h0?.htmlEnable
                    ? <span style={{ flex: 1, overflow: "hidden" }} dangerouslySetInnerHTML={{ __html: hText }} />
                    : <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{hText}</span>
                  }
                  {sortable && col.sortable !== false && (
                    <SortArrows active={sortKey === col.id} dir={sortDir} />
                  )}
                  {resizable && col.resizable !== false && i < visibleColumns.length - 1 && (
                    <div
                      onMouseDown={e => startResize(e, col.id)}
                      onClick={e => e.stopPropagation()}
                      style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 4, cursor: "col-resize", zIndex: 1 }}
                      onMouseEnter={e => (e.currentTarget.style.background = T.primary + "55")}
                      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* ── Filter row (or header[1] content row) ── */}
          {hasFilterRow && (
            <div style={{
              display: "flex", borderBottom: B, background: T.surface, flexShrink: 0,
              ...(leftSplit ? { position: "sticky" as const, top: headerRowHeight, zIndex: 3 } : {}),
            }}>
              {visibleColumns.map((col, i) => {
                const widget = getFilterWidget(col);
                const w = widths[col.id] ?? 150;
                const isStickyCl = col.id in stickyLefts;
                return (
                  <div key={col.id} style={{
                    width: w, minWidth: w, flexShrink: 0, padding: "4px 6px",
                    boxSizing: "border-box", borderLeft: i === 0 ? "none" : B,
                    background: T.surface,
                    ...(isStickyCl ? {
                      position: "sticky" as const,
                      left: stickyLefts[col.id],
                      zIndex: 4,
                      boxShadow: col.id === lastStickyId ? "2px 0 6px rgba(0,0,0,0.1)" : undefined,
                    } : {}),
                  }}>
                    {(widget === "selectFilter" || widget === "comboFilter") ? (
                      <select className="dhx dhx-input" style={{ height: 26, fontSize: 12, padding: "0 4px" }}
                        value={filter[col.id] || ""}
                        onChange={e => setFilter(f => ({ ...f, [col.id]: e.target.value }))}>
                        <option value="">All</option>
                        {(selectOpts[col.id] || []).map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    ) : widget === "inputFilter" ? (
                      <input className="dhx dhx-input" style={{ height: 26, fontSize: 12 }}
                        placeholder="Filter..."
                        value={filter[col.id] || ""}
                        onChange={e => setFilter(f => ({ ...f, [col.id]: e.target.value }))} />
                    ) : null}
                  </div>
                );
              })}
            </div>
          )}

          {/* ── Body ── */}
          <div style={{ flex: 1 }}>
            {sorted.map((row, ri) => {
              const rk    = rowKey(row, ri);
              const isSel = selected.has(rk);
              const rowBg = isSel ? T.primaryLt : (stripe && ri % 2 !== 0) ? T.bg : T.surface;
              return (
                <div key={String(rk)}
                  style={{ display: "flex", height: rowHeight, borderBottom: B, flexShrink: 0, background: rowBg, transition: "background .1s", cursor: selection ? "pointer" : "default" }}
                  onMouseEnter={e => !isSel && (e.currentTarget.style.background = T.primaryLt + "80")}
                  onMouseLeave={e => !isSel && (e.currentTarget.style.background = rowBg)}
                >
                  {visibleColumns.map((col, ci) => {
                    const isEditing = editCell?.key === rk && editCell?.colId === col.id;
                    const rawVal    = row[col.id];
                    const w         = widths[col.id] ?? 150;
                    const canEdit   = (editable || col.editable) && col.editable !== false;

                    let cellContent: React.ReactNode;
                    if (isEditing) {
                      cellContent = renderEditor(col, editValue, setEditValue, commitEdit, () => setEditCell(null));
                    } else if (col.template) {
                      cellContent = col.template(rawVal, row);
                    } else if (col.htmlEnable) {
                      cellContent = <span dangerouslySetInnerHTML={{ __html: String(rawVal ?? "") }} />;
                    } else if (col.type === "boolean") {
                      cellContent = (
                        <input type="checkbox" readOnly checked={!!rawVal}
                          style={{ width: 16, height: 16, accentColor: T.primary, cursor: canEdit ? "pointer" : "default" }} />
                      );
                    } else {
                      cellContent = formatByType(rawVal, col.type);
                    }

                    return (
                      <div key={col.id}
                        onClick={() => {
                          selectRow(row, ri);
                          if (!canEdit) return;
                          if (col.type === "boolean") {
                            const newVal = !rawVal;
                            const k = String(rk);
                            setEdits(e => ({ ...e, [k]: { ...(e[k] || {}), [col.id]: newVal } }));
                            onChange?.(row, col.id, newVal);
                          } else {
                            setEditCell({ key: rk, colId: col.id });
                            setEditValue(String(rawVal ?? ""));
                          }
                        }}
                        style={{ ...cs(col.id, w, col.align, ci === 0, rowHeight, isEditing ? "visible" : "hidden"), background: rowBg }}>
                        {cellContent}
                      </div>
                    );
                  })}
                </div>
              );
            })}
            {sorted.length === 0 && (
              <div style={{ textAlign: "center", padding: 40, color: T.textMut, fontSize: 13 }}>No data</div>
            )}
          </div>

          {/* ── Footer ── */}
          {hasFooter && (
            <div style={{ display: "flex", borderTop: B, background: T.bg, flexShrink: 0, position: "sticky", bottom: 0, zIndex: 2 }}>
              {visibleColumns.map((col, i) => {
                const f = col.footer?.[0];
                const stats = colStats[col.id] ?? { sum: 0, avg: 0, count: 0, min: 0, max: 0 };
                let content: React.ReactNode = "";
                if (f) {
                  if (typeof f.text === "function") content = f.text(stats);
                  else if (f.text)    content = f.text;
                  else if (f.summary) content = String(Math.round(stats[f.summary] * 100) / 100);
                }
                const w = widths[col.id] ?? 150;
                const isStickyCl = col.id in stickyLefts;
                return (
                  <div key={col.id} style={{
                    ...cs(col.id, w, col.align, i === 0, footerRowHeight),
                    fontWeight: 600, color: T.text, background: T.bg,
                    ...(isStickyCl ? { zIndex: 3 } : {}),
                  }}>
                    {content}
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
