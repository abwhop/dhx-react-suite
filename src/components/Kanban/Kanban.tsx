import React, {
  useState, useEffect, useRef, useCallback, useMemo,
  forwardRef, useImperativeHandle,
} from "react";
import ReactDOM from "react-dom";

/* ═══════════════════════ Design tokens (Willow theme) ══════════════════════ */

const W = {
  primary:       "#37a9ef",
  primarySel:    "#d5eaf7",
  danger:        "#fe6158",
  success:       "#77d257",
  warning:       "#fcba2e",
  bg:            "#f2f3f7",   // board background
  surface:       "#ffffff",   // card / header background
  bgHover:       "#eaedf5",
  font:          "#2c2f3c",
  fontAlt:       "#9fa1ae",
  fontDis:       "#c0c3ce",
  border:        "1px solid #e6e6e6",
  borderColor:   "#e6e6e6",
  borderRadius:  "3px",
  radiusMd:      "6px",
  shadow:        "0px 1px 2px rgba(44,47,60,.06), 0px 3px 10px rgba(44,47,60,.12)",
  shadowMd:      "0px 4px 20px rgba(44,47,60,.12)",
  fontFamily:    '"Open Sans", Arial, Helvetica, sans-serif',
  fontSize:      "14px",
  fontSizeSm:    "12px",
  lineHeight:    "20px",
  colWidth:      290,
  colMinH:       300,
  headerH:       64,
  toolbarH:      56,
  cardPad:       12,
};

/* ═══════════════════════ Public types ══════════════════════════════════════ */

export type TID = string | number;

export interface KanbanUser {
  id: TID;
  label?: string;
  avatar?: string;
  [key: string]: any;
}

export interface KanbanPriority {
  id: TID;
  color: string;
  label?: string;
}

export interface KanbanAttachment {
  id?: TID;
  url?: string;
  previewURL?: string;
  coverURL?: string;
  isCover?: boolean;
  name?: string;
}

export interface KanbanComment {
  id: TID;
  userId?: TID;
  cardId: TID;
  text: string;
  date: Date;
}

export interface KanbanLink {
  id?: TID;
  source: TID;
  target: TID;
  relation: "relatesTo" | "requiredFor" | "duplicate" | "parent";
}

export interface KanbanCard {
  id?: TID;
  label?: string;
  description?: string;
  progress?: number;
  users?: TID | TID[];
  start_date?: Date | string;
  end_date?: Date | string;
  color?: string;
  priority?: TID;
  attached?: KanbanAttachment[];
  comments?: KanbanComment[];
  votes?: TID[];
  css?: string;
  column?: TID;
  row?: TID;
  [key: string]: any;
}

export interface KanbanColumn {
  id: TID;
  label?: string;
  limit?: number | Record<string, number>;
  strictLimit?: boolean;
  collapsed?: boolean;
  css?: string;
}

export interface KanbanRow {
  id: TID;
  label?: string;
  collapsed?: boolean;
  css?: string;
}

export type KanbanCardShape = {
  label?: boolean | { show?: boolean };
  description?: boolean | { show?: boolean };
  progress?: boolean | { show?: boolean };
  start_date?: boolean | { show?: boolean; format?: string };
  end_date?: boolean | { show?: boolean; format?: string };
  users?: boolean | { show?: boolean; values?: KanbanUser[] };
  priority?: boolean | { show?: boolean; values?: KanbanPriority[] };
  color?: boolean | { show?: boolean; values?: string[] };
  cover?: boolean | { show?: boolean };
  menu?: boolean | { show?: boolean };
  attached?: boolean | { show?: boolean };
  comments?: boolean | { show?: boolean };
  votes?: boolean | { show?: boolean; clickable?: boolean };
  headerFields?: Array<{ key: string; css?: string; label?: string }>;
};

export interface KanbanColumnShape {
  menu?: boolean | { show?: boolean };
  fixedHeaders?: boolean;
  confirmDeletion?: boolean;
}

export interface KanbanRowShape {
  menu?: boolean | { show?: boolean };
  confirmDeletion?: boolean;
}

export interface KanbanEditorConfig {
  autoSave?: boolean;
  debounce?: number;
  placement?: "sidebar" | "modal";
  show?: boolean;
}

export interface KanbanReadonly {
  edit?: boolean;
  add?: boolean;
  select?: boolean;
  dnd?: boolean;
}

export interface KanbanSearchConfig {
  value: string | null;
  by?: string;
}

export interface KanbanRef {
  addCard(config: { columnId: TID; rowId?: TID; card?: Partial<KanbanCard> }): void;
  updateCard(id: TID, card: Partial<KanbanCard>): void;
  deleteCard(id: TID): void;
  moveCard(id: TID, config: { columnId: TID; rowId?: TID; before?: TID }): void;
  addColumn(column?: Partial<KanbanColumn>, before?: TID): void;
  deleteColumn(id: TID): void;
  addRow(row?: Partial<KanbanRow>, before?: TID): void;
  deleteRow(id: TID): void;
  setSearch(config: KanbanSearchConfig): void;
  getState(): { cards: KanbanCard[]; columns: KanbanColumn[]; rows: KanbanRow[] };
  selectCard(id: TID): void;
  unselectCard(): void;
}

export interface KanbanProps {
  columns: KanbanColumn[];
  cards: KanbanCard[];
  rows?: KanbanRow[];
  cardShape?: KanbanCardShape;
  columnShape?: KanbanColumnShape;
  rowShape?: KanbanRowShape;
  editor?: KanbanEditorConfig;
  readonly?: KanbanReadonly | boolean;
  links?: KanbanLink[];
  currentUser?: TID;
  columnKey?: string;
  rowKey?: string;
  height?: number | string;
  style?: React.CSSProperties;
  className?: string;
  onCardClick?: (card: KanbanCard) => void;
  onCardMove?: (card: KanbanCard, columnId: TID, rowId?: TID) => void;
  onChange?: (state: { cards: KanbanCard[]; columns: KanbanColumn[]; rows: KanbanRow[] }) => void;
}

/* ═══════════════════════ Helpers ════════════════════════════════════════════ */

let _id = 1;
function uid(): string { return `k-${_id++}`; }

function normalize(card: KanbanCard): KanbanCard & { id: TID } {
  return { ...card, id: card.id ?? uid() };
}

function toArray<T>(v: T | T[] | undefined | null): T[] {
  if (v == null) return [];
  return Array.isArray(v) ? v : [v];
}

function shapeVal(v: any): boolean {
  if (v == null) return false;
  if (typeof v === "boolean") return v;
  if (typeof v === "object") return v.show !== false;
  return Boolean(v);
}

