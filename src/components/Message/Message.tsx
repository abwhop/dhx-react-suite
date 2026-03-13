import { useState, useCallback, useEffect, createContext, useContext } from "react";
import { injectStyles } from "../../styles";
import T from "../../tokens";

export type MessageType = "success" | "error" | "warning" | "info";

export interface MessageOptions {
  type?:     MessageType;
  title?:    string;
  text?:     string;
  duration?: number;
  confirm?:  (ok: boolean) => void;
}

interface MessageItem extends MessageOptions { id: number; }

interface MessageAPI {
  message: (opts: MessageOptions) => number;
  alert:   (title: string, opts?: Omit<MessageOptions, "title">) => number;
  confirm: (title: string, cb: (ok: boolean) => void, opts?: Omit<MessageOptions, "title" | "confirm">) => number;
}

export const MessageContext = createContext<MessageAPI | null>(null);

const ICONS:  Record<MessageType, string> = { success: "✓", error: "✕", warning: "⚠", info: "ℹ" };
const COLORS: Record<MessageType, string> = { success: T.success, error: T.danger, warning: T.warning, info: T.primary };

export function MessageProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<MessageItem[]>([]);
  useEffect(injectStyles, []);

  const remove = useCallback((id: number) => setMessages(m => m.filter(x => x.id !== id)), []);
  const add    = useCallback((opts: MessageOptions) => {
    const id = Date.now();
    setMessages(m => [...m, { id, ...opts }]);
    if (opts.duration !== 0) setTimeout(() => remove(id), opts.duration || 4000);
    return id;
  }, [remove]);

  const api: MessageAPI = {
    message: add,
    alert:   (title, opts) => add({ type: "info", title, ...opts }),
    confirm: (title, cb, opts) => add({ type: "warning", title, confirm: cb, ...opts }),
  };

  return (
    <MessageContext.Provider value={api}>
      {children}
      <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8, pointerEvents: "none" }}>
        {messages.map(m => {
          const type = m.type || "info";
          return (
            <div key={m.id} style={{ background: T.surface, border: `1px solid ${T.border}`, borderLeft: `4px solid ${COLORS[type]}`, borderRadius: T.r, boxShadow: T.shadowLg, padding: "12px 16px", minWidth: 280, maxWidth: 380, pointerEvents: "all", display: "flex", gap: 10, alignItems: "flex-start", animation: "dhx-toast .3s ease" }}>
              <span style={{ fontSize: 18, color: COLORS[type], lineHeight: 1 }}>{ICONS[type]}</span>
              <div style={{ flex: 1 }}>
                {m.title && <div style={{ fontWeight: 600, fontSize: 13, marginBottom: m.text ? 3 : 0 }}>{m.title}</div>}
                {m.text  && <div style={{ fontSize: 12, color: T.textSec, lineHeight: 1.5 }}>{m.text}</div>}
                {m.confirm && (
                  <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                    <button className="dhx dhx-btn dhx-btn-primary" style={{ height: 26, fontSize: 12 }} onClick={() => { m.confirm!(true); remove(m.id); }}>Confirm</button>
                    <button className="dhx dhx-btn dhx-btn-secondary" style={{ height: 26, fontSize: 12 }} onClick={() => { m.confirm!(false); remove(m.id); }}>Cancel</button>
                  </div>
                )}
              </div>
              <button onClick={() => remove(m.id)} style={{ background: "none", border: "none", cursor: "pointer", color: T.textMut, fontSize: 14, lineHeight: 1, padding: 0 }}>×</button>
            </div>
          );
        })}
      </div>
    </MessageContext.Provider>
  );
}

export function useMessage(): MessageAPI {
  const ctx = useContext(MessageContext);
  if (!ctx) throw new Error("useMessage must be used inside <MessageProvider>");
  return ctx;
}
