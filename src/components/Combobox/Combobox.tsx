import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { injectStyles } from "../../styles";
import { useClickOutside } from "../../hooks";
import T from "../../tokens";

export interface ComboboxItem {
  id?:    string;
  value:  string;
  count?: number;
}

export interface ComboboxProps {
  data?:           ComboboxItem[];
  value?:          string | string[] | null;
  placeholder?:    string;
  multiselection?: boolean;
  label?:          string;
  onChange?:       (value: string | string[]) => void;
  style?:          React.CSSProperties;
}

const Chevron = ({ open }: { open: boolean }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" style={{ flexShrink: 0, transition: "transform .15s", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>
    <path d="M2 4l4 4 4-4" stroke={T.textMut} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Combobox({ data = [], value: valueProp, placeholder = "Select or type...", multiselection = false, label, onChange, style }: ComboboxProps) {
  const [open,     setOpen]     = useState(false);
  const [query,    setQuery]    = useState("");
  const [selected, setSelected] = useState<string | string[] | null>(
    multiselection
      ? (valueProp ? ([] as string[]).concat(valueProp as string) : [])
      : (valueProp || null)
  );
  const ref      = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(injectStyles, []);
  useClickOutside(ref, useCallback(() => { setOpen(false); setQuery(""); }, []));

  const filtered = useMemo(
    () => data.filter(d => !query || d.value.toLowerCase().includes(query.toLowerCase())),
    [data, query]
  );
  const isSelected = (id: string) =>
    multiselection ? (selected as string[] || []).includes(id) : selected === id;

  const handleSelect = (item: ComboboxItem) => {
    const key = item.id || item.value;
    if (multiselection) {
      const ns = isSelected(key)
        ? (selected as string[]).filter(s => s !== key)
        : [...(selected as string[] || []), key];
      setSelected(ns);
      onChange?.(ns);
    } else {
      setSelected(key);
      setQuery("");
      setOpen(false);
      onChange?.(key);
    }
  };

  const removeTag = (key: string) => {
    const ns = (selected as string[]).filter(s => s !== key);
    setSelected(ns);
    onChange?.(ns);
  };

  const openDropdown = () => {
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  /* ── single-select display value ── */
  const singleDisplayValue = data.find(d => (d.id || d.value) === selected)?.value || "";

  const selectedTags = multiselection ? (selected as string[]) || [] : [];

  return (
    <div ref={ref} className="dhx" style={{ position: "relative", ...style }}>
      {label && <label className="dhx dhx-label">{label}</label>}

      {/* ── trigger ── */}
      <div
        onClick={openDropdown}
        style={{
          display: "flex", alignItems: "center", flexWrap: multiselection ? "wrap" : "nowrap",
          border: `1px solid ${open ? T.primary : T.border}`, borderRadius: T.r,
          minHeight: 34, padding: "4px 8px", cursor: "text", background: T.surface, gap: 4,
          transition: "border-color .15s", boxShadow: open ? `0 0 0 3px ${T.primary}22` : "none",
        }}>

        {/* ── multiselect: chips + inline search ── */}
        {multiselection && (
          <>
            {selectedTags.map(s => (
              <span key={s} style={{
                display: "inline-flex", alignItems: "center", gap: 4,
                background: T.primary, color: "#fff",
                borderRadius: 12, padding: "2px 10px 2px 8px", fontSize: 12, lineHeight: 1.5,
                whiteSpace: "nowrap",
              }}>
                {data.find(d => (d.id || d.value) === s)?.value || s}
                <span
                  onClick={e => { e.stopPropagation(); removeTag(s); }}
                  style={{ cursor: "pointer", fontSize: 15, lineHeight: 1, opacity: 0.75, marginLeft: 2 }}>×</span>
              </span>
            ))}
            <input
              ref={inputRef}
              value={query}
              onChange={e => { setQuery(e.target.value); setOpen(true); }}
              onFocus={() => setOpen(true)}
              onClick={e => e.stopPropagation()}
              placeholder={selectedTags.length ? "" : placeholder}
              style={{ flex: 1, minWidth: 60, border: "none", outline: "none", fontSize: 13, background: "transparent", color: T.text, padding: 0 }}
            />
          </>
        )}

        {/* ── single select: search input ── */}
        {!multiselection && (
          <input
            ref={inputRef}
            value={open ? query : singleDisplayValue}
            onChange={e => { setQuery(e.target.value); setOpen(true); }}
            onFocus={() => { setOpen(true); setQuery(""); }}
            onClick={e => e.stopPropagation()}
            placeholder={placeholder}
            style={{ flex: 1, border: "none", outline: "none", fontSize: 13, background: "transparent", color: T.text, padding: 0 }}
          />
        )}

        <Chevron open={open} />
      </div>

      {/* ── dropdown ── */}
      {open && (
        <div className="dhx dhx-anim-fade" style={{
          position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0,
          background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.r,
          boxShadow: T.shadowLg, zIndex: 100,
        }}>
          <div className="dhx-scroll" style={{ maxHeight: 220, overflowY: "auto" }}>
            {filtered.map(item => {
              const key = item.id || item.value;
              const sel = isSelected(key);
              return (
                <div key={key} onClick={() => handleSelect(item)}
                  style={{
                    padding: "8px 12px", cursor: "pointer", display: "flex",
                    alignItems: "center", gap: 8, fontSize: 13,
                    background: sel ? T.primaryLt : "transparent",
                    color: sel ? T.primary : T.text,
                  }}
                  onMouseEnter={e => !sel && (e.currentTarget.style.background = T.bg)}
                  onMouseLeave={e => !sel && (e.currentTarget.style.background = "transparent")}>
                  {multiselection && (
                    <span style={{
                      width: 14, height: 14, flexShrink: 0,
                      border: `2px solid ${sel ? T.primary : T.borderDk}`,
                      borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center",
                      background: sel ? T.primary : "transparent",
                    }}>
                      {sel && <span style={{ color: "#fff", fontSize: 9, lineHeight: 1 }}>✓</span>}
                    </span>
                  )}
                  <span style={{ flex: 1 }}>{item.value}</span>
                  {!multiselection && sel && (
                    <span style={{ color: T.primary, fontSize: 12, fontWeight: 700 }}>✓</span>
                  )}
                  {item.count !== undefined && (
                    <span style={{ fontSize: 11, color: T.textMut }}>({item.count})</span>
                  )}
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div style={{ padding: 16, textAlign: "center", color: T.textMut, fontSize: 13 }}>No matches</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
