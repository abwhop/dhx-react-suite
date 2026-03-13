import { useState, useEffect } from "react";
import { injectStyles } from "../../styles";
import T from "../../tokens";

export interface TreeNode {
  id:      string;
  value?:  string;
  count?:  number;
  items?:  TreeNode[];
  opened?: boolean;
}

export interface TreeProps {
  data?:      TreeNode[];
  checkbox?:  boolean;
  editable?:  boolean;
  dragMode?:  "both" | "move" | "copy";
  tooltip?:   (node: TreeNode) => string;
  onSelect?:  (node: TreeNode) => void;
  onCheck?:   (id: string, checked: boolean) => void;
  onChange?:  (data: TreeNode[]) => void;
  style?:     React.CSSProperties;
}

/* ── Helpers ──────────────────────────────────────────────────────────── */

function cloneTree(nodes: TreeNode[]): TreeNode[] {
  return nodes.map(n => ({ ...n, items: n.items ? cloneTree(n.items) : undefined }));
}

function collectExpanded(nodes: TreeNode[], result: Record<string, boolean> = {}): Record<string, boolean> {
  nodes.forEach(n => {
    if (n.opened) result[n.id] = true;
    if (n.items) collectExpanded(n.items, result);
  });
  return result;
}

/** Remove node by id. Returns [newTree, removedNode]. */
function removeNode(nodes: TreeNode[], id: string): [TreeNode[], TreeNode | null] {
  let removed: TreeNode | null = null;
  const result = nodes
    .filter(n => { if (n.id === id) { removed = n; return false; } return true; })
    .map(n => {
      if (n.items) {
        const [newItems, r] = removeNode(n.items, id);
        if (r) removed = r;
        return { ...n, items: newItems };
      }
      return n;
    });
  return [result, removed];
}

/** Insert node relative to targetId. */
function insertNode(
  nodes: TreeNode[],
  targetId: string,
  node: TreeNode,
  pos: "before" | "after" | "inside",
): TreeNode[] {
  if (pos === "inside") {
    return nodes.map(n => {
      if (n.id === targetId) return { ...n, items: [...(n.items || []), node] };
      if (n.items) return { ...n, items: insertNode(n.items, targetId, node, pos) };
      return n;
    });
  }
  // Check if target is at this level
  const atThisLevel = nodes.some(n => n.id === targetId);
  if (atThisLevel) {
    const result: TreeNode[] = [];
    for (const n of nodes) {
      if (n.id === targetId) {
        if (pos === "before") { result.push(node); result.push(n); }
        else                  { result.push(n);    result.push(node); }
      } else {
        result.push(n);
      }
    }
    return result;
  }
  // Recurse into children
  return nodes.map(n => {
    if (n.items) return { ...n, items: insertNode(n.items, targetId, node, pos) };
    return n;
  });
}

/** Returns true if ancestorId contains targetId somewhere in its subtree. */
function isAncestor(nodes: TreeNode[], ancestorId: string, targetId: string): boolean {
  function check(n: TreeNode): boolean {
    if (n.id === ancestorId) {
      const hasDesc = (x: TreeNode): boolean => x.id === targetId || (x.items?.some(hasDesc) ?? false);
      return n.items?.some(hasDesc) ?? false;
    }
    return n.items?.some(check) ?? false;
  }
  return nodes.some(check);
}

/** Update a node's value in the tree. */
function updateValue(nodes: TreeNode[], id: string, value: string): TreeNode[] {
  return nodes.map(n =>
    n.id === id
      ? { ...n, value }
      : { ...n, items: n.items ? updateValue(n.items, id, value) : undefined }
  );
}

/** Collect child check stats (for indeterminate state). */
function childStats(node: TreeNode, checked: Record<string, boolean>): { total: number; checkedCount: number } {
  let total = 0, checkedCount = 0;
  const visit = (n: TreeNode) => {
    total++;
    if (checked[n.id]) checkedCount++;
    n.items?.forEach(visit);
  };
  node.items?.forEach(visit);
  return { total, checkedCount };
}

/* ── Component ────────────────────────────────────────────────────────── */

