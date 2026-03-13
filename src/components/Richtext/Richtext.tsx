import {
  useState, useEffect, useRef, useCallback,
  forwardRef, useImperativeHandle,
} from "react";
import T from "../../tokens";

/* ══════════════════════════ Public types ═══════════════════════════════════ */

export type RichtextToolbarButton =
  | "undo" | "redo" | "style" | "font-family" | "font-size"
  | "bold" | "italic" | "underline" | "strike"
  | "subscript" | "superscript"
  | "text-color" | "background-color"
  | "align" | "indent" | "outdent" | "line-height"
  | "quote" | "bulleted-list" | "numbered-list"
  | "link" | "image" | "line" | "clear" | "print"
  | "fullscreen" | "mode" | "shortcuts" | "separator";

export type RichtextCustomButton = {
  type: "button";
  id?: string;
  icon?: string;
  css?: string;
  label?: string;
  tooltip?: string;
  handler?: () => void;
};

export type RichtextLayoutMode = "classic" | "document";

export interface RichtextRef {
  getValue(): string;
  setValue(html: string): void;
  focus(): void;
}

export interface RichtextProps {
  /** Initial HTML content */
  value?: string;
  /** Toolbar buttons list, true = full toolbar, false = hidden */
  toolbar?: boolean | Array<RichtextToolbarButton | RichtextCustomButton>;
  /** Start in fullscreen mode */
  fullscreenMode?: boolean;
  /** Editor layout mode */
  layoutMode?: RichtextLayoutMode;
  /** Server endpoint for image uploads (reserved for future use) */
  imageUploadUrl?: string;
  /** Localisation object */
  locale?: Record<string, string>;
  /** Default text styles per block type */
  defaultStyles?: Record<string, Record<string, string>>;
  /** Fires on every content change with current HTML value */
  onChange?: (value: string) => void;
  style?: React.CSSProperties;
  className?: string;
  /** Show menu bar — reserved, not yet implemented */
  menubar?: boolean;
}

/* ══════════════════════════ Constants ══════════════════════════════════════ */

const DEFAULT_TOOLBAR: RichtextToolbarButton[] = [
  "undo", "redo", "separator",
  "style", "font-family", "font-size", "separator",
  "bold", "italic", "underline", "strike", "separator",
  "subscript", "superscript", "separator",
  "text-color", "background-color", "separator",
  "align", "indent", "outdent", "line-height", "separator",
  "quote", "bulleted-list", "numbered-list", "separator",
  "link", "image", "line", "separator",
  "clear", "print", "fullscreen", "mode", "shortcuts",
];

const FONT_FAMILIES = [
  "Arial", "Georgia", "Times New Roman", "Courier New",
  "Verdana", "Trebuchet MS", "Impact", "Comic Sans MS",
];

const FONT_SIZES = ["8", "10", "12", "14", "16", "18", "20", "24", "28", "32", "36", "48", "72"];

const LINE_HEIGHTS = ["1", "1.15", "1.5", "2", "2.5", "3"];

const BLOCK_STYLES = [
  { value: "p",          label: "Normal" },
  { value: "h1",         label: "Heading 1" },
  { value: "h2",         label: "Heading 2" },
  { value: "h3",         label: "Heading 3" },
  { value: "h4",         label: "Heading 4" },
  { value: "h5",         label: "Heading 5" },
  { value: "h6",         label: "Heading 6" },
  { value: "blockquote", label: "Quote" },
];

const COLOR_PALETTE = [
  "#000000","#434343","#666666","#999999","#b7b7b7","#cccccc","#d9d9d9","#ffffff",
  "#ff0000","#ff9900","#ffff00","#00ff00","#00ffff","#0000ff","#9900ff","#ff00ff",
  "#f4cccc","#fce5cd","#fff2cc","#d9ead3","#d0e0e3","#c9daf8","#d9d2e9","#ead1dc",
  "#ea9999","#f9cb9c","#ffe599","#b6d7a8","#a2c4c9","#a4c2f4","#b4a7d6","#d5a6bd",
  "#e06666","#f6b26b","#ffd966","#93c47d","#76a5af","#6d9eeb","#8e7cc3","#c27ba0",
  "#cc0000","#e69138","#f1c232","#6aa84f","#45818e","#3c78d8","#674ea7","#a64d79",
  "#990000","#b45f06","#bf9000","#38761d","#134f5c","#1155cc","#351c75","#741b47",
  "#660000","#783f04","#7f6000","#274e13","#0c343d","#1c4587","#20124d","#4c1130",
];