function formatDate(value?: Date | string): string | null {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function getCoverURL(card: KanbanCard): string | null {
  const cover = card.attached?.find(a => a.isCover);
  return cover?.coverURL ?? cover?.previewURL ?? cover?.url ?? null;
}

/* ═══════════════════════ SVG Icons ═════════════════════════════════════════ */

const IconPlus = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
  </svg>
);
const IconDots = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
  </svg>
);
const IconClose = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
  </svg>
);
const IconCal = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
    <path d="M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V8h16v13z"/>
  </svg>
);
const IconPaperclip = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
    <path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z"/>
  </svg>
);
const IconComment = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
  </svg>
);
const IconStar = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
  </svg>
);
const IconSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
  </svg>
);
const IconUndo = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z"/>
  </svg>
);
const IconRedo = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.4 10.6C16.55 8.99 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.9 15.7c1.05-3.19 4.05-5.5 7.6-5.5 1.95 0 3.73.72 5.12 1.88L13 15.5h9v-9l-3.6 3.1z"/>
  </svg>
);
const IconSort = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 18h6v-2H3v2zM3 6v2h18V6H3zm0 7h12v-2H3v2z"/>
  </svg>
);
const IconChevron = ({ dir = "down" }: { dir?: "down" | "right" | "up" }) => {
  const r = dir === "right" ? -90 : dir === "up" ? 180 : 0;
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"
      style={{ transform: `rotate(${r}deg)`, flexShrink: 0 }}>
      <path d="M7 10l5 5 5-5z"/>
    </svg>
  );
};

/* ═══════════════════════ Small UI primitives ═══════════════════════════════ */

const IBtn = forwardRef<HTMLButtonElement, {
  title?: string; onClick: () => void;
  children: React.ReactNode; active?: boolean;
}>(function IBtn({ title, onClick, children, active }, ref) {
  const [hov, setHov] = useState(false);
  return (
    <button
      ref={ref}
      title={title}
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: 28, height: 28, padding: 0, border: "none", borderRadius: W.borderRadius,
        background: active ? W.primarySel : hov ? W.bgHover : "transparent",
        color: active ? W.primary : W.fontAlt,
        cursor: "pointer", outline: "none", flexShrink: 0, transition: "background .12s",
      }}
    >
      {children}
    </button>
  );
});

/* ═══════════════════════ Card editor (sidebar) ═════════════════════════════ */

interface EditorProps {
  card: KanbanCard;
  users: Map<TID, KanbanUser>;
  priorities: Map<TID, KanbanPriority>;
  allUsers: KanbanUser[];
  allPriorities: KanbanPriority[];
  onClose: () => void;
  onSave: (updated: Partial<KanbanCard>) => void;
  readonly?: boolean;
}