export function Tree({
  data = [], checkbox = false, editable = false,
  dragMode, tooltip, onSelect, onCheck, onChange, style,
}: TreeProps) {
  const [nodes,      setNodes]     = useState<TreeNode[]>(() => cloneTree(data));
  const [expanded,   setExpanded]  = useState<Record<string, boolean>>(() => collectExpanded(data));
  const [selected,   setSelected]  = useState<string | null>(null);
  const [checked,    setChecked]   = useState<Record<string, boolean>>({});
  const [editingId,  setEditingId] = useState<string | null>(null);
  const [editVal,    setEditVal]   = useState("");
  const [dragId,     setDragId]    = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<{ id: string; pos: "before" | "after" | "inside" } | null>(null);
  useEffect(injectStyles, []);

  useEffect(() => {
    setNodes(cloneTree(data));
    setExpanded(prev => ({ ...collectExpanded(data), ...prev }));
  }, [data]);

  const toggle = (id: string) => setExpanded(e => ({ ...e, [id]: !e[id] }));

  const handleCheck = (id: string, val: boolean) => {
    setChecked(c => ({ ...c, [id]: val }));
    onCheck?.(id, val);
  };

  const commitEdit = () => {
    if (!editingId) return;
    const id = editingId, val = editVal;
    setEditingId(null);
    setNodes(prev => {
      const updated = updateValue(prev, id, val);
      onChange?.(updated);
      return updated;
    });
  };

  /* ── Drag handlers ──────────────────────────────────────────────────── */

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.effectAllowed = "move";
    setDragId(id);
  };

  const handleDragOver = (e: React.DragEvent, id: string) => {
    if (!dragId || dragId === id || isAncestor(nodes, dragId, id)) return;
    e.preventDefault();
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const y    = e.clientY - rect.top;
    const h    = rect.height;
    const pos: "before" | "after" | "inside" = y < h * 0.25 ? "before" : y > h * 0.75 ? "after" : "inside";
    setDropTarget(dt => (dt?.id === id && dt?.pos === pos) ? dt : { id, pos });
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!dragId || !dropTarget || dragId === targetId) { setDropTarget(null); setDragId(null); return; }
    setNodes(prev => {
      const [withoutDrag, dragged] = removeNode(prev, dragId);
      if (!dragged) return prev;
      const result = insertNode(withoutDrag, targetId, dragged, dropTarget.pos);
      onChange?.(result);
      return result;
    });
    if (dropTarget.pos === "inside") setExpanded(e => ({ ...e, [targetId]: true }));
    setDropTarget(null);
    setDragId(null);
  };

  const handleDragEnd = () => { setDragId(null); setDropTarget(null); };

  /* ── Render node ────────────────────────────────────────────────────── */

  const renderNode = (node: TreeNode, depth = 0): React.ReactNode => {
    const hasChildren = (node.items?.length ?? 0) > 0;
    const isExp       = expanded[node.id];
    const isSel       = selected === node.id;
    const isDragging  = dragId === node.id;
    const isDrop      = dropTarget?.id === node.id;

    // Checkbox indeterminate logic
    let isChecked = !!checked[node.id];
    let isIndet   = false;
    if (checkbox && hasChildren) {
      const { total, checkedCount } = childStats(node, checked);
      if (checkedCount > 0 && checkedCount < total) { isIndet = true; }
      else if (total > 0 && checkedCount === total) { isChecked = true; }
    }

    const dropShadow: React.CSSProperties = isDrop && dropTarget!.pos !== "inside"
      ? { boxShadow: dropTarget!.pos === "before" ? `inset 0 2px 0 0 ${T.primary}` : `inset 0 -2px 0 0 ${T.primary}` }
      : {};

    const rowBg = isDrop && dropTarget!.pos === "inside"
      ? T.primaryLt
      : isSel ? T.primaryLt : "transparent";

    return (
      <div key={node.id} style={{ opacity: isDragging ? 0.4 : 1 }}>
        <div
          draggable={!!dragMode}
          onDragStart={dragMode ? e => handleDragStart(e, node.id) : undefined}
          onDragOver={dragMode  ? e => handleDragOver(e, node.id)  : undefined}
          onDrop={dragMode      ? e => handleDrop(e, node.id)      : undefined}
          onDragEnd={dragMode   ? handleDragEnd                     : undefined}
          title={tooltip?.(node)}
          onClick={() => {
            setSelected(node.id);
            onSelect?.(node);
            if (hasChildren) toggle(node.id);
          }}
          onDoubleClick={() => {
            if (editable) { setEditingId(node.id); setEditVal(node.value || ""); }
          }}
          style={{
            display: "flex", alignItems: "center", gap: 4,
            padding: `5px 8px 5px ${12 + depth * 18}px`,
            cursor: dragMode ? "grab" : "pointer",
            borderRadius: T.r, margin: "1px 4px",
            background: rowBg,
            color: isSel ? T.primary : T.text,
            userSelect: "none", fontSize: 13,
            ...dropShadow,
          }}
          onMouseEnter={e => !isSel && !isDrop && (e.currentTarget.style.background = T.bg)}
          onMouseLeave={e => !isSel && !isDrop && (e.currentTarget.style.background = "transparent")}
        >
          {/* Expand arrow */}
          <span
            style={{ width: 16, textAlign: "center", fontSize: 11, color: T.textMut, flexShrink: 0 }}
            onClick={e => { e.stopPropagation(); if (hasChildren) toggle(node.id); }}
          >
            {hasChildren ? (isExp ? "▾" : "▸") : ""}
          </span>

          {/* Folder / file icon */}
          <span style={{ fontSize: 15, flexShrink: 0 }}>
            {hasChildren ? (isExp ? "📂" : "📁") : "📄"}
          </span>

          {/* Checkbox */}
          {checkbox && (
            <input
              ref={el => { if (el) el.indeterminate = isIndet; }}
              type="checkbox"
              checked={isChecked}
              onChange={e => { e.stopPropagation(); handleCheck(node.id, e.target.checked); }}
              style={{ cursor: "pointer", accentColor: T.primary, flexShrink: 0 }}
              onClick={e => e.stopPropagation()}
            />
          )}

          {/* Label or inline editor */}
          {editingId === node.id ? (
            <input
              autoFocus
              className="dhx dhx-input"
              style={{ height: 24, fontSize: 12, flex: 1 }}
              value={editVal}
              onChange={e => setEditVal(e.target.value)}
              onBlur={commitEdit}
              onKeyDown={e => { if (e.key === "Enter") commitEdit(); if (e.key === "Escape") setEditingId(null); }}
              onClick={e => e.stopPropagation()}
            />
          ) : (
            <span style={{ flex: 1 }}>{node.value}</span>
          )}

          {node.count !== undefined && (
            <span style={{ fontSize: 11, color: T.textMut }}>({node.count})</span>
          )}
        </div>

        {hasChildren && isExp && (
          <div>{node.items!.map(child => renderNode(child, depth + 1))}</div>
        )}
      </div>
    );
  };

  return (
    <div
      className="dhx dhx-scroll"
      style={{ overflowY: "auto", ...style }}
      onDragOver={dragMode ? e => e.preventDefault() : undefined}
      onDrop={dragMode ? e => { e.preventDefault(); setDropTarget(null); setDragId(null); } : undefined}
    >
      {nodes.map(n => renderNode(n))}
    </div>
  );
}