const SHORTCUTS = [
  { key: "Ctrl+B",       desc: "Bold" },
  { key: "Ctrl+I",       desc: "Italic" },
  { key: "Ctrl+U",       desc: "Underline" },
  { key: "Ctrl+Z",       desc: "Undo" },
  { key: "Ctrl+Y",       desc: "Redo" },
  { key: "Ctrl+A",       desc: "Select All" },
  { key: "Ctrl+C",       desc: "Copy" },
  { key: "Ctrl+X",       desc: "Cut" },
  { key: "Ctrl+V",       desc: "Paste" },
  { key: "Tab",          desc: "Indent" },
  { key: "Shift+Tab",    desc: "Outdent" },
];

/* ══════════════════════════ SVG Icons ══════════════════════════════════════ */

const Ic = ({ d, w = 14 }: { d: string; w?: number }) => (
  <svg width={w} height={w} viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
    <path d={d} />
  </svg>
);

const ICONS = {
  undo:      "M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z",
  redo:      "M18.4 10.6C16.55 8.99 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.9 15.7c1.05-3.19 4.05-5.5 7.6-5.5 1.95 0 3.73.72 5.12 1.88L13 15.5h9v-9l-3.6 3.1z",
  indent:    "M3 21h18v-2H3v2zM3 8v8l4-4-4-4zm8 9h10v-2H11v2zM3 3v2h18V3H3zm8 6h10V7H11v2zm0 4h10v-2H11v2z",
  outdent:   "M11 17h10v-2H11v2zM3 12l4 4V8l-4 4zM3 3v2h18V3H3zm8 6h10V7H11v2zm0 4h10v-2H11v2zm0 6h10v-2H11v2z",
  lh:        "M6 7h2.5L5 3.5 1.5 7H4v10H1.5L5 20.5 8.5 17H6V7zm4 1v2h12V8H10zm0 6v2h12v-2H10z",
  ulist:     "M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z",
  olist:     "M2 17h2v.5H3v1h1v.5H2v1h3v-4H2v1zm1-9h1V4H2v1h1v3zm-1 3h1.8L2 13.1v.9h3v-1H3.2L5 10.9V10H2v1zm5-6v2h14V5H7zm0 14h14v-2H7v2zm0-6h14v-2H7v2z",
  link:      "M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z",
  image:     "M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z",
  line:      "M19 13H5v-2h14v2z",
  clear:     "M3.27 5L2 6.27l6.97 6.97L6.5 19h3l1.57-3.66L16.73 21 18 19.73 3.27 5zm15.73-2H9.15L11 5h6l-1.72 4-1.03-1.03L15.5 5h1.28L19 5V3zm0 9.99L16.28 10H19v2.99z",
  print:     "M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z",
  fullsc:    "M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z",
  exitfs:    "M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z",
  mode:      "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z",
  shortcuts: "M20 5H4c-1.1 0-1.99.9-1.99 2L2 17c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm-9 3h2v2h-2V8zm0 3h2v2h-2v-2zM8 8h2v2H8V8zm0 3h2v2H8v-2zm-1 5H5v-2h2v2zm0-3H5v-2h2v2zm0-3H5V8h2v2zm9 6h-6v-2h6v2zm0-3h-2v-2h2v2zm0-3h-2V8h2v2zm3 6h-2v-2h2v2zm0-3h-2v-2h2v2zm0-3h-2V8h2v2z",
  quote:     "M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z",
  alL:       "M15 15H3v2h12v-2zm0-8H3v2h12V7zM3 13h18v-2H3v2zm0 8h18v-2H3v2zM3 3v2h18V3H3z",
  alC:       "M7 15v2h10v-2H7zm-4 6h18v-2H3v2zm0-8h18v-2H3v2zm4-6v2h10V7H7zM3 3v2h18V3H3z",
  alR:       "M3 21h18v-2H3v2zm6-4h12v-2H9v2zm-6-4h18v-2H3v2zm6-4h12V7H9v2zM3 3v2h18V3H3z",
  alJ:       "M3 21h18v-2H3v2zm0-4h18v-2H3v2zm0-4h18v-2H3v2zm0-4h18V7H3v2zm0-6v2h18V3H3z",
  paint:     "M16.56 8.94L7.62 0 6.21 1.41l2.38 2.38-5.15 5.15c-.59.56-.59 1.53 0 2.12l5.5 5.5c.29.29.68.44 1.06.44s.77-.15 1.06-.44l5.5-5.5c.59-.59.59-1.56 0-2.12zM5.21 10L10 5.21 14.79 10H5.21zM19 11.5s-2 2.17-2 3.5c0 1.1.9 2 2 2s2-.9 2-2c0-1.33-2-3.5-2-3.5z",
  chevron:   "M7 10l5 5 5-5z",
};

