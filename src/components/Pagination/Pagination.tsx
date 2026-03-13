import { useState, useMemo, useEffect } from "react";
import { injectStyles } from "../../styles";
import T from "../../tokens";

export interface PaginationProps {
  total:     number;
  pageSize?: number;
  page?:     number;
  onChange?: (page: number) => void;
  style?:    React.CSSProperties;
}

export function Pagination({ total, pageSize = 10, page: pageProp, onChange, style }: PaginationProps) {
  const [page, setPage] = useState(pageProp || 1);
  const totalPages = Math.ceil(total / pageSize);
  useEffect(injectStyles, []);

  const goTo = (p: number) => { const np = Math.min(Math.max(1, p), totalPages); setPage(np); onChange?.(np); };

  const range = useMemo(() => {
    const pages: (number | "...")[] = [];
    const delta = 2;
    for (let i = Math.max(1, page - delta); i <= Math.min(totalPages, page + delta); i++) pages.push(i);
    if ((pages[0] as number) > 1) { if ((pages[0] as number) > 2) pages.unshift("..."); pages.unshift(1); }
    if ((pages[pages.length - 1] as number) < totalPages) { if ((pages[pages.length - 1] as number) < totalPages - 1) pages.push("..."); pages.push(totalPages); }
    return pages;
  }, [page, totalPages]);

  return (
    <div className="dhx" style={{ display: "flex", alignItems: "center", gap: 4, padding: "8px 12px", ...style }}>
      <span style={{ fontSize: 12, color: T.textSec, marginRight: 8 }}>{(page-1)*pageSize+1}–{Math.min(page*pageSize,total)} of {total}</span>
      {([["«", 1], ["‹", page - 1]] as [string, number][]).map(([lbl, p]) => (
        <button key={lbl} className="dhx dhx-btn dhx-btn-ghost" style={{ height: 30, padding: "0 8px", fontSize: 14 }} disabled={page === 1} onClick={() => goTo(p)}>{lbl}</button>
      ))}
      {range.map((p, i) => (
        <button key={i} onClick={() => typeof p === "number" && goTo(p)} className={`dhx dhx-btn ${p === page ? "dhx-btn-primary" : "dhx-btn-ghost"}`} style={{ height: 30, minWidth: 30, padding: "0 8px", fontSize: 13 }} disabled={p === "..."}>{p}</button>
      ))}
      {([["›", page + 1], ["»", totalPages]] as [string, number][]).map(([lbl, p]) => (
        <button key={lbl} className="dhx dhx-btn dhx-btn-ghost" style={{ height: 30, padding: "0 8px", fontSize: 14 }} disabled={page === totalPages} onClick={() => goTo(p)}>{lbl}</button>
      ))}
    </div>
  );
}