function CardEditor({ card, users, priorities, allUsers, allPriorities, onClose, onSave, readonly }: EditorProps) {
  const [label,       setLabel]       = useState(card.label ?? "");
  const [description, setDescription] = useState(card.description ?? "");
  const [progress,    setProgress]    = useState(card.progress ?? 0);

  const cover = getCoverURL(card);

  const handleSave = () => {
    onSave({ label, description, progress });
    onClose();
  };

  const cardUsers = toArray(card.users).map(id => users.get(id)).filter(Boolean) as KanbanUser[];
  const priority  = card.priority != null ? priorities.get(card.priority) : undefined;

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(108,114,131,.2)",
    }}
      onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{
        background: W.surface, borderRadius: W.borderRadius,
        boxShadow: W.shadowMd,
        width: 680, maxWidth: "95vw", maxHeight: "90vh",
        display: "flex", flexDirection: "column",
        overflow: "hidden",
        fontFamily: W.fontFamily,
      }}>
        {/* Header */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "12px 20px", borderBottom: W.border, flexShrink: 0,
        }}>
          <span style={{ fontSize: "16px", fontWeight: 600, color: W.font }}>Edit Card</span>
          <IBtn onClick={onClose}><IconClose /></IBtn>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 20px" }}>
          {cover && (
            <div style={{ marginBottom: 16, borderRadius: W.borderRadius, overflow: "hidden" }}>
              <img src={cover} alt="" style={{ display: "block", width: "100%", height: 180, objectFit: "cover" }} />
            </div>
          )}

          {/* Label */}
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Title</label>
            <input
              value={label}
              disabled={readonly}
              onChange={e => setLabel(e.target.value)}
              style={inputStyle}
            />
          </div>

          {/* Description */}
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Description</label>
            <textarea
              value={description}
              disabled={readonly}
              onChange={e => setDescription(e.target.value)}
              rows={4}
              style={{ ...inputStyle, resize: "vertical", height: "auto" }}
            />
          </div>

          {/* Progress */}
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Progress — {Math.round(progress)}%</label>
            <input
              type="range" min={0} max={100} value={progress}
              disabled={readonly}
              onChange={e => setProgress(Number(e.target.value))}
              style={{ width: "100%", accentColor: W.primary }}
            />
          </div>

          {/* Meta */}
          {(priority || cardUsers.length > 0) && (
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 4, marginBottom: 16 }}>
              {priority && (
                <div>
                  <label style={labelStyle}>Priority</label>
                  <span style={{
                    display: "inline-flex", alignItems: "center", gap: 6,
                    padding: "3px 10px", borderRadius: 999,
                    background: priority.color + "22", color: priority.color,
                    fontSize: W.fontSizeSm, fontWeight: 600,
                  }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: priority.color, flexShrink: 0 }} />
                    {priority.label}
                  </span>
                </div>
              )}
              {cardUsers.length > 0 && (
                <div>
                  <label style={labelStyle}>Assignees</label>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {cardUsers.map(u => (
                      <span key={String(u.id)} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: W.fontSizeSm, color: W.font }}>
                        {u.avatar
                          ? <img src={u.avatar} alt={u.label} style={{ width: 24, height: 24, borderRadius: "50%", objectFit: "cover" }} />
                          : <span style={{ width: 24, height: 24, borderRadius: "50%", background: W.bgHover, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: W.fontAlt }}>
                              {(u.label?.[0] ?? "?").toUpperCase()}
                            </span>
                        }
                        {u.label}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {!readonly && (
          <div style={{
            display: "flex", justifyContent: "flex-end", gap: 8,
            padding: "12px 20px", borderTop: W.border, flexShrink: 0,
            background: W.bg,
          }}>
            <button onClick={onClose} style={btnSecondary}>Cancel</button>
            <button onClick={handleSave} style={btnPrimary}>Save</button>
          </div>
        )}
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block", marginBottom: 4,
  fontSize: W.fontSizeSm, fontWeight: 600, color: W.font,
  fontFamily: W.fontFamily,
};
const inputStyle: React.CSSProperties = {
  display: "block", width: "100%", padding: "5px 8px",
  border: W.border, borderRadius: W.borderRadius,
  fontSize: W.fontSize, fontFamily: W.fontFamily, color: W.font,
  background: W.surface, outline: "none", boxSizing: "border-box",
};
const btnPrimary: React.CSSProperties = {
  padding: "5px 16px", border: "none", borderRadius: W.borderRadius,
  background: W.primary, color: "#fff", cursor: "pointer",
  fontFamily: W.fontFamily, fontSize: W.fontSize, fontWeight: 600,
};
const btnSecondary: React.CSSProperties = {
  padding: "5px 16px", border: W.border, borderRadius: W.borderRadius,
  background: W.surface, color: W.font, cursor: "pointer",
  fontFamily: W.fontFamily, fontSize: W.fontSize,
};

/* ═══════════════════════ Context menu (portal) ═════════════════════════════ */

interface ContextMenuItem {
  id: string;
  label: string;
  danger?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

function ContextMenu({ items, onClose, anchorEl }: {
  items: ContextMenuItem[];
  onClose: () => void;
  anchorEl: HTMLElement | null;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);

  /* Compute position from anchor element */
  useEffect(() => {
    if (!anchorEl) return;
    const rect = anchorEl.getBoundingClientRect();
    const menuWidth = 168;
    const approxHeight = items.length * 36 + 8;

    let left = rect.right - menuWidth;
    if (left < 8) left = rect.left;
    if (left + menuWidth > window.innerWidth - 8) left = window.innerWidth - menuWidth - 8;

    let top = rect.bottom + 4;
    if (top + approxHeight > window.innerHeight - 8) top = rect.top - approxHeight - 4;

    setPos({ top, left });
  }, [anchorEl, items.length]);

  /* Close on outside click */
  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (
        ref.current && !ref.current.contains(e.target as Node) &&
        anchorEl && !anchorEl.contains(e.target as Node)
      ) onClose();
    };
    const t = setTimeout(() => document.addEventListener("mousedown", h), 0);
    return () => { clearTimeout(t); document.removeEventListener("mousedown", h); };
  }, [onClose, anchorEl]);

  /* Close on scroll */
  useEffect(() => {
    const h = () => onClose();
    window.addEventListener("scroll", h, true);
    return () => window.removeEventListener("scroll", h, true);
  }, [onClose]);

  if (!pos) return null;

  return ReactDOM.createPortal(
    <div ref={ref} style={{
      position: "fixed",
      top: pos.top,
      left: pos.left,
      zIndex: 9999,
      background: W.surface,
      borderRadius: W.borderRadius,
      boxShadow: "0px 4px 20px rgba(44,47,60,.16)",
      border: W.border,
      minWidth: 168,
      padding: "4px 0",
      fontFamily: W.fontFamily,
    }}>
      {items.map(item => (
        <button
          key={item.id}
          disabled={item.disabled}
          onClick={e => {
            e.stopPropagation();
            item.onClick?.();
            onClose();
          }}
          style={{
            display: "block", width: "100%", textAlign: "left",
            padding: "8px 14px", border: "none", background: "transparent",
            fontSize: W.fontSize, cursor: item.disabled ? "not-allowed" : "pointer",
            color: item.danger ? W.danger : item.disabled ? W.fontDis : W.font,
            fontFamily: W.fontFamily,
          }}
          onMouseEnter={e => { if (!item.disabled) e.currentTarget.style.background = W.bgHover; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
        >
          {item.label}
        </button>
      ))}
    </div>,
    document.body,
  );
}

/* ═══════════════════════ Card component ════════════════════════════════════ */

interface CardProps {
  card: KanbanCard;
  shape: KanbanCardShape;
  usersById: Map<TID, KanbanUser>;
  prioritiesById: Map<TID, KanbanPriority>;
  selected: boolean;
  dragging: boolean;
  dimmed: boolean;
  readonly?: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onDragStart: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd: () => void;
  onClick: () => void;
}

function KanbanCardView({
  card, shape, usersById, prioritiesById,
  selected, dragging, dimmed,
  readonly,
  onEdit, onDelete, onDuplicate,
  onDragStart, onDragEnd, onClick,
}: CardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hov,      setHov]      = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const showLabel    = shapeVal(shape.label    ?? true);
  const showDesc     = shapeVal(shape.description ?? true);
  const showProgress = shapeVal(shape.progress ?? true);
  const showDates    = shapeVal(shape.start_date ?? true) || shapeVal(shape.end_date ?? true);
  const showUsers    = shapeVal(shape.users    ?? true);
  const showPriority = shapeVal(shape.priority ?? true);
  const showCover    = shapeVal(shape.cover    ?? true);
  const showMenu     = shapeVal(shape.menu     ?? true) && !readonly;
  const showAttached = shapeVal(shape.attached ?? false);
  const showComments = shapeVal(shape.comments ?? false);
  const showVotes    = shapeVal(shape.votes    ?? false);

  const coverURL  = showCover ? getCoverURL(card) : null;
  const priority  = (showPriority && card.priority != null) ? prioritiesById.get(card.priority) : undefined;
  const cardUsers = showUsers
    ? toArray(card.users).map(id => usersById.get(id)).filter(Boolean) as KanbanUser[]
    : [];

  const startFmt = formatDate(card.start_date);
  const endFmt   = formatDate(card.end_date);

  const hasFooter = cardUsers.length > 0 || showAttached || showComments || showVotes;
  /* Show menu button on hover or while menu is open (keep it visible while interacting) */
  const showMenuBtn = showMenu && (hov || menuOpen);

  return (
    <div
      draggable={!readonly}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        boxSizing: "border-box",
        background: W.surface,
        border: `1px solid ${selected ? W.primary : "rgba(44,47,60,.12)"}`,
        borderRadius: W.borderRadius,
        boxShadow: W.shadow,
        width: "100%",
        minHeight: 20,
        margin: "12px 0",
        position: "relative",
        fontSize: W.fontSize,
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
        opacity: dragging ? 0.2 : dimmed ? 0.2 : 1,
        fontFamily: W.fontFamily,
        userSelect: "none",
      }}
    >
      {/* ── Color strip (top, 5px, in flow) ─────────────────────────────── */}
      {card.color && (
        <div style={{
          height: 5, minHeight: 5, width: "100%",
          background: card.color,
          borderRadius: `${W.borderRadius} ${W.borderRadius} 0 0`,
          flexShrink: 0,
        }} />
      )}

      {/* ── Cover image ──────────────────────────────────────────────────── */}
      {coverURL && (
        <div style={{ width: "100%", height: 150, overflow: "hidden", flexShrink: 0 }}>
          <img src={coverURL} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </div>
      )}

      {/* ── Content (padding 20px 16px, position:relative for menu) ──────── */}
      <div style={{
        padding: "20px 16px",
        flex: "1 1 auto",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}>

        {/* Menu button: absolute top-right, shown on hover / while open */}
        {showMenuBtn && (
          <div style={{ position: "absolute", top: 0, right: 0 }} onClick={e => e.stopPropagation()}>
            <IBtn ref={menuBtnRef} title="Card menu" onClick={() => setMenuOpen(p => !p)}>
              <IconDots />
            </IBtn>
            {menuOpen && (
              <ContextMenu
                anchorEl={menuBtnRef.current}
                items={[
                  { id: "edit",      label: "Edit",      onClick: onEdit      },
                  { id: "duplicate", label: "Duplicate", onClick: onDuplicate },
                  { id: "delete",    label: "Delete",    onClick: onDelete, danger: true },
                ]}
                onClose={() => setMenuOpen(false)}
              />
            )}
          </div>
        )}

        {/* Priority badge (card header): white text on colored bg */}
        {priority && (
          <div style={{ marginBottom: 12 }}>
            <span style={{
              display: "inline-block",
              fontWeight: 500,
              lineHeight: "22px",
              height: 22,
              padding: "0 6px",
              borderRadius: 2,
              color: "#fff",
              background: priority.color,
              fontSize: W.fontSize,
              textTransform: "capitalize",
            }}>
              {priority.label}
            </span>
          </div>
        )}

        {/* Label */}
        {showLabel && card.label && (
          <div style={{
            fontWeight: 600,
            fontSize: W.fontSize,
            color: W.font,
            lineHeight: W.lineHeight,
            wordBreak: "break-word",
            paddingRight: 10,
            marginBottom: 12,
          }}>
            {card.label}
          </div>
        )}

        {/* Description */}
        {showDesc && card.description && (
          <div style={{
            fontSize: W.fontSize,
            color: W.fontAlt,
            lineHeight: W.lineHeight,
            wordBreak: "break-word",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            marginBottom: 12,
          } as React.CSSProperties}>
            {card.description}
          </div>
        )}

        {/* Progress */}
        {showProgress && typeof card.progress === "number" && (
          <div style={{ marginBottom: 12 }}>
            <div style={{ height: 4, borderRadius: 2, background: W.bgHover, overflow: "hidden" }}>
              <div style={{
                height: "100%", borderRadius: 2,
                width: `${Math.max(0, Math.min(100, card.progress))}%`,
                background: card.progress >= 100 ? W.success
                  : card.progress >= 60 ? W.primary
                  : card.progress >= 30 ? W.warning : W.danger,
                transition: "width .2s",
              }} />
            </div>
          </div>
        )}

        {/* Dates */}
        {showDates && (startFmt || endFmt) && (
          <div style={{
            display: "flex", gap: 4, alignItems: "center",
            color: W.fontAlt, marginBottom: 12,
          }}>
            <IconCal />
            {startFmt && <span style={{ padding: "0 4px", whiteSpace: "nowrap" }}>{startFmt}</span>}
            {startFmt && endFmt && <span style={{ padding: "0 4px", whiteSpace: "nowrap" }}>–</span>}
            {endFmt && <span style={{ padding: "0 4px", whiteSpace: "nowrap" }}>{endFmt}</span>}
          </div>
        )}

        {/* Footer: users + icon counts */}
        {hasFooter && (
          <div style={{
            display: "flex", alignItems: "center",
            justifyContent: "space-between", gap: 8,
          }}>
            {/* Users avatars */}
            {cardUsers.length > 0 && (
              <div style={{ display: "flex", alignItems: "center" }}>
                {cardUsers.slice(0, 4).map((u, i) => (
                  u.avatar
                    ? <img key={String(u.id)} src={u.avatar} alt={u.label ?? ""} title={u.label} style={{
                        width: 24, height: 24, borderRadius: "50%", objectFit: "cover",
                        border: `2px solid ${W.surface}`,
                        marginLeft: i === 0 ? 0 : -8,
                      }} />
                    : <span key={String(u.id)} title={u.label} style={{
                        width: 24, height: 24, borderRadius: "50%",
                        background: W.bgHover, border: `2px solid ${W.surface}`,
                        marginLeft: i === 0 ? 0 : -8,
                        display: "inline-flex", alignItems: "center", justifyContent: "center",
                        fontSize: 10, fontWeight: 700, color: W.fontAlt,
                        flexShrink: 0,
                      }}>
                        {(u.label?.[0] ?? "?").toUpperCase()}
                      </span>
                ))}
                {cardUsers.length > 4 && (
                  <span style={{ marginLeft: 4, fontSize: "11px", color: W.fontAlt }}>
                    +{cardUsers.length - 4}
                  </span>
                )}
              </div>
            )}

            {/* Icon counts */}
            <div style={{ display: "flex", alignItems: "center", gap: 4, marginLeft: "auto" }}>
              {showComments && (card.comments?.length ?? 0) > 0 && (
                <span style={{ display: "inline-flex", alignItems: "center", padding: "0 4px", fontSize: "11px", color: W.fontAlt }}>
                  <IconComment />&nbsp;{card.comments!.length}
                </span>
              )}
              {showAttached && (card.attached?.length ?? 0) > 0 && (
                <span style={{ display: "inline-flex", alignItems: "center", padding: "0 4px", fontSize: "11px", color: W.fontAlt }}>
                  <IconPaperclip />&nbsp;{card.attached!.length}
                </span>
              )}
              {showVotes && (card.votes?.length ?? 0) > 0 && (
                <span style={{ display: "inline-flex", alignItems: "center", padding: "0 4px", fontSize: "11px", color: W.fontAlt }}>
                  <IconStar />&nbsp;{card.votes!.length}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════ Toolbar component ═════════════════════════════════ */

interface ToolbarProps {
  search: string;
  onSearchChange: (v: string) => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onAddColumn: () => void;
  onAddRow: () => void;
  hasRows: boolean;
  readonly?: boolean;
}

function KanbanToolbar({
  search, onSearchChange,
  canUndo, canRedo, onUndo, onRedo,
  onAddColumn, onAddRow, hasRows,
  readonly,
}: ToolbarProps) {
  return (
    <div style={{
      height: W.toolbarH, display: "flex", alignItems: "center",
      padding: "0 12px", gap: 4,
      background: W.surface, borderBottom: W.border,
      flexShrink: 0, fontFamily: W.fontFamily,
    }}>
      {/* Search */}
      <div style={{ position: "relative", minWidth: 240 }}>
        <span style={{ position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", color: W.fontAlt, pointerEvents: "none" }}>
          <IconSearch />
        </span>
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={e => onSearchChange(e.target.value)}
          style={{
            ...inputStyle,
            paddingLeft: 32, height: 32, width: "100%",
          }}
        />
      </div>

      <div style={{ flex: 1 }} />

      {/* Undo/Redo */}
      <IBtn title="Undo" onClick={onUndo} active={false}>
        <IconUndo />
      </IBtn>
      <IBtn title="Redo" onClick={onRedo} active={false}>
        <IconRedo />
      </IBtn>

      {!readonly && (
        <>
          {/* Add column */}
          <button
            onClick={onAddColumn}
            style={{
              display: "inline-flex", alignItems: "center", gap: 4,
              padding: "0 12px", height: 32, border: W.border, borderRadius: W.borderRadius,
              background: "transparent", color: W.font, cursor: "pointer",
              fontSize: W.fontSize, fontFamily: W.fontFamily, fontWeight: 500,
            }}
          >
            <IconPlus /> Add column
          </button>
          {/* Add row */}
          {hasRows && (
            <button
              onClick={onAddRow}
              style={{
                display: "inline-flex", alignItems: "center", gap: 4,
                padding: "0 12px", height: 32, border: W.border, borderRadius: W.borderRadius,
                background: "transparent", color: W.font, cursor: "pointer",
                fontSize: W.fontSize, fontFamily: W.fontFamily, fontWeight: 500,
              }}
            >
              <IconPlus /> Add row
            </button>
          )}
        </>
      )}
    </div>
  );
}

/* ═══════════════════════ Column header ═════════════════════════════════════ */

interface ColHeaderProps {
  column: KanbanColumn;
  count: number;
  isOverLimit: boolean;
  limitTotal?: number;
  collapsed: boolean;
  readonly?: boolean;
  onToggleCollapse: () => void;
  onAddCard: () => void;
  onDelete: () => void;
  onEdit: () => void;
  menuShow?: boolean;
}

function ColumnHeader({
  column, count, isOverLimit, limitTotal, collapsed,
  readonly, onToggleCollapse, onAddCard, onDelete, onEdit, menuShow = true,
}: ColHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hov,      setHov]      = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 6,
        padding: "0 12px", height: W.headerH,
        background: W.surface,
        borderBottom: W.border,
        borderRadius: `${W.radiusMd} ${W.radiusMd} 0 0`,
        flexShrink: 0, position: "sticky", top: 0, zIndex: 5,
      }}
    >
      {/* Collapse toggle */}
      <button
        onClick={onToggleCollapse}
        style={{
          display: "flex", padding: 0, border: "none", background: "transparent",
          cursor: "pointer", color: W.fontAlt, flexShrink: 0,
        }}
      >
        <IconChevron dir={collapsed ? "right" : "down"} />
      </button>

      {/* Label */}
      <span style={{
        flex: 1, fontSize: W.fontSize, fontWeight: 600, color: W.font,
        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
      }}>
        {column.label ?? String(column.id)}
      </span>

      {/* Count badge */}
      <span style={{
        minWidth: 20, height: 20, padding: "0 5px", borderRadius: 10,
        background: isOverLimit ? W.danger : W.bgHover,
        color: isOverLimit ? "#fff" : W.fontAlt,
        fontSize: "11px", fontWeight: 700,
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0,
      }}>
        {count}{limitTotal ? `/${limitTotal}` : ""}
      </span>

      {/* Add card */}
      {!readonly && hov && (
        <IBtn title="Add card" onClick={onAddCard}><IconPlus /></IBtn>
      )}

      {/* Column menu */}
      {menuShow && !readonly && hov && (
        <>
          <IBtn ref={menuBtnRef} title="Column menu" onClick={() => setMenuOpen(p => !p)}>
            <IconDots />
          </IBtn>
          {menuOpen && (
            <ContextMenu
              anchorEl={menuBtnRef.current}
              items={[
                { id: "edit",   label: "Edit column",   onClick: onEdit   },
                { id: "delete", label: "Delete column", onClick: onDelete, danger: true },
              ]}
              onClose={() => setMenuOpen(false)}
            />
          )}
        </>
      )}
    </div>
  );
}

/* ═══════════════════════ Row label ══════════════════════════════════════════ */

function RowLabel({ row, collapsed, onToggle, onDelete, onEdit, menuShow, readonly }: {
  row: KanbanRow; collapsed: boolean;
  onToggle: () => void; onDelete?: () => void; onEdit?: () => void;
  menuShow?: boolean; readonly?: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 8,
      padding: "10px 16px 0 24px", minHeight: 34, position: "relative", zIndex: 2,
    }}>
      <button onClick={onToggle}
        style={{ display: "flex", padding: 0, border: "none", background: "transparent", cursor: "pointer", color: W.fontAlt }}>
        <IconChevron dir={collapsed ? "right" : "down"} />
      </button>
      <span style={{
        fontSize: W.fontSizeSm, fontWeight: 600, color: W.font,
        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
        maxWidth: "50%",
      }}>
        {row.label ?? String(row.id)}
      </span>
      <div style={{ flex: 1, borderTop: "1px solid #e6e6e6" }} />
      {menuShow && !readonly && (
        <>
          <IBtn ref={menuBtnRef} title="Row menu" onClick={() => setMenuOpen(p => !p)}>
            <IconDots />
          </IBtn>
          {menuOpen && (
            <ContextMenu
              anchorEl={menuBtnRef.current}
              items={[
                { id: "edit",   label: "Edit row",   onClick: onEdit   },
                { id: "delete", label: "Delete row", onClick: onDelete, danger: true },
              ]}
              onClose={() => setMenuOpen(false)}
            />
          )}
        </>
      )}
    </div>
  );
}

/* ═══════════════════════ Drop zone ══════════════════════════════════════════ */

function DropZone({ children, onDrop, isOver }: {
  children: React.ReactNode;
  onDrop: () => void;
  isOver: boolean;
}) {
  return (
    <div
      onDragOver={e => e.preventDefault()}
      onDrop={e => { e.preventDefault(); onDrop(); }}
      style={{
        minHeight: 60, padding: "4px 4px 12px",
        borderRadius: W.borderRadius,
        background: isOver ? W.primarySel : "transparent",
        border: isOver ? `1px dashed ${W.primary}` : "1px dashed transparent",
        transition: "background .15s, border .15s",
      }}
    >
      {children}
    </div>
  );
}

/* ═══════════════════════ Main Kanban ════════════════════════════════════════ */

type DragState = { cardId: TID; fromColumnId: TID; fromRowId?: TID } | null;
type DropTarget = { columnId: TID; rowId?: TID } | null;

type HistoryEntry = { cards: KanbanCard[]; columns: KanbanColumn[]; rows: KanbanRow[] };

export const Kanban = forwardRef<KanbanRef, KanbanProps>(function Kanban(props, ref) {
  const {
    columns: columnsProp,
    cards:   cardsProp,
    rows:    rowsProp,
    cardShape:   cardShapeProp   = {},
    columnShape: columnShapeProp = {},
    rowShape:    rowShapeProp    = {},
    editor: editorCfg = {},
    readonly: readonlyProp,
    links:   _links,
    currentUser: _cu,
    columnKey = "column",
    rowKey    = "row",
    height    = "100%",
    style,
    className,
    onCardClick,
    onCardMove,
    onChange,
  } = props;

  const isReadonly = readonlyProp === true
    ? { edit: true, add: true, select: false, dnd: true }
    : typeof readonlyProp === "object" && readonlyProp !== null
      ? readonlyProp
      : { edit: false, add: false, select: false, dnd: false };

  /* ── State ─────────────────────────────────────────────────────────────── */
  const [cards,   setCards]   = useState<KanbanCard[]>(() => cardsProp.map(normalize));
  const [columns, setColumns] = useState<KanbanColumn[]>(columnsProp);
  const [rows,    setRows]    = useState<KanbanRow[]>(rowsProp ?? []);

  const [drag,       setDrag]       = useState<DragState>(null);
  const [dropTarget, setDropTarget] = useState<DropTarget>(null);
  const [selected,   setSelected]   = useState<TID | null>(null);
  const [editCard,   setEditCard]   = useState<KanbanCard | null>(null);
  const [search,     setSearch]     = useState("");
  const [collapsedCols, setCollapsedCols] = useState<Set<TID>>(new Set());
  const [collapsedRows, setCollapsedRows] = useState<Set<TID>>(new Set());
  const [history,  setHistory]  = useState<HistoryEntry[]>([]);
  const [future,   setFuture]   = useState<HistoryEntry[]>([]);

  /* sync external changes */
  useEffect(() => { setCards(cardsProp.map(normalize)); },  [cardsProp]);
  useEffect(() => { setColumns(columnsProp); },             [columnsProp]);
  useEffect(() => { setRows(rowsProp ?? []); },             [rowsProp]);

  const pushHistory = useCallback((prev: HistoryEntry) => {
    setHistory(h => [...h, prev]);
    setFuture([]);
  }, []);

  const commit = useCallback((next: { cards?: KanbanCard[]; columns?: KanbanColumn[]; rows?: KanbanRow[] }) => {
    setCards(c  => { const n = next.cards   ?? c; onChange?.({ cards: n, columns, rows }); return n; });
    setColumns(c => next.columns ?? c);
    setRows(r  => next.rows    ?? r);
  }, [onChange, columns, rows]);

  /* ── Derived maps ──────────────────────────────────────────────────────── */
  const allUsers: KanbanUser[] = useMemo(() => {
    const shape = cardShapeProp.users;
    if (shape && typeof shape === "object" && "values" in shape) return (shape as any).values ?? [];
    return [];
  }, [cardShapeProp.users]);

  const allPriorities: KanbanPriority[] = useMemo(() => {
    const shape = cardShapeProp.priority;
    if (shape && typeof shape === "object" && "values" in shape) return (shape as any).values ?? [];
    return [];
  }, [cardShapeProp.priority]);

  const usersById = useMemo(() => {
    const m = new Map<TID, KanbanUser>();
    allUsers.forEach(u => m.set(u.id, u));
    return m;
  }, [allUsers]);

  const prioritiesById = useMemo(() => {
    const m = new Map<TID, KanbanPriority>();
    allPriorities.forEach(p => m.set(p.id, p));
    return m;
  }, [allPriorities]);

  /* ── Filtered cards ──────────────────────────────────────────────────────*/
  const filteredCards = useMemo(() => {
    if (!search.trim()) return cards;
    const q = search.toLowerCase();
    return cards.filter(c =>
      (c.label ?? "").toLowerCase().includes(q) ||
      (c.description ?? "").toLowerCase().includes(q)
    );
  }, [cards, search]);

  /* ── cardsByArea ──────────────────────────────────────────────────────── */
  const cardsByArea = useMemo(() => {
    const map = new Map<string, KanbanCard[]>();
    const hasRows = rows.length > 0;
    filteredCards.forEach(c => {
      const col = String(c[columnKey] ?? c.column ?? "");
      const row = hasRows ? String(c[rowKey] ?? c.row ?? "") : "";
      const k   = `${col}||${row}`;
      const arr = map.get(k);
      if (arr) arr.push(c);
      else map.set(k, [c]);
    });
    return map;
  }, [filteredCards, rows, columnKey, rowKey]);

  const getAreaCards = (colId: TID, rowId?: TID) =>
    cardsByArea.get(`${String(colId)}||${rows.length > 0 ? String(rowId ?? "") : ""}`) ?? [];

  /* ── Limit helpers ───────────────────────────────────────────────────────*/
  const getLimit = (col: KanbanColumn, rowId?: TID): number | null => {
    if (!col.limit) return null;
    if (typeof col.limit === "number") return col.limit;
    if (rowId != null) return (col.limit as Record<string, number>)[String(rowId)] ?? null;
    return null;
  };

  /* ── Imperative API ──────────────────────────────────────────────────────*/
  useImperativeHandle(ref, () => ({
    addCard({ columnId, rowId, card: c = {} }) {
      const nc: KanbanCard = normalize({ ...c, [columnKey]: columnId, [rowKey]: rowId });
      pushHistory({ cards, columns, rows });
      setCards(prev => [...prev, nc]);
    },
    updateCard(id, card) {
      pushHistory({ cards, columns, rows });
      setCards(prev => prev.map(c => String(c.id) === String(id) ? { ...c, ...card } : c));
    },
    deleteCard(id) {
      pushHistory({ cards, columns, rows });
      setCards(prev => prev.filter(c => String(c.id) !== String(id)));
    },
    moveCard(id, { columnId, rowId, before }) {
      pushHistory({ cards, columns, rows });
      setCards(prev => {
        const idx = prev.findIndex(c => String(c.id) === String(id));
        if (idx < 0) return prev;
        const updated = { ...prev[idx], [columnKey]: columnId, [rowKey]: rowId };
        const next = prev.filter((_, i) => i !== idx);
        if (before != null) {
          const bi = next.findIndex(c => String(c.id) === String(before));
          if (bi >= 0) { next.splice(bi, 0, updated); return next; }
        }
        return [...next, updated];
      });
    },
    addColumn(column, before) {
      const nc: KanbanColumn = { id: uid(), label: "New column", ...column };
      pushHistory({ cards, columns, rows });
      setColumns(prev => {
        if (before != null) {
          const i = prev.findIndex(c => String(c.id) === String(before));
          if (i >= 0) { const n = [...prev]; n.splice(i, 0, nc); return n; }
        }
        return [...prev, nc];
      });
    },
    deleteColumn(id) {
      pushHistory({ cards, columns, rows });
      setColumns(prev => prev.filter(c => String(c.id) !== String(id)));
      setCards(prev => prev.filter(c => String(c[columnKey]) !== String(id)));
    },
    addRow(row, before) {
      const nr: KanbanRow = { id: uid(), label: "New row", ...row };
      pushHistory({ cards, columns, rows });
      setRows(prev => {
        if (before != null) {
          const i = prev.findIndex(r => String(r.id) === String(before));
          if (i >= 0) { const n = [...prev]; n.splice(i, 0, nr); return n; }
        }
        return [...prev, nr];
      });
    },
    deleteRow(id) {
      pushHistory({ cards, columns, rows });
      setRows(prev => prev.filter(r => String(r.id) !== String(id)));
      setCards(prev => prev.filter(c => String(c[rowKey]) !== String(id)));
    },
    setSearch(cfg) { setSearch(cfg.value ?? ""); },
    getState: () => ({ cards, columns, rows }),
    selectCard(id) { setSelected(id); },
    unselectCard() { setSelected(null); },
  }), [cards, columns, rows, columnKey, rowKey, pushHistory]);

  /* ── Drag & Drop ──────────────────────────────────────────────────────── */
  const handleDragStart = useCallback((card: KanbanCard) => {
    if (isReadonly.dnd) return;
    setDrag({ cardId: card.id!, fromColumnId: card[columnKey] ?? card.column, fromRowId: card[rowKey] ?? card.row });
  }, [isReadonly.dnd, columnKey, rowKey]);

  const handleDragStartGhost = useCallback((e: React.DragEvent<HTMLDivElement>, card: KanbanCard) => {
    if (isReadonly.dnd) { e.preventDefault(); return; }

    const el = e.currentTarget;

    /* Clone node — all inline styles are preserved on the clone automatically */
    const ghost = el.cloneNode(true) as HTMLElement;

    /* Position off-screen (absolute so it participates in layout but is invisible) */
    ghost.style.position      = "absolute";
    ghost.style.top           = "-9999px";
    ghost.style.left          = "0px";
    ghost.style.width         = `${el.offsetWidth}px`;
    ghost.style.margin        = "0";
    ghost.style.opacity       = "1";
    ghost.style.pointerEvents = "none";
    ghost.style.transform     = "rotate(2deg)";
    ghost.style.boxShadow     = W.shadowMd;

    document.body.appendChild(ghost);

    e.dataTransfer.setDragImage(ghost, e.nativeEvent.offsetX, e.nativeEvent.offsetY);

    /* The browser captures the drag image synchronously; remove ghost shortly after */
    setTimeout(() => {
      if (document.body.contains(ghost)) document.body.removeChild(ghost);
    }, 100);

    setDrag({ cardId: card.id!, fromColumnId: card[columnKey] ?? card.column, fromRowId: card[rowKey] ?? card.row });
  }, [isReadonly.dnd, columnKey, rowKey]);

  const handleDragEnd = useCallback(() => {
    setDrag(null);
    setDropTarget(null);
  }, []);

  const handleDrop = useCallback((colId: TID, rowId?: TID) => {
    if (!drag) { setDropTarget(null); return; }
    const card = cards.find(c => String(c.id) === String(drag.cardId));
    if (!card) { setDrag(null); setDropTarget(null); return; }
    const sameCol = String(card[columnKey] ?? card.column) === String(colId);
    const sameRow = rows.length === 0 || String(card[rowKey] ?? card.row ?? "") === String(rowId ?? "");
    if (sameCol && sameRow) { setDrag(null); setDropTarget(null); return; }
    pushHistory({ cards, columns, rows });
    const updated: KanbanCard = { ...card, [columnKey]: colId, ...(rows.length > 0 ? { [rowKey]: rowId } : {}) };
    setCards(prev => prev.map(c => String(c.id) === String(drag.cardId) ? updated : c));
    onCardMove?.(updated, colId, rowId);
    onChange?.({ cards: cards.map(c => String(c.id) === String(drag.cardId) ? updated : c), columns, rows });
    setDrag(null);
    setDropTarget(null);
  }, [drag, cards, columns, rows, columnKey, rowKey, pushHistory, onCardMove, onChange]);

  /* ── Add card ─────────────────────────────────────────────────────────── */
  const addCard = useCallback((colId: TID, rowId?: TID) => {
    const nc = normalize({ label: "New card", [columnKey]: colId, ...(rowId != null ? { [rowKey]: rowId } : {}) });
    pushHistory({ cards, columns, rows });
    setCards(prev => [...prev, nc]);
    setEditCard(nc);
  }, [cards, columns, rows, columnKey, rowKey, pushHistory]);

  /* ── Delete card ──────────────────────────────────────────────────────── */
  const deleteCard = useCallback((id: TID) => {
    pushHistory({ cards, columns, rows });
    setCards(prev => prev.filter(c => String(c.id) !== String(id)));
  }, [cards, columns, rows, pushHistory]);

  /* ── Duplicate card ───────────────────────────────────────────────────── */
  const duplicateCard = useCallback((card: KanbanCard) => {
    const nc = normalize({ ...card, id: undefined, label: `${card.label ?? ""} (copy)` });
    pushHistory({ cards, columns, rows });
    setCards(prev => {
      const i = prev.findIndex(c => String(c.id) === String(card.id));
      const n = [...prev];
      n.splice(i + 1, 0, nc);
      return n;
    });
  }, [cards, columns, rows, pushHistory]);

  /* ── Undo / Redo ──────────────────────────────────────────────────────── */
  const handleUndo = useCallback(() => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setFuture(f => [{ cards, columns, rows }, ...f]);
    setHistory(h => h.slice(0, -1));
    setCards(prev.cards);
    setColumns(prev.columns);
    setRows(prev.rows);
  }, [history, cards, columns, rows]);

  const handleRedo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[0];
    setHistory(h => [...h, { cards, columns, rows }]);
    setFuture(f => f.slice(1));
    setCards(next.cards);
    setColumns(next.columns);
    setRows(next.rows);
  }, [future, cards, columns, rows]);

  /* ── Add column / row ─────────────────────────────────────────────────── */
  const handleAddColumn = useCallback(() => {
    const nc: KanbanColumn = { id: uid(), label: "New column" };
    pushHistory({ cards, columns, rows });
    setColumns(prev => [...prev, nc]);
  }, [cards, columns, rows, pushHistory]);

  const handleAddRow = useCallback(() => {
    const nr: KanbanRow = { id: uid(), label: "New row" };
    pushHistory({ cards, columns, rows });
    setRows(prev => [...prev, nr]);
  }, [cards, columns, rows, pushHistory]);

  /* ── Save card from editor ────────────────────────────────────────────── */
  const handleEditorSave = useCallback((id: TID, patch: Partial<KanbanCard>) => {
    pushHistory({ cards, columns, rows });
    setCards(prev => prev.map(c => String(c.id) === String(id) ? { ...c, ...patch } : c));
  }, [cards, columns, rows, pushHistory]);

  /* ── Render ──────────────────────────────────────────────────────────────*/
  const hasRows = rows.length > 0;
  const showColMenu = shapeVal(columnShapeProp.menu ?? true);
  const showRowMenu = shapeVal(rowShapeProp.menu ?? true);

  const renderCardArea = (colId: TID, rowId?: TID) => {
    const areaCards = getAreaCards(colId, rowId);
    const isOver    = dropTarget?.columnId === colId &&
      (!hasRows || String(dropTarget?.rowId ?? "") === String(rowId ?? ""));

    return (
      <DropZone
        key={`${String(colId)}-${String(rowId ?? "")}`}
        isOver={isOver}
        onDrop={() => handleDrop(colId, rowId)}
      >
        {areaCards.map(card => (
          <KanbanCardView
            key={String(card.id)}
            card={card}
            shape={cardShapeProp}
            usersById={usersById}
            prioritiesById={prioritiesById}
            selected={String(selected) === String(card.id)}
            dragging={String(drag?.cardId) === String(card.id)}
            dimmed={!!drag && String(drag.cardId) !== String(card.id) && !!search && !filteredCards.some(fc => String(fc.id) === String(card.id))}
            readonly={!!(isReadonly.edit)}
            onEdit={() => setEditCard(card)}
            onDelete={() => deleteCard(card.id!)}
            onDuplicate={() => duplicateCard(card)}
            onDragStart={e => handleDragStartGhost(e, card)}
            onDragEnd={handleDragEnd}
            onClick={() => {
              if (!isReadonly.select) setSelected(id => String(id) === String(card.id) ? null : card.id!);
              onCardClick?.(card);
            }}
          />
        ))}
        {!isReadonly.add && (
          <button
            onClick={() => addCard(colId, rowId)}
            style={{
              display: "flex", alignItems: "center", gap: 4,
              width: "100%", padding: "6px 0", border: "none",
              background: "transparent", cursor: "pointer",
              color: W.fontAlt, fontSize: W.fontSizeSm,
              fontFamily: W.fontFamily,
            }}
            onMouseEnter={e => { e.currentTarget.style.color = W.primary; }}
            onMouseLeave={e => { e.currentTarget.style.color = W.fontAlt; }}
          >
            <IconPlus />
            Add card
          </button>
        )}
      </DropZone>
    );
  };

  return (
    <div
      className={["dhx-kanban", className].filter(Boolean).join(" ")}
      style={{
        width: "100%", height,
        display: "flex", flexDirection: "column",
        background: W.bg, fontFamily: W.fontFamily,
        fontSize: W.fontSize, color: W.font,
        boxSizing: "border-box",
        overflow: "hidden",
        ...style,
      }}
    >
      {/* Toolbar */}
      <KanbanToolbar
        search={search}
        onSearchChange={setSearch}
        canUndo={history.length > 0}
        canRedo={future.length > 0}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onAddColumn={handleAddColumn}
        onAddRow={handleAddRow}
        hasRows={hasRows}
        readonly={!!(isReadonly.add)}
      />

      {/* Board */}
      <div
        style={{
          flex: 1, overflow: "auto",
          padding: "12px 12px 16px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
        onDragOver={e => e.preventDefault()}
      >
        {/* Column headers (fixed) */}
        <div style={{
          display: "flex", gap: 12, alignItems: "flex-start",
          minWidth: "fit-content",
        }}>
          {columns.map(col => {
            const isCollapsed = collapsedCols.has(col.id);
            const colCards = filteredCards.filter(c => String(c[columnKey] ?? c.column) === String(col.id));
            const limit = getLimit(col);
            const isOver = limit != null && colCards.length > limit;

            return (
              <div
                key={String(col.id)}
                style={{
                  width: W.colWidth,
                  minWidth: W.colWidth,
                  display: "flex",
                  flexDirection: "column",
                  background: isCollapsed ? W.surface : "transparent",
                  borderRadius: W.radiusMd,
                  boxShadow: isCollapsed ? W.shadow : "none",
                  overflow: "hidden",
                  flex: "0 0 auto",
                }}
              >
                {/* Column header */}
                <ColumnHeader
                  column={col}
                  count={colCards.length}
                  isOverLimit={isOver}
                  limitTotal={limit ?? undefined}
                  collapsed={isCollapsed}
                  readonly={!!(isReadonly.add || isReadonly.edit)}
                  onToggleCollapse={() => setCollapsedCols(s => {
                    const ns = new Set(s);
                    ns.has(col.id) ? ns.delete(col.id) : ns.add(col.id);
                    return ns;
                  })}
                  onAddCard={() => addCard(col.id, hasRows ? rows[0]?.id : undefined)}
                  onDelete={() => {
                    pushHistory({ cards, columns, rows });
                    setColumns(prev => prev.filter(c => String(c.id) !== String(col.id)));
                    setCards(prev => prev.filter(c => String(c[columnKey] ?? c.column) !== String(col.id)));
                  }}
                  onEdit={() => {/* inline edit TBD */}}
                  menuShow={showColMenu}
                />

                {/* Column body */}
                {!isCollapsed && (
                  <div
                    style={{
                      flex: 1, overflowY: "auto", overflowX: "hidden",
                      padding: "8px 8px 0",
                      minHeight: W.colMinH,
                    }}
                    onDragOver={e => {
                      e.preventDefault();
                      setDropTarget({ columnId: col.id, rowId: undefined });
                    }}
                  >
                    {!hasRows && renderCardArea(col.id)}

                    {hasRows && rows.map(row => {
                      const rowCollapsed = collapsedRows.has(row.id);
                      return (
                        <div key={String(row.id)} style={{ marginBottom: 12 }}>
                          {/* Row is rendered as a label inside each column body */}
                          {columns.indexOf(col) === 0 && (
                            <RowLabel
                              row={row}
                              collapsed={rowCollapsed}
                              onToggle={() => setCollapsedRows(s => {
                                const ns = new Set(s);
                                ns.has(row.id) ? ns.delete(row.id) : ns.add(row.id);
                                return ns;
                              })}
                              onDelete={() => {
                                pushHistory({ cards, columns, rows });
                                setRows(prev => prev.filter(r => String(r.id) !== String(row.id)));
                                setCards(prev => prev.filter(c => String(c[rowKey]) !== String(row.id)));
                              }}
                              onEdit={() => {/* row inline edit TBD */}}
                              menuShow={showRowMenu}
                              readonly={!!(isReadonly.add || isReadonly.edit)}
                            />
                          )}
                          {!rowCollapsed && (
                            <div
                              onDragOver={e => {
                                e.preventDefault();
                                setDropTarget({ columnId: col.id, rowId: row.id });
                              }}
                            >
                              {renderCardArea(col.id, row.id)}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {/* Add column placeholder */}
          {!isReadonly.add && (
            <div
              onClick={handleAddColumn}
              style={{
                width: W.colWidth, minWidth: W.colWidth,
                height: W.headerH,
                display: "flex", alignItems: "center", justifyContent: "center",
                gap: 6,
                background: "rgba(255,255,255,.5)",
                border: `1px dashed ${W.borderColor}`,
                borderRadius: W.radiusMd,
                cursor: "pointer",
                color: W.fontAlt, fontSize: W.fontSizeSm,
                transition: "background .15s",
                flexShrink: 0,
              }}
              onMouseEnter={e => (e.currentTarget.style.background = W.surface)}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,.5)")}
            >
              <IconPlus /> Add column
            </div>
          )}
        </div>
      </div>

      {/* Card editor */}
      {editCard && (
        <CardEditor
          card={editCard}
          users={usersById}
          priorities={prioritiesById}
          allUsers={allUsers}
          allPriorities={allPriorities}
          readonly={!!(isReadonly.edit)}
          onClose={() => setEditCard(null)}
          onSave={patch => handleEditorSave(editCard.id!, patch)}
        />
      )}
    </div>
  );
});

Kanban.displayName = "Kanban";