/* ══════════════════════════ Toolbar primitives ═════════════════════════════ */

function TBtn({
  active, disabled, title, onClick, children,
}: {
  active?: boolean; disabled?: boolean; title?: string;
  onClick: () => void; children: React.ReactNode;
}) {
  const [hov, setHov] = useState(false);
  return (
    <button
      title={title}
      disabled={disabled}
      onMouseDown={e => e.preventDefault()}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={onClick}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        gap: 2, padding: "0 6px", height: 28, minWidth: 28,
        border: "none", borderRadius: T.r, flexShrink: 0,
        background: active ? T.primaryLt : hov ? T.border : "transparent",
        color: active ? T.primary : disabled ? T.textMut : T.text,
        cursor: disabled ? "default" : "pointer",
        fontSize: 12, fontFamily: T.font, outline: "none", transition: "background .1s",
      }}
    >
      {children}
    </button>
  );
}

function Sep() {
  return <div style={{ width: 1, height: 20, background: T.border, margin: "0 2px", flexShrink: 0 }} />;
}

function TDrop({
  label, title, open, onToggle, children, width = 160,
}: {
  label: React.ReactNode; title?: string; open: boolean;
  onToggle: () => void; children: React.ReactNode; width?: number;
}) {
  const [hov, setHov] = useState(false);
  return (
    <div style={{ position: "relative", display: "inline-flex" }}>
      <button
        title={title}
        onMouseDown={e => e.preventDefault()}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        onClick={onToggle}
        style={{
          display: "inline-flex", alignItems: "center", gap: 2, padding: "0 6px",
          height: 28, border: "none", borderRadius: T.r, flexShrink: 0,
          background: open ? T.primaryLt : hov ? T.border : "transparent",
          color: open ? T.primary : T.text,
          cursor: "pointer", fontSize: 12, fontFamily: T.font, outline: "none",
          whiteSpace: "nowrap", transition: "background .1s",
        }}
      >
        {label}
        <Ic d={ICONS.chevron} w={12} />
      </button>
      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 4px)", left: 0, zIndex: 100,
          background: T.surface, border: `1px solid ${T.border}`,
          borderRadius: T.r, boxShadow: T.shadowLg, width, maxHeight: 240, overflowY: "auto",
        }}>
          {children}
        </div>
      )}
    </div>
  );
}

function TDropItem({
  onClick, active, children,
}: { onClick: () => void; active?: boolean; children: React.ReactNode }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseDown={e => e.preventDefault()}
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "6px 10px", cursor: "pointer", fontSize: 12,
        color: active ? T.primary : T.text,
        fontWeight: active ? 600 : 400,
        background: active ? T.primaryLt : hov ? T.bg : T.surface,
      }}
    >
      {children}
    </div>
  );
}

/* ══════════════════════════ Color picker popup ════════════════════════════ */

function ColorPopup({
  onSelect, onClose,
}: { onSelect: (c: string) => void; onClose: () => void }) {
  return (
    <div style={{
      position: "absolute", top: "calc(100% + 4px)", left: 0, zIndex: 200,
      background: T.surface, border: `1px solid ${T.border}`,
      borderRadius: T.r, boxShadow: T.shadowLg, padding: 6,
    }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 20px)", gap: 2 }}>
        {COLOR_PALETTE.map(c => (
          <button
            key={c} title={c}
            onMouseDown={e => e.preventDefault()}
            onClick={() => { onSelect(c); onClose(); }}
            style={{
              width: 20, height: 20, background: c, padding: 0,
              border: `1px solid ${T.border}`, borderRadius: 2, cursor: "pointer",
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════ URL modal ═════════════════════════════════════ */

function UrlModal({
  title, placeholder, onConfirm, onClose,
}: { title: string; placeholder?: string; onConfirm: (v: string) => void; onClose: () => void }) {
  const [val, setVal] = useState("");
  const inp = useRef<HTMLInputElement>(null);
  useEffect(() => inp.current?.focus(), []);
  const confirm = () => { if (val.trim()) { onConfirm(val.trim()); } onClose(); };
  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 500,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(0,0,0,.35)",
      }}
      onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{
        background: T.surface, border: `1px solid ${T.border}`,
        borderRadius: T.rMd, boxShadow: T.shadowLg, padding: 24, minWidth: 340,
      }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: T.text, marginBottom: 14 }}>{title}</div>
        <input
          ref={inp} value={val} placeholder={placeholder}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") confirm(); if (e.key === "Escape") onClose(); }}
          style={{
            width: "100%", padding: "7px 10px", boxSizing: "border-box",
            border: `1px solid ${T.border}`, borderRadius: T.r, fontSize: 13,
            color: T.text, fontFamily: T.font, outline: `2px solid ${T.primary}`,
          }}
        />
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 14 }}>
          <button
            onClick={onClose}
            style={{
              padding: "6px 16px", border: `1px solid ${T.border}`, borderRadius: T.r,
              background: T.surface, color: T.text, cursor: "pointer",
              fontSize: 13, fontFamily: T.font,
            }}
          >Cancel</button>
          <button
            onClick={confirm}
            style={{
              padding: "6px 16px", border: "none", borderRadius: T.r,
              background: T.primary, color: "#fff", cursor: "pointer",
              fontSize: 13, fontFamily: T.font,
            }}
          >OK</button>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════ Shortcuts modal ═══════════════════════════════ */

function ShortcutsModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 500,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(0,0,0,.35)",
      }}
      onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{
        background: T.surface, border: `1px solid ${T.border}`,
        borderRadius: T.rMd, boxShadow: T.shadowLg, padding: 24, minWidth: 340, maxWidth: 420,
      }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: T.text, marginBottom: 16 }}>Keyboard Shortcuts</div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <tbody>
            {SHORTCUTS.map(s => (
              <tr key={s.key} style={{ borderBottom: `1px solid ${T.border}` }}>
                <td style={{ padding: "6px 0", color: T.text }}>{s.desc}</td>
                <td style={{ padding: "6px 0", textAlign: "right" }}>
                  <kbd style={{
                    background: T.bg, border: `1px solid ${T.borderDk}`,
                    borderRadius: T.r, padding: "1px 7px",
                    fontSize: 11, fontFamily: "monospace", color: T.textSec,
                  }}>{s.key}</kbd>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <button
          onClick={onClose}
          style={{
            marginTop: 16, width: "100%", padding: 8, border: "none",
            borderRadius: T.r, background: T.primary, color: "#fff",
            cursor: "pointer", fontSize: 13, fontFamily: T.font,
          }}
        >Close</button>
      </div>
    </div>
  );
}

/* ══════════════════════════ Block style label ══════════════════════════════ */

function getBlockLabel(): string {
  const sel = window.getSelection?.();
  if (!sel) return "Normal";
  let node: Node | null = sel.focusNode;
  while (node) {
    const tag = (node as HTMLElement).tagName?.toLowerCase();
    if (tag) {
      const found = BLOCK_STYLES.find(s => s.value === tag);
      if (found) return found.label;
    }
    node = node.parentNode;
  }
  return "Normal";
}

/* ══════════════════════════ Main component ════════════════════════════════ */

export const Richtext = forwardRef<RichtextRef, RichtextProps>(function Richtext(
  {
    value = "",
    toolbar: toolbarProp = true,
    fullscreenMode: initFullscreen = false,
    layoutMode: initLayout = "classic",
    onChange,
    style,
    className,
  },
  ref,
) {
  const editorRef   = useRef<HTMLDivElement>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const [isFullscreen, setIsFullscreen] = useState(initFullscreen);
  const [layout,    setLayout]    = useState<RichtextLayoutMode>(initLayout ?? "classic");
  const [openDrop,  setOpenDrop]  = useState<string | null>(null);
  const [fmts,      setFmts]      = useState<Record<string, boolean>>({});
  const [blockLbl,  setBlockLbl]  = useState("Normal");
  const [textClr,   setTextClr]   = useState("#000000");
  const [bgClr,     setBgClr]     = useState("#ffff00");
  const [showLink,  setShowLink]  = useState(false);
  const [showImg,   setShowImg]   = useState(false);
  const [showKeys,  setShowKeys]  = useState(false);

  /* ── Toolbar buttons list ─────────────────────────────────────────────── */
  const btns: Array<RichtextToolbarButton | RichtextCustomButton> =
    toolbarProp === false ? []
    : toolbarProp === true || toolbarProp === undefined ? DEFAULT_TOOLBAR
    : toolbarProp;

  /* ── Init content ─────────────────────────────────────────────────────── */
  useEffect(() => {
    if (editorRef.current) editorRef.current.innerHTML = value;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── Controlled value ─────────────────────────────────────────────────── */
  useEffect(() => {
    if (!editorRef.current || value === undefined) return;
    if (editorRef.current.innerHTML !== value) editorRef.current.innerHTML = value;
  }, [value]);

  /* ── Track active formats via selectionchange ─────────────────────────── */
  useEffect(() => {
    const update = () => {
      try {
        setFmts({
          bold:               document.queryCommandState("bold"),
          italic:             document.queryCommandState("italic"),
          underline:          document.queryCommandState("underline"),
          strikeThrough:      document.queryCommandState("strikeThrough"),
          subscript:          document.queryCommandState("subscript"),
          superscript:        document.queryCommandState("superscript"),
          justifyLeft:        document.queryCommandState("justifyLeft"),
          justifyCenter:      document.queryCommandState("justifyCenter"),
          justifyRight:       document.queryCommandState("justifyRight"),
          justifyFull:        document.queryCommandState("justifyFull"),
          insertOrderedList:  document.queryCommandState("insertOrderedList"),
          insertUnorderedList:document.queryCommandState("insertUnorderedList"),
        });
        setBlockLbl(getBlockLabel());
      } catch { /* ignore */ }
    };
    document.addEventListener("selectionchange", update);
    return () => document.removeEventListener("selectionchange", update);
  }, []);

  /* ── Close dropdowns on outside click ────────────────────────────────── */
  useEffect(() => {
    if (!openDrop) return;
    const h = () => setOpenDrop(null);
    const t = setTimeout(() => document.addEventListener("mousedown", h), 0);
    return () => { clearTimeout(t); document.removeEventListener("mousedown", h); };
  }, [openDrop]);

  /* ── execCommand wrapper ──────────────────────────────────────────────── */
  const exec = useCallback((cmd: string, val?: string) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, val);
    if (editorRef.current) onChangeRef.current?.(editorRef.current.innerHTML);
  }, []);

  /* ── Set font size via span replacement ──────────────────────────────── */
  const setFontSize = useCallback((size: string) => {
    editorRef.current?.focus();
    document.execCommand("styleWithCSS", false, "true");
    document.execCommand("fontSize", false, "3");
    editorRef.current?.querySelectorAll('font[size="3"]').forEach(el => {
      const span = document.createElement("span");
      span.style.fontSize = `${size}px`;
      span.innerHTML = (el as HTMLElement).innerHTML;
      el.parentNode?.replaceChild(span, el);
    });
    if (editorRef.current) onChangeRef.current?.(editorRef.current.innerHTML);
    document.execCommand("styleWithCSS", false, "false");
  }, []);

  /* ── Set block style ─────────────────────────────────────────────────── */
  const setBlock = useCallback((tag: string) => {
    editorRef.current?.focus();
    document.execCommand("formatBlock", false, tag);
    if (editorRef.current) onChangeRef.current?.(editorRef.current.innerHTML);
  }, []);

  /* ── Apply line-height to enclosing block ───────────────────────────── */
  const applyLineHeight = useCallback((lh: string) => {
    editorRef.current?.focus();
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    let node: Node | null = sel.getRangeAt(0).startContainer;
    while (node && node !== editorRef.current) {
      if ((node as HTMLElement).style) {
        (node as HTMLElement).style.lineHeight = lh;
        break;
      }
      node = node.parentNode;
    }
    if (editorRef.current) onChangeRef.current?.(editorRef.current.innerHTML);
  }, []);

  /* ── Insert link ─────────────────────────────────────────────────────── */
  const insertLink = useCallback((url: string) => {
    const href = /^https?:\/\//i.test(url) ? url : `https://${url}`;
    exec("createLink", href);
  }, [exec]);

  /* ── Insert image ────────────────────────────────────────────────────── */
  const insertImage = useCallback((url: string) => {
    exec("insertImage", url);
  }, [exec]);

  /* ── Imperative handle ───────────────────────────────────────────────── */
  useImperativeHandle(ref, () => ({
    getValue: () => editorRef.current?.innerHTML ?? "",
    setValue: (html: string) => { if (editorRef.current) editorRef.current.innerHTML = html; },
    focus:    () => editorRef.current?.focus(),
  }), []);

  /* ── Keyboard handling (Tab = indent) ────────────────────────────────── */
  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Tab") {
      e.preventDefault();
      e.shiftKey ? exec("outdent") : exec("indent");
    }
  }, [exec]);

  /* ── onChange propagation ───────────────────────────────────────────── */
  const onInput = useCallback(() => {
    if (editorRef.current) onChangeRef.current?.(editorRef.current.innerHTML);
  }, []);

  /* ── Render one toolbar item ─────────────────────────────────────────── */
  const renderItem = (btn: RichtextToolbarButton | RichtextCustomButton, i: number): React.ReactNode => {
    /* custom button */
    if (typeof btn === "object") {
      return (
        <TBtn key={btn.id ?? i} title={btn.tooltip} onClick={() => btn.handler?.()}>
          {btn.icon ?? btn.label ?? "?"}
        </TBtn>
      );
    }

    const toggle = (key: string) => setOpenDrop(d => d === key ? null : key);

    switch (btn) {
      case "separator": return <Sep key={i} />;

      case "undo": return (
        <TBtn key="undo" title="Undo (Ctrl+Z)" onClick={() => exec("undo")}>
          <Ic d={ICONS.undo} />
        </TBtn>
      );
      case "redo": return (
        <TBtn key="redo" title="Redo (Ctrl+Y)" onClick={() => exec("redo")}>
          <Ic d={ICONS.redo} />
        </TBtn>
      );

      /* ── Inline formatting ── */
      case "bold":      return <TBtn key="bold"  title="Bold (Ctrl+B)"  active={fmts.bold}         onClick={() => exec("bold")}><b  style={{ fontSize: 13, fontFamily: "serif", fontStyle: "normal" }}>B</b></TBtn>;
      case "italic":    return <TBtn key="ital"  title="Italic (Ctrl+I)" active={fmts.italic}      onClick={() => exec("italic")}><i style={{ fontSize: 13, fontFamily: "serif" }}>I</i></TBtn>;
      case "underline": return <TBtn key="ul"    title="Underline (Ctrl+U)" active={fmts.underline} onClick={() => exec("underline")}><u style={{ fontSize: 13, fontFamily: "serif", textDecorationThickness: 1 }}>U</u></TBtn>;
      case "strike":    return <TBtn key="st"    title="Strikethrough"  active={fmts.strikeThrough} onClick={() => exec("strikeThrough")}><s style={{ fontSize: 13, fontFamily: "serif" }}>S</s></TBtn>;
      case "subscript": return <TBtn key="sub"   title="Subscript"      active={fmts.subscript}    onClick={() => exec("subscript")}><span style={{ fontSize: 12 }}>x<sub style={{ fontSize: 9 }}>2</sub></span></TBtn>;
      case "superscript": return <TBtn key="sup" title="Superscript"    active={fmts.superscript}  onClick={() => exec("superscript")}><span style={{ fontSize: 12 }}>x<sup style={{ fontSize: 9 }}>2</sup></span></TBtn>;

      /* ── Colors ── */
      case "text-color": return (
        <div key="tc" style={{ position: "relative" }}>
          <TBtn title="Text Color" active={openDrop === "tc"} onClick={() => toggle("tc")}>
            <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
              <span style={{ fontSize: 13, fontWeight: 700, fontFamily: "serif", lineHeight: 1 }}>A</span>
              <span style={{ width: 14, height: 3, background: textClr, borderRadius: 1 }} />
            </span>
          </TBtn>
          {openDrop === "tc" && (
            <ColorPopup onSelect={c => { setTextClr(c); exec("foreColor", c); }} onClose={() => setOpenDrop(null)} />
          )}
        </div>
      );
      case "background-color": return (
        <div key="bc" style={{ position: "relative" }}>
          <TBtn title="Background Color" active={openDrop === "bc"} onClick={() => toggle("bc")}>
            <span style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
              <Ic d={ICONS.paint} />
              <span style={{ width: 14, height: 3, background: bgClr, borderRadius: 1 }} />
            </span>
          </TBtn>
          {openDrop === "bc" && (
            <ColorPopup
              onSelect={c => { setBgClr(c); exec("styleWithCSS", "true"); exec("hiliteColor", c); exec("styleWithCSS", "false"); }}
              onClose={() => setOpenDrop(null)}
            />
          )}
        </div>
      );

      /* ── Block style ── */
      case "style": return (
        <TDrop key="sty" label={blockLbl} title="Block Style" width={160}
          open={openDrop === "sty"} onToggle={() => toggle("sty")}>
          {BLOCK_STYLES.map(s => (
            <TDropItem key={s.value} onClick={() => { setBlock(s.value); setOpenDrop(null); }}>
              {s.value === "h1"         ? <span style={{ fontWeight: 700, fontSize: 16 }}>{s.label}</span>
               : s.value === "h2"      ? <span style={{ fontWeight: 700, fontSize: 15 }}>{s.label}</span>
               : s.value === "h3"      ? <span style={{ fontWeight: 700, fontSize: 14 }}>{s.label}</span>
               : s.value.startsWith("h") ? <span style={{ fontWeight: 700 }}>{s.label}</span>
               : s.value === "blockquote"
                 ? <span style={{ borderLeft: `3px solid ${T.border}`, paddingLeft: 6, fontStyle: "italic", color: T.textSec }}>{s.label}</span>
               : s.label}
            </TDropItem>
          ))}
        </TDrop>
      );

      /* ── Font family ── */
      case "font-family": return (
        <TDrop key="ff" label="Font" title="Font Family" width={180}
          open={openDrop === "ff"} onToggle={() => toggle("ff")}>
          {FONT_FAMILIES.map(f => (
            <TDropItem key={f} onClick={() => { exec("fontName", f); setOpenDrop(null); }}>
              <span style={{ fontFamily: f }}>{f}</span>
            </TDropItem>
          ))}
        </TDrop>
      );

      /* ── Font size ── */
      case "font-size": return (
        <TDrop key="fs" label="Size" title="Font Size" width={90}
          open={openDrop === "fs"} onToggle={() => toggle("fs")}>
          {FONT_SIZES.map(s => (
            <TDropItem key={s} onClick={() => { setFontSize(s); setOpenDrop(null); }}>
              <span style={{ fontSize: Math.min(Number(s), 18) }}>{s}px</span>
            </TDropItem>
          ))}
        </TDrop>
      );

      /* ── Alignment ── */
      case "align": return (
        <TDrop key="al"
          label={
            fmts.justifyCenter ? <Ic d={ICONS.alC} />
            : fmts.justifyRight ? <Ic d={ICONS.alR} />
            : fmts.justifyFull  ? <Ic d={ICONS.alJ} />
            : <Ic d={ICONS.alL} />
          }
          title="Text Alignment" width={130}
          open={openDrop === "al"} onToggle={() => toggle("al")}>
          {[
            { cmd: "justifyLeft",   label: "Left",    icon: ICONS.alL },
            { cmd: "justifyCenter", label: "Center",  icon: ICONS.alC },
            { cmd: "justifyRight",  label: "Right",   icon: ICONS.alR },
            { cmd: "justifyFull",   label: "Justify", icon: ICONS.alJ },
          ].map(a => (
            <TDropItem key={a.cmd} active={!!fmts[a.cmd]} onClick={() => { exec(a.cmd); setOpenDrop(null); }}>
              <span style={{ display: "flex", gap: 7, alignItems: "center" }}>
                <Ic d={a.icon} />{a.label}
              </span>
            </TDropItem>
          ))}
        </TDrop>
      );

      /* ── Line height ── */
      case "line-height": return (
        <TDrop key="lh" label={<Ic d={ICONS.lh} />} title="Line Height" width={80}
          open={openDrop === "lh"} onToggle={() => toggle("lh")}>
          {LINE_HEIGHTS.map(lh => (
            <TDropItem key={lh} onClick={() => { applyLineHeight(lh); setOpenDrop(null); }}>
              {lh}×
            </TDropItem>
          ))}
        </TDrop>
      );

      case "indent":  return <TBtn key="in"  title="Indent"  onClick={() => exec("indent")} ><Ic d={ICONS.indent}  /></TBtn>;
      case "outdent": return <TBtn key="out" title="Outdent" onClick={() => exec("outdent")}><Ic d={ICONS.outdent} /></TBtn>;
      case "quote":   return <TBtn key="qt"  title="Blockquote" onClick={() => setBlock("blockquote")}><Ic d={ICONS.quote}  /></TBtn>;

      case "bulleted-list": return (
        <TBtn key="bl" title="Bulleted List" active={fmts.insertUnorderedList} onClick={() => exec("insertUnorderedList")}>
          <Ic d={ICONS.ulist} />
        </TBtn>
      );
      case "numbered-list": return (
        <TBtn key="nl" title="Numbered List" active={fmts.insertOrderedList}   onClick={() => exec("insertOrderedList")}>
          <Ic d={ICONS.olist} />
        </TBtn>
      );

      case "link":  return <TBtn key="lk"  title="Insert Link"           onClick={() => setShowLink(true)}><Ic d={ICONS.link}  /></TBtn>;
      case "image": return <TBtn key="img" title="Insert Image"          onClick={() => setShowImg(true)}><Ic d={ICONS.image} /></TBtn>;
      case "line":  return <TBtn key="hr"  title="Horizontal Line"       onClick={() => exec("insertHorizontalRule")}><Ic d={ICONS.line}  /></TBtn>;
      case "clear": return <TBtn key="cl"  title="Clear Formatting"      onClick={() => exec("removeFormat")}><Ic d={ICONS.clear} /></TBtn>;
      case "print": return <TBtn key="pr"  title="Print"                 onClick={() => window.print()}><Ic d={ICONS.print} /></TBtn>;

      case "fullscreen": return (
        <TBtn key="fs2" title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"} active={isFullscreen}
          onClick={() => setIsFullscreen(f => !f)}>
          <Ic d={isFullscreen ? ICONS.exitfs : ICONS.fullsc} />
        </TBtn>
      );
      case "mode": return (
        <TBtn key="md" title={layout === "document" ? "Classic Mode" : "Document Mode"} active={layout === "document"}
          onClick={() => setLayout(m => m === "document" ? "classic" : "document")}>
          <Ic d={ICONS.mode} />
        </TBtn>
      );
      case "shortcuts": return (
        <TBtn key="sc" title="Keyboard Shortcuts" onClick={() => setShowKeys(true)}>
          <Ic d={ICONS.shortcuts} />
        </TBtn>
      );

      default: return null;
    }
  };

  /* ── Layout styles ───────────────────────────────────────────────────── */
  const outerStyle: React.CSSProperties = isFullscreen
    ? {
        position: "fixed", inset: 0, zIndex: 1000,
        display: "flex", flexDirection: "column",
        border: "none", borderRadius: 0,
        background: T.surface, fontFamily: T.font, color: T.text,
      }
    : {
        display: "flex", flexDirection: "column",
        border: `1px solid ${T.border}`, borderRadius: T.r,
        overflow: "hidden", background: T.surface,
        fontFamily: T.font, color: T.text,
        height: 500,
        ...style,
      };

  const scrollStyle: React.CSSProperties = {
    flex: 1, overflow: "auto",
    background: layout === "document" ? "#e0e0e0" : T.surface,
  };

  const contentStyle: React.CSSProperties = layout === "document"
    ? {
        maxWidth: 794, margin: "24px auto",
        background: T.surface, boxShadow: T.shadowLg,
        padding: "60px 72px", boxSizing: "border-box", minHeight: "calc(100% - 48px)",
      }
    : { padding: "14px 18px", minHeight: "100%" };

  return (
    <div className={!isFullscreen ? className : undefined} style={!isFullscreen ? undefined : undefined}>
      <div className={isFullscreen ? className : undefined} style={outerStyle}>

        {/* ── Toolbar ── */}
        {btns.length > 0 && (
          <div style={{
            display: "flex", flexWrap: "wrap", alignItems: "center",
            gap: 1, padding: "3px 6px",
            borderBottom: `1px solid ${T.border}`,
            background: T.bg, flexShrink: 0,
          }}>
            {btns.map((b, i) => renderItem(b, i))}
          </div>
        )}

        {/* ── Editor ── */}
        <div style={scrollStyle}>
          <div style={contentStyle}>
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onInput={onInput}
              onKeyDown={onKeyDown}
              style={{
                outline: "none", minHeight: 200,
                fontSize: 14, lineHeight: 1.6, color: T.text,
                wordBreak: "break-word",
              }}
            />
          </div>
        </div>
      </div>

      {/* ── Modals ── */}
      {showLink && (
        <UrlModal
          title="Insert Link" placeholder="https://example.com"
          onConfirm={insertLink} onClose={() => setShowLink(false)}
        />
      )}
      {showImg && (
        <UrlModal
          title="Insert Image" placeholder="https://example.com/image.png"
          onConfirm={insertImage} onClose={() => setShowImg(false)}
        />
      )}
      {showKeys && <ShortcutsModal onClose={() => setShowKeys(false)} />}
    </div>
  );
});

Richtext.displayName = "Richtext";